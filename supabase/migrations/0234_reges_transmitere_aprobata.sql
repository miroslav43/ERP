-- 0234_reges_transmitere_aprobata.sql
--
-- TRANSMITEREA SPRE REGES SE DESCHIDE PER FIRMĂ, DOAR DIN SUPER-ADMIN.
--
-- ── DE CE ───────────────────────────────────────────────────────────────────
-- Modulul REGES pornit + cheile API puse de firmă erau tot ce trebuia ca un
-- mesaj să plece în registrul oficial al Inspecției Muncii. Integrarea nu e
-- încă probată cap-coadă pe firme reale, iar un mesaj greșit acolo nu se
-- „anulează": se corectează cu o operație care rămâne în istoricul ITM. Pe
-- 3 dec 2026 o firmă înregistrată public a primit, odată cu toate modulele,
-- și REGES — fără ca cineva de la noi să fi verificat ce ar trimite.
--
-- ── CE ADUCE ────────────────────────────────────────────────────────────────
--  · `organizations.reges_transmitere_permisa`, implicit `false` pentru TOATE
--    firmele. La aplicare nicio firmă nu are chei REGES (verificat pe cloud),
--    deci nu se oprește nimic din ce mergea.
--  · Coloana intră între cele „ale platformei" din `internal.guard_organizations`:
--    pentru orice sesiune care nu e de serviciu sau de platformă se readuce la
--    valoarea veche, tăcut, ca `plan` sau `seats_limit`.
--
-- ── CE NU FACE ──────────────────────────────────────────────────────────────
--  · Nu oprește nimic singură: baza nu vede apelurile HTTP. Poarta reală e în
--    `src/lib/reges/client.ts` (`cheamaReges` refuză orice scriere fără acord)
--    și în `src/lib/reges/acord.ts`, care citește coloana asta.
--  · Nu atinge modulul (`organization_features`), cheile, nici registrul local:
--    evenimentele se înregistrează și termenele se calculează ca până acum.
--
-- Proba: `tests/rls/proba-reges-transmitere.sql`.
-- Forward-only: 0186 e aplicată pe cloud și NU se editează.

begin;

alter table public.organizations
  add column reges_transmitere_permisa boolean not null default false;

comment on column public.organizations.reges_transmitere_permisa is
  'Platforma a deschis transmiterea spre REGES (ITM) pentru firma asta. Fără ea, aplicația nu trimite nimic care scrie în registrul oficial, oricare ar fi modulul și cheile. Se schimbă doar din Super-Admin (garda 0234).';

create or replace function internal.guard_organizations()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  v_activare boolean := false;
begin
  if app.is_service_context() or (select app.is_platform_admin()) then
    return new;
  end if;

  if tg_op = 'INSERT' then
    -- Singura cale prin care o firmă se poate crea singură. Steagul e pus de
    -- `public.inregistreaza_organizatie`, iar forma rândului e verificată aici,
    -- nu acolo: o gardă care se bazează pe buna-credință a apelantului nu e gardă.
    if coalesce(current_setting('app.inregistrare_publica', true), '') = 'on'
       and new.status = 'pending'
       and new.plan = 'trial'
       and new.created_by is null
       and new.deleted_at is null
       -- 0234: o firmă care se înregistrează singură pornește cu REGES închis.
       and new.reges_transmitere_permisa = false then
      return new;
    end if;

    raise exception 'Organizațiile se creează exclusiv din Super-Admin.'
      using errcode = 'PT403';
  end if;

  -- Excepția asistentului (0186): administratorul firmei o trece din `pending`
  -- în `active` o singură dată. Verificat PE firma rândului, cu funcția care
  -- aplică și suprascrierile per organizație / per membru — nu pe rolul brut.
  if old.status = 'pending'
     and new.status = 'active'
     and app.has_permission(old.id, 'organizations', 'update') = 'all' then
    v_activare := true;
  end if;

  -- Coloanele rezervate platformei se readuc la valoarea veche în loc să se
  -- refuze update-ul: un org_admin poate trimite `select('*')` înapoi, iar un
  -- GRANT pe coloane ar sparge PostgREST. Rezultatul e identic ca securitate.
  new.id                  := old.id;
  new.slug                := old.slug;
  new.cui                 := old.cui;
  new.plan                := old.plan;
  new.seats_limit         := old.seats_limit;
  new.subscription_status := old.subscription_status;
  new.trial_ends_at       := old.trial_ends_at;
  new.suspended_at        := old.suspended_at;
  new.suspended_reason    := old.suspended_reason;
  new.deleted_at          := old.deleted_at;
  new.created_at          := old.created_at;
  -- 0234: deschiderea transmiterii spre REGES e o decizie a platformei, ca
  -- planul. Un org_admin care își pune cheile API NU-și poate deschide singur
  -- drumul către registrul oficial.
  new.reges_transmitere_permisa := old.reges_transmitere_permisa;

  if v_activare then
    new.status       := 'active';
    new.activated_at := coalesce(new.activated_at, now());
  else
    new.status       := old.status;
    new.activated_at := old.activated_at;
  end if;

  return new;
end;
$$;

comment on function internal.guard_organizations() is
  'Gardă BEFORE INSERT/UPDATE pe organizations: coloanele platformei (inclusiv reges_transmitere_permisa, 0234) se readuc la valoarea veche pentru sesiunile non-platformă; singura excepție este tranziția pending → active făcută de org_admin-ul firmei (0186, asistentul /bun-venit).';

commit;
