-- tests/rls/proba-reges-transmitere.sql
--
-- TRANSMITEREA SPRE REGES O DESCHIDE DOAR PLATFORMA (0234).
--
-- ── CE VERIFICĂ ─────────────────────────────────────────────────────────────
-- (1) o firmă nouă pornește cu `reges_transmitere_permisa = false`;
-- (2) `org_admin`-ul firmei NU și-o poate deschide singur: garda readuce
--     valoarea veche, tăcut, iar restul UPDATE-ului trece (`legal_name`)
--                                                              [POZITIVĂ];
-- (3) o sesiune de serviciu (cum scrie Super-Admin prin service_role) o
--     deschide;
-- (4) și, deschisă, org_admin-ul nu o poate nici închide, nici redeschide —
--     decizia rămâne a platformei în ambele sensuri.
--
-- Rulare, pe bancul local (NICIODATĂ pe cloud):
--   bash .claude/skills/administrativo/scripts/banc-migrare.sh
\set ON_ERROR_STOP on
\pset pager off

do $$
declare
  v_sufix   text := left(replace(gen_random_uuid()::text, '-', ''), 8);
  v_org     uuid := gen_random_uuid();
  v_u_adm   uuid := gen_random_uuid();
  v_permisa boolean;
  v_nume    text;
  v_esecuri int := 0;
begin
  raise notice '';
  raise notice '  PROBA „TRANSMITEREA REGES SE DESCHIDE DIN PLATFORMĂ" (0234)';
  raise notice '  ─────────────────────────────────────────────────────────';

  insert into public.organizations (id, slug, name, cui, status, plan, seats_limit) values
    (v_org, 'proba-reges-' || v_sufix, 'Proba Reges SRL',
     'RO' || (88000000 + (random() * 900000)::int)::text, 'active', 'trial', 10);

  insert into auth.users (id, email, email_confirmed_at) values
    (v_u_adm, 'reges-adm-' || v_sufix || '@proba.test', now());
  insert into public.organization_members (organization_id, user_id, role) values
    (v_org, v_u_adm, 'org_admin');

  -- (1) implicit închisă
  select reges_transmitere_permisa into v_permisa from public.organizations where id = v_org;
  if v_permisa = false then
    raise notice '  ✓ (1) firma nouă pornește cu transmiterea închisă';
  else
    v_esecuri := v_esecuri + 1;
    raise warning '  ✗ (1) firma nouă pornește cu transmiterea %', v_permisa;
  end if;

  -- (2) org_admin încearcă să și-o deschidă, pe același UPDATE cu o schimbare legitimă
  perform set_config('request.jwt.claim.sub', v_u_adm::text, true);
  set local role authenticated;
  begin
    update public.organizations
       set reges_transmitere_permisa = true,
           legal_name = 'Proba Reges S.R.L.'
     where id = v_org;
    reset role;
  exception when others then
    reset role;
    v_esecuri := v_esecuri + 1;
    raise warning '  ✗ (2) UPDATE-ul administratorului a picat: % (%)', sqlerrm, sqlstate;
  end;
  select reges_transmitere_permisa, legal_name into v_permisa, v_nume
    from public.organizations where id = v_org;
  if v_permisa = false and v_nume = 'Proba Reges S.R.L.' then
    raise notice '  ✓ (2) org_admin nu-și deschide transmiterea, dar restul UPDATE-ului trece';
  else
    v_esecuri := v_esecuri + 1;
    raise warning '  ✗ (2) transmitere=% legal_name=%', v_permisa, v_nume;
  end if;

  -- (3) platforma (sesiune de serviciu) o deschide
  update public.organizations set reges_transmitere_permisa = true where id = v_org;
  select reges_transmitere_permisa into v_permisa from public.organizations where id = v_org;
  if v_permisa = true then
    raise notice '  ✓ (3) platforma deschide transmiterea';
  else
    v_esecuri := v_esecuri + 1;
    raise warning '  ✗ (3) platforma n-a putut deschide transmiterea';
  end if;

  -- (4) org_admin nu o poate nici închide
  perform set_config('request.jwt.claim.sub', v_u_adm::text, true);
  set local role authenticated;
  begin
    update public.organizations set reges_transmitere_permisa = false where id = v_org;
    reset role;
  exception when others then
    reset role;
  end;
  select reges_transmitere_permisa into v_permisa from public.organizations where id = v_org;
  if v_permisa = true then
    raise notice '  ✓ (4) org_admin nu schimbă decizia platformei nici în sens invers';
  else
    v_esecuri := v_esecuri + 1;
    raise warning '  ✗ (4) org_admin a închis transmiterea deschisă de platformă';
  end if;

  if v_esecuri > 0 then
    raise exception 'proba-reges-transmitere: % verificări picate', v_esecuri;
  end if;
  raise notice '  TOT VERDE';
end $$;
