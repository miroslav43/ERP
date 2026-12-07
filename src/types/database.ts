// GENERAT AUTOMAT — nu edita manual.
//
// Regenerare: `scripts/altoieste-tipuri.py` peste ieșirea lui
// `supabase gen types typescript --db-url <bancul local>`. Bancul se ridică cu
// `banc-migrare.sh --pastreaza`, deci tipurile ies din MIGRĂRILE din repo, nu
// din starea cloud-ului — care poate avea drift.
//
// Argumentele SQL cu `default null` primesc înapoi `| null`: generatorul le
// tipează doar `?: T` (omisibil), dar apelanții existenți trimit explicit
// `null`, nu omit cheia. Lista se citește din catalog, nu din memorie. Fără patch,
// regenerarea rupe fișierele care apelează aceste RPC-uri fără nicio schimbare
// reală de schemă. Patch-ul e mecanic, aplicat de script.
//
// Coloanele de `returns table` care pot fi NULL primesc tot `| null`, din lista
// `LARGIRI_RETURNS` a scriptului: acolo catalogul nu poate spune nullabilitatea,
// iar generatorul le tipează pe toate `T`.
//
// Generatorul CLI poate adăuga și schema `graphql_public`; e eliminată tot
// acolo, pentru că `src/lib/supabase/server.ts` tipează clientul strict pe
// `public`.

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      alert_notifications: {
        Row: {
          alert_id: string
          canal: string
          created_at: string
          deleted_at: string | null
          destinatar_cheie: string | null
          email_log_id: string | null
          eroare: string | null
          id: string
          notification_id: string | null
          organization_id: string
          recipient_employee_id: string | null
          recipient_user_id: string | null
          sent_at: string | null
          status: string
          updated_at: string
        }
        Insert: {
          alert_id: string
          canal: string
          created_at?: string
          deleted_at?: string | null
          destinatar_cheie?: string | null
          email_log_id?: string | null
          eroare?: string | null
          id?: string
          notification_id?: string | null
          organization_id: string
          recipient_employee_id?: string | null
          recipient_user_id?: string | null
          sent_at?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          alert_id?: string
          canal?: string
          created_at?: string
          deleted_at?: string | null
          destinatar_cheie?: string | null
          email_log_id?: string | null
          eroare?: string | null
          id?: string
          notification_id?: string | null
          organization_id?: string
          recipient_employee_id?: string | null
          recipient_user_id?: string | null
          sent_at?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "alert_notifications_alert_id_fkey"
            columns: ["alert_id"]
            isOneToOne: false
            referencedRelation: "compliance_alerts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "alert_notifications_email_log_id_fkey"
            columns: ["email_log_id"]
            isOneToOne: false
            referencedRelation: "email_log"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "alert_notifications_notification_id_fkey"
            columns: ["notification_id"]
            isOneToOne: false
            referencedRelation: "notifications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "alert_notifications_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "alert_notifications_recipient_employee_id_fkey"
            columns: ["recipient_employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "alert_notifications_recipient_user_id_fkey"
            columns: ["recipient_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      alert_rules: {
        Row: {
          alerteaza_la_depasire: boolean
          created_at: string
          deleted_at: string | null
          entity_type: string
          id: string
          kind: string
          organization_id: string
          praguri_zile: number[]
          updated_at: string
          valabil_de_la: string
        }
        Insert: {
          alerteaza_la_depasire?: boolean
          created_at?: string
          deleted_at?: string | null
          entity_type?: string
          id?: string
          kind?: string
          organization_id: string
          praguri_zile?: number[]
          updated_at?: string
          valabil_de_la?: string
        }
        Update: {
          alerteaza_la_depasire?: boolean
          created_at?: string
          deleted_at?: string | null
          entity_type?: string
          id?: string
          kind?: string
          organization_id?: string
          praguri_zile?: number[]
          updated_at?: string
          valabil_de_la?: string
        }
        Relationships: [
          {
            foreignKeyName: "alert_rules_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      announcement_reads: {
        Row: {
          announcement_id: string
          citit_la: string
          created_at: string
          employee_id: string
          id: string
          organization_id: string
          user_id: string
        }
        Insert: {
          announcement_id: string
          citit_la?: string
          created_at?: string
          employee_id: string
          id?: string
          organization_id: string
          user_id: string
        }
        Update: {
          announcement_id?: string
          citit_la?: string
          created_at?: string
          employee_id?: string
          id?: string
          organization_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "announcement_reads_announcement_id_fkey"
            columns: ["announcement_id"]
            isOneToOne: false
            referencedRelation: "announcements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "announcement_reads_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "announcement_reads_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      announcements: {
        Row: {
          continut: string
          created_at: string
          created_by: string | null
          deleted_at: string | null
          expira_la: string | null
          fixat: boolean
          id: string
          organization_id: string
          publicat_la: string | null
          titlu: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          continut: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          expira_la?: string | null
          fixat?: boolean
          id?: string
          organization_id: string
          publicat_la?: string | null
          titlu: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          continut?: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          expira_la?: string | null
          fixat?: boolean
          id?: string
          organization_id?: string
          publicat_la?: string | null
          titlu?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "announcements_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      approval_flows: {
        Row: {
          activ: boolean
          created_at: string
          deleted_at: string | null
          denumire: string
          entity_type: string
          id: string
          organization_id: string
          updated_at: string
          valabil_de_la: string
        }
        Insert: {
          activ?: boolean
          created_at?: string
          deleted_at?: string | null
          denumire: string
          entity_type: string
          id?: string
          organization_id: string
          updated_at?: string
          valabil_de_la?: string
        }
        Update: {
          activ?: boolean
          created_at?: string
          deleted_at?: string | null
          denumire?: string
          entity_type?: string
          id?: string
          organization_id?: string
          updated_at?: string
          valabil_de_la?: string
        }
        Relationships: [
          {
            foreignKeyName: "approval_flows_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      approval_steps: {
        Row: {
          approver_user_id: string | null
          created_at: string
          deleted_at: string | null
          flow_id: string
          id: string
          optional: boolean
          ordine: number
          organization_id: string
          permission_key: string | null
          rol: Database["public"]["Enums"]["app_role"] | null
          sla_ore: number | null
          tip: Database["public"]["Enums"]["approval_step_kind"]
          updated_at: string
        }
        Insert: {
          approver_user_id?: string | null
          created_at?: string
          deleted_at?: string | null
          flow_id: string
          id?: string
          optional?: boolean
          ordine: number
          organization_id: string
          permission_key?: string | null
          rol?: Database["public"]["Enums"]["app_role"] | null
          sla_ore?: number | null
          tip: Database["public"]["Enums"]["approval_step_kind"]
          updated_at?: string
        }
        Update: {
          approver_user_id?: string | null
          created_at?: string
          deleted_at?: string | null
          flow_id?: string
          id?: string
          optional?: boolean
          ordine?: number
          organization_id?: string
          permission_key?: string | null
          rol?: Database["public"]["Enums"]["app_role"] | null
          sla_ore?: number | null
          tip?: Database["public"]["Enums"]["approval_step_kind"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "approval_steps_flow_id_fkey"
            columns: ["flow_id"]
            isOneToOne: false
            referencedRelation: "approval_flows"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "approval_steps_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      approval_tasks: {
        Row: {
          approver_employee_id: string | null
          approver_user_id: string | null
          comentariu: string | null
          created_at: string
          decis_la: string | null
          delegat_catre: string | null
          deleted_at: string | null
          entity_id: string
          entity_type: string
          flow_id: string
          id: string
          ordine: number
          organization_id: string
          status: Database["public"]["Enums"]["approval_task_status"]
          step_id: string
          termen_la: string | null
          updated_at: string
        }
        Insert: {
          approver_employee_id?: string | null
          approver_user_id?: string | null
          comentariu?: string | null
          created_at?: string
          decis_la?: string | null
          delegat_catre?: string | null
          deleted_at?: string | null
          entity_id: string
          entity_type: string
          flow_id: string
          id?: string
          ordine: number
          organization_id: string
          status?: Database["public"]["Enums"]["approval_task_status"]
          step_id: string
          termen_la?: string | null
          updated_at?: string
        }
        Update: {
          approver_employee_id?: string | null
          approver_user_id?: string | null
          comentariu?: string | null
          created_at?: string
          decis_la?: string | null
          delegat_catre?: string | null
          deleted_at?: string | null
          entity_id?: string
          entity_type?: string
          flow_id?: string
          id?: string
          ordine?: number
          organization_id?: string
          status?: Database["public"]["Enums"]["approval_task_status"]
          step_id?: string
          termen_la?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "approval_tasks_approver_employee_id_fkey"
            columns: ["approver_employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "approval_tasks_flow_id_fkey"
            columns: ["flow_id"]
            isOneToOne: false
            referencedRelation: "approval_flows"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "approval_tasks_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "approval_tasks_step_id_fkey"
            columns: ["step_id"]
            isOneToOne: false
            referencedRelation: "approval_steps"
            referencedColumns: ["id"]
          },
        ]
      }
      attendance_approval_batches: {
        Row: {
          aprobat_de: string | null
          aprobat_la: string
          created_at: string
          created_by: string | null
          deleted_at: string | null
          department_id: string | null
          id: string
          linii_aprobate: number
          manager_employee_id: string | null
          observatii: string | null
          organization_id: string
          period_id: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          aprobat_de?: string | null
          aprobat_la?: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          department_id?: string | null
          id?: string
          linii_aprobate?: number
          manager_employee_id?: string | null
          observatii?: string | null
          organization_id: string
          period_id: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          aprobat_de?: string | null
          aprobat_la?: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          department_id?: string | null
          id?: string
          linii_aprobate?: number
          manager_employee_id?: string | null
          observatii?: string | null
          organization_id?: string
          period_id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "attendance_approval_batches_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_approval_batches_manager_employee_id_fkey"
            columns: ["manager_employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_approval_batches_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_approval_batches_period_id_fkey"
            columns: ["period_id"]
            isOneToOne: false
            referencedRelation: "attendance_periods"
            referencedColumns: ["id"]
          },
        ]
      }
      attendance_entries: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          batch_id: string | null
          created_at: string
          created_by: string | null
          data: string
          deleted_at: string | null
          employee_id: string
          id: string
          leave_request_id: string | null
          motiv_respingere: string | null
          observatii: string | null
          ora_inceput: string | null
          ora_sfarsit: string | null
          ore_lucrate: number
          ore_noapte: number
          ore_suplimentare: number
          organization_id: string
          period_id: string
          punct_lucru_declarat_id: string | null
          punct_lucru_id: string | null
          respins_de: string | null
          respins_la: string | null
          sursa: Database["public"]["Enums"]["attendance_entry_source"]
          tip_prezenta:
            | Database["public"]["Enums"]["attendance_presence_kind"]
            | null
          tip_zi: Database["public"]["Enums"]["attendance_day_type"]
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          batch_id?: string | null
          created_at?: string
          created_by?: string | null
          data: string
          deleted_at?: string | null
          employee_id: string
          id?: string
          leave_request_id?: string | null
          motiv_respingere?: string | null
          observatii?: string | null
          ora_inceput?: string | null
          ora_sfarsit?: string | null
          ore_lucrate?: number
          ore_noapte?: number
          ore_suplimentare?: number
          organization_id: string
          period_id: string
          punct_lucru_declarat_id?: string | null
          punct_lucru_id?: string | null
          respins_de?: string | null
          respins_la?: string | null
          sursa?: Database["public"]["Enums"]["attendance_entry_source"]
          tip_prezenta?:
            | Database["public"]["Enums"]["attendance_presence_kind"]
            | null
          tip_zi: Database["public"]["Enums"]["attendance_day_type"]
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          batch_id?: string | null
          created_at?: string
          created_by?: string | null
          data?: string
          deleted_at?: string | null
          employee_id?: string
          id?: string
          leave_request_id?: string | null
          motiv_respingere?: string | null
          observatii?: string | null
          ora_inceput?: string | null
          ora_sfarsit?: string | null
          ore_lucrate?: number
          ore_noapte?: number
          ore_suplimentare?: number
          organization_id?: string
          period_id?: string
          punct_lucru_declarat_id?: string | null
          punct_lucru_id?: string | null
          respins_de?: string | null
          respins_la?: string | null
          sursa?: Database["public"]["Enums"]["attendance_entry_source"]
          tip_prezenta?:
            | Database["public"]["Enums"]["attendance_presence_kind"]
            | null
          tip_zi?: Database["public"]["Enums"]["attendance_day_type"]
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "attendance_entries_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "attendance_approval_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_entries_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_entries_leave_request_id_fkey"
            columns: ["leave_request_id"]
            isOneToOne: false
            referencedRelation: "leave_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_entries_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_entries_period_id_fkey"
            columns: ["period_id"]
            isOneToOne: false
            referencedRelation: "attendance_periods"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_entries_punct_declarat_fk"
            columns: ["punct_lucru_declarat_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "puncte_lucru"
            referencedColumns: ["id", "organization_id"]
          },
          {
            foreignKeyName: "attendance_entries_punct_lucru_id_fkey"
            columns: ["punct_lucru_id"]
            isOneToOne: false
            referencedRelation: "puncte_lucru"
            referencedColumns: ["id"]
          },
        ]
      }
      attendance_periods: {
        Row: {
          an: number
          blocata_de: string | null
          blocata_la: string | null
          created_at: string
          created_by: string | null
          data_inceput: string
          data_sfarsit: string
          deleted_at: string | null
          id: string
          luna: number
          observatii: string | null
          organization_id: string
          status: Database["public"]["Enums"]["attendance_period_status"]
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          an: number
          blocata_de?: string | null
          blocata_la?: string | null
          created_at?: string
          created_by?: string | null
          data_inceput: string
          data_sfarsit: string
          deleted_at?: string | null
          id?: string
          luna: number
          observatii?: string | null
          organization_id: string
          status?: Database["public"]["Enums"]["attendance_period_status"]
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          an?: number
          blocata_de?: string | null
          blocata_la?: string | null
          created_at?: string
          created_by?: string | null
          data_inceput?: string
          data_sfarsit?: string
          deleted_at?: string | null
          id?: string
          luna?: number
          observatii?: string | null
          organization_id?: string
          status?: Database["public"]["Enums"]["attendance_period_status"]
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "attendance_periods_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      attendance_settings: {
        Row: {
          admite_ore_suplimentare: boolean
          created_at: string
          created_by: string | null
          deleted_at: string | null
          id: string
          lucreaza_noaptea: boolean
          lucreaza_sarbatori: boolean
          lucreaza_weekend: boolean
          mod_pontare_rapida: Database["public"]["Enums"]["mod_pontare_rapida"]
          noapte_sfarsit: string
          noapte_start: string
          observatii_juridice: string | null
          ore_maxime_saptamanale: number
          ore_pe_saptamana: number
          ore_pe_zi: number
          organization_id: string
          pauza_masa_inclusa_in_program: boolean
          pauza_masa_minute: number
          pauza_obligatorie_peste_ore: number
          perioada_referinta_luni: number
          prag_ore_noapte: number
          program_start: string | null
          repaus_saptamanal_minim_ore: number
          repaus_zilnic_minim_ore: number
          spor_noapte_procent: number
          spor_sarbatoare_procent: number
          spor_suplimentare_procent: number
          spor_weekend_procent: number
          termen_compensare_sarbatoare_zile: number
          termen_compensare_suplimentare_zile: number
          updated_at: string
          updated_by: string | null
          valabil_de_la: string
          verificare_pontare: Database["public"]["Enums"]["verificare_pontare"]
        }
        Insert: {
          admite_ore_suplimentare?: boolean
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          id?: string
          lucreaza_noaptea?: boolean
          lucreaza_sarbatori?: boolean
          lucreaza_weekend?: boolean
          mod_pontare_rapida?: Database["public"]["Enums"]["mod_pontare_rapida"]
          noapte_sfarsit: string
          noapte_start: string
          observatii_juridice?: string | null
          ore_maxime_saptamanale: number
          ore_pe_saptamana: number
          ore_pe_zi: number
          organization_id: string
          pauza_masa_inclusa_in_program: boolean
          pauza_masa_minute: number
          pauza_obligatorie_peste_ore: number
          perioada_referinta_luni: number
          prag_ore_noapte?: number
          program_start?: string | null
          repaus_saptamanal_minim_ore: number
          repaus_zilnic_minim_ore: number
          spor_noapte_procent?: number
          spor_sarbatoare_procent?: number
          spor_suplimentare_procent?: number
          spor_weekend_procent?: number
          termen_compensare_sarbatoare_zile: number
          termen_compensare_suplimentare_zile: number
          updated_at?: string
          updated_by?: string | null
          valabil_de_la: string
          verificare_pontare?: Database["public"]["Enums"]["verificare_pontare"]
        }
        Update: {
          admite_ore_suplimentare?: boolean
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          id?: string
          lucreaza_noaptea?: boolean
          lucreaza_sarbatori?: boolean
          lucreaza_weekend?: boolean
          mod_pontare_rapida?: Database["public"]["Enums"]["mod_pontare_rapida"]
          noapte_sfarsit?: string
          noapte_start?: string
          observatii_juridice?: string | null
          ore_maxime_saptamanale?: number
          ore_pe_saptamana?: number
          ore_pe_zi?: number
          organization_id?: string
          pauza_masa_inclusa_in_program?: boolean
          pauza_masa_minute?: number
          pauza_obligatorie_peste_ore?: number
          perioada_referinta_luni?: number
          prag_ore_noapte?: number
          program_start?: string | null
          repaus_saptamanal_minim_ore?: number
          repaus_zilnic_minim_ore?: number
          spor_noapte_procent?: number
          spor_sarbatoare_procent?: number
          spor_suplimentare_procent?: number
          spor_weekend_procent?: number
          termen_compensare_sarbatoare_zile?: number
          termen_compensare_suplimentare_zile?: number
          updated_at?: string
          updated_by?: string | null
          valabil_de_la?: string
          verificare_pontare?: Database["public"]["Enums"]["verificare_pontare"]
        }
        Relationships: [
          {
            foreignKeyName: "attendance_settings_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      attendance_week_submission_days: {
        Row: {
          created_at: string
          data: string
          id: string
          observatii: string | null
          ora_inceput: string | null
          ora_sfarsit: string | null
          ore_planificate: number
          organization_id: string
          submission_id: string
          tip_prezenta: Database["public"]["Enums"]["attendance_presence_kind"]
          updated_at: string
        }
        Insert: {
          created_at?: string
          data: string
          id?: string
          observatii?: string | null
          ora_inceput?: string | null
          ora_sfarsit?: string | null
          ore_planificate?: number
          organization_id: string
          submission_id: string
          tip_prezenta?: Database["public"]["Enums"]["attendance_presence_kind"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          data?: string
          id?: string
          observatii?: string | null
          ora_inceput?: string | null
          ora_sfarsit?: string | null
          ore_planificate?: number
          organization_id?: string
          submission_id?: string
          tip_prezenta?: Database["public"]["Enums"]["attendance_presence_kind"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "attendance_week_submission_days_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_week_submission_days_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "attendance_week_submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      attendance_week_submissions: {
        Row: {
          created_at: string
          created_by: string | null
          decis_de: string | null
          decis_la: string | null
          deleted_at: string | null
          employee_id: string
          id: string
          lucreaza_weekend: boolean
          motiv_respingere: string | null
          organization_id: string
          saptamana_start: string
          status: Database["public"]["Enums"]["attendance_week_status"]
          trimisa_la: string | null
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          decis_de?: string | null
          decis_la?: string | null
          deleted_at?: string | null
          employee_id: string
          id?: string
          lucreaza_weekend?: boolean
          motiv_respingere?: string | null
          organization_id: string
          saptamana_start: string
          status?: Database["public"]["Enums"]["attendance_week_status"]
          trimisa_la?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          decis_de?: string | null
          decis_la?: string | null
          deleted_at?: string | null
          employee_id?: string
          id?: string
          lucreaza_weekend?: boolean
          motiv_respingere?: string | null
          organization_id?: string
          saptamana_start?: string
          status?: Database["public"]["Enums"]["attendance_week_status"]
          trimisa_la?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "attendance_week_submissions_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_week_submissions_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_logs: {
        Row: {
          action: Database["public"]["Enums"]["audit_action"]
          actor_id: string | null
          after: Json | null
          before: Json | null
          created_at: string
          entity_id: string | null
          entity_type: string | null
          error_code: string | null
          id: string
          ip: unknown
          organization_id: string | null
          request_id: string | null
          status: Database["public"]["Enums"]["audit_status"]
          user_agent: string | null
        }
        Insert: {
          action: Database["public"]["Enums"]["audit_action"]
          actor_id?: string | null
          after?: Json | null
          before?: Json | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          error_code?: string | null
          id?: string
          ip?: unknown
          organization_id?: string | null
          request_id?: string | null
          status?: Database["public"]["Enums"]["audit_status"]
          user_agent?: string | null
        }
        Update: {
          action?: Database["public"]["Enums"]["audit_action"]
          actor_id?: string | null
          after?: Json | null
          before?: Json | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          error_code?: string | null
          id?: string
          ip?: unknown
          organization_id?: string | null
          request_id?: string | null
          status?: Database["public"]["Enums"]["audit_status"]
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "audit_logs_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      business_trip_legs: {
        Row: {
          business_trip_id: string
          created_at: string
          created_by: string | null
          deleted_at: string | null
          from_country_id: string
          id: string
          localitate_sosire: string | null
          mijloc_transport:
            | Database["public"]["Enums"]["business_trip_transport"]
            | null
          observatii: string | null
          ordine: number
          organization_id: string
          plecare_la: string
          sosire_la: string
          to_country_id: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          business_trip_id: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          from_country_id: string
          id?: string
          localitate_sosire?: string | null
          mijloc_transport?:
            | Database["public"]["Enums"]["business_trip_transport"]
            | null
          observatii?: string | null
          ordine: number
          organization_id: string
          plecare_la: string
          sosire_la: string
          to_country_id: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          business_trip_id?: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          from_country_id?: string
          id?: string
          localitate_sosire?: string | null
          mijloc_transport?:
            | Database["public"]["Enums"]["business_trip_transport"]
            | null
          observatii?: string | null
          ordine?: number
          organization_id?: string
          plecare_la?: string
          sosire_la?: string
          to_country_id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "business_trip_legs_business_trip_id_fkey"
            columns: ["business_trip_id"]
            isOneToOne: false
            referencedRelation: "business_trips"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_trip_legs_from_country_id_fkey"
            columns: ["from_country_id"]
            isOneToOne: false
            referencedRelation: "countries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_trip_legs_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_trip_legs_to_country_id_fkey"
            columns: ["to_country_id"]
            isOneToOne: false
            referencedRelation: "countries"
            referencedColumns: ["id"]
          },
        ]
      }
      business_trips: {
        Row: {
          approval_task_id: string | null
          avans_acordat: number
          country_id: string | null
          created_at: string
          created_by: string | null
          curs_diurna: number | null
          declaratie_detasare_numar: string | null
          deleted_at: string | null
          detasare_transnationala: boolean
          employee_id: string
          formular_a1_numar: string | null
          formular_a1_solicitat: boolean
          formular_a1_valabil_de_la: string | null
          formular_a1_valabil_pana: string | null
          id: string
          km_parcursi: number | null
          localitate: string | null
          mijloc_transport: Database["public"]["Enums"]["business_trip_transport"]
          moneda_avans: string | null
          moneda_salariu_minim: string | null
          numar_document: string | null
          observatii: string | null
          organization_id: string
          plecare_efectiva_la: string | null
          plecare_la: string
          salariu_minim_stat_gazda: number | null
          scop: string
          sosire_efectiva_la: string | null
          sosire_la: string
          stat_gazda_country_id: string | null
          status: Database["public"]["Enums"]["business_trip_status"]
          updated_at: string
          updated_by: string | null
          vehicle_id: string | null
        }
        Insert: {
          approval_task_id?: string | null
          avans_acordat?: number
          country_id?: string | null
          created_at?: string
          created_by?: string | null
          curs_diurna?: number | null
          declaratie_detasare_numar?: string | null
          deleted_at?: string | null
          detasare_transnationala?: boolean
          employee_id: string
          formular_a1_numar?: string | null
          formular_a1_solicitat?: boolean
          formular_a1_valabil_de_la?: string | null
          formular_a1_valabil_pana?: string | null
          id?: string
          km_parcursi?: number | null
          localitate?: string | null
          mijloc_transport: Database["public"]["Enums"]["business_trip_transport"]
          moneda_avans?: string | null
          moneda_salariu_minim?: string | null
          numar_document?: string | null
          observatii?: string | null
          organization_id: string
          plecare_efectiva_la?: string | null
          plecare_la: string
          salariu_minim_stat_gazda?: number | null
          scop: string
          sosire_efectiva_la?: string | null
          sosire_la: string
          stat_gazda_country_id?: string | null
          status?: Database["public"]["Enums"]["business_trip_status"]
          updated_at?: string
          updated_by?: string | null
          vehicle_id?: string | null
        }
        Update: {
          approval_task_id?: string | null
          avans_acordat?: number
          country_id?: string | null
          created_at?: string
          created_by?: string | null
          curs_diurna?: number | null
          declaratie_detasare_numar?: string | null
          deleted_at?: string | null
          detasare_transnationala?: boolean
          employee_id?: string
          formular_a1_numar?: string | null
          formular_a1_solicitat?: boolean
          formular_a1_valabil_de_la?: string | null
          formular_a1_valabil_pana?: string | null
          id?: string
          km_parcursi?: number | null
          localitate?: string | null
          mijloc_transport?: Database["public"]["Enums"]["business_trip_transport"]
          moneda_avans?: string | null
          moneda_salariu_minim?: string | null
          numar_document?: string | null
          observatii?: string | null
          organization_id?: string
          plecare_efectiva_la?: string | null
          plecare_la?: string
          salariu_minim_stat_gazda?: number | null
          scop?: string
          sosire_efectiva_la?: string | null
          sosire_la?: string
          stat_gazda_country_id?: string | null
          status?: Database["public"]["Enums"]["business_trip_status"]
          updated_at?: string
          updated_by?: string | null
          vehicle_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "business_trips_approval_task_fk"
            columns: ["approval_task_id"]
            isOneToOne: false
            referencedRelation: "approval_tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_trips_country_id_fkey"
            columns: ["country_id"]
            isOneToOne: false
            referencedRelation: "countries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_trips_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_trips_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_trips_stat_gazda_country_id_fkey"
            columns: ["stat_gazda_country_id"]
            isOneToOne: false
            referencedRelation: "countries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_trips_vehicle_fk"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      checklist_completion_records: {
        Row: {
          ciclu: number
          continut: Json
          continut_checksum: string
          created_at: string
          created_by: string | null
          employee_id: string
          finalizat_de: string | null
          finalizata_la: string
          id: string
          instance_id: string
          organization_id: string
          pasi_bifati: number
          pasi_obligatorii: number
          tip: Database["public"]["Enums"]["checklist_tip"]
          total_pasi: number
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          ciclu: number
          continut: Json
          continut_checksum: string
          created_at?: string
          created_by?: string | null
          employee_id: string
          finalizat_de?: string | null
          finalizata_la: string
          id?: string
          instance_id: string
          organization_id: string
          pasi_bifati: number
          pasi_obligatorii: number
          tip: Database["public"]["Enums"]["checklist_tip"]
          total_pasi: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          ciclu?: number
          continut?: Json
          continut_checksum?: string
          created_at?: string
          created_by?: string | null
          employee_id?: string
          finalizat_de?: string | null
          finalizata_la?: string
          id?: string
          instance_id?: string
          organization_id?: string
          pasi_bifati?: number
          pasi_obligatorii?: number
          tip?: Database["public"]["Enums"]["checklist_tip"]
          total_pasi?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "checklist_completion_records_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "checklist_completion_records_instance_id_fkey"
            columns: ["instance_id"]
            isOneToOne: true
            referencedRelation: "checklist_instances"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "checklist_completion_records_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      checklist_instance_items: {
        Row: {
          bifat_automat: boolean
          bifat_de: string | null
          bifat_la: string | null
          created_at: string
          created_by: string | null
          curs_id: string | null
          deleted_at: string | null
          descriere: string | null
          dovada: string | null
          dovada_document_id: string | null
          dovada_fisier_marime_bytes: number | null
          dovada_fisier_mime: string | null
          dovada_fisier_nume: string | null
          dovada_fisier_path: string | null
          employee_id: string
          etapa_id: string | null
          etapa_ordine: number | null
          etapa_termen: string | null
          etapa_titlu: string | null
          fel: Database["public"]["Enums"]["checklist_fel_pas"] | null
          id: string
          instance_id: string
          material_id: string | null
          obligatoriu: boolean
          observatii: string | null
          ordine: number
          organization_id: string
          responsabil_employee_id: string | null
          responsabil_rol: Database["public"]["Enums"]["app_role"] | null
          responsabil_tip: Database["public"]["Enums"]["checklist_responsabil_tip"]
          status: Database["public"]["Enums"]["checklist_item_status"]
          template_item_id: string | null
          termen: string | null
          tip_dovada: Database["public"]["Enums"]["checklist_tip_dovada"]
          titlu: string
          updated_at: string
          updated_by: string | null
          verificare_automata:
            | Database["public"]["Enums"]["checklist_verificare"]
            | null
        }
        Insert: {
          bifat_automat?: boolean
          bifat_de?: string | null
          bifat_la?: string | null
          created_at?: string
          created_by?: string | null
          curs_id?: string | null
          deleted_at?: string | null
          descriere?: string | null
          dovada?: string | null
          dovada_document_id?: string | null
          dovada_fisier_marime_bytes?: number | null
          dovada_fisier_mime?: string | null
          dovada_fisier_nume?: string | null
          dovada_fisier_path?: string | null
          employee_id: string
          etapa_id?: string | null
          etapa_ordine?: number | null
          etapa_termen?: string | null
          etapa_titlu?: string | null
          fel?: Database["public"]["Enums"]["checklist_fel_pas"] | null
          id?: string
          instance_id: string
          material_id?: string | null
          obligatoriu: boolean
          observatii?: string | null
          ordine: number
          organization_id: string
          responsabil_employee_id?: string | null
          responsabil_rol?: Database["public"]["Enums"]["app_role"] | null
          responsabil_tip: Database["public"]["Enums"]["checklist_responsabil_tip"]
          status?: Database["public"]["Enums"]["checklist_item_status"]
          template_item_id?: string | null
          termen?: string | null
          tip_dovada: Database["public"]["Enums"]["checklist_tip_dovada"]
          titlu: string
          updated_at?: string
          updated_by?: string | null
          verificare_automata?:
            | Database["public"]["Enums"]["checklist_verificare"]
            | null
        }
        Update: {
          bifat_automat?: boolean
          bifat_de?: string | null
          bifat_la?: string | null
          created_at?: string
          created_by?: string | null
          curs_id?: string | null
          deleted_at?: string | null
          descriere?: string | null
          dovada?: string | null
          dovada_document_id?: string | null
          dovada_fisier_marime_bytes?: number | null
          dovada_fisier_mime?: string | null
          dovada_fisier_nume?: string | null
          dovada_fisier_path?: string | null
          employee_id?: string
          etapa_id?: string | null
          etapa_ordine?: number | null
          etapa_termen?: string | null
          etapa_titlu?: string | null
          fel?: Database["public"]["Enums"]["checklist_fel_pas"] | null
          id?: string
          instance_id?: string
          material_id?: string | null
          obligatoriu?: boolean
          observatii?: string | null
          ordine?: number
          organization_id?: string
          responsabil_employee_id?: string | null
          responsabil_rol?: Database["public"]["Enums"]["app_role"] | null
          responsabil_tip?: Database["public"]["Enums"]["checklist_responsabil_tip"]
          status?: Database["public"]["Enums"]["checklist_item_status"]
          template_item_id?: string | null
          termen?: string | null
          tip_dovada?: Database["public"]["Enums"]["checklist_tip_dovada"]
          titlu?: string
          updated_at?: string
          updated_by?: string | null
          verificare_automata?:
            | Database["public"]["Enums"]["checklist_verificare"]
            | null
        }
        Relationships: [
          {
            foreignKeyName: "checklist_instance_items_curs_fk"
            columns: ["curs_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id", "organization_id"]
          },
          {
            foreignKeyName: "checklist_instance_items_dovada_document_id_fkey"
            columns: ["dovada_document_id"]
            isOneToOne: false
            referencedRelation: "employee_documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "checklist_instance_items_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "checklist_instance_items_instance_fk"
            columns: ["instance_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "checklist_instances"
            referencedColumns: ["id", "organization_id"]
          },
          {
            foreignKeyName: "checklist_instance_items_material_fk"
            columns: ["material_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "course_materials"
            referencedColumns: ["id", "organization_id"]
          },
          {
            foreignKeyName: "checklist_instance_items_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "checklist_instance_items_responsabil_employee_id_fkey"
            columns: ["responsabil_employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "checklist_instance_items_template_item_id_fkey"
            columns: ["template_item_id"]
            isOneToOne: false
            referencedRelation: "checklist_template_items"
            referencedColumns: ["id"]
          },
        ]
      }
      checklist_instances: {
        Row: {
          anulata_la: string | null
          ciclu: number
          created_at: string
          created_by: string | null
          data_referinta: string
          deleted_at: string | null
          employee_id: string
          finalizata_de: string | null
          finalizata_la: string | null
          id: string
          motiv_anulare: string | null
          observatii: string | null
          organization_id: string
          status: Database["public"]["Enums"]["checklist_instanta_status"]
          template_id: string
          tip: Database["public"]["Enums"]["checklist_tip"]
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          anulata_la?: string | null
          ciclu?: number
          created_at?: string
          created_by?: string | null
          data_referinta: string
          deleted_at?: string | null
          employee_id: string
          finalizata_de?: string | null
          finalizata_la?: string | null
          id?: string
          motiv_anulare?: string | null
          observatii?: string | null
          organization_id: string
          status?: Database["public"]["Enums"]["checklist_instanta_status"]
          template_id: string
          tip: Database["public"]["Enums"]["checklist_tip"]
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          anulata_la?: string | null
          ciclu?: number
          created_at?: string
          created_by?: string | null
          data_referinta?: string
          deleted_at?: string | null
          employee_id?: string
          finalizata_de?: string | null
          finalizata_la?: string | null
          id?: string
          motiv_anulare?: string | null
          observatii?: string | null
          organization_id?: string
          status?: Database["public"]["Enums"]["checklist_instanta_status"]
          template_id?: string
          tip?: Database["public"]["Enums"]["checklist_tip"]
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "checklist_instances_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "checklist_instances_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "checklist_instances_template_fk"
            columns: ["template_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "checklist_templates"
            referencedColumns: ["id", "organization_id"]
          },
        ]
      }
      checklist_material_reads: {
        Row: {
          citit_la: string
          created_at: string
          created_by: string | null
          employee_id: string
          id: string
          instance_item_id: string
          material_id: string
          organization_id: string
        }
        Insert: {
          citit_la?: string
          created_at?: string
          created_by?: string | null
          employee_id: string
          id?: string
          instance_item_id: string
          material_id: string
          organization_id: string
        }
        Update: {
          citit_la?: string
          created_at?: string
          created_by?: string | null
          employee_id?: string
          id?: string
          instance_item_id?: string
          material_id?: string
          organization_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "checklist_material_reads_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "checklist_material_reads_item_fk"
            columns: ["instance_item_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "checklist_instance_items"
            referencedColumns: ["id", "organization_id"]
          },
          {
            foreignKeyName: "checklist_material_reads_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      checklist_template_items: {
        Row: {
          created_at: string
          created_by: string | null
          curs_id: string | null
          deleted_at: string | null
          descriere: string | null
          etapa_id: string | null
          fel: Database["public"]["Enums"]["checklist_fel_pas"] | null
          id: string
          material_id: string | null
          obligatoriu: boolean
          ordine: number
          organization_id: string
          responsabil_employee_id: string | null
          responsabil_rol: Database["public"]["Enums"]["app_role"] | null
          responsabil_tip: Database["public"]["Enums"]["checklist_responsabil_tip"]
          template_id: string
          termen_zile_relativ: number
          tip_dovada: Database["public"]["Enums"]["checklist_tip_dovada"]
          titlu: string
          updated_at: string
          updated_by: string | null
          verificare_automata:
            | Database["public"]["Enums"]["checklist_verificare"]
            | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          curs_id?: string | null
          deleted_at?: string | null
          descriere?: string | null
          etapa_id?: string | null
          fel?: Database["public"]["Enums"]["checklist_fel_pas"] | null
          id?: string
          material_id?: string | null
          obligatoriu?: boolean
          ordine: number
          organization_id: string
          responsabil_employee_id?: string | null
          responsabil_rol?: Database["public"]["Enums"]["app_role"] | null
          responsabil_tip?: Database["public"]["Enums"]["checklist_responsabil_tip"]
          template_id: string
          termen_zile_relativ?: number
          tip_dovada?: Database["public"]["Enums"]["checklist_tip_dovada"]
          titlu: string
          updated_at?: string
          updated_by?: string | null
          verificare_automata?:
            | Database["public"]["Enums"]["checklist_verificare"]
            | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          curs_id?: string | null
          deleted_at?: string | null
          descriere?: string | null
          etapa_id?: string | null
          fel?: Database["public"]["Enums"]["checklist_fel_pas"] | null
          id?: string
          material_id?: string | null
          obligatoriu?: boolean
          ordine?: number
          organization_id?: string
          responsabil_employee_id?: string | null
          responsabil_rol?: Database["public"]["Enums"]["app_role"] | null
          responsabil_tip?: Database["public"]["Enums"]["checklist_responsabil_tip"]
          template_id?: string
          termen_zile_relativ?: number
          tip_dovada?: Database["public"]["Enums"]["checklist_tip_dovada"]
          titlu?: string
          updated_at?: string
          updated_by?: string | null
          verificare_automata?:
            | Database["public"]["Enums"]["checklist_verificare"]
            | null
        }
        Relationships: [
          {
            foreignKeyName: "checklist_template_items_curs_fk"
            columns: ["curs_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id", "organization_id"]
          },
          {
            foreignKeyName: "checklist_template_items_etapa_fk"
            columns: ["etapa_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "checklist_template_stages"
            referencedColumns: ["id", "organization_id"]
          },
          {
            foreignKeyName: "checklist_template_items_material_fk"
            columns: ["material_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "course_materials"
            referencedColumns: ["id", "organization_id"]
          },
          {
            foreignKeyName: "checklist_template_items_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "checklist_template_items_responsabil_employee_id_fkey"
            columns: ["responsabil_employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "checklist_template_items_template_fk"
            columns: ["template_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "checklist_templates"
            referencedColumns: ["id", "organization_id"]
          },
        ]
      }
      checklist_template_stages: {
        Row: {
          created_at: string
          created_by: string | null
          deleted_at: string | null
          descriere: string | null
          id: string
          ordine: number
          organization_id: string
          template_id: string
          termen_zile_relativ: number
          titlu: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          descriere?: string | null
          id?: string
          ordine: number
          organization_id: string
          template_id: string
          termen_zile_relativ?: number
          titlu: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          descriere?: string | null
          id?: string
          ordine?: number
          organization_id?: string
          template_id?: string
          termen_zile_relativ?: number
          titlu?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "checklist_template_stages_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "checklist_template_stages_template_fk"
            columns: ["template_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "checklist_templates"
            referencedColumns: ["id", "organization_id"]
          },
        ]
      }
      checklist_templates: {
        Row: {
          activ: boolean
          cod_cor: string | null
          created_at: string
          created_by: string | null
          deleted_at: string | null
          denumire: string
          department_id: string | null
          descriere: string | null
          id: string
          job_position_id: string | null
          organization_id: string
          tip: Database["public"]["Enums"]["checklist_tip"]
          updated_at: string
          updated_by: string | null
          valabil_de_la: string
          valabil_pana_la: string | null
        }
        Insert: {
          activ?: boolean
          cod_cor?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire: string
          department_id?: string | null
          descriere?: string | null
          id?: string
          job_position_id?: string | null
          organization_id: string
          tip: Database["public"]["Enums"]["checklist_tip"]
          updated_at?: string
          updated_by?: string | null
          valabil_de_la?: string
          valabil_pana_la?: string | null
        }
        Update: {
          activ?: boolean
          cod_cor?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire?: string
          department_id?: string | null
          descriere?: string | null
          id?: string
          job_position_id?: string | null
          organization_id?: string
          tip?: Database["public"]["Enums"]["checklist_tip"]
          updated_at?: string
          updated_by?: string | null
          valabil_de_la?: string
          valabil_pana_la?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "checklist_templates_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "checklist_templates_job_position_id_fkey"
            columns: ["job_position_id"]
            isOneToOne: false
            referencedRelation: "job_positions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "checklist_templates_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      compliance_alerts: {
        Row: {
          acknowledged_at: string | null
          acknowledged_by: string | null
          created_at: string
          deleted_at: string | null
          due_date: string
          expirable_id: string
          id: string
          nota: string | null
          organization_id: string
          prag_zile: number
          resolved_at: string | null
          resolved_by: string | null
          status: string
          updated_at: string
        }
        Insert: {
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          created_at?: string
          deleted_at?: string | null
          due_date: string
          expirable_id: string
          id?: string
          nota?: string | null
          organization_id: string
          prag_zile: number
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          created_at?: string
          deleted_at?: string | null
          due_date?: string
          expirable_id?: string
          id?: string
          nota?: string | null
          organization_id?: string
          prag_zile?: number
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "compliance_alerts_acknowledged_by_fkey"
            columns: ["acknowledged_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_alerts_expirable_id_fkey"
            columns: ["expirable_id"]
            isOneToOne: false
            referencedRelation: "expirables"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_alerts_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_alerts_resolved_by_fkey"
            columns: ["resolved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_suspendari: {
        Row: {
          contract_id: string
          created_at: string
          created_by: string | null
          data_inceput: string
          data_sfarsit: string | null
          deleted_at: string | null
          employee_id: string
          explicatie: string | null
          id: string
          organization_id: string
          reges_actiune_id: string | null
          stare: Database["public"]["Enums"]["reges_stare_suspendare"]
          sursa: Database["public"]["Enums"]["reges_sursa_suspendare"]
          temei_legal: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          contract_id: string
          created_at?: string
          created_by?: string | null
          data_inceput: string
          data_sfarsit?: string | null
          deleted_at?: string | null
          employee_id: string
          explicatie?: string | null
          id?: string
          organization_id: string
          reges_actiune_id?: string | null
          stare?: Database["public"]["Enums"]["reges_stare_suspendare"]
          sursa?: Database["public"]["Enums"]["reges_sursa_suspendare"]
          temei_legal: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          contract_id?: string
          created_at?: string
          created_by?: string | null
          data_inceput?: string
          data_sfarsit?: string | null
          deleted_at?: string | null
          employee_id?: string
          explicatie?: string | null
          id?: string
          organization_id?: string
          reges_actiune_id?: string | null
          stare?: Database["public"]["Enums"]["reges_stare_suspendare"]
          sursa?: Database["public"]["Enums"]["reges_sursa_suspendare"]
          temei_legal?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contract_suspendari_contract_fk"
            columns: ["contract_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "employment_contracts"
            referencedColumns: ["id", "organization_id"]
          },
          {
            foreignKeyName: "contract_suspendari_employee_fk"
            columns: ["employee_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id", "organization_id"]
          },
          {
            foreignKeyName: "contract_suspendari_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      countries: {
        Row: {
          cod_alpha2: string
          cod_alpha3: string
          created_at: string
          created_by: string | null
          deleted_at: string | null
          denumire: string
          denumire_oficiala: string | null
          este_see: boolean
          este_ue: boolean
          id: string
          moneda: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          cod_alpha2: string
          cod_alpha3: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire: string
          denumire_oficiala?: string | null
          este_see?: boolean
          este_ue?: boolean
          id?: string
          moneda: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          cod_alpha2?: string
          cod_alpha3?: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire?: string
          denumire_oficiala?: string | null
          este_see?: boolean
          este_ue?: boolean
          id?: string
          moneda?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      course_answer_keys: {
        Row: {
          chei: Json
          created_at: string
          created_by: string | null
          id: string
          organization_id: string
          updated_at: string
          updated_by: string | null
          version_id: string
        }
        Insert: {
          chei: Json
          created_at?: string
          created_by?: string | null
          id?: string
          organization_id: string
          updated_at?: string
          updated_by?: string | null
          version_id: string
        }
        Update: {
          chei?: Json
          created_at?: string
          created_by?: string | null
          id?: string
          organization_id?: string
          updated_at?: string
          updated_by?: string | null
          version_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_answer_keys_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "course_answer_keys_version_id_organization_id_fkey"
            columns: ["version_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "course_material_versions"
            referencedColumns: ["id", "organization_id"]
          },
        ]
      }
      course_assignment_rules: {
        Row: {
          activ: boolean
          cod_cor: string | null
          course_id: string
          created_at: string
          created_by: string | null
          criteriu: Database["public"]["Enums"]["curs_criteriu"]
          decalaj_zile: number
          deleted_at: string | null
          department_id: string | null
          employee_id: string | null
          id: string
          job_position_id: string | null
          organization_id: string
          rol: Database["public"]["Enums"]["app_role"] | null
          termen_zile: number | null
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          activ?: boolean
          cod_cor?: string | null
          course_id: string
          created_at?: string
          created_by?: string | null
          criteriu: Database["public"]["Enums"]["curs_criteriu"]
          decalaj_zile?: number
          deleted_at?: string | null
          department_id?: string | null
          employee_id?: string | null
          id?: string
          job_position_id?: string | null
          organization_id: string
          rol?: Database["public"]["Enums"]["app_role"] | null
          termen_zile?: number | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          activ?: boolean
          cod_cor?: string | null
          course_id?: string
          created_at?: string
          created_by?: string | null
          criteriu?: Database["public"]["Enums"]["curs_criteriu"]
          decalaj_zile?: number
          deleted_at?: string | null
          department_id?: string | null
          employee_id?: string | null
          id?: string
          job_position_id?: string | null
          organization_id?: string
          rol?: Database["public"]["Enums"]["app_role"] | null
          termen_zile?: number | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "course_assignment_rules_course_id_organization_id_fkey"
            columns: ["course_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id", "organization_id"]
          },
          {
            foreignKeyName: "course_assignment_rules_department_id_organization_id_fkey"
            columns: ["department_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id", "organization_id"]
          },
          {
            foreignKeyName: "course_assignment_rules_employee_id_organization_id_fkey"
            columns: ["employee_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id", "organization_id"]
          },
          {
            foreignKeyName: "course_assignment_rules_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      course_completion_records: {
        Row: {
          ciclu: number
          continut: Json
          continut_checksum: string
          course_id: string
          created_at: string
          created_by: string | null
          employee_id: string
          enrollment_id: string
          expira_la: string | null
          finalizat_la: string
          id: string
          materiale_finalizate: number
          organization_id: string
          total_materiale: number
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          ciclu: number
          continut: Json
          continut_checksum: string
          course_id: string
          created_at?: string
          created_by?: string | null
          employee_id: string
          enrollment_id: string
          expira_la?: string | null
          finalizat_la: string
          id?: string
          materiale_finalizate: number
          organization_id: string
          total_materiale: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          ciclu?: number
          continut?: Json
          continut_checksum?: string
          course_id?: string
          created_at?: string
          created_by?: string | null
          employee_id?: string
          enrollment_id?: string
          expira_la?: string | null
          finalizat_la?: string
          id?: string
          materiale_finalizate?: number
          organization_id?: string
          total_materiale?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "course_completion_records_enrollment_id_organization_id_fkey"
            columns: ["enrollment_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "course_enrollments"
            referencedColumns: ["id", "organization_id"]
          },
          {
            foreignKeyName: "course_completion_records_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      course_enrollment_items: {
        Row: {
          course_item_id: string | null
          created_at: string
          created_by: string | null
          declaratie_text: string | null
          deleted_at: string | null
          deschis_la: string | null
          durata_secunde: number | null
          employee_id: string
          enrollment_id: string
          fel: Database["public"]["Enums"]["curs_material_fel"]
          finalizat_la: string | null
          heartbeat_la: string | null
          id: string
          material_id: string
          obligatoriu: boolean
          observatii: string | null
          ordine: number
          organization_id: string
          pozitie_secunde: number
          prag_test: number | null
          procent_minim: number | null
          secunde_vizionate: number
          semnat_la: string | null
          semnatura_ip: unknown
          semnatura_nume: string | null
          status: Database["public"]["Enums"]["curs_item_status"]
          titlu: string
          treapta_dovada: Database["public"]["Enums"]["curs_treapta_dovada"]
          updated_at: string
          updated_by: string | null
          version_id: string | null
        }
        Insert: {
          course_item_id?: string | null
          created_at?: string
          created_by?: string | null
          declaratie_text?: string | null
          deleted_at?: string | null
          deschis_la?: string | null
          durata_secunde?: number | null
          employee_id: string
          enrollment_id: string
          fel: Database["public"]["Enums"]["curs_material_fel"]
          finalizat_la?: string | null
          heartbeat_la?: string | null
          id?: string
          material_id: string
          obligatoriu?: boolean
          observatii?: string | null
          ordine: number
          organization_id: string
          pozitie_secunde?: number
          prag_test?: number | null
          procent_minim?: number | null
          secunde_vizionate?: number
          semnat_la?: string | null
          semnatura_ip?: unknown
          semnatura_nume?: string | null
          status?: Database["public"]["Enums"]["curs_item_status"]
          titlu: string
          treapta_dovada: Database["public"]["Enums"]["curs_treapta_dovada"]
          updated_at?: string
          updated_by?: string | null
          version_id?: string | null
        }
        Update: {
          course_item_id?: string | null
          created_at?: string
          created_by?: string | null
          declaratie_text?: string | null
          deleted_at?: string | null
          deschis_la?: string | null
          durata_secunde?: number | null
          employee_id?: string
          enrollment_id?: string
          fel?: Database["public"]["Enums"]["curs_material_fel"]
          finalizat_la?: string | null
          heartbeat_la?: string | null
          id?: string
          material_id?: string
          obligatoriu?: boolean
          observatii?: string | null
          ordine?: number
          organization_id?: string
          pozitie_secunde?: number
          prag_test?: number | null
          procent_minim?: number | null
          secunde_vizionate?: number
          semnat_la?: string | null
          semnatura_ip?: unknown
          semnatura_nume?: string | null
          status?: Database["public"]["Enums"]["curs_item_status"]
          titlu?: string
          treapta_dovada?: Database["public"]["Enums"]["curs_treapta_dovada"]
          updated_at?: string
          updated_by?: string | null
          version_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "course_enrollment_items_course_item_id_organization_id_fkey"
            columns: ["course_item_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "course_items"
            referencedColumns: ["id", "organization_id"]
          },
          {
            foreignKeyName: "course_enrollment_items_employee_id_organization_id_fkey"
            columns: ["employee_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id", "organization_id"]
          },
          {
            foreignKeyName: "course_enrollment_items_enrollment_id_organization_id_fkey"
            columns: ["enrollment_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "course_enrollments"
            referencedColumns: ["id", "organization_id"]
          },
          {
            foreignKeyName: "course_enrollment_items_material_id_organization_id_fkey"
            columns: ["material_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "course_materials"
            referencedColumns: ["id", "organization_id"]
          },
          {
            foreignKeyName: "course_enrollment_items_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "course_enrollment_items_version_id_organization_id_fkey"
            columns: ["version_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "course_material_versions"
            referencedColumns: ["id", "organization_id"]
          },
        ]
      }
      course_enrollments: {
        Row: {
          anulat_la: string | null
          atribuit_la: string
          ciclu: number
          course_id: string
          created_at: string
          created_by: string | null
          deleted_at: string | null
          employee_id: string
          expira_la: string | null
          finalizat_la: string | null
          id: string
          inceput_la: string | null
          materiale_finalizate: number
          materiale_total: number
          motiv: Database["public"]["Enums"]["curs_motiv"]
          motiv_anulare: string | null
          organization_id: string
          status: Database["public"]["Enums"]["curs_status"]
          termen: string | null
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          anulat_la?: string | null
          atribuit_la?: string
          ciclu?: number
          course_id: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          employee_id: string
          expira_la?: string | null
          finalizat_la?: string | null
          id?: string
          inceput_la?: string | null
          materiale_finalizate?: number
          materiale_total?: number
          motiv?: Database["public"]["Enums"]["curs_motiv"]
          motiv_anulare?: string | null
          organization_id: string
          status?: Database["public"]["Enums"]["curs_status"]
          termen?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          anulat_la?: string | null
          atribuit_la?: string
          ciclu?: number
          course_id?: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          employee_id?: string
          expira_la?: string | null
          finalizat_la?: string | null
          id?: string
          inceput_la?: string | null
          materiale_finalizate?: number
          materiale_total?: number
          motiv?: Database["public"]["Enums"]["curs_motiv"]
          motiv_anulare?: string | null
          organization_id?: string
          status?: Database["public"]["Enums"]["curs_status"]
          termen?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "course_enrollments_course_id_organization_id_fkey"
            columns: ["course_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id", "organization_id"]
          },
          {
            foreignKeyName: "course_enrollments_employee_id_organization_id_fkey"
            columns: ["employee_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id", "organization_id"]
          },
          {
            foreignKeyName: "course_enrollments_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      course_items: {
        Row: {
          course_id: string
          created_at: string
          created_by: string | null
          deleted_at: string | null
          id: string
          material_id: string
          obligatoriu: boolean
          ordine: number
          organization_id: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          course_id: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          id?: string
          material_id: string
          obligatoriu?: boolean
          ordine: number
          organization_id: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          course_id?: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          id?: string
          material_id?: string
          obligatoriu?: boolean
          ordine?: number
          organization_id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "course_items_course_id_organization_id_fkey"
            columns: ["course_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id", "organization_id"]
          },
          {
            foreignKeyName: "course_items_material_id_organization_id_fkey"
            columns: ["material_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "course_materials"
            referencedColumns: ["id", "organization_id"]
          },
          {
            foreignKeyName: "course_items_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      course_material_versions: {
        Row: {
          created_at: string
          created_by: string | null
          deleted_at: string | null
          durata_secunde: number | null
          fisier_checksum: string | null
          fisier_marime_bytes: number | null
          fisier_mime: string | null
          fisier_nume: string | null
          fisier_path: string | null
          id: string
          intrebari: Json | null
          link_cod_privat: string | null
          link_furnizor:
            | Database["public"]["Enums"]["curs_link_furnizor"]
            | null
          link_id: string | null
          material_id: string
          nota_versiune: string | null
          numar_pagini: number | null
          organization_id: string
          publicata_la: string | null
          retrasa_la: string | null
          subtitrare_path: string | null
          updated_at: string
          updated_by: string | null
          versiune: number
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          durata_secunde?: number | null
          fisier_checksum?: string | null
          fisier_marime_bytes?: number | null
          fisier_mime?: string | null
          fisier_nume?: string | null
          fisier_path?: string | null
          id?: string
          intrebari?: Json | null
          link_cod_privat?: string | null
          link_furnizor?:
            | Database["public"]["Enums"]["curs_link_furnizor"]
            | null
          link_id?: string | null
          material_id: string
          nota_versiune?: string | null
          numar_pagini?: number | null
          organization_id: string
          publicata_la?: string | null
          retrasa_la?: string | null
          subtitrare_path?: string | null
          updated_at?: string
          updated_by?: string | null
          versiune: number
        }
        Update: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          durata_secunde?: number | null
          fisier_checksum?: string | null
          fisier_marime_bytes?: number | null
          fisier_mime?: string | null
          fisier_nume?: string | null
          fisier_path?: string | null
          id?: string
          intrebari?: Json | null
          link_cod_privat?: string | null
          link_furnizor?:
            | Database["public"]["Enums"]["curs_link_furnizor"]
            | null
          link_id?: string | null
          material_id?: string
          nota_versiune?: string | null
          numar_pagini?: number | null
          organization_id?: string
          publicata_la?: string | null
          retrasa_la?: string | null
          subtitrare_path?: string | null
          updated_at?: string
          updated_by?: string | null
          versiune?: number
        }
        Relationships: [
          {
            foreignKeyName: "course_material_versions_material_id_organization_id_fkey"
            columns: ["material_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "course_materials"
            referencedColumns: ["id", "organization_id"]
          },
          {
            foreignKeyName: "course_material_versions_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      course_materials: {
        Row: {
          activ: boolean
          cod: string
          created_at: string
          created_by: string | null
          declaratie_text: string | null
          deleted_at: string | null
          descriere: string | null
          fel: Database["public"]["Enums"]["curs_material_fel"]
          id: string
          organization_id: string
          prag_test: number | null
          procent_minim: number | null
          sursa: Database["public"]["Enums"]["curs_material_sursa"]
          titlu: string
          transcriere: string | null
          treapta_dovada: Database["public"]["Enums"]["curs_treapta_dovada"]
          updated_at: string
          updated_by: string | null
          versiune_curenta_id: string | null
        }
        Insert: {
          activ?: boolean
          cod: string
          created_at?: string
          created_by?: string | null
          declaratie_text?: string | null
          deleted_at?: string | null
          descriere?: string | null
          fel: Database["public"]["Enums"]["curs_material_fel"]
          id?: string
          organization_id: string
          prag_test?: number | null
          procent_minim?: number | null
          sursa: Database["public"]["Enums"]["curs_material_sursa"]
          titlu: string
          transcriere?: string | null
          treapta_dovada?: Database["public"]["Enums"]["curs_treapta_dovada"]
          updated_at?: string
          updated_by?: string | null
          versiune_curenta_id?: string | null
        }
        Update: {
          activ?: boolean
          cod?: string
          created_at?: string
          created_by?: string | null
          declaratie_text?: string | null
          deleted_at?: string | null
          descriere?: string | null
          fel?: Database["public"]["Enums"]["curs_material_fel"]
          id?: string
          organization_id?: string
          prag_test?: number | null
          procent_minim?: number | null
          sursa?: Database["public"]["Enums"]["curs_material_sursa"]
          titlu?: string
          transcriere?: string | null
          treapta_dovada?: Database["public"]["Enums"]["curs_treapta_dovada"]
          updated_at?: string
          updated_by?: string | null
          versiune_curenta_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "course_materials_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "course_materials_versiune_curenta_fk"
            columns: ["versiune_curenta_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "course_material_versions"
            referencedColumns: ["id", "organization_id"]
          },
        ]
      }
      course_quiz_attempts: {
        Row: {
          created_at: string
          created_by: string | null
          employee_id: string
          enrollment_item_id: string
          id: string
          numar: number
          organization_id: string
          promovat: boolean
          raspunsuri: Json
          scor: number
          trimis_la: string
          version_id: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          employee_id: string
          enrollment_item_id: string
          id?: string
          numar?: number
          organization_id: string
          promovat?: boolean
          raspunsuri: Json
          scor?: number
          trimis_la?: string
          version_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          employee_id?: string
          enrollment_item_id?: string
          id?: string
          numar?: number
          organization_id?: string
          promovat?: boolean
          raspunsuri?: Json
          scor?: number
          trimis_la?: string
          version_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_quiz_attempts_employee_id_organization_id_fkey"
            columns: ["employee_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id", "organization_id"]
          },
          {
            foreignKeyName: "course_quiz_attempts_enrollment_item_id_organization_id_fkey"
            columns: ["enrollment_item_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "course_enrollment_items"
            referencedColumns: ["id", "organization_id"]
          },
          {
            foreignKeyName: "course_quiz_attempts_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "course_quiz_attempts_version_id_organization_id_fkey"
            columns: ["version_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "course_material_versions"
            referencedColumns: ["id", "organization_id"]
          },
        ]
      }
      courses: {
        Row: {
          activ: boolean
          cod: string
          created_at: string
          created_by: string | null
          deleted_at: string | null
          denumire: string
          descriere: string | null
          id: string
          obligatoriu: boolean
          organization_id: string
          prag_avertizare_zile: number
          publicat: boolean
          publicat_la: string | null
          termen_zile: number | null
          updated_at: string
          updated_by: string | null
          valabilitate_luni: number | null
        }
        Insert: {
          activ?: boolean
          cod: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire: string
          descriere?: string | null
          id?: string
          obligatoriu?: boolean
          organization_id: string
          prag_avertizare_zile?: number
          publicat?: boolean
          publicat_la?: string | null
          termen_zile?: number | null
          updated_at?: string
          updated_by?: string | null
          valabilitate_luni?: number | null
        }
        Update: {
          activ?: boolean
          cod?: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire?: string
          descriere?: string | null
          id?: string
          obligatoriu?: boolean
          organization_id?: string
          prag_avertizare_zile?: number
          publicat?: boolean
          publicat_la?: string | null
          termen_zile?: number | null
          updated_at?: string
          updated_by?: string | null
          valabilitate_luni?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "courses_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      dangerous_incidents: {
        Row: {
          cauze: string | null
          comunicat_la_itm_la: string | null
          created_at: string
          created_by: string | null
          data_producerii: string
          deleted_at: string | null
          descriere: string
          employee_id: string | null
          id: string
          locul: string
          masuri: string | null
          numar_intern: string | null
          ora_producerii: string | null
          organization_id: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          cauze?: string | null
          comunicat_la_itm_la?: string | null
          created_at?: string
          created_by?: string | null
          data_producerii: string
          deleted_at?: string | null
          descriere: string
          employee_id?: string | null
          id?: string
          locul: string
          masuri?: string | null
          numar_intern?: string | null
          ora_producerii?: string | null
          organization_id: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          cauze?: string | null
          comunicat_la_itm_la?: string | null
          created_at?: string
          created_by?: string | null
          data_producerii?: string
          deleted_at?: string | null
          descriere?: string
          employee_id?: string | null
          id?: string
          locul?: string
          masuri?: string | null
          numar_intern?: string | null
          ora_producerii?: string | null
          organization_id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "dangerous_incidents_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dangerous_incidents_org_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      demo_requests: {
        Row: {
          created_at: string
          created_by: string | null
          created_day: string | null
          deleted_at: string | null
          email: string
          firma: string
          id: string
          ip: unknown
          mesaj: string | null
          nr_angajati: Database["public"]["Enums"]["employee_band"] | null
          nume: string
          status: Database["public"]["Enums"]["demo_request_status"]
          telefon: string | null
          updated_at: string
          updated_by: string | null
          user_agent: string | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          created_day?: string | null
          deleted_at?: string | null
          email: string
          firma: string
          id?: string
          ip?: unknown
          mesaj?: string | null
          nr_angajati?: Database["public"]["Enums"]["employee_band"] | null
          nume: string
          status?: Database["public"]["Enums"]["demo_request_status"]
          telefon?: string | null
          updated_at?: string
          updated_by?: string | null
          user_agent?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          created_day?: string | null
          deleted_at?: string | null
          email?: string
          firma?: string
          id?: string
          ip?: unknown
          mesaj?: string | null
          nr_angajati?: Database["public"]["Enums"]["employee_band"] | null
          nume?: string
          status?: Database["public"]["Enums"]["demo_request_status"]
          telefon?: string | null
          updated_at?: string
          updated_by?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      departments: {
        Row: {
          activ: boolean
          cod: string | null
          cost_center: string | null
          created_at: string
          created_by: string | null
          deleted_at: string | null
          denumire: string
          depth: number
          descriere: string | null
          id: string
          manager_employee_id: string | null
          organization_id: string
          parent_id: string | null
          path: string[]
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          activ?: boolean
          cod?: string | null
          cost_center?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire: string
          depth?: number
          descriere?: string | null
          id?: string
          manager_employee_id?: string | null
          organization_id: string
          parent_id?: string | null
          path?: string[]
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          activ?: boolean
          cod?: string | null
          cost_center?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire?: string
          depth?: number
          descriere?: string | null
          id?: string
          manager_employee_id?: string | null
          organization_id?: string
          parent_id?: string | null
          path?: string[]
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "departments_manager_fk"
            columns: ["manager_employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "departments_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "departments_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
        ]
      }
      dispozitive_push: {
        Row: {
          created_at: string
          created_by: string | null
          deleted_at: string | null
          id: string
          jeton: string
          organization_id: string
          platforma: Database["public"]["Enums"]["platforma_mobila"]
          updated_at: string
          updated_by: string | null
          user_id: string
          vazut_la: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          id?: string
          jeton: string
          organization_id: string
          platforma: Database["public"]["Enums"]["platforma_mobila"]
          updated_at?: string
          updated_by?: string | null
          user_id: string
          vazut_la?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          id?: string
          jeton?: string
          organization_id?: string
          platforma?: Database["public"]["Enums"]["platforma_mobila"]
          updated_at?: string
          updated_by?: string | null
          user_id?: string
          vazut_la?: string
        }
        Relationships: [
          {
            foreignKeyName: "dispozitive_push_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      document_sequences: {
        Row: {
          created_at: string
          created_by: string | null
          document_type: string
          id: string
          next_number: number
          organization_id: string
          padding: number
          prefix: string
          updated_at: string
          updated_by: string | null
          year: number
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          document_type: string
          id?: string
          next_number?: number
          organization_id: string
          padding?: number
          prefix?: string
          updated_at?: string
          updated_by?: string | null
          year: number
        }
        Update: {
          created_at?: string
          created_by?: string | null
          document_type?: string
          id?: string
          next_number?: number
          organization_id?: string
          padding?: number
          prefix?: string
          updated_at?: string
          updated_by?: string | null
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "document_sequences_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      driver_licenses: {
        Row: {
          categorii: string[]
          created_at: string
          created_by: string | null
          deleted_at: string | null
          eliberat_la: string | null
          employee_id: string
          expira_la: string
          fisier_path: string | null
          id: string
          numar: string
          observatii: string | null
          organization_id: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          categorii: string[]
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          eliberat_la?: string | null
          employee_id: string
          expira_la: string
          fisier_path?: string | null
          id?: string
          numar: string
          observatii?: string | null
          organization_id: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          categorii?: string[]
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          eliberat_la?: string | null
          employee_id?: string
          expira_la?: string
          fisier_path?: string | null
          id?: string
          numar?: string
          observatii?: string | null
          organization_id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "driver_licenses_angajat_fk"
            columns: ["employee_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id", "organization_id"]
          },
          {
            foreignKeyName: "driver_licenses_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      email_log: {
        Row: {
          created_at: string
          destinatar: string
          error: string | null
          id: string
          organization_id: string | null
          provider_id: string | null
          sent_at: string | null
          status: Database["public"]["Enums"]["email_status"]
          subiect: string
          template: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          destinatar: string
          error?: string | null
          id?: string
          organization_id?: string | null
          provider_id?: string | null
          sent_at?: string | null
          status?: Database["public"]["Enums"]["email_status"]
          subiect: string
          template: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          destinatar?: string
          error?: string | null
          id?: string
          organization_id?: string | null
          provider_id?: string | null
          sent_at?: string | null
          status?: Database["public"]["Enums"]["email_status"]
          subiect?: string
          template?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "email_log_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_dependents: {
        Row: {
          created_at: string
          created_by: string | null
          data_nasterii: string | null
          deleted_at: string | null
          employee_id: string
          id: string
          in_intretinere_de_la: string
          in_intretinere_pana_la: string | null
          nume: string
          observatii: string | null
          organization_id: string
          relatie: Database["public"]["Enums"]["dependent_relation"]
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          data_nasterii?: string | null
          deleted_at?: string | null
          employee_id: string
          id?: string
          in_intretinere_de_la: string
          in_intretinere_pana_la?: string | null
          nume: string
          observatii?: string | null
          organization_id: string
          relatie: Database["public"]["Enums"]["dependent_relation"]
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          data_nasterii?: string | null
          deleted_at?: string | null
          employee_id?: string
          id?: string
          in_intretinere_de_la?: string
          in_intretinere_pana_la?: string | null
          nume?: string
          observatii?: string | null
          organization_id?: string
          relatie?: Database["public"]["Enums"]["dependent_relation"]
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "employee_dependents_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_dependents_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_document_types: {
        Row: {
          activ: boolean
          cere_valabilitate: boolean
          cod: string
          confidential_implicit: boolean
          created_at: string
          created_by: string | null
          deleted_at: string | null
          denumire: string
          id: string
          ordine: number
          organization_id: string | null
          updated_at: string
          updated_by: string | null
          vizibil_angajatului_implicit: boolean
        }
        Insert: {
          activ?: boolean
          cere_valabilitate?: boolean
          cod: string
          confidential_implicit?: boolean
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire: string
          id?: string
          ordine?: number
          organization_id?: string | null
          updated_at?: string
          updated_by?: string | null
          vizibil_angajatului_implicit?: boolean
        }
        Update: {
          activ?: boolean
          cere_valabilitate?: boolean
          cod?: string
          confidential_implicit?: boolean
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire?: string
          id?: string
          ordine?: number
          organization_id?: string | null
          updated_at?: string
          updated_by?: string | null
          vizibil_angajatului_implicit?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "employee_document_types_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_documents: {
        Row: {
          confidential: boolean
          contract_id: string | null
          created_at: string
          created_by: string | null
          data_document: string | null
          deleted_at: string | null
          document_type_id: string
          employee_id: string
          fisier_checksum: string | null
          fisier_marime_bytes: number | null
          fisier_mime: string | null
          fisier_nume: string
          fisier_path: string
          id: string
          numar_document: string | null
          observatii: string | null
          organization_id: string
          titlu: string
          updated_at: string
          updated_by: string | null
          valabil_de_la: string | null
          valabil_pana: string | null
          vizibil_angajatului: boolean
        }
        Insert: {
          confidential?: boolean
          contract_id?: string | null
          created_at?: string
          created_by?: string | null
          data_document?: string | null
          deleted_at?: string | null
          document_type_id: string
          employee_id: string
          fisier_checksum?: string | null
          fisier_marime_bytes?: number | null
          fisier_mime?: string | null
          fisier_nume: string
          fisier_path: string
          id?: string
          numar_document?: string | null
          observatii?: string | null
          organization_id: string
          titlu: string
          updated_at?: string
          updated_by?: string | null
          valabil_de_la?: string | null
          valabil_pana?: string | null
          vizibil_angajatului?: boolean
        }
        Update: {
          confidential?: boolean
          contract_id?: string | null
          created_at?: string
          created_by?: string | null
          data_document?: string | null
          deleted_at?: string | null
          document_type_id?: string
          employee_id?: string
          fisier_checksum?: string | null
          fisier_marime_bytes?: number | null
          fisier_mime?: string | null
          fisier_nume?: string
          fisier_path?: string
          id?: string
          numar_document?: string | null
          observatii?: string | null
          organization_id?: string
          titlu?: string
          updated_at?: string
          updated_by?: string | null
          valabil_de_la?: string | null
          valabil_pana?: string | null
          vizibil_angajatului?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "employee_documents_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "employment_contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_documents_document_type_id_fkey"
            columns: ["document_type_id"]
            isOneToOne: false
            referencedRelation: "employee_document_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_documents_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_documents_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_evaluations: {
        Row: {
          concluzie: string | null
          created_at: string
          created_by: string | null
          criterii_sablon: Json
          data_evaluarii: string
          deleted_at: string | null
          employee_id: string
          evaluator_id: string | null
          id: string
          organization_id: string
          raspunsuri: Json
          status: Database["public"]["Enums"]["evaluation_status"]
          template_id: string
          updated_at: string
          updated_by: string | null
          versiune_sablon: number | null
        }
        Insert: {
          concluzie?: string | null
          created_at?: string
          created_by?: string | null
          criterii_sablon?: Json
          data_evaluarii: string
          deleted_at?: string | null
          employee_id: string
          evaluator_id?: string | null
          id?: string
          organization_id: string
          raspunsuri?: Json
          status?: Database["public"]["Enums"]["evaluation_status"]
          template_id: string
          updated_at?: string
          updated_by?: string | null
          versiune_sablon?: number | null
        }
        Update: {
          concluzie?: string | null
          created_at?: string
          created_by?: string | null
          criterii_sablon?: Json
          data_evaluarii?: string
          deleted_at?: string | null
          employee_id?: string
          evaluator_id?: string | null
          id?: string
          organization_id?: string
          raspunsuri?: Json
          status?: Database["public"]["Enums"]["evaluation_status"]
          template_id?: string
          updated_at?: string
          updated_by?: string | null
          versiune_sablon?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "employee_evaluations_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_evaluations_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_evaluations_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "evaluation_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_marca_counters: {
        Row: {
          created_at: string
          created_by: string | null
          next_marca: number
          organization_id: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          next_marca?: number
          organization_id: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          next_marca?: number
          organization_id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "employee_marca_counters_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: true
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_sensitive_data: {
        Row: {
          banca: string | null
          cnp_ciphertext: string | null
          cnp_hash: string | null
          cnp_iv: string | null
          cnp_key_version: number | null
          cnp_last4: string | null
          cnp_tag: string | null
          created_at: string
          created_by: string | null
          deleted_at: string | null
          employee_id: string
          iban_ciphertext: string | null
          iban_hash: string | null
          iban_iv: string | null
          iban_key_version: number | null
          iban_last4: string | null
          iban_tag: string | null
          organization_id: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          banca?: string | null
          cnp_ciphertext?: string | null
          cnp_hash?: string | null
          cnp_iv?: string | null
          cnp_key_version?: number | null
          cnp_last4?: string | null
          cnp_tag?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          employee_id: string
          iban_ciphertext?: string | null
          iban_hash?: string | null
          iban_iv?: string | null
          iban_key_version?: number | null
          iban_last4?: string | null
          iban_tag?: string | null
          organization_id: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          banca?: string | null
          cnp_ciphertext?: string | null
          cnp_hash?: string | null
          cnp_iv?: string | null
          cnp_key_version?: number | null
          cnp_last4?: string | null
          cnp_tag?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          employee_id?: string
          iban_ciphertext?: string | null
          iban_hash?: string | null
          iban_iv?: string | null
          iban_key_version?: number | null
          iban_last4?: string | null
          iban_tag?: string | null
          organization_id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "employee_sensitive_data_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: true
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_sensitive_data_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_tax_exemptions: {
        Row: {
          contract_id: string | null
          created_at: string
          created_by: string | null
          deleted_at: string | null
          document_id: string | null
          employee_id: string
          exemption_type: Database["public"]["Enums"]["exemption_type"]
          id: string
          observatii: string | null
          organization_id: string
          plafon_lunar: number | null
          procent_scutire: number | null
          temei_legal: string | null
          updated_at: string
          updated_by: string | null
          valabil_de_la: string
          valabil_pana: string | null
        }
        Insert: {
          contract_id?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          document_id?: string | null
          employee_id: string
          exemption_type: Database["public"]["Enums"]["exemption_type"]
          id?: string
          observatii?: string | null
          organization_id: string
          plafon_lunar?: number | null
          procent_scutire?: number | null
          temei_legal?: string | null
          updated_at?: string
          updated_by?: string | null
          valabil_de_la: string
          valabil_pana?: string | null
        }
        Update: {
          contract_id?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          document_id?: string | null
          employee_id?: string
          exemption_type?: Database["public"]["Enums"]["exemption_type"]
          id?: string
          observatii?: string | null
          organization_id?: string
          plafon_lunar?: number | null
          procent_scutire?: number | null
          temei_legal?: string | null
          updated_at?: string
          updated_by?: string | null
          valabil_de_la?: string
          valabil_pana?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "employee_tax_exemptions_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "employment_contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_tax_exemptions_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "employee_documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_tax_exemptions_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_tax_exemptions_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_work_restrictions: {
        Row: {
          created_at: string
          created_by: string | null
          deleted_at: string | null
          employee_id: string
          exam_id: string | null
          generata_automat: boolean
          id: string
          observatii: string | null
          organization_id: string
          restrictie: string
          ridicata_la: string | null
          sursa: string
          updated_at: string
          updated_by: string | null
          valabil_de_la: string
          valabil_pana: string | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          employee_id: string
          exam_id?: string | null
          generata_automat?: boolean
          id?: string
          observatii?: string | null
          organization_id: string
          restrictie: string
          ridicata_la?: string | null
          sursa?: string
          updated_at?: string
          updated_by?: string | null
          valabil_de_la: string
          valabil_pana?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          employee_id?: string
          exam_id?: string | null
          generata_automat?: boolean
          id?: string
          observatii?: string | null
          organization_id?: string
          restrictie?: string
          ridicata_la?: string | null
          sursa?: string
          updated_at?: string
          updated_by?: string | null
          valabil_de_la?: string
          valabil_pana?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "employee_work_restrictions_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_work_restrictions_exam_id_fkey"
            columns: ["exam_id"]
            isOneToOne: false
            referencedRelation: "occupational_health_exams"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_work_restrictions_org_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      employees: {
        Row: {
          act_eliberat_de: string | null
          act_eliberat_la: string | null
          act_valabil_pana: string | null
          adresa_cod_postal: string | null
          adresa_judet: string | null
          adresa_oras: string | null
          adresa_resedinta_cod_postal: string | null
          adresa_resedinta_judet: string | null
          adresa_resedinta_oras: string | null
          adresa_resedinta_strada: string | null
          adresa_strada: string | null
          adresa_tara: string
          cetatenie: string
          cod_cor: string | null
          conditii_munca: Database["public"]["Enums"]["conditii_munca"]
          contact_urgenta_nume: string | null
          contact_urgenta_relatie: string | null
          contact_urgenta_telefon: string | null
          created_at: string
          created_by: string | null
          data_nasterii: string | null
          deleted_at: string | null
          department_id: string | null
          email_personal: string | null
          email_serviciu: string | null
          first_name: string
          full_name: string | null
          functie: string | null
          gen: Database["public"]["Enums"]["gen"]
          grad_handicap: string | null
          hired_on: string | null
          id: string
          is_primary: boolean
          job_position_id: string | null
          last_name: string
          manager_employee_id: string | null
          manager_path: string[]
          marca: string
          nr_persoane_intretinere: number
          numar_act: string | null
          observatii: string | null
          optiune_pilon_ii: boolean
          organization_id: string
          reges_localitate_id: string | null
          reges_salariat_id: string | null
          reges_tip_act: string | null
          serie_act: string | null
          stare_civila: Database["public"]["Enums"]["stare_civila"] | null
          status: Database["public"]["Enums"]["employee_status"]
          telefon: string | null
          telefon_serviciu: string | null
          terminated_on: string | null
          tip_act_identitate: string | null
          updated_at: string
          updated_by: string | null
          user_id: string | null
        }
        Insert: {
          act_eliberat_de?: string | null
          act_eliberat_la?: string | null
          act_valabil_pana?: string | null
          adresa_cod_postal?: string | null
          adresa_judet?: string | null
          adresa_oras?: string | null
          adresa_resedinta_cod_postal?: string | null
          adresa_resedinta_judet?: string | null
          adresa_resedinta_oras?: string | null
          adresa_resedinta_strada?: string | null
          adresa_strada?: string | null
          adresa_tara?: string
          cetatenie?: string
          cod_cor?: string | null
          conditii_munca?: Database["public"]["Enums"]["conditii_munca"]
          contact_urgenta_nume?: string | null
          contact_urgenta_relatie?: string | null
          contact_urgenta_telefon?: string | null
          created_at?: string
          created_by?: string | null
          data_nasterii?: string | null
          deleted_at?: string | null
          department_id?: string | null
          email_personal?: string | null
          email_serviciu?: string | null
          first_name: string
          full_name?: string | null
          functie?: string | null
          gen?: Database["public"]["Enums"]["gen"]
          grad_handicap?: string | null
          hired_on?: string | null
          id?: string
          is_primary?: boolean
          job_position_id?: string | null
          last_name: string
          manager_employee_id?: string | null
          manager_path?: string[]
          marca: string
          nr_persoane_intretinere?: number
          numar_act?: string | null
          observatii?: string | null
          optiune_pilon_ii?: boolean
          organization_id: string
          reges_localitate_id?: string | null
          reges_salariat_id?: string | null
          reges_tip_act?: string | null
          serie_act?: string | null
          stare_civila?: Database["public"]["Enums"]["stare_civila"] | null
          status?: Database["public"]["Enums"]["employee_status"]
          telefon?: string | null
          telefon_serviciu?: string | null
          terminated_on?: string | null
          tip_act_identitate?: string | null
          updated_at?: string
          updated_by?: string | null
          user_id?: string | null
        }
        Update: {
          act_eliberat_de?: string | null
          act_eliberat_la?: string | null
          act_valabil_pana?: string | null
          adresa_cod_postal?: string | null
          adresa_judet?: string | null
          adresa_oras?: string | null
          adresa_resedinta_cod_postal?: string | null
          adresa_resedinta_judet?: string | null
          adresa_resedinta_oras?: string | null
          adresa_resedinta_strada?: string | null
          adresa_strada?: string | null
          adresa_tara?: string
          cetatenie?: string
          cod_cor?: string | null
          conditii_munca?: Database["public"]["Enums"]["conditii_munca"]
          contact_urgenta_nume?: string | null
          contact_urgenta_relatie?: string | null
          contact_urgenta_telefon?: string | null
          created_at?: string
          created_by?: string | null
          data_nasterii?: string | null
          deleted_at?: string | null
          department_id?: string | null
          email_personal?: string | null
          email_serviciu?: string | null
          first_name?: string
          full_name?: string | null
          functie?: string | null
          gen?: Database["public"]["Enums"]["gen"]
          grad_handicap?: string | null
          hired_on?: string | null
          id?: string
          is_primary?: boolean
          job_position_id?: string | null
          last_name?: string
          manager_employee_id?: string | null
          manager_path?: string[]
          marca?: string
          nr_persoane_intretinere?: number
          numar_act?: string | null
          observatii?: string | null
          optiune_pilon_ii?: boolean
          organization_id?: string
          reges_localitate_id?: string | null
          reges_salariat_id?: string | null
          reges_tip_act?: string | null
          serie_act?: string | null
          stare_civila?: Database["public"]["Enums"]["stare_civila"] | null
          status?: Database["public"]["Enums"]["employee_status"]
          telefon?: string | null
          telefon_serviciu?: string | null
          terminated_on?: string | null
          tip_act_identitate?: string | null
          updated_at?: string
          updated_by?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "employees_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employees_job_position_id_fkey"
            columns: ["job_position_id"]
            isOneToOne: false
            referencedRelation: "job_positions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employees_manager_employee_id_fkey"
            columns: ["manager_employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employees_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      employment_contracts: {
        Row: {
          cod_cor: string | null
          cod_revisal: string | null
          conditii_munca: Database["public"]["Enums"]["conditii_munca"]
          contract_duration: Database["public"]["Enums"]["contract_duration"]
          cost_center: string | null
          created_at: string
          created_by: string | null
          data_contract: string
          deleted_at: string | null
          department_id: string | null
          employee_id: string
          este_act_aditional: boolean
          fisier_path: string | null
          functie: string | null
          id: string
          incetat_la: string | null
          job_position_id: string | null
          loc_munca: string | null
          loc_telemunca: string | null
          moneda: string
          motiv_determinat: string | null
          motiv_incetare: string | null
          nivel_incadrare: string | null
          norma_ore_saptamana: number
          norma_ore_zi: number
          numar: string
          organization_id: string
          parent_contract_id: string | null
          perioada_proba_zile: number | null
          preaviz_zile: number | null
          punct_lucru_id: string | null
          reges_contract_id: string | null
          reges_norma_timp: string | null
          reges_repartizare: string | null
          reges_temei_incetare: string | null
          reges_tip_contract: string | null
          reges_tip_norma: string | null
          salariu_baza: number
          special_regime: Database["public"]["Enums"]["special_regime"] | null
          status: Database["public"]["Enums"]["contract_status"]
          temei_incetare: string | null
          updated_at: string
          updated_by: string | null
          valabil_de_la: string
          valabil_pana: string | null
          work_mode: Database["public"]["Enums"]["work_mode"]
          zile_concediu_anual: number
        }
        Insert: {
          cod_cor?: string | null
          cod_revisal?: string | null
          conditii_munca?: Database["public"]["Enums"]["conditii_munca"]
          contract_duration?: Database["public"]["Enums"]["contract_duration"]
          cost_center?: string | null
          created_at?: string
          created_by?: string | null
          data_contract: string
          deleted_at?: string | null
          department_id?: string | null
          employee_id: string
          este_act_aditional?: boolean
          fisier_path?: string | null
          functie?: string | null
          id?: string
          incetat_la?: string | null
          job_position_id?: string | null
          loc_munca?: string | null
          loc_telemunca?: string | null
          moneda?: string
          motiv_determinat?: string | null
          motiv_incetare?: string | null
          nivel_incadrare?: string | null
          norma_ore_saptamana?: number
          norma_ore_zi?: number
          numar: string
          organization_id: string
          parent_contract_id?: string | null
          perioada_proba_zile?: number | null
          preaviz_zile?: number | null
          punct_lucru_id?: string | null
          reges_contract_id?: string | null
          reges_norma_timp?: string | null
          reges_repartizare?: string | null
          reges_temei_incetare?: string | null
          reges_tip_contract?: string | null
          reges_tip_norma?: string | null
          salariu_baza: number
          special_regime?: Database["public"]["Enums"]["special_regime"] | null
          status?: Database["public"]["Enums"]["contract_status"]
          temei_incetare?: string | null
          updated_at?: string
          updated_by?: string | null
          valabil_de_la: string
          valabil_pana?: string | null
          work_mode?: Database["public"]["Enums"]["work_mode"]
          zile_concediu_anual?: number
        }
        Update: {
          cod_cor?: string | null
          cod_revisal?: string | null
          conditii_munca?: Database["public"]["Enums"]["conditii_munca"]
          contract_duration?: Database["public"]["Enums"]["contract_duration"]
          cost_center?: string | null
          created_at?: string
          created_by?: string | null
          data_contract?: string
          deleted_at?: string | null
          department_id?: string | null
          employee_id?: string
          este_act_aditional?: boolean
          fisier_path?: string | null
          functie?: string | null
          id?: string
          incetat_la?: string | null
          job_position_id?: string | null
          loc_munca?: string | null
          loc_telemunca?: string | null
          moneda?: string
          motiv_determinat?: string | null
          motiv_incetare?: string | null
          nivel_incadrare?: string | null
          norma_ore_saptamana?: number
          norma_ore_zi?: number
          numar?: string
          organization_id?: string
          parent_contract_id?: string | null
          perioada_proba_zile?: number | null
          preaviz_zile?: number | null
          punct_lucru_id?: string | null
          reges_contract_id?: string | null
          reges_norma_timp?: string | null
          reges_repartizare?: string | null
          reges_temei_incetare?: string | null
          reges_tip_contract?: string | null
          reges_tip_norma?: string | null
          salariu_baza?: number
          special_regime?: Database["public"]["Enums"]["special_regime"] | null
          status?: Database["public"]["Enums"]["contract_status"]
          temei_incetare?: string | null
          updated_at?: string
          updated_by?: string | null
          valabil_de_la?: string
          valabil_pana?: string | null
          work_mode?: Database["public"]["Enums"]["work_mode"]
          zile_concediu_anual?: number
        }
        Relationships: [
          {
            foreignKeyName: "contracts_punct_lucru_fk"
            columns: ["punct_lucru_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "puncte_lucru"
            referencedColumns: ["id", "organization_id"]
          },
          {
            foreignKeyName: "employment_contracts_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employment_contracts_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employment_contracts_job_position_id_fkey"
            columns: ["job_position_id"]
            isOneToOne: false
            referencedRelation: "job_positions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employment_contracts_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employment_contracts_parent_contract_id_fkey"
            columns: ["parent_contract_id"]
            isOneToOne: false
            referencedRelation: "employment_contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      environmental_permits: {
        Row: {
          conditii: string | null
          created_at: string
          created_by: string | null
          deleted_at: string | null
          emis_la: string | null
          emitent: string
          id: string
          numar: string
          obiect: string | null
          organization_id: string
          responsabil_employee_id: string | null
          tip: string
          updated_at: string
          updated_by: string | null
          valabil_pana: string
        }
        Insert: {
          conditii?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          emis_la?: string | null
          emitent: string
          id?: string
          numar: string
          obiect?: string | null
          organization_id: string
          responsabil_employee_id?: string | null
          tip: string
          updated_at?: string
          updated_by?: string | null
          valabil_pana: string
        }
        Update: {
          conditii?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          emis_la?: string | null
          emitent?: string
          id?: string
          numar?: string
          obiect?: string | null
          organization_id?: string
          responsabil_employee_id?: string | null
          tip?: string
          updated_at?: string
          updated_by?: string | null
          valabil_pana?: string
        }
        Relationships: [
          {
            foreignKeyName: "environmental_permits_org_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "environmental_permits_responsabil_employee_id_fkey"
            columns: ["responsabil_employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
        ]
      }
      equipment: {
        Row: {
          an_fabricatie: number | null
          casat_la: string | null
          categorie: string | null
          cod: string
          created_at: string
          created_by: string | null
          data_punerii_in_functiune: string | null
          deleted_at: string | null
          denumire: string
          department_id: string | null
          derogare_acordata_de: string | null
          derogare_acordata_la: string | null
          derogare_motiv: string | null
          este_iscir: boolean
          folosit_in_afara_sediului: boolean
          garantie_expira: string | null
          id: string
          locatie: string | null
          marcaj_ce: string
          model: string | null
          motiv_casare: string | null
          observatii: string | null
          organization_id: string
          parent_equipment_id: string | null
          producator: string | null
          punct_lucru_id: string | null
          responsabil_employee_id: string | null
          risc_specific: boolean
          serie: string | null
          service_garantie: string | null
          status: Database["public"]["Enums"]["equipment_status"]
          tip_autorizare_necesara: string | null
          updated_at: string
          updated_by: string | null
          valoare_achizitie: number | null
        }
        Insert: {
          an_fabricatie?: number | null
          casat_la?: string | null
          categorie?: string | null
          cod: string
          created_at?: string
          created_by?: string | null
          data_punerii_in_functiune?: string | null
          deleted_at?: string | null
          denumire: string
          department_id?: string | null
          derogare_acordata_de?: string | null
          derogare_acordata_la?: string | null
          derogare_motiv?: string | null
          este_iscir?: boolean
          folosit_in_afara_sediului?: boolean
          garantie_expira?: string | null
          id?: string
          locatie?: string | null
          marcaj_ce?: string
          model?: string | null
          motiv_casare?: string | null
          observatii?: string | null
          organization_id: string
          parent_equipment_id?: string | null
          producator?: string | null
          punct_lucru_id?: string | null
          responsabil_employee_id?: string | null
          risc_specific?: boolean
          serie?: string | null
          service_garantie?: string | null
          status?: Database["public"]["Enums"]["equipment_status"]
          tip_autorizare_necesara?: string | null
          updated_at?: string
          updated_by?: string | null
          valoare_achizitie?: number | null
        }
        Update: {
          an_fabricatie?: number | null
          casat_la?: string | null
          categorie?: string | null
          cod?: string
          created_at?: string
          created_by?: string | null
          data_punerii_in_functiune?: string | null
          deleted_at?: string | null
          denumire?: string
          department_id?: string | null
          derogare_acordata_de?: string | null
          derogare_acordata_la?: string | null
          derogare_motiv?: string | null
          este_iscir?: boolean
          folosit_in_afara_sediului?: boolean
          garantie_expira?: string | null
          id?: string
          locatie?: string | null
          marcaj_ce?: string
          model?: string | null
          motiv_casare?: string | null
          observatii?: string | null
          organization_id?: string
          parent_equipment_id?: string | null
          producator?: string | null
          punct_lucru_id?: string | null
          responsabil_employee_id?: string | null
          risc_specific?: boolean
          serie?: string | null
          service_garantie?: string | null
          status?: Database["public"]["Enums"]["equipment_status"]
          tip_autorizare_necesara?: string | null
          updated_at?: string
          updated_by?: string | null
          valoare_achizitie?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "equipment_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "equipment_org_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "equipment_parent_equipment_id_fkey"
            columns: ["parent_equipment_id"]
            isOneToOne: false
            referencedRelation: "equipment"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "equipment_punct_lucru_fk"
            columns: ["punct_lucru_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "puncte_lucru"
            referencedColumns: ["id", "organization_id"]
          },
          {
            foreignKeyName: "equipment_responsabil_employee_id_fkey"
            columns: ["responsabil_employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
        ]
      }
      equipment_costuri: {
        Row: {
          created_at: string
          created_by: string | null
          equipment_id: string
          id: string
          organization_id: string
          updated_at: string
          updated_by: string | null
          valoare_achizitie: number | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          equipment_id: string
          id?: string
          organization_id: string
          updated_at?: string
          updated_by?: string | null
          valoare_achizitie?: number | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          equipment_id?: string
          id?: string
          organization_id?: string
          updated_at?: string
          updated_by?: string | null
          valoare_achizitie?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "ec_echipament_fk"
            columns: ["equipment_id"]
            isOneToOne: true
            referencedRelation: "equipment"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "equipment_costuri_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      equipment_meters: {
        Row: {
          citire: number
          citit_de_employee_id: string | null
          created_at: string
          created_by: string | null
          data_citirii: string
          deleted_at: string | null
          equipment_id: string
          id: string
          observatii: string | null
          organization_id: string
          resetare_contor: boolean
          sursa: string
          tip: Database["public"]["Enums"]["meter_kind"]
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          citire: number
          citit_de_employee_id?: string | null
          created_at?: string
          created_by?: string | null
          data_citirii: string
          deleted_at?: string | null
          equipment_id: string
          id?: string
          observatii?: string | null
          organization_id: string
          resetare_contor?: boolean
          sursa?: string
          tip: Database["public"]["Enums"]["meter_kind"]
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          citire?: number
          citit_de_employee_id?: string | null
          created_at?: string
          created_by?: string | null
          data_citirii?: string
          deleted_at?: string | null
          equipment_id?: string
          id?: string
          observatii?: string | null
          organization_id?: string
          resetare_contor?: boolean
          sursa?: string
          tip?: Database["public"]["Enums"]["meter_kind"]
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "equipment_meters_citit_de_employee_id_fkey"
            columns: ["citit_de_employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "equipment_meters_equipment_id_fkey"
            columns: ["equipment_id"]
            isOneToOne: false
            referencedRelation: "equipment"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "equipment_meters_org_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      equipment_opriri: {
        Row: {
          created_at: string
          created_by: string | null
          deleted_at: string | null
          equipment_id: string
          fault_report_id: string | null
          id: string
          inceput: string
          intervention_id: string | null
          motiv: string | null
          organization_id: string
          sfarsit: string | null
          tip: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          equipment_id: string
          fault_report_id?: string | null
          id?: string
          inceput: string
          intervention_id?: string | null
          motiv?: string | null
          organization_id: string
          sfarsit?: string | null
          tip?: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          equipment_id?: string
          fault_report_id?: string | null
          id?: string
          inceput?: string
          intervention_id?: string | null
          motiv?: string | null
          organization_id?: string
          sfarsit?: string | null
          tip?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "equipment_opriri_equipment_id_fkey"
            columns: ["equipment_id"]
            isOneToOne: false
            referencedRelation: "equipment"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "equipment_opriri_fault_report_id_fkey"
            columns: ["fault_report_id"]
            isOneToOne: false
            referencedRelation: "fault_reports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "equipment_opriri_intervention_id_fkey"
            columns: ["intervention_id"]
            isOneToOne: false
            referencedRelation: "maintenance_interventions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "equipment_opriri_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      evacuation_drills: {
        Row: {
          created_at: string
          created_by: string | null
          data: string
          deficiente: string | null
          deleted_at: string | null
          durata_minute: number | null
          id: string
          numar_participanti: number | null
          observatii: string | null
          ora_start: string | null
          organization_id: string
          responsabil_employee_id: string | null
          scenariu: string
          timp_evacuare_secunde: number | null
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          data: string
          deficiente?: string | null
          deleted_at?: string | null
          durata_minute?: number | null
          id?: string
          numar_participanti?: number | null
          observatii?: string | null
          ora_start?: string | null
          organization_id: string
          responsabil_employee_id?: string | null
          scenariu: string
          timp_evacuare_secunde?: number | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          data?: string
          deficiente?: string | null
          deleted_at?: string | null
          durata_minute?: number | null
          id?: string
          numar_participanti?: number | null
          observatii?: string | null
          ora_start?: string | null
          organization_id?: string
          responsabil_employee_id?: string | null
          scenariu?: string
          timp_evacuare_secunde?: number | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "evacuation_drills_org_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evacuation_drills_responsabil_employee_id_fkey"
            columns: ["responsabil_employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
        ]
      }
      evaluation_templates: {
        Row: {
          activ: boolean
          created_at: string
          created_by: string | null
          criterii: Json
          deleted_at: string | null
          denumire: string
          derivat_din: string | null
          descriere: string | null
          id: string
          organization_id: string | null
          updated_at: string
          updated_by: string | null
          versiune: number
        }
        Insert: {
          activ?: boolean
          created_at?: string
          created_by?: string | null
          criterii?: Json
          deleted_at?: string | null
          denumire: string
          derivat_din?: string | null
          descriere?: string | null
          id?: string
          organization_id?: string | null
          updated_at?: string
          updated_by?: string | null
          versiune?: number
        }
        Update: {
          activ?: boolean
          created_at?: string
          created_by?: string | null
          criterii?: Json
          deleted_at?: string | null
          denumire?: string
          derivat_din?: string | null
          descriere?: string | null
          id?: string
          organization_id?: string | null
          updated_at?: string
          updated_by?: string | null
          versiune?: number
        }
        Relationships: [
          {
            foreignKeyName: "evaluation_templates_derivat_din_fkey"
            columns: ["derivat_din"]
            isOneToOne: false
            referencedRelation: "evaluation_templates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evaluation_templates_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      expirables: {
        Row: {
          created_at: string
          deleted_at: string | null
          entity_id: string
          entity_type: string
          expires_at: string
          id: string
          is_active: boolean
          kind: string
          label: string
          notes: string | null
          organization_id: string
          responsible_employee_id: string | null
          source_table: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          deleted_at?: string | null
          entity_id: string
          entity_type: string
          expires_at: string
          id?: string
          is_active?: boolean
          kind: string
          label: string
          notes?: string | null
          organization_id: string
          responsible_employee_id?: string | null
          source_table: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          entity_id?: string
          entity_type?: string
          expires_at?: string
          id?: string
          is_active?: boolean
          kind?: string
          label?: string
          notes?: string | null
          organization_id?: string
          responsible_employee_id?: string | null
          source_table?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "expirables_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expirables_responsible_employee_id_fkey"
            columns: ["responsible_employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
        ]
      }
      fault_report_comments: {
        Row: {
          autor_employee_id: string | null
          autor_user_id: string | null
          continut: string
          created_at: string
          created_by: string | null
          deleted_at: string | null
          fault_report_id: string
          id: string
          intern: boolean
          organization_id: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          autor_employee_id?: string | null
          autor_user_id?: string | null
          continut: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          fault_report_id: string
          id?: string
          intern?: boolean
          organization_id: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          autor_employee_id?: string | null
          autor_user_id?: string | null
          continut?: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          fault_report_id?: string
          id?: string
          intern?: boolean
          organization_id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fault_report_comments_autor_employee_id_fkey"
            columns: ["autor_employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fault_report_comments_fault_report_id_fkey"
            columns: ["fault_report_id"]
            isOneToOne: false
            referencedRelation: "fault_reports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fault_report_comments_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      fault_report_history: {
        Row: {
          actor_user_id: string | null
          camp: string
          created_at: string
          fault_report_id: string
          id: string
          motiv: string | null
          organization_id: string
          valoare_noua: string | null
          valoare_veche: string | null
        }
        Insert: {
          actor_user_id?: string | null
          camp: string
          created_at?: string
          fault_report_id: string
          id?: string
          motiv?: string | null
          organization_id: string
          valoare_noua?: string | null
          valoare_veche?: string | null
        }
        Update: {
          actor_user_id?: string | null
          camp?: string
          created_at?: string
          fault_report_id?: string
          id?: string
          motiv?: string | null
          organization_id?: string
          valoare_noua?: string | null
          valoare_veche?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fault_report_history_fault_report_id_fkey"
            columns: ["fault_report_id"]
            isOneToOne: false
            referencedRelation: "fault_reports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fault_report_history_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      fault_reports: {
        Row: {
          atribuit_employee_id: string | null
          atribuit_la: string | null
          created_at: string
          created_by: string | null
          deleted_at: string | null
          descriere: string
          duplicat_al_id: string | null
          equipment_id: string
          id: string
          inchis_la: string | null
          intervention_id: string | null
          motiv_redeschidere: string | null
          motiv_respingere: string | null
          motiv_respingere_tip: string | null
          nota_rezolvare: string | null
          numar: string
          opreste_functionarea: boolean
          organization_id: string
          raportat_de_employee_id: string | null
          raportat_de_user_id: string | null
          raportat_la: string
          redeschisa_de_ori: number
          rezolvat_la: string | null
          status: Database["public"]["Enums"]["fault_status"]
          updated_at: string
          updated_by: string | null
          urgenta: Database["public"]["Enums"]["fault_urgency"]
        }
        Insert: {
          atribuit_employee_id?: string | null
          atribuit_la?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          descriere: string
          duplicat_al_id?: string | null
          equipment_id: string
          id?: string
          inchis_la?: string | null
          intervention_id?: string | null
          motiv_redeschidere?: string | null
          motiv_respingere?: string | null
          motiv_respingere_tip?: string | null
          nota_rezolvare?: string | null
          numar?: string
          opreste_functionarea?: boolean
          organization_id: string
          raportat_de_employee_id?: string | null
          raportat_de_user_id?: string | null
          raportat_la?: string
          redeschisa_de_ori?: number
          rezolvat_la?: string | null
          status?: Database["public"]["Enums"]["fault_status"]
          updated_at?: string
          updated_by?: string | null
          urgenta?: Database["public"]["Enums"]["fault_urgency"]
        }
        Update: {
          atribuit_employee_id?: string | null
          atribuit_la?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          descriere?: string
          duplicat_al_id?: string | null
          equipment_id?: string
          id?: string
          inchis_la?: string | null
          intervention_id?: string | null
          motiv_redeschidere?: string | null
          motiv_respingere?: string | null
          motiv_respingere_tip?: string | null
          nota_rezolvare?: string | null
          numar?: string
          opreste_functionarea?: boolean
          organization_id?: string
          raportat_de_employee_id?: string | null
          raportat_de_user_id?: string | null
          raportat_la?: string
          redeschisa_de_ori?: number
          rezolvat_la?: string | null
          status?: Database["public"]["Enums"]["fault_status"]
          updated_at?: string
          updated_by?: string | null
          urgenta?: Database["public"]["Enums"]["fault_urgency"]
        }
        Relationships: [
          {
            foreignKeyName: "fault_reports_atribuit_employee_id_fkey"
            columns: ["atribuit_employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fault_reports_duplicat_al_id_fkey"
            columns: ["duplicat_al_id"]
            isOneToOne: false
            referencedRelation: "fault_reports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fault_reports_equipment_id_fkey"
            columns: ["equipment_id"]
            isOneToOne: false
            referencedRelation: "equipment"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fault_reports_intervention_id_fkey"
            columns: ["intervention_id"]
            isOneToOne: false
            referencedRelation: "maintenance_interventions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fault_reports_org_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fault_reports_raportat_de_employee_id_fkey"
            columns: ["raportat_de_employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
        ]
      }
      features: {
        Row: {
          created_at: string
          denumire: string
          descriere: string | null
          feature_key: string
          grup: Database["public"]["Enums"]["feature_group"]
          icon: string
          is_core: boolean
          sort_order: number
          updated_at: string
        }
        Insert: {
          created_at?: string
          denumire: string
          descriere?: string | null
          feature_key: string
          grup: Database["public"]["Enums"]["feature_group"]
          icon?: string
          is_core?: boolean
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          denumire?: string
          descriere?: string | null
          feature_key?: string
          grup?: Database["public"]["Enums"]["feature_group"]
          icon?: string
          is_core?: boolean
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      fire_extinguisher_checks: {
        Row: {
          cost: number | null
          created_at: string
          created_by: string | null
          data: string
          deleted_at: string | null
          executant: string | null
          extinguisher_id: string
          firma_autorizata: string | null
          id: string
          observatii: string | null
          organization_id: string
          rezultat: string
          tip_verificare: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          cost?: number | null
          created_at?: string
          created_by?: string | null
          data: string
          deleted_at?: string | null
          executant?: string | null
          extinguisher_id: string
          firma_autorizata?: string | null
          id?: string
          observatii?: string | null
          organization_id: string
          rezultat?: string
          tip_verificare: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          cost?: number | null
          created_at?: string
          created_by?: string | null
          data?: string
          deleted_at?: string | null
          executant?: string | null
          extinguisher_id?: string
          firma_autorizata?: string | null
          id?: string
          observatii?: string | null
          organization_id?: string
          rezultat?: string
          tip_verificare?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fire_extinguisher_checks_extinguisher_id_fkey"
            columns: ["extinguisher_id"]
            isOneToOne: false
            referencedRelation: "fire_extinguishers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fire_extinguisher_checks_org_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      fire_extinguishers: {
        Row: {
          cladire: string | null
          cod: string
          created_at: string
          created_by: string | null
          data_punerii_in_functiune: string | null
          deleted_at: string | null
          id: string
          locatie: string
          masa_kg: number | null
          organization_id: string
          producator: string | null
          scadenta_proba_presiune: string | null
          scadenta_reincarcare: string | null
          scadenta_verificare: string | null
          serie: string | null
          status: string
          tip: string
          ultima_proba_presiune: string | null
          ultima_reincarcare: string | null
          ultima_verificare: string | null
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          cladire?: string | null
          cod: string
          created_at?: string
          created_by?: string | null
          data_punerii_in_functiune?: string | null
          deleted_at?: string | null
          id?: string
          locatie: string
          masa_kg?: number | null
          organization_id: string
          producator?: string | null
          scadenta_proba_presiune?: string | null
          scadenta_reincarcare?: string | null
          scadenta_verificare?: string | null
          serie?: string | null
          status?: string
          tip: string
          ultima_proba_presiune?: string | null
          ultima_reincarcare?: string | null
          ultima_verificare?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          cladire?: string | null
          cod?: string
          created_at?: string
          created_by?: string | null
          data_punerii_in_functiune?: string | null
          deleted_at?: string | null
          id?: string
          locatie?: string
          masa_kg?: number | null
          organization_id?: string
          producator?: string | null
          scadenta_proba_presiune?: string | null
          scadenta_reincarcare?: string | null
          scadenta_verificare?: string | null
          serie?: string | null
          status?: string
          tip?: string
          ultima_proba_presiune?: string | null
          ultima_reincarcare?: string | null
          ultima_verificare?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fire_extinguishers_org_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      fleet_settings: {
        Row: {
          created_at: string
          created_by: string | null
          deleted_at: string | null
          id: string
          organization_id: string
          prag_salt_km: number
          praguri_alerta_zile: number[]
          responsabili: string[]
          rezervare_obligatorie: boolean
          rezervari_cu_aprobare: boolean
          rezervari_max_zile: number
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          id?: string
          organization_id: string
          prag_salt_km?: number
          praguri_alerta_zile?: number[]
          responsabili?: string[]
          rezervare_obligatorie?: boolean
          rezervari_cu_aprobare?: boolean
          rezervari_max_zile?: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          id?: string
          organization_id?: string
          prag_salt_km?: number
          praguri_alerta_zile?: number[]
          responsabili?: string[]
          rezervare_obligatorie?: boolean
          rezervari_cu_aprobare?: boolean
          rezervari_max_zile?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fleet_settings_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      fuel_card_import_profiles: {
        Row: {
          codificare: string
          created_at: string
          created_by: string | null
          deleted_at: string | null
          delimitator: string
          emitent: string
          format_data: string
          id: string
          mapare: Json
          organization_id: string
          rand_antet: number
          separator_zecimal: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          codificare?: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          delimitator?: string
          emitent: string
          format_data?: string
          id?: string
          mapare: Json
          organization_id: string
          rand_antet?: number
          separator_zecimal?: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          codificare?: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          delimitator?: string
          emitent?: string
          format_data?: string
          id?: string
          mapare?: Json
          organization_id?: string
          rand_antet?: number
          separator_zecimal?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fuel_card_import_profiles_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      fuel_card_imports: {
        Row: {
          created_at: string
          created_by: string | null
          deleted_at: string | null
          duplicate: number
          emitent: string
          finalizat_la: string | null
          fisier_nume: string
          fisier_sha256: string
          id: string
          importate: number
          organization_id: string
          perioada_de_la: string
          perioada_pana_la: string
          randuri_fisier: number
          respinse: number
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          duplicate?: number
          emitent: string
          finalizat_la?: string | null
          fisier_nume: string
          fisier_sha256: string
          id: string
          importate?: number
          organization_id: string
          perioada_de_la: string
          perioada_pana_la: string
          randuri_fisier: number
          respinse?: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          duplicate?: number
          emitent?: string
          finalizat_la?: string | null
          fisier_nume?: string
          fisier_sha256?: string
          id?: string
          importate?: number
          organization_id?: string
          perioada_de_la?: string
          perioada_pana_la?: string
          randuri_fisier?: number
          respinse?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fuel_card_imports_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      fuel_card_transactions: {
        Row: {
          are_ora: boolean
          cantitate: number | null
          card_id: string | null
          card_ultimele_cifre: string | null
          categorie: Database["public"]["Enums"]["fuel_card_tx_categorie"]
          cheie_dedup: string
          created_at: string
          created_by: string | null
          data_ro: string | null
          deleted_at: string | null
          efectuat_la: string
          emitent: string
          fuel_entry_id: string | null
          id: string
          id_tranzactie_emitent: string | null
          import_id: string
          km_declarat: number | null
          localitate: string | null
          moneda: string
          motiv: string | null
          nota: string | null
          nr_inmatriculare_extras: string | null
          numar_bon: string | null
          organization_id: string
          pret_unitar: number | null
          produs: string
          rand_fisier: number
          stare_potrivire: Database["public"]["Enums"]["fuel_card_tx_potrivire"]
          statie: string | null
          tara: string | null
          tip_combustibil: Database["public"]["Enums"]["fuel_type"] | null
          trip_sheet_id: string | null
          tva: number | null
          updated_at: string
          updated_by: string | null
          valoare_bruta: number
          valoare_neta: number | null
          vehicle_id: string | null
        }
        Insert: {
          are_ora?: boolean
          cantitate?: number | null
          card_id?: string | null
          card_ultimele_cifre?: string | null
          categorie: Database["public"]["Enums"]["fuel_card_tx_categorie"]
          cheie_dedup: string
          created_at?: string
          created_by?: string | null
          data_ro?: string | null
          deleted_at?: string | null
          efectuat_la: string
          emitent: string
          fuel_entry_id?: string | null
          id?: string
          id_tranzactie_emitent?: string | null
          import_id: string
          km_declarat?: number | null
          localitate?: string | null
          moneda?: string
          motiv?: string | null
          nota?: string | null
          nr_inmatriculare_extras?: string | null
          numar_bon?: string | null
          organization_id: string
          pret_unitar?: number | null
          produs: string
          rand_fisier: number
          stare_potrivire: Database["public"]["Enums"]["fuel_card_tx_potrivire"]
          statie?: string | null
          tara?: string | null
          tip_combustibil?: Database["public"]["Enums"]["fuel_type"] | null
          trip_sheet_id?: string | null
          tva?: number | null
          updated_at?: string
          updated_by?: string | null
          valoare_bruta: number
          valoare_neta?: number | null
          vehicle_id?: string | null
        }
        Update: {
          are_ora?: boolean
          cantitate?: number | null
          card_id?: string | null
          card_ultimele_cifre?: string | null
          categorie?: Database["public"]["Enums"]["fuel_card_tx_categorie"]
          cheie_dedup?: string
          created_at?: string
          created_by?: string | null
          data_ro?: string | null
          deleted_at?: string | null
          efectuat_la?: string
          emitent?: string
          fuel_entry_id?: string | null
          id?: string
          id_tranzactie_emitent?: string | null
          import_id?: string
          km_declarat?: number | null
          localitate?: string | null
          moneda?: string
          motiv?: string | null
          nota?: string | null
          nr_inmatriculare_extras?: string | null
          numar_bon?: string | null
          organization_id?: string
          pret_unitar?: number | null
          produs?: string
          rand_fisier?: number
          stare_potrivire?: Database["public"]["Enums"]["fuel_card_tx_potrivire"]
          statie?: string | null
          tara?: string | null
          tip_combustibil?: Database["public"]["Enums"]["fuel_type"] | null
          trip_sheet_id?: string | null
          tva?: number | null
          updated_at?: string
          updated_by?: string | null
          valoare_bruta?: number
          valoare_neta?: number | null
          vehicle_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fuel_card_transactions_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "fuel_cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fuel_card_transactions_fuel_entry_id_fkey"
            columns: ["fuel_entry_id"]
            isOneToOne: false
            referencedRelation: "fuel_entries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fuel_card_transactions_import_id_fkey"
            columns: ["import_id"]
            isOneToOne: false
            referencedRelation: "fuel_card_imports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fuel_card_transactions_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fuel_card_transactions_trip_sheet_id_fkey"
            columns: ["trip_sheet_id"]
            isOneToOne: false
            referencedRelation: "trip_sheets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fuel_card_transactions_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      fuel_cards: {
        Row: {
          amprenta_numar: string | null
          created_at: string
          created_by: string | null
          deleted_at: string | null
          denumire: string | null
          emitent: string
          employee_id: string | null
          id: string
          observatii: string | null
          organization_id: string
          status: Database["public"]["Enums"]["fuel_card_status"]
          ultimele_cifre: string
          updated_at: string
          updated_by: string | null
          valabil_pana: string | null
          vehicle_id: string | null
        }
        Insert: {
          amprenta_numar?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire?: string | null
          emitent: string
          employee_id?: string | null
          id?: string
          observatii?: string | null
          organization_id: string
          status?: Database["public"]["Enums"]["fuel_card_status"]
          ultimele_cifre: string
          updated_at?: string
          updated_by?: string | null
          valabil_pana?: string | null
          vehicle_id?: string | null
        }
        Update: {
          amprenta_numar?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire?: string | null
          emitent?: string
          employee_id?: string | null
          id?: string
          observatii?: string | null
          organization_id?: string
          status?: Database["public"]["Enums"]["fuel_card_status"]
          ultimele_cifre?: string
          updated_at?: string
          updated_by?: string | null
          valabil_pana?: string | null
          vehicle_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fuel_cards_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fuel_cards_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fuel_cards_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      fuel_entries: {
        Row: {
          alimentat_la: string
          cost: number
          created_at: string
          created_by: string | null
          cui_statie: string | null
          deleted_at: string | null
          fisier_bon_path: string | null
          id: string
          litri: number
          numar_bon: string | null
          observatii: string | null
          ocr_propunere: Json | null
          organization_id: string
          plin: boolean
          pret_litru: number | null
          statie: string | null
          trip_sheet_id: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          alimentat_la: string
          cost: number
          created_at?: string
          created_by?: string | null
          cui_statie?: string | null
          deleted_at?: string | null
          fisier_bon_path?: string | null
          id?: string
          litri: number
          numar_bon?: string | null
          observatii?: string | null
          ocr_propunere?: Json | null
          organization_id: string
          plin?: boolean
          pret_litru?: number | null
          statie?: string | null
          trip_sheet_id: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          alimentat_la?: string
          cost?: number
          created_at?: string
          created_by?: string | null
          cui_statie?: string | null
          deleted_at?: string | null
          fisier_bon_path?: string | null
          id?: string
          litri?: number
          numar_bon?: string | null
          observatii?: string | null
          ocr_propunere?: Json | null
          organization_id?: string
          plin?: boolean
          pret_litru?: number | null
          statie?: string | null
          trip_sheet_id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fuel_entries_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fuel_entries_trip_sheet_id_fkey"
            columns: ["trip_sheet_id"]
            isOneToOne: false
            referencedRelation: "trip_sheets"
            referencedColumns: ["id"]
          },
        ]
      }
      holiday_compensation: {
        Row: {
          acordata: boolean
          acordata_la: string | null
          created_at: string
          created_by: string | null
          data_sarbatorii: string
          data_zilei_libere: string | null
          deleted_at: string | null
          employee_id: string
          entry_id: string | null
          id: string
          observatii: string | null
          ore_lucrate: number
          organization_id: string
          spor_procent: number | null
          spor_valoare: number | null
          termen_acordare: string
          tip: Database["public"]["Enums"]["holiday_compensation_type"]
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          acordata?: boolean
          acordata_la?: string | null
          created_at?: string
          created_by?: string | null
          data_sarbatorii: string
          data_zilei_libere?: string | null
          deleted_at?: string | null
          employee_id: string
          entry_id?: string | null
          id?: string
          observatii?: string | null
          ore_lucrate: number
          organization_id: string
          spor_procent?: number | null
          spor_valoare?: number | null
          termen_acordare: string
          tip?: Database["public"]["Enums"]["holiday_compensation_type"]
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          acordata?: boolean
          acordata_la?: string | null
          created_at?: string
          created_by?: string | null
          data_sarbatorii?: string
          data_zilei_libere?: string | null
          deleted_at?: string | null
          employee_id?: string
          entry_id?: string | null
          id?: string
          observatii?: string | null
          ore_lucrate?: number
          organization_id?: string
          spor_procent?: number | null
          spor_valoare?: number | null
          termen_acordare?: string
          tip?: Database["public"]["Enums"]["holiday_compensation_type"]
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "holiday_compensation_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "holiday_compensation_entry_id_fkey"
            columns: ["entry_id"]
            isOneToOne: false
            referencedRelation: "attendance_entries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "holiday_compensation_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      hot_work_permits: {
        Row: {
          created_at: string
          created_by: string | null
          deleted_at: string | null
          emitent_employee_id: string | null
          executant_employee_id: string | null
          executant_extern: string | null
          id: string
          incheiat_la: string | null
          locul: string
          lucrare: string
          masuri: string
          numar: string
          organization_id: string
          status: string
          supraveghetor: string | null
          updated_at: string
          updated_by: string | null
          valabil_de_la: string
          valabil_pana: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          emitent_employee_id?: string | null
          executant_employee_id?: string | null
          executant_extern?: string | null
          id?: string
          incheiat_la?: string | null
          locul: string
          lucrare: string
          masuri: string
          numar: string
          organization_id: string
          status?: string
          supraveghetor?: string | null
          updated_at?: string
          updated_by?: string | null
          valabil_de_la: string
          valabil_pana: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          emitent_employee_id?: string | null
          executant_employee_id?: string | null
          executant_extern?: string | null
          id?: string
          incheiat_la?: string | null
          locul?: string
          lucrare?: string
          masuri?: string
          numar?: string
          organization_id?: string
          status?: string
          supraveghetor?: string | null
          updated_at?: string
          updated_by?: string | null
          valabil_de_la?: string
          valabil_pana?: string
        }
        Relationships: [
          {
            foreignKeyName: "hot_work_permits_emitent_employee_id_fkey"
            columns: ["emitent_employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hot_work_permits_executant_employee_id_fkey"
            columns: ["executant_employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hot_work_permits_org_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      hr_document_templates: {
        Row: {
          activ: boolean
          cod: string
          continut_html: string
          created_at: string
          created_by: string | null
          deleted_at: string | null
          denumire: string
          descriere: string | null
          id: string
          necesita_aprobare: boolean
          organization_id: string | null
          serie: string
          updated_at: string
          updated_by: string | null
          variabile: Json
        }
        Insert: {
          activ?: boolean
          cod: string
          continut_html: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire: string
          descriere?: string | null
          id?: string
          necesita_aprobare?: boolean
          organization_id?: string | null
          serie?: string
          updated_at?: string
          updated_by?: string | null
          variabile?: Json
        }
        Update: {
          activ?: boolean
          cod?: string
          continut_html?: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire?: string
          descriere?: string | null
          id?: string
          necesita_aprobare?: boolean
          organization_id?: string | null
          serie?: string
          updated_at?: string
          updated_by?: string | null
          variabile?: Json
        }
        Relationships: [
          {
            foreignKeyName: "hr_document_templates_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      hr_issued_documents: {
        Row: {
          anulat_la: string | null
          cod_verificare: string | null
          continut_checksum: string
          continut_html: string | null
          contract_id: string | null
          created_at: string
          created_by: string | null
          date_document: Json
          deleted_at: string | null
          emis_de: string | null
          emis_la: string
          employee_id: string
          fisier_path: string | null
          id: string
          motiv_anulare: string | null
          numar: number
          numar_afisat: string
          organization_id: string
          scop: string | null
          serie: string
          template_id: string | null
          titlu: string
          updated_at: string
          updated_by: string | null
          valabil_pana: string | null
        }
        Insert: {
          anulat_la?: string | null
          cod_verificare?: string | null
          continut_checksum: string
          continut_html?: string | null
          contract_id?: string | null
          created_at?: string
          created_by?: string | null
          date_document?: Json
          deleted_at?: string | null
          emis_de?: string | null
          emis_la?: string
          employee_id: string
          fisier_path?: string | null
          id?: string
          motiv_anulare?: string | null
          numar: number
          numar_afisat: string
          organization_id: string
          scop?: string | null
          serie: string
          template_id?: string | null
          titlu: string
          updated_at?: string
          updated_by?: string | null
          valabil_pana?: string | null
        }
        Update: {
          anulat_la?: string | null
          cod_verificare?: string | null
          continut_checksum?: string
          continut_html?: string | null
          contract_id?: string | null
          created_at?: string
          created_by?: string | null
          date_document?: Json
          deleted_at?: string | null
          emis_de?: string | null
          emis_la?: string
          employee_id?: string
          fisier_path?: string | null
          id?: string
          motiv_anulare?: string | null
          numar?: number
          numar_afisat?: string
          organization_id?: string
          scop?: string | null
          serie?: string
          template_id?: string | null
          titlu?: string
          updated_at?: string
          updated_by?: string | null
          valabil_pana?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "hr_issued_documents_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "employment_contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hr_issued_documents_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hr_issued_documents_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hr_issued_documents_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "hr_document_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      import_uploads: {
        Row: {
          cale: string
          consumat_la: string | null
          created_at: string
          created_by: string | null
          deleted_at: string | null
          id: string
          organization_id: string
          resursa: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          cale: string
          consumat_la?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          id?: string
          organization_id: string
          resursa: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          cale?: string
          consumat_la?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          id?: string
          organization_id?: string
          resursa?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "import_uploads_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      inrolare_ciorne: {
        Row: {
          autor_id: string
          created_at: string
          created_by: string | null
          date: Json
          deleted_at: string | null
          eticheta: string | null
          expira_la: string
          id: string
          organization_id: string
          pas: number
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          autor_id: string
          created_at?: string
          created_by?: string | null
          date?: Json
          deleted_at?: string | null
          eticheta?: string | null
          expira_la?: string
          id?: string
          organization_id: string
          pas?: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          autor_id?: string
          created_at?: string
          created_by?: string | null
          date?: Json
          deleted_at?: string | null
          eticheta?: string | null
          expira_la?: string
          id?: string
          organization_id?: string
          pas?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "inrolare_ciorne_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      inventory_allocations: {
        Row: {
          confirmat_de_angajat_la: string | null
          created_at: string
          created_by: string | null
          deleted_at: string | null
          employee_id: string
          id: string
          item_id: string
          observatii: string | null
          organization_id: string
          predat_la: string
          pv_document_path: string | null
          returnat_la: string | null
          stare_la_predare: Database["public"]["Enums"]["inventory_item_stare"]
          stare_la_returnare:
            | Database["public"]["Enums"]["inventory_item_stare"]
            | null
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          confirmat_de_angajat_la?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          employee_id: string
          id?: string
          item_id: string
          observatii?: string | null
          organization_id: string
          predat_la?: string
          pv_document_path?: string | null
          returnat_la?: string | null
          stare_la_predare?: Database["public"]["Enums"]["inventory_item_stare"]
          stare_la_returnare?:
            | Database["public"]["Enums"]["inventory_item_stare"]
            | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          confirmat_de_angajat_la?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          employee_id?: string
          id?: string
          item_id?: string
          observatii?: string | null
          organization_id?: string
          predat_la?: string
          pv_document_path?: string | null
          returnat_la?: string | null
          stare_la_predare?: Database["public"]["Enums"]["inventory_item_stare"]
          stare_la_returnare?:
            | Database["public"]["Enums"]["inventory_item_stare"]
            | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "inventory_allocations_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_allocations_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "inventory_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_allocations_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      inventory_categories: {
        Row: {
          activ: boolean
          cod: string
          created_at: string
          created_by: string | null
          deleted_at: string | null
          denumire: string
          descriere: string | null
          id: string
          ordine: number
          organization_id: string | null
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          activ?: boolean
          cod: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire: string
          descriere?: string | null
          id?: string
          ordine?: number
          organization_id?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          activ?: boolean
          cod?: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire?: string
          descriere?: string | null
          id?: string
          ordine?: number
          organization_id?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "inventory_categories_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      inventory_import_batches: {
        Row: {
          created_at: string
          created_by: string | null
          deleted_at: string | null
          erori: Json
          fisier_nume: string
          fisier_path: string | null
          id: string
          importat_de: string | null
          importat_la: string
          motiv_revocare: string | null
          organization_id: string
          randuri_esuate: number
          randuri_importate: number
          randuri_total: number
          revocat_de: string | null
          revocat_la: string | null
          status: Database["public"]["Enums"]["inventory_import_status"]
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          erori?: Json
          fisier_nume: string
          fisier_path?: string | null
          id?: string
          importat_de?: string | null
          importat_la?: string
          motiv_revocare?: string | null
          organization_id: string
          randuri_esuate?: number
          randuri_importate?: number
          randuri_total?: number
          revocat_de?: string | null
          revocat_la?: string | null
          status?: Database["public"]["Enums"]["inventory_import_status"]
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          erori?: Json
          fisier_nume?: string
          fisier_path?: string | null
          id?: string
          importat_de?: string | null
          importat_la?: string
          motiv_revocare?: string | null
          organization_id?: string
          randuri_esuate?: number
          randuri_importate?: number
          randuri_total?: number
          revocat_de?: string | null
          revocat_la?: string | null
          status?: Database["public"]["Enums"]["inventory_import_status"]
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "inventory_import_batches_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      inventory_items: {
        Row: {
          category_id: string | null
          created_at: string
          created_by: string | null
          data_achizitie: string | null
          denumire: string
          garantie_expira: string | null
          id: string
          import_batch_id: string | null
          locatie: string | null
          model: string | null
          numar_inventar: string
          observatii: string | null
          organization_id: string
          producator: string | null
          serie: string | null
          stare: Database["public"]["Enums"]["inventory_item_stare"]
          status: Database["public"]["Enums"]["inventory_item_status"]
          updated_at: string
          updated_by: string | null
          valoare: number | null
        }
        Insert: {
          category_id?: string | null
          created_at?: string
          created_by?: string | null
          data_achizitie?: string | null
          denumire: string
          garantie_expira?: string | null
          id?: string
          import_batch_id?: string | null
          locatie?: string | null
          model?: string | null
          numar_inventar: string
          observatii?: string | null
          organization_id: string
          producator?: string | null
          serie?: string | null
          stare?: Database["public"]["Enums"]["inventory_item_stare"]
          status?: Database["public"]["Enums"]["inventory_item_status"]
          updated_at?: string
          updated_by?: string | null
          valoare?: number | null
        }
        Update: {
          category_id?: string | null
          created_at?: string
          created_by?: string | null
          data_achizitie?: string | null
          denumire?: string
          garantie_expira?: string | null
          id?: string
          import_batch_id?: string | null
          locatie?: string | null
          model?: string | null
          numar_inventar?: string
          observatii?: string | null
          organization_id?: string
          producator?: string | null
          serie?: string | null
          stare?: Database["public"]["Enums"]["inventory_item_stare"]
          status?: Database["public"]["Enums"]["inventory_item_status"]
          updated_at?: string
          updated_by?: string | null
          valoare?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "inventory_items_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "inventory_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_items_import_batch_id_fkey"
            columns: ["import_batch_id"]
            isOneToOne: false
            referencedRelation: "inventory_import_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_items_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      invitations: {
        Row: {
          accepted_at: string | null
          accepted_by: string | null
          created_at: string
          created_by: string | null
          deleted_at: string | null
          email: string
          employee_id: string | null
          expires_at: string
          id: string
          invited_by: string | null
          nume: string | null
          organization_id: string
          prenume: string | null
          role: Database["public"]["Enums"]["app_role"]
          status: Database["public"]["Enums"]["invitation_status"]
          telefon: string | null
          token_hash: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          accepted_at?: string | null
          accepted_by?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          email: string
          employee_id?: string | null
          expires_at: string
          id?: string
          invited_by?: string | null
          nume?: string | null
          organization_id: string
          prenume?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          status?: Database["public"]["Enums"]["invitation_status"]
          telefon?: string | null
          token_hash: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          accepted_at?: string | null
          accepted_by?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          email?: string
          employee_id?: string | null
          expires_at?: string
          id?: string
          invited_by?: string | null
          nume?: string | null
          organization_id?: string
          prenume?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          status?: Database["public"]["Enums"]["invitation_status"]
          telefon?: string | null
          token_hash?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "invitations_employee_fk"
            columns: ["employee_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id", "organization_id"]
          },
          {
            foreignKeyName: "invitations_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      iscir_authorizations: {
        Row: {
          conditii: string | null
          created_at: string
          created_by: string | null
          deleted_at: string | null
          emis_la: string | null
          emitent: string
          equipment_id: string
          id: string
          inlocuita_de_id: string | null
          motiv_suspendare: string | null
          numar: string | null
          organization_id: string
          reactivata_la: string | null
          regim: Database["public"]["Enums"]["iscir_regim"]
          scadenta_verificare_tehnica: string | null
          suspendata_la: string | null
          tip: string
          updated_at: string
          updated_by: string | null
          valabil_pana: string
        }
        Insert: {
          conditii?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          emis_la?: string | null
          emitent?: string
          equipment_id: string
          id?: string
          inlocuita_de_id?: string | null
          motiv_suspendare?: string | null
          numar?: string | null
          organization_id: string
          reactivata_la?: string | null
          regim?: Database["public"]["Enums"]["iscir_regim"]
          scadenta_verificare_tehnica?: string | null
          suspendata_la?: string | null
          tip: string
          updated_at?: string
          updated_by?: string | null
          valabil_pana: string
        }
        Update: {
          conditii?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          emis_la?: string | null
          emitent?: string
          equipment_id?: string
          id?: string
          inlocuita_de_id?: string | null
          motiv_suspendare?: string | null
          numar?: string | null
          organization_id?: string
          reactivata_la?: string | null
          regim?: Database["public"]["Enums"]["iscir_regim"]
          scadenta_verificare_tehnica?: string | null
          suspendata_la?: string | null
          tip?: string
          updated_at?: string
          updated_by?: string | null
          valabil_pana?: string
        }
        Relationships: [
          {
            foreignKeyName: "iscir_authorizations_equipment_id_fkey"
            columns: ["equipment_id"]
            isOneToOne: false
            referencedRelation: "equipment"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "iscir_authorizations_inlocuita_de_fkey"
            columns: ["inlocuita_de_id"]
            isOneToOne: false
            referencedRelation: "iscir_authorizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "iscir_authorizations_org_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      job_descriptions: {
        Row: {
          activ: boolean
          atributii: Json
          competente: Json
          continut: string | null
          contract_id: string | null
          created_at: string
          created_by: string | null
          deleted_at: string | null
          employee_id: string | null
          fisier_path: string | null
          id: string
          job_position_id: string | null
          organization_id: string
          semnat_de_angajat: boolean
          semnat_la: string | null
          semnatura_ip: string | null
          subordonare: string | null
          titlu: string
          updated_at: string
          updated_by: string | null
          valabil_de_la: string
          valabil_pana: string | null
          versiune: number
        }
        Insert: {
          activ?: boolean
          atributii?: Json
          competente?: Json
          continut?: string | null
          contract_id?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          employee_id?: string | null
          fisier_path?: string | null
          id?: string
          job_position_id?: string | null
          organization_id: string
          semnat_de_angajat?: boolean
          semnat_la?: string | null
          semnatura_ip?: string | null
          subordonare?: string | null
          titlu: string
          updated_at?: string
          updated_by?: string | null
          valabil_de_la: string
          valabil_pana?: string | null
          versiune?: number
        }
        Update: {
          activ?: boolean
          atributii?: Json
          competente?: Json
          continut?: string | null
          contract_id?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          employee_id?: string | null
          fisier_path?: string | null
          id?: string
          job_position_id?: string | null
          organization_id?: string
          semnat_de_angajat?: boolean
          semnat_la?: string | null
          semnatura_ip?: string | null
          subordonare?: string | null
          titlu?: string
          updated_at?: string
          updated_by?: string | null
          valabil_de_la?: string
          valabil_pana?: string | null
          versiune?: number
        }
        Relationships: [
          {
            foreignKeyName: "job_descriptions_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "employment_contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "job_descriptions_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "job_descriptions_job_position_id_fkey"
            columns: ["job_position_id"]
            isOneToOne: false
            referencedRelation: "job_positions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "job_descriptions_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      job_positions: {
        Row: {
          activ: boolean
          cod: string
          cod_cor: string | null
          created_at: string
          created_by: string | null
          deleted_at: string | null
          denumire: string
          descriere: string | null
          id: string
          nivel_studii: string | null
          organization_id: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          activ?: boolean
          cod: string
          cod_cor?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire: string
          descriere?: string | null
          id?: string
          nivel_studii?: string | null
          organization_id: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          activ?: boolean
          cod?: string
          cod_cor?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire?: string
          descriere?: string | null
          id?: string
          nivel_studii?: string | null
          organization_id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "job_positions_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      kpi_evaluari_lunare: {
        Row: {
          an: number
          concluzie: string | null
          created_at: string
          created_by: string | null
          deleted_at: string | null
          employee_id: string
          evaluator_id: string | null
          finalizat_la: string | null
          id: string
          luna: number
          organization_id: string
          perioada: string
          scor_procent: number | null
          set_id: string
          status: Database["public"]["Enums"]["evaluation_status"]
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          an: number
          concluzie?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          employee_id: string
          evaluator_id?: string | null
          finalizat_la?: string | null
          id?: string
          luna: number
          organization_id: string
          perioada?: string
          scor_procent?: number | null
          set_id: string
          status?: Database["public"]["Enums"]["evaluation_status"]
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          an?: number
          concluzie?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          employee_id?: string
          evaluator_id?: string | null
          finalizat_la?: string | null
          id?: string
          luna?: number
          organization_id?: string
          perioada?: string
          scor_procent?: number | null
          set_id?: string
          status?: Database["public"]["Enums"]["evaluation_status"]
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "kpi_evaluari_lunare_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "kpi_evaluari_lunare_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "kpi_evaluari_lunare_set_id_fkey"
            columns: ["set_id"]
            isOneToOne: false
            referencedRelation: "kpi_seturi"
            referencedColumns: ["id"]
          },
        ]
      }
      kpi_indicatori: {
        Row: {
          cod: string
          created_at: string
          created_by: string | null
          deleted_at: string | null
          denumire: string
          descriere: string | null
          id: string
          ordine: number
          organization_id: string
          pondere: number
          scala_max: number | null
          sens: Database["public"]["Enums"]["kpi_sens"] | null
          set_id: string
          tinta_implicita: number | null
          tip: Database["public"]["Enums"]["kpi_indicator_tip"]
          unitate: string | null
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          cod: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire: string
          descriere?: string | null
          id?: string
          ordine?: number
          organization_id: string
          pondere: number
          scala_max?: number | null
          sens?: Database["public"]["Enums"]["kpi_sens"] | null
          set_id: string
          tinta_implicita?: number | null
          tip: Database["public"]["Enums"]["kpi_indicator_tip"]
          unitate?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          cod?: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire?: string
          descriere?: string | null
          id?: string
          ordine?: number
          organization_id?: string
          pondere?: number
          scala_max?: number | null
          sens?: Database["public"]["Enums"]["kpi_sens"] | null
          set_id?: string
          tinta_implicita?: number | null
          tip?: Database["public"]["Enums"]["kpi_indicator_tip"]
          unitate?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "kpi_indicatori_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "kpi_indicatori_set_id_fkey"
            columns: ["set_id"]
            isOneToOne: false
            referencedRelation: "kpi_seturi"
            referencedColumns: ["id"]
          },
        ]
      }
      kpi_seturi: {
        Row: {
          activ: boolean
          created_at: string
          created_by: string | null
          deleted_at: string | null
          denumire: string
          descriere: string | null
          functie: string
          functie_norm: string
          id: string
          organization_id: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          activ?: boolean
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire: string
          descriere?: string | null
          functie: string
          functie_norm?: string
          id?: string
          organization_id: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          activ?: boolean
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire?: string
          descriere?: string | null
          functie?: string
          functie_norm?: string
          id?: string
          organization_id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "kpi_seturi_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      kpi_tinte_angajat: {
        Row: {
          created_at: string
          created_by: string | null
          deleted_at: string | null
          employee_id: string
          id: string
          indicator_id: string
          motiv: string | null
          organization_id: string
          tinta: number
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          employee_id: string
          id?: string
          indicator_id: string
          motiv?: string | null
          organization_id: string
          tinta: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          employee_id?: string
          id?: string
          indicator_id?: string
          motiv?: string | null
          organization_id?: string
          tinta?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "kpi_tinte_angajat_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "kpi_tinte_angajat_indicator_id_fkey"
            columns: ["indicator_id"]
            isOneToOne: false
            referencedRelation: "kpi_indicatori"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "kpi_tinte_angajat_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      kpi_valori: {
        Row: {
          cod: string
          comentariu: string | null
          created_at: string
          created_by: string | null
          deleted_at: string | null
          denumire: string
          evaluare_id: string
          id: string
          indicator_id: string | null
          nota: number | null
          ordine: number
          organization_id: string
          pondere: number
          procent: number | null
          realizat: number | null
          scala_max: number | null
          sens: Database["public"]["Enums"]["kpi_sens"] | null
          tinta: number | null
          tip: Database["public"]["Enums"]["kpi_indicator_tip"]
          unitate: string | null
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          cod: string
          comentariu?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire: string
          evaluare_id: string
          id?: string
          indicator_id?: string | null
          nota?: number | null
          ordine?: number
          organization_id: string
          pondere: number
          procent?: number | null
          realizat?: number | null
          scala_max?: number | null
          sens?: Database["public"]["Enums"]["kpi_sens"] | null
          tinta?: number | null
          tip: Database["public"]["Enums"]["kpi_indicator_tip"]
          unitate?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          cod?: string
          comentariu?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire?: string
          evaluare_id?: string
          id?: string
          indicator_id?: string | null
          nota?: number | null
          ordine?: number
          organization_id?: string
          pondere?: number
          procent?: number | null
          realizat?: number | null
          scala_max?: number | null
          sens?: Database["public"]["Enums"]["kpi_sens"] | null
          tinta?: number | null
          tip?: Database["public"]["Enums"]["kpi_indicator_tip"]
          unitate?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "kpi_valori_evaluare_id_fkey"
            columns: ["evaluare_id"]
            isOneToOne: false
            referencedRelation: "kpi_evaluari_lunare"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "kpi_valori_indicator_id_fkey"
            columns: ["indicator_id"]
            isOneToOne: false
            referencedRelation: "kpi_indicatori"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "kpi_valori_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      leave_accruals: {
        Row: {
          an: number
          created_at: string
          created_by: string | null
          data_eveniment: string
          delta: number
          employee_id: string
          eveniment: Database["public"]["Enums"]["leave_accrual_event"]
          id: string
          leave_request_id: string | null
          leave_type_id: string
          motiv: string
          organization_id: string
          sold_dupa: number | null
        }
        Insert: {
          an: number
          created_at?: string
          created_by?: string | null
          data_eveniment?: string
          delta: number
          employee_id: string
          eveniment: Database["public"]["Enums"]["leave_accrual_event"]
          id?: string
          leave_request_id?: string | null
          leave_type_id: string
          motiv: string
          organization_id: string
          sold_dupa?: number | null
        }
        Update: {
          an?: number
          created_at?: string
          created_by?: string | null
          data_eveniment?: string
          delta?: number
          employee_id?: string
          eveniment?: Database["public"]["Enums"]["leave_accrual_event"]
          id?: string
          leave_request_id?: string | null
          leave_type_id?: string
          motiv?: string
          organization_id?: string
          sold_dupa?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "leave_accruals_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leave_accruals_leave_request_id_fkey"
            columns: ["leave_request_id"]
            isOneToOne: false
            referencedRelation: "leave_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leave_accruals_leave_type_id_fkey"
            columns: ["leave_type_id"]
            isOneToOne: false
            referencedRelation: "leave_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leave_accruals_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      leave_balances: {
        Row: {
          an: number
          created_at: string
          deleted_at: string | null
          drept_anual: number
          employee_id: string
          folosite: number
          id: string
          in_asteptare: number
          leave_type_id: string
          organization_id: string
          ramase: number | null
          reportate: number
          termen_folosire_reportate: string | null
          updated_at: string
        }
        Insert: {
          an: number
          created_at?: string
          deleted_at?: string | null
          drept_anual?: number
          employee_id: string
          folosite?: number
          id?: string
          in_asteptare?: number
          leave_type_id: string
          organization_id: string
          ramase?: number | null
          reportate?: number
          termen_folosire_reportate?: string | null
          updated_at?: string
        }
        Update: {
          an?: number
          created_at?: string
          deleted_at?: string | null
          drept_anual?: number
          employee_id?: string
          folosite?: number
          id?: string
          in_asteptare?: number
          leave_type_id?: string
          organization_id?: string
          ramase?: number | null
          reportate?: number
          termen_folosire_reportate?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "leave_balances_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leave_balances_leave_type_id_fkey"
            columns: ["leave_type_id"]
            isOneToOne: false
            referencedRelation: "leave_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leave_balances_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      leave_entitlement_rules: {
        Row: {
          activ: boolean
          categorie: string | null
          cod_cor: string | null
          created_at: string
          deleted_at: string | null
          denumire: string
          department_id: string | null
          id: string
          job_position_id: string | null
          leave_type_id: string
          organization_id: string
          temei_legal: string | null
          tip_criteriu: Database["public"]["Enums"]["leave_rule_criterion"]
          updated_at: string
          valabil_de_la: string
          valabil_pana_la: string | null
          valoare_text: string | null
          vechime_ani_min: number | null
          zile_suplimentare: number
        }
        Insert: {
          activ?: boolean
          categorie?: string | null
          cod_cor?: string | null
          created_at?: string
          deleted_at?: string | null
          denumire: string
          department_id?: string | null
          id?: string
          job_position_id?: string | null
          leave_type_id: string
          organization_id: string
          temei_legal?: string | null
          tip_criteriu: Database["public"]["Enums"]["leave_rule_criterion"]
          updated_at?: string
          valabil_de_la?: string
          valabil_pana_la?: string | null
          valoare_text?: string | null
          vechime_ani_min?: number | null
          zile_suplimentare: number
        }
        Update: {
          activ?: boolean
          categorie?: string | null
          cod_cor?: string | null
          created_at?: string
          deleted_at?: string | null
          denumire?: string
          department_id?: string | null
          id?: string
          job_position_id?: string | null
          leave_type_id?: string
          organization_id?: string
          temei_legal?: string | null
          tip_criteriu?: Database["public"]["Enums"]["leave_rule_criterion"]
          updated_at?: string
          valabil_de_la?: string
          valabil_pana_la?: string | null
          valoare_text?: string | null
          vechime_ani_min?: number | null
          zile_suplimentare?: number
        }
        Relationships: [
          {
            foreignKeyName: "leave_entitlement_rules_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leave_entitlement_rules_job_position_id_fkey"
            columns: ["job_position_id"]
            isOneToOne: false
            referencedRelation: "job_positions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leave_entitlement_rules_leave_type_id_fkey"
            columns: ["leave_type_id"]
            isOneToOne: false
            referencedRelation: "leave_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leave_entitlement_rules_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      leave_request_days: {
        Row: {
          created_at: string
          data: string
          este_lucratoare: boolean
          id: string
          leave_request_id: string
          organization_id: string
          portiune: Database["public"]["Enums"]["leave_day_portion"]
          status: Database["public"]["Enums"]["leave_request_status"]
          updated_at: string
        }
        Insert: {
          created_at?: string
          data: string
          este_lucratoare?: boolean
          id?: string
          leave_request_id: string
          organization_id: string
          portiune?: Database["public"]["Enums"]["leave_day_portion"]
          status?: Database["public"]["Enums"]["leave_request_status"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          data?: string
          este_lucratoare?: boolean
          id?: string
          leave_request_id?: string
          organization_id?: string
          portiune?: Database["public"]["Enums"]["leave_day_portion"]
          status?: Database["public"]["Enums"]["leave_request_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "leave_request_days_leave_request_id_fkey"
            columns: ["leave_request_id"]
            isOneToOne: false
            referencedRelation: "leave_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leave_request_days_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      leave_requests: {
        Row: {
          atasament_path: string | null
          created_at: string
          created_by: string | null
          data_inceput: string
          data_sfarsit: string
          decis_de: string | null
          decis_la: string | null
          deleted_at: string | null
          employee_id: string
          flow_id: string | null
          id: string
          intrerupe_alte_concedii: boolean
          leave_type_id: string
          leave_variant_id: string | null
          medical_code_id: string | null
          motiv: string | null
          motiv_respingere: string | null
          numar_certificat: string | null
          organization_id: string
          pas_curent: number
          portiune_inceput: Database["public"]["Enums"]["leave_day_portion"]
          portiune_sfarsit: Database["public"]["Enums"]["leave_day_portion"]
          serie_certificat: string | null
          status: Database["public"]["Enums"]["leave_request_status"]
          trimisa_la: string | null
          updated_at: string
          zile_calendaristice: number
          zile_lucratoare: number
        }
        Insert: {
          atasament_path?: string | null
          created_at?: string
          created_by?: string | null
          data_inceput: string
          data_sfarsit: string
          decis_de?: string | null
          decis_la?: string | null
          deleted_at?: string | null
          employee_id: string
          flow_id?: string | null
          id?: string
          intrerupe_alte_concedii?: boolean
          leave_type_id: string
          leave_variant_id?: string | null
          medical_code_id?: string | null
          motiv?: string | null
          motiv_respingere?: string | null
          numar_certificat?: string | null
          organization_id: string
          pas_curent?: number
          portiune_inceput?: Database["public"]["Enums"]["leave_day_portion"]
          portiune_sfarsit?: Database["public"]["Enums"]["leave_day_portion"]
          serie_certificat?: string | null
          status?: Database["public"]["Enums"]["leave_request_status"]
          trimisa_la?: string | null
          updated_at?: string
          zile_calendaristice?: number
          zile_lucratoare?: number
        }
        Update: {
          atasament_path?: string | null
          created_at?: string
          created_by?: string | null
          data_inceput?: string
          data_sfarsit?: string
          decis_de?: string | null
          decis_la?: string | null
          deleted_at?: string | null
          employee_id?: string
          flow_id?: string | null
          id?: string
          intrerupe_alte_concedii?: boolean
          leave_type_id?: string
          leave_variant_id?: string | null
          medical_code_id?: string | null
          motiv?: string | null
          motiv_respingere?: string | null
          numar_certificat?: string | null
          organization_id?: string
          pas_curent?: number
          portiune_inceput?: Database["public"]["Enums"]["leave_day_portion"]
          portiune_sfarsit?: Database["public"]["Enums"]["leave_day_portion"]
          serie_certificat?: string | null
          status?: Database["public"]["Enums"]["leave_request_status"]
          trimisa_la?: string | null
          updated_at?: string
          zile_calendaristice?: number
          zile_lucratoare?: number
        }
        Relationships: [
          {
            foreignKeyName: "leave_requests_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leave_requests_flow_id_fkey"
            columns: ["flow_id"]
            isOneToOne: false
            referencedRelation: "approval_flows"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leave_requests_leave_type_id_fkey"
            columns: ["leave_type_id"]
            isOneToOne: false
            referencedRelation: "leave_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leave_requests_leave_variant_id_fkey"
            columns: ["leave_variant_id"]
            isOneToOne: false
            referencedRelation: "leave_type_variants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leave_requests_medical_code_id_fkey"
            columns: ["medical_code_id"]
            isOneToOne: false
            referencedRelation: "medical_leave_codes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leave_requests_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      leave_type_variants: {
        Row: {
          activ: boolean
          cod: string
          conditie_descriere: string
          conditie_tip: Database["public"]["Enums"]["leave_variant_condition"]
          created_at: string
          created_by: string | null
          deleted_at: string | null
          denumire: string
          id: string
          leave_type_key: string
          necesita_document: boolean
          ordine: number
          organization_id: string | null
          temei_legal: string | null
          updated_at: string
          updated_by: string | null
          zile: number
        }
        Insert: {
          activ?: boolean
          cod: string
          conditie_descriere: string
          conditie_tip: Database["public"]["Enums"]["leave_variant_condition"]
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire: string
          id?: string
          leave_type_key: string
          necesita_document?: boolean
          ordine?: number
          organization_id?: string | null
          temei_legal?: string | null
          updated_at?: string
          updated_by?: string | null
          zile: number
        }
        Update: {
          activ?: boolean
          cod?: string
          conditie_descriere?: string
          conditie_tip?: Database["public"]["Enums"]["leave_variant_condition"]
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire?: string
          id?: string
          leave_type_key?: string
          necesita_document?: boolean
          ordine?: number
          organization_id?: string | null
          temei_legal?: string | null
          updated_at?: string
          updated_by?: string | null
          zile?: number
        }
        Relationships: [
          {
            foreignKeyName: "leave_type_variants_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      leave_types: {
        Row: {
          activ: boolean
          created_at: string
          culoare: string
          deleted_at: string | null
          denumire: string
          id: string
          intrerupe_alte_concedii: boolean
          key: string
          mod_rotunjire_acumulare: Database["public"]["Enums"]["leave_rounding_mode"]
          necesita_document: boolean
          organization_id: string
          plafon_anual_zile: number | null
          plafon_reportare_zile: number | null
          reglementat: boolean
          scade_din_sold: boolean
          se_reporteaza: boolean
          suspenda_contract: boolean
          temei_legal: string | null
          termen_reportare: number | null
          tip_zi_pontaj: Database["public"]["Enums"]["attendance_day_type"]
          updated_at: string
          valabil_de_la: string
          zile_implicite: number
        }
        Insert: {
          activ?: boolean
          created_at?: string
          culoare?: string
          deleted_at?: string | null
          denumire: string
          id?: string
          intrerupe_alte_concedii?: boolean
          key: string
          mod_rotunjire_acumulare?: Database["public"]["Enums"]["leave_rounding_mode"]
          necesita_document?: boolean
          organization_id: string
          plafon_anual_zile?: number | null
          plafon_reportare_zile?: number | null
          reglementat?: boolean
          scade_din_sold?: boolean
          se_reporteaza?: boolean
          suspenda_contract?: boolean
          temei_legal?: string | null
          termen_reportare?: number | null
          tip_zi_pontaj?: Database["public"]["Enums"]["attendance_day_type"]
          updated_at?: string
          valabil_de_la?: string
          zile_implicite?: number
        }
        Update: {
          activ?: boolean
          created_at?: string
          culoare?: string
          deleted_at?: string | null
          denumire?: string
          id?: string
          intrerupe_alte_concedii?: boolean
          key?: string
          mod_rotunjire_acumulare?: Database["public"]["Enums"]["leave_rounding_mode"]
          necesita_document?: boolean
          organization_id?: string
          plafon_anual_zile?: number | null
          plafon_reportare_zile?: number | null
          reglementat?: boolean
          scade_din_sold?: boolean
          se_reporteaza?: boolean
          suspenda_contract?: boolean
          temei_legal?: string | null
          termen_reportare?: number | null
          tip_zi_pontaj?: Database["public"]["Enums"]["attendance_day_type"]
          updated_at?: string
          valabil_de_la?: string
          zile_implicite?: number
        }
        Relationships: [
          {
            foreignKeyName: "leave_types_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      maintenance_attachments: {
        Row: {
          created_at: string
          created_by: string | null
          deleted_at: string | null
          denumire: string
          entity_id: string
          entity_type: string
          id: string
          marime_bytes: number | null
          mime: string | null
          organization_id: string
          storage_path: string
          tip: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire: string
          entity_id: string
          entity_type: string
          id?: string
          marime_bytes?: number | null
          mime?: string | null
          organization_id: string
          storage_path: string
          tip?: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire?: string
          entity_id?: string
          entity_type?: string
          id?: string
          marime_bytes?: number | null
          mime?: string | null
          organization_id?: string
          storage_path?: string
          tip?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "maintenance_attachments_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      maintenance_intervention_parts: {
        Row: {
          cantitate: number
          cod: string | null
          created_at: string
          created_by: string | null
          deleted_at: string | null
          denumire: string
          id: string
          intervention_id: string
          organization_id: string
          pret_unitar: number
          unitate: string
          updated_at: string
          updated_by: string | null
          valoare: number | null
        }
        Insert: {
          cantitate: number
          cod?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire: string
          id?: string
          intervention_id: string
          organization_id: string
          pret_unitar?: number
          unitate?: string
          updated_at?: string
          updated_by?: string | null
          valoare?: number | null
        }
        Update: {
          cantitate?: number
          cod?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire?: string
          id?: string
          intervention_id?: string
          organization_id?: string
          pret_unitar?: number
          unitate?: string
          updated_at?: string
          updated_by?: string | null
          valoare?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "maintenance_intervention_parts_intervention_id_fkey"
            columns: ["intervention_id"]
            isOneToOne: false
            referencedRelation: "maintenance_interventions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "maintenance_intervention_parts_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      maintenance_interventions: {
        Row: {
          acoperit_de_garantie: boolean
          citire_contor: number | null
          cost_manopera: number
          cost_piese: number
          cost_total: number | null
          created_at: string
          created_by: string | null
          data: string
          deleted_at: string | null
          descriere: string
          durata_ore: number | null
          equipment_id: string
          executant_employee_id: string | null
          executant_extern: string | null
          fault_report_id: string | null
          garantie_lucrare_pana: string | null
          id: string
          numar: string
          numar_document_furnizor: string | null
          observatii: string | null
          oprire_minute: number | null
          ora_start: string | null
          organization_id: string
          piese: string | null
          plan_id: string | null
          rezultat: Database["public"]["Enums"]["maintenance_result"]
          tip: Database["public"]["Enums"]["maintenance_kind"]
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          acoperit_de_garantie?: boolean
          citire_contor?: number | null
          cost_manopera?: number
          cost_piese?: number
          cost_total?: number | null
          created_at?: string
          created_by?: string | null
          data: string
          deleted_at?: string | null
          descriere: string
          durata_ore?: number | null
          equipment_id: string
          executant_employee_id?: string | null
          executant_extern?: string | null
          fault_report_id?: string | null
          garantie_lucrare_pana?: string | null
          id?: string
          numar?: string
          numar_document_furnizor?: string | null
          observatii?: string | null
          oprire_minute?: number | null
          ora_start?: string | null
          organization_id: string
          piese?: string | null
          plan_id?: string | null
          rezultat?: Database["public"]["Enums"]["maintenance_result"]
          tip?: Database["public"]["Enums"]["maintenance_kind"]
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          acoperit_de_garantie?: boolean
          citire_contor?: number | null
          cost_manopera?: number
          cost_piese?: number
          cost_total?: number | null
          created_at?: string
          created_by?: string | null
          data?: string
          deleted_at?: string | null
          descriere?: string
          durata_ore?: number | null
          equipment_id?: string
          executant_employee_id?: string | null
          executant_extern?: string | null
          fault_report_id?: string | null
          garantie_lucrare_pana?: string | null
          id?: string
          numar?: string
          numar_document_furnizor?: string | null
          observatii?: string | null
          oprire_minute?: number | null
          ora_start?: string | null
          organization_id?: string
          piese?: string | null
          plan_id?: string | null
          rezultat?: Database["public"]["Enums"]["maintenance_result"]
          tip?: Database["public"]["Enums"]["maintenance_kind"]
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "maintenance_interventions_equipment_id_fkey"
            columns: ["equipment_id"]
            isOneToOne: false
            referencedRelation: "equipment"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "maintenance_interventions_executant_employee_id_fkey"
            columns: ["executant_employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "maintenance_interventions_fault_report_id_fkey"
            columns: ["fault_report_id"]
            isOneToOne: false
            referencedRelation: "fault_reports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "maintenance_interventions_org_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "maintenance_interventions_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "maintenance_plans"
            referencedColumns: ["id"]
          },
        ]
      }
      maintenance_plans: {
        Row: {
          activ: boolean
          amanat_pana: string | null
          categorie_legala: string | null
          cost_estimat: number | null
          created_at: string
          created_by: string | null
          data_ancora: string | null
          deleted_at: string | null
          denumire: string
          durata_estimata_ore: number | null
          equipment_id: string
          id: string
          instructiuni: string | null
          mod_calcul: string
          motiv_amanare: string | null
          numar_amanari: number
          oprire_necesara: boolean
          organization_id: string
          periodicitate_contor: number | null
          periodicitate_zile: number | null
          responsabil_employee_id: string | null
          temei_legal: string | null
          tip: Database["public"]["Enums"]["maintenance_kind"]
          tip_contor: Database["public"]["Enums"]["meter_kind"] | null
          ultima_citire_contor: number | null
          ultima_executie: string | null
          updated_at: string
          updated_by: string | null
          urmatoarea_scadenta: string | null
          urmatoarea_scadenta_contor: number | null
        }
        Insert: {
          activ?: boolean
          amanat_pana?: string | null
          categorie_legala?: string | null
          cost_estimat?: number | null
          created_at?: string
          created_by?: string | null
          data_ancora?: string | null
          deleted_at?: string | null
          denumire: string
          durata_estimata_ore?: number | null
          equipment_id: string
          id?: string
          instructiuni?: string | null
          mod_calcul?: string
          motiv_amanare?: string | null
          numar_amanari?: number
          oprire_necesara?: boolean
          organization_id: string
          periodicitate_contor?: number | null
          periodicitate_zile?: number | null
          responsabil_employee_id?: string | null
          temei_legal?: string | null
          tip?: Database["public"]["Enums"]["maintenance_kind"]
          tip_contor?: Database["public"]["Enums"]["meter_kind"] | null
          ultima_citire_contor?: number | null
          ultima_executie?: string | null
          updated_at?: string
          updated_by?: string | null
          urmatoarea_scadenta?: string | null
          urmatoarea_scadenta_contor?: number | null
        }
        Update: {
          activ?: boolean
          amanat_pana?: string | null
          categorie_legala?: string | null
          cost_estimat?: number | null
          created_at?: string
          created_by?: string | null
          data_ancora?: string | null
          deleted_at?: string | null
          denumire?: string
          durata_estimata_ore?: number | null
          equipment_id?: string
          id?: string
          instructiuni?: string | null
          mod_calcul?: string
          motiv_amanare?: string | null
          numar_amanari?: number
          oprire_necesara?: boolean
          organization_id?: string
          periodicitate_contor?: number | null
          periodicitate_zile?: number | null
          responsabil_employee_id?: string | null
          temei_legal?: string | null
          tip?: Database["public"]["Enums"]["maintenance_kind"]
          tip_contor?: Database["public"]["Enums"]["meter_kind"] | null
          ultima_citire_contor?: number | null
          ultima_executie?: string | null
          updated_at?: string
          updated_by?: string | null
          urmatoarea_scadenta?: string | null
          urmatoarea_scadenta_contor?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "maintenance_plans_equipment_id_fkey"
            columns: ["equipment_id"]
            isOneToOne: false
            referencedRelation: "equipment"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "maintenance_plans_org_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "maintenance_plans_responsabil_employee_id_fkey"
            columns: ["responsabil_employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
        ]
      }
      maintenance_rezumat_trimis: {
        Row: {
          created_at: string
          created_by: string | null
          deleted_at: string | null
          entity_id: string
          id: string
          notification_id: string | null
          organization_id: string
          tip: string
          trimis_in: string
          updated_at: string
          updated_by: string | null
          user_id: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          entity_id: string
          id?: string
          notification_id?: string | null
          organization_id: string
          tip: string
          trimis_in?: string
          updated_at?: string
          updated_by?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          entity_id?: string
          id?: string
          notification_id?: string | null
          organization_id?: string
          tip?: string
          trimis_in?: string
          updated_at?: string
          updated_by?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "maintenance_rezumat_trimis_notification_id_fkey"
            columns: ["notification_id"]
            isOneToOne: false
            referencedRelation: "notifications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "maintenance_rezumat_trimis_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      maintenance_settings: {
        Row: {
          cost_ora_oprire: number | null
          created_at: string
          created_by: string | null
          deleted_at: string | null
          id: string
          inchidere_automata_zile: number
          ore_functionare_pe_zi: number
          organization_id: string
          prag_avertizare_zile: number
          prag_contor_necitit_zile: number
          praguri_alerta_zile: number[]
          responsabili: string[]
          rsvti_employee_id: string | null
          updated_at: string
          updated_by: string | null
          zile_pe_saptamana: number
        }
        Insert: {
          cost_ora_oprire?: number | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          id?: string
          inchidere_automata_zile?: number
          ore_functionare_pe_zi?: number
          organization_id: string
          prag_avertizare_zile?: number
          prag_contor_necitit_zile?: number
          praguri_alerta_zile?: number[]
          responsabili?: string[]
          rsvti_employee_id?: string | null
          updated_at?: string
          updated_by?: string | null
          zile_pe_saptamana?: number
        }
        Update: {
          cost_ora_oprire?: number | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          id?: string
          inchidere_automata_zile?: number
          ore_functionare_pe_zi?: number
          organization_id?: string
          prag_avertizare_zile?: number
          prag_contor_necitit_zile?: number
          praguri_alerta_zile?: number[]
          responsabili?: string[]
          rsvti_employee_id?: string | null
          updated_at?: string
          updated_by?: string | null
          zile_pe_saptamana?: number
        }
        Relationships: [
          {
            foreignKeyName: "maintenance_settings_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "maintenance_settings_rsvti_employee_id_fkey"
            columns: ["rsvti_employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
        ]
      }
      medical_leave_codes: {
        Row: {
          cod: string
          created_at: string
          deleted_at: string | null
          denumire: string
          id: string
          luni_baza_calcul: number
          plafon_salarii_minime: number | null
          platitor: Database["public"]["Enums"]["medical_payer"]
          procent: number
          retine_cas: boolean
          retine_cass: boolean
          retine_impozit: boolean
          temei_legal: string | null
          updated_at: string
          valabil_de_la: string
          valabil_pana_la: string | null
          zile_angajator: number
        }
        Insert: {
          cod: string
          created_at?: string
          deleted_at?: string | null
          denumire: string
          id?: string
          luni_baza_calcul?: number
          plafon_salarii_minime?: number | null
          platitor: Database["public"]["Enums"]["medical_payer"]
          procent: number
          retine_cas?: boolean
          retine_cass?: boolean
          retine_impozit?: boolean
          temei_legal?: string | null
          updated_at?: string
          valabil_de_la: string
          valabil_pana_la?: string | null
          zile_angajator?: number
        }
        Update: {
          cod?: string
          created_at?: string
          deleted_at?: string | null
          denumire?: string
          id?: string
          luni_baza_calcul?: number
          plafon_salarii_minime?: number | null
          platitor?: Database["public"]["Enums"]["medical_payer"]
          procent?: number
          retine_cas?: boolean
          retine_cass?: boolean
          retine_impozit?: boolean
          temei_legal?: string | null
          updated_at?: string
          valabil_de_la?: string
          valabil_pana_la?: string | null
          zile_angajator?: number
        }
        Relationships: []
      }
      nomenclator_config: {
        Row: {
          avizat_la: string | null
          created_at: string
          created_by: string | null
          deleted_at: string | null
          directia_judeteana: string | null
          id: string
          numar_aviz: string | null
          observatii: string | null
          organization_id: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          avizat_la?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          directia_judeteana?: string | null
          id?: string
          numar_aviz?: string | null
          observatii?: string | null
          organization_id: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          avizat_la?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          directia_judeteana?: string | null
          id?: string
          numar_aviz?: string | null
          observatii?: string | null
          organization_id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "nomenclator_config_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: true
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      nomenclator_dosare: {
        Row: {
          compartiment_cifra: string
          compartiment_denumire: string
          continut: string
          created_at: string
          created_by: string | null
          deleted_at: string | null
          dosar_cifra: number
          id: string
          indicativ: string | null
          observatii: string | null
          organization_id: string
          subdiviziune_denumire: string | null
          subdiviziune_litera: string | null
          termen_pastrare: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          compartiment_cifra: string
          compartiment_denumire: string
          continut: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          dosar_cifra: number
          id?: string
          indicativ?: string | null
          observatii?: string | null
          organization_id: string
          subdiviziune_denumire?: string | null
          subdiviziune_litera?: string | null
          termen_pastrare: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          compartiment_cifra?: string
          compartiment_denumire?: string
          continut?: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          dosar_cifra?: number
          id?: string
          indicativ?: string | null
          observatii?: string | null
          organization_id?: string
          subdiviziune_denumire?: string | null
          subdiviziune_litera?: string | null
          termen_pastrare?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "nomenclator_dosare_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      nomenclator_tipuri: {
        Row: {
          created_at: string
          created_by: string | null
          deleted_at: string | null
          dosar_id: string
          id: string
          organization_id: string
          tip_document: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          dosar_id: string
          id?: string
          organization_id: string
          tip_document: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          dosar_id?: string
          id?: string
          organization_id?: string
          tip_document?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "nomenclator_tipuri_dosar_id_fkey"
            columns: ["dosar_id"]
            isOneToOne: false
            referencedRelation: "nomenclator_dosare"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nomenclator_tipuri_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      notification_preferences: {
        Row: {
          created_at: string
          created_by: string | null
          deleted_at: string | null
          email: boolean
          id: string
          in_app: boolean
          kind: Database["public"]["Enums"]["notification_kind"]
          organization_id: string
          push: boolean
          updated_at: string
          updated_by: string | null
          user_id: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          email?: boolean
          id?: string
          in_app?: boolean
          kind: Database["public"]["Enums"]["notification_kind"]
          organization_id: string
          push?: boolean
          updated_at?: string
          updated_by?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          email?: boolean
          id?: string
          in_app?: boolean
          kind?: Database["public"]["Enums"]["notification_kind"]
          organization_id?: string
          push?: boolean
          updated_at?: string
          updated_by?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notification_preferences_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          body: string | null
          created_at: string
          created_by: string | null
          deleted_at: string | null
          entity_id: string | null
          entity_type: string | null
          id: string
          kind: Database["public"]["Enums"]["notification_kind"]
          link: string | null
          organization_id: string
          read_at: string | null
          sent_email_at: string | null
          title: string
          updated_at: string
          updated_by: string | null
          user_id: string
        }
        Insert: {
          body?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["notification_kind"]
          link?: string | null
          organization_id: string
          read_at?: string | null
          sent_email_at?: string | null
          title: string
          updated_at?: string
          updated_by?: string | null
          user_id: string
        }
        Update: {
          body?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["notification_kind"]
          link?: string | null
          organization_id?: string
          read_at?: string | null
          sent_email_at?: string | null
          title?: string
          updated_at?: string
          updated_by?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      occupational_diseases: {
        Row: {
          created_at: string
          created_by: string | null
          data_confirmarii: string | null
          data_semnalarii: string
          deleted_at: string | null
          denumire_boala: string | null
          employee_id: string
          id: string
          masuri: string | null
          noxa_profesionala: string
          numar_fisa_bp: string | null
          organization_id: string
          unitate_sanitara: string | null
          updated_at: string
          updated_by: string | null
          zile_incapacitate: number
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          data_confirmarii?: string | null
          data_semnalarii: string
          deleted_at?: string | null
          denumire_boala?: string | null
          employee_id: string
          id?: string
          masuri?: string | null
          noxa_profesionala: string
          numar_fisa_bp?: string | null
          organization_id: string
          unitate_sanitara?: string | null
          updated_at?: string
          updated_by?: string | null
          zile_incapacitate?: number
        }
        Update: {
          created_at?: string
          created_by?: string | null
          data_confirmarii?: string | null
          data_semnalarii?: string
          deleted_at?: string | null
          denumire_boala?: string | null
          employee_id?: string
          id?: string
          masuri?: string | null
          noxa_profesionala?: string
          numar_fisa_bp?: string | null
          organization_id?: string
          unitate_sanitara?: string | null
          updated_at?: string
          updated_by?: string | null
          zile_incapacitate?: number
        }
        Relationships: [
          {
            foreignKeyName: "occupational_diseases_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "occupational_diseases_org_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      occupational_health_exams: {
        Row: {
          cost: number | null
          created_at: string
          created_by: string | null
          data_examinarii: string
          deleted_at: string | null
          employee_id: string
          id: string
          medic: string | null
          numar_fisa: string | null
          observatii: string | null
          organization_id: string
          rezultat: Database["public"]["Enums"]["ssm_exam_result"]
          tip: Database["public"]["Enums"]["ssm_exam_type"]
          unitate_medicala: string | null
          updated_at: string
          updated_by: string | null
          valabil_pana: string | null
        }
        Insert: {
          cost?: number | null
          created_at?: string
          created_by?: string | null
          data_examinarii: string
          deleted_at?: string | null
          employee_id: string
          id?: string
          medic?: string | null
          numar_fisa?: string | null
          observatii?: string | null
          organization_id: string
          rezultat: Database["public"]["Enums"]["ssm_exam_result"]
          tip: Database["public"]["Enums"]["ssm_exam_type"]
          unitate_medicala?: string | null
          updated_at?: string
          updated_by?: string | null
          valabil_pana?: string | null
        }
        Update: {
          cost?: number | null
          created_at?: string
          created_by?: string | null
          data_examinarii?: string
          deleted_at?: string | null
          employee_id?: string
          id?: string
          medic?: string | null
          numar_fisa?: string | null
          observatii?: string | null
          organization_id?: string
          rezultat?: Database["public"]["Enums"]["ssm_exam_result"]
          tip?: Database["public"]["Enums"]["ssm_exam_type"]
          unitate_medicala?: string | null
          updated_at?: string
          updated_by?: string | null
          valabil_pana?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "occupational_health_exams_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "occupational_health_exams_org_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      odometer_anomalies: {
        Row: {
          confirmat_de: string | null
          confirmat_la: string | null
          created_at: string
          deleted_at: string | null
          diferenta: number | null
          explicatie: string | null
          id: string
          km_asteptat: number
          km_declarat: number
          nota: string | null
          organization_id: string
          tip: Database["public"]["Enums"]["odometer_anomaly_type"]
          trip_sheet_id: string | null
          updated_at: string
          updated_by: string | null
          vehicle_id: string
        }
        Insert: {
          confirmat_de?: string | null
          confirmat_la?: string | null
          created_at?: string
          deleted_at?: string | null
          diferenta?: number | null
          explicatie?: string | null
          id?: string
          km_asteptat: number
          km_declarat: number
          nota?: string | null
          organization_id: string
          tip: Database["public"]["Enums"]["odometer_anomaly_type"]
          trip_sheet_id?: string | null
          updated_at?: string
          updated_by?: string | null
          vehicle_id: string
        }
        Update: {
          confirmat_de?: string | null
          confirmat_la?: string | null
          created_at?: string
          deleted_at?: string | null
          diferenta?: number | null
          explicatie?: string | null
          id?: string
          km_asteptat?: number
          km_declarat?: number
          nota?: string | null
          organization_id?: string
          tip?: Database["public"]["Enums"]["odometer_anomaly_type"]
          trip_sheet_id?: string | null
          updated_at?: string
          updated_by?: string | null
          vehicle_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "odometer_anomalies_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "odometer_anomalies_trip_sheet_id_fkey"
            columns: ["trip_sheet_id"]
            isOneToOne: false
            referencedRelation: "trip_sheets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "odometer_anomalies_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      organization_bank_accounts: {
        Row: {
          activ: boolean
          banca: string
          created_at: string
          created_by: string | null
          deleted_at: string | null
          este_principal: boolean
          iban: string
          id: string
          moneda: string
          observatii: string | null
          organization_id: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          activ?: boolean
          banca: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          este_principal?: boolean
          iban: string
          id?: string
          moneda?: string
          observatii?: string | null
          organization_id: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          activ?: boolean
          banca?: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          este_principal?: boolean
          iban?: string
          id?: string
          moneda?: string
          observatii?: string | null
          organization_id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "organization_bank_accounts_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organization_branding: {
        Row: {
          antet_arata_logo: boolean
          antet_pozitie: Database["public"]["Enums"]["pozitie_antet"]
          created_at: string
          created_by: string | null
          deleted_at: string | null
          denumire_afisata: string | null
          favicon_path: string | null
          logo_dark_path: string | null
          logo_light_path: string | null
          organization_id: string
          primary_color: string | null
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          antet_arata_logo?: boolean
          antet_pozitie?: Database["public"]["Enums"]["pozitie_antet"]
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire_afisata?: string | null
          favicon_path?: string | null
          logo_dark_path?: string | null
          logo_light_path?: string | null
          organization_id: string
          primary_color?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          antet_arata_logo?: boolean
          antet_pozitie?: Database["public"]["Enums"]["pozitie_antet"]
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire_afisata?: string | null
          favicon_path?: string | null
          logo_dark_path?: string | null
          logo_light_path?: string | null
          organization_id?: string
          primary_color?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "organization_branding_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: true
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organization_features: {
        Row: {
          activated_at: string | null
          activated_by: string | null
          created_at: string
          created_by: string | null
          deleted_at: string | null
          enabled: boolean
          feature_key: string
          id: string
          organization_id: string
          settings: Json
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          activated_at?: string | null
          activated_by?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          enabled?: boolean
          feature_key: string
          id?: string
          organization_id: string
          settings?: Json
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          activated_at?: string | null
          activated_by?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          enabled?: boolean
          feature_key?: string
          id?: string
          organization_id?: string
          settings?: Json
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "organization_features_feature_key_fkey"
            columns: ["feature_key"]
            isOneToOne: false
            referencedRelation: "features"
            referencedColumns: ["feature_key"]
          },
          {
            foreignKeyName: "organization_features_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organization_holidays: {
        Row: {
          created_at: string
          created_by: string | null
          data: string
          deleted_at: string | null
          denumire: string
          id: string
          observatii: string | null
          organization_id: string
          tip: Database["public"]["Enums"]["org_holiday_kind"]
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          data: string
          deleted_at?: string | null
          denumire: string
          id?: string
          observatii?: string | null
          organization_id: string
          tip?: Database["public"]["Enums"]["org_holiday_kind"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          data?: string
          deleted_at?: string | null
          denumire?: string
          id?: string
          observatii?: string | null
          organization_id?: string
          tip?: Database["public"]["Enums"]["org_holiday_kind"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "organization_holidays_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organization_members: {
        Row: {
          created_at: string
          created_by: string | null
          deactivated_at: string | null
          deactivated_by: string | null
          deleted_at: string | null
          id: string
          invitation_id: string | null
          invited_by: string | null
          job_title: string | null
          joined_at: string
          organization_id: string
          role: Database["public"]["Enums"]["app_role"]
          status: Database["public"]["Enums"]["member_status"]
          updated_at: string
          updated_by: string | null
          user_id: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          deactivated_at?: string | null
          deactivated_by?: string | null
          deleted_at?: string | null
          id?: string
          invitation_id?: string | null
          invited_by?: string | null
          job_title?: string | null
          joined_at?: string
          organization_id: string
          role?: Database["public"]["Enums"]["app_role"]
          status?: Database["public"]["Enums"]["member_status"]
          updated_at?: string
          updated_by?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          deactivated_at?: string | null
          deactivated_by?: string | null
          deleted_at?: string | null
          id?: string
          invitation_id?: string | null
          invited_by?: string | null
          job_title?: string | null
          joined_at?: string
          organization_id?: string
          role?: Database["public"]["Enums"]["app_role"]
          status?: Database["public"]["Enums"]["member_status"]
          updated_at?: string
          updated_by?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "organization_members_invitation_id_fkey"
            columns: ["invitation_id"]
            isOneToOne: false
            referencedRelation: "invitations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "organization_members_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organization_sensitive_data: {
        Row: {
          cnp_ciphertext: string | null
          cnp_hash: string | null
          cnp_iv: string | null
          cnp_key_version: number | null
          cnp_last4: string | null
          cnp_tag: string | null
          created_at: string
          created_by: string | null
          deleted_at: string | null
          organization_id: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          cnp_ciphertext?: string | null
          cnp_hash?: string | null
          cnp_iv?: string | null
          cnp_key_version?: number | null
          cnp_last4?: string | null
          cnp_tag?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          organization_id: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          cnp_ciphertext?: string | null
          cnp_hash?: string | null
          cnp_iv?: string | null
          cnp_key_version?: number | null
          cnp_last4?: string | null
          cnp_tag?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          organization_id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "organization_sensitive_data_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: true
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organizations: {
        Row: {
          activated_at: string | null
          adresa: string | null
          capital_social: number | null
          capital_social_varsat: number | null
          cod_caen: string | null
          cod_caen_secundare: string[]
          cod_postal: string | null
          created_at: string
          created_by: string | null
          cui: string
          cui_normalizat: string | null
          deleted_at: string | null
          email_contact: string | null
          forma_juridica: string | null
          functie_reprezentant_legal: string | null
          id: string
          judet: string | null
          legal_name: string | null
          locale: Database["public"]["Enums"]["locale_code"]
          moneda: string
          name: string
          oras: string | null
          plan: Database["public"]["Enums"]["plan_type"]
          platitor_tva: boolean
          reg_com: string | null
          reges_transmitere_permisa: boolean
          regim_impozitare:
            | Database["public"]["Enums"]["regim_impozitare"]
            | null
          reprezentant_legal: string | null
          seats_limit: number
          sector: string | null
          sistem_dualist: boolean
          slug: string
          ssm_furnizor_extern: string | null
          ssm_persoana_responsabila: string | null
          status: Database["public"]["Enums"]["organization_status"]
          subscription_status: Database["public"]["Enums"]["subscription_status_type"]
          suspended_at: string | null
          suspended_reason: string | null
          tara: string
          telefon_contact: string | null
          timezone: string
          trial_ends_at: string | null
          updated_at: string
          updated_by: string | null
          website: string | null
          zile_concediu_anual_implicit: number
        }
        Insert: {
          activated_at?: string | null
          adresa?: string | null
          capital_social?: number | null
          capital_social_varsat?: number | null
          cod_caen?: string | null
          cod_caen_secundare?: string[]
          cod_postal?: string | null
          created_at?: string
          created_by?: string | null
          cui: string
          cui_normalizat?: string | null
          deleted_at?: string | null
          email_contact?: string | null
          forma_juridica?: string | null
          functie_reprezentant_legal?: string | null
          id?: string
          judet?: string | null
          legal_name?: string | null
          locale?: Database["public"]["Enums"]["locale_code"]
          moneda?: string
          name: string
          oras?: string | null
          plan?: Database["public"]["Enums"]["plan_type"]
          platitor_tva?: boolean
          reg_com?: string | null
          reges_transmitere_permisa?: boolean
          regim_impozitare?:
            | Database["public"]["Enums"]["regim_impozitare"]
            | null
          reprezentant_legal?: string | null
          seats_limit?: number
          sector?: string | null
          sistem_dualist?: boolean
          slug: string
          ssm_furnizor_extern?: string | null
          ssm_persoana_responsabila?: string | null
          status?: Database["public"]["Enums"]["organization_status"]
          subscription_status?: Database["public"]["Enums"]["subscription_status_type"]
          suspended_at?: string | null
          suspended_reason?: string | null
          tara?: string
          telefon_contact?: string | null
          timezone?: string
          trial_ends_at?: string | null
          updated_at?: string
          updated_by?: string | null
          website?: string | null
          zile_concediu_anual_implicit?: number
        }
        Update: {
          activated_at?: string | null
          adresa?: string | null
          capital_social?: number | null
          capital_social_varsat?: number | null
          cod_caen?: string | null
          cod_caen_secundare?: string[]
          cod_postal?: string | null
          created_at?: string
          created_by?: string | null
          cui?: string
          cui_normalizat?: string | null
          deleted_at?: string | null
          email_contact?: string | null
          forma_juridica?: string | null
          functie_reprezentant_legal?: string | null
          id?: string
          judet?: string | null
          legal_name?: string | null
          locale?: Database["public"]["Enums"]["locale_code"]
          moneda?: string
          name?: string
          oras?: string | null
          plan?: Database["public"]["Enums"]["plan_type"]
          platitor_tva?: boolean
          reg_com?: string | null
          reges_transmitere_permisa?: boolean
          regim_impozitare?:
            | Database["public"]["Enums"]["regim_impozitare"]
            | null
          reprezentant_legal?: string | null
          seats_limit?: number
          sector?: string | null
          sistem_dualist?: boolean
          slug?: string
          ssm_furnizor_extern?: string | null
          ssm_persoana_responsabila?: string | null
          status?: Database["public"]["Enums"]["organization_status"]
          subscription_status?: Database["public"]["Enums"]["subscription_status_type"]
          suspended_at?: string | null
          suspended_reason?: string | null
          tara?: string
          telefon_contact?: string | null
          timezone?: string
          trial_ends_at?: string | null
          updated_at?: string
          updated_by?: string | null
          website?: string | null
          zile_concediu_anual_implicit?: number
        }
        Relationships: []
      }
      overtime_compensation: {
        Row: {
          created_at: string
          created_by: string | null
          data_generarii: string
          deleted_at: string | null
          employee_id: string
          entry_id: string | null
          id: string
          leave_request_id: string | null
          observatii: string | null
          ore: number
          ore_expirate: number
          ore_folosite: number
          organization_id: string
          termen_folosire: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          data_generarii: string
          deleted_at?: string | null
          employee_id: string
          entry_id?: string | null
          id?: string
          leave_request_id?: string | null
          observatii?: string | null
          ore: number
          ore_expirate?: number
          ore_folosite?: number
          organization_id: string
          termen_folosire: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          data_generarii?: string
          deleted_at?: string | null
          employee_id?: string
          entry_id?: string | null
          id?: string
          leave_request_id?: string | null
          observatii?: string | null
          ore?: number
          ore_expirate?: number
          ore_folosite?: number
          organization_id?: string
          termen_folosire?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "overtime_compensation_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "overtime_compensation_entry_id_fkey"
            columns: ["entry_id"]
            isOneToOne: false
            referencedRelation: "attendance_entries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "overtime_compensation_leave_request_id_fkey"
            columns: ["leave_request_id"]
            isOneToOne: false
            referencedRelation: "leave_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "overtime_compensation_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      payroll_bonus_rules: {
        Row: {
          activ: boolean
          bonus_type: Database["public"]["Enums"]["payroll_bonus_type"]
          cod: string
          cod_cor: string | null
          created_at: string
          created_by: string | null
          deleted_at: string | null
          denumire: string
          department_id: string | null
          id: string
          impozabil: boolean
          job_position_id: string | null
          kind: Database["public"]["Enums"]["bonus_rule_kind"]
          luni: number[]
          nivel_incadrare: string | null
          organization_id: string
          procent: number | null
          suma: number | null
          supus_contributii: boolean
          tip_criteriu: Database["public"]["Enums"]["bonus_rule_criterion"]
          updated_at: string
          updated_by: string | null
          valabil_de_la: string
          valabil_pana: string | null
          vechime_ani_min: number | null
        }
        Insert: {
          activ?: boolean
          bonus_type?: Database["public"]["Enums"]["payroll_bonus_type"]
          cod: string
          cod_cor?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire: string
          department_id?: string | null
          id?: string
          impozabil?: boolean
          job_position_id?: string | null
          kind: Database["public"]["Enums"]["bonus_rule_kind"]
          luni?: number[]
          nivel_incadrare?: string | null
          organization_id: string
          procent?: number | null
          suma?: number | null
          supus_contributii?: boolean
          tip_criteriu?: Database["public"]["Enums"]["bonus_rule_criterion"]
          updated_at?: string
          updated_by?: string | null
          valabil_de_la: string
          valabil_pana?: string | null
          vechime_ani_min?: number | null
        }
        Update: {
          activ?: boolean
          bonus_type?: Database["public"]["Enums"]["payroll_bonus_type"]
          cod?: string
          cod_cor?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire?: string
          department_id?: string | null
          id?: string
          impozabil?: boolean
          job_position_id?: string | null
          kind?: Database["public"]["Enums"]["bonus_rule_kind"]
          luni?: number[]
          nivel_incadrare?: string | null
          organization_id?: string
          procent?: number | null
          suma?: number | null
          supus_contributii?: boolean
          tip_criteriu?: Database["public"]["Enums"]["bonus_rule_criterion"]
          updated_at?: string
          updated_by?: string | null
          valabil_de_la?: string
          valabil_pana?: string | null
          vechime_ani_min?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "payroll_bonus_rules_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_bonus_rules_job_position_id_fkey"
            columns: ["job_position_id"]
            isOneToOne: false
            referencedRelation: "job_positions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_bonus_rules_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      payroll_bonuses: {
        Row: {
          created_at: string
          created_by: string | null
          deleted_at: string | null
          employee_id: string
          id: string
          impozabil: boolean
          motiv: string
          organization_id: string
          period_id: string
          suma: number
          supus_contributii: boolean
          tip: Database["public"]["Enums"]["payroll_bonus_type"]
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          employee_id: string
          id?: string
          impozabil?: boolean
          motiv: string
          organization_id: string
          period_id: string
          suma: number
          supus_contributii?: boolean
          tip: Database["public"]["Enums"]["payroll_bonus_type"]
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          employee_id?: string
          id?: string
          impozabil?: boolean
          motiv?: string
          organization_id?: string
          period_id?: string
          suma?: number
          supus_contributii?: boolean
          tip?: Database["public"]["Enums"]["payroll_bonus_type"]
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payroll_bonuses_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_bonuses_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_bonuses_period_id_fkey"
            columns: ["period_id"]
            isOneToOne: false
            referencedRelation: "payroll_periods"
            referencedColumns: ["id"]
          },
        ]
      }
      payroll_deductions: {
        Row: {
          created_at: string
          created_by: string | null
          deleted_at: string | null
          employee_id: string
          garnishment_id: string | null
          id: string
          motiv: string
          organization_id: string
          period_id: string
          procent_maxim_din_net: number | null
          suma: number
          tip: Database["public"]["Enums"]["payroll_deduction_type"]
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          employee_id: string
          garnishment_id?: string | null
          id?: string
          motiv: string
          organization_id: string
          period_id: string
          procent_maxim_din_net?: number | null
          suma: number
          tip: Database["public"]["Enums"]["payroll_deduction_type"]
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          employee_id?: string
          garnishment_id?: string | null
          id?: string
          motiv?: string
          organization_id?: string
          period_id?: string
          procent_maxim_din_net?: number | null
          suma?: number
          tip?: Database["public"]["Enums"]["payroll_deduction_type"]
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payroll_deductions_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_deductions_garnishment_id_fkey"
            columns: ["garnishment_id"]
            isOneToOne: false
            referencedRelation: "payroll_garnishments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_deductions_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_deductions_period_id_fkey"
            columns: ["period_id"]
            isOneToOne: false
            referencedRelation: "payroll_periods"
            referencedColumns: ["id"]
          },
        ]
      }
      payroll_entries: {
        Row: {
          avantaje_natura: number
          baza_cas: number
          baza_cas_cass: number
          baza_cass: number
          baza_impozit: number
          baza_salariu: number
          baza_zilnica_cm: number
          brut: number
          calc_breakdown: Json
          calc_warnings: Json
          calculat_la: string | null
          cam_angajator: number
          cas: number
          cass: number
          contract_id: string | null
          cost_total_angajator: number
          created_at: string
          created_by: string | null
          deducere_personala: number
          deleted_at: string | null
          diurna_impozabila: number
          diurna_neimpozabila: number
          employee_id: string
          id: string
          impozit: number
          indemnizatie_cm_angajator: number
          indemnizatie_cm_fnuass: number
          indemnizatie_co: number
          net: number
          net_de_plata: number
          nr_tichete: number
          ore_lucrate: number
          ore_noapte: number
          ore_repaus: number
          ore_sarbatoare: number
          ore_supl_compensate: number
          ore_suplimentare: number
          organization_id: string
          period_id: string
          prime_total: number
          rest_de_plata: number
          retineri_total: number
          scutire_fiscala: number
          settings_snapshot: Json
          spor_noapte: number
          spor_repaus: number
          spor_sarbatoare: number
          status: Database["public"]["Enums"]["payroll_entry_status"]
          suma_ore_suplimentare: number
          updated_at: string
          updated_by: string | null
          valoare_tichete: number
          zile_absenta_nemotivata: number
          zile_cm_angajator: number
          zile_cm_fnuass: number
          zile_concediu_medical: number
          zile_concediu_odihna: number
          zile_fara_plata: number
          zile_lucrate: number
          zile_lucratoare_luna: number
          zile_repaus_lucrate: number
          zile_sarbatoare_lucrate: number
        }
        Insert: {
          avantaje_natura?: number
          baza_cas?: number
          baza_cas_cass?: number
          baza_cass?: number
          baza_impozit?: number
          baza_salariu?: number
          baza_zilnica_cm?: number
          brut?: number
          calc_breakdown?: Json
          calc_warnings?: Json
          calculat_la?: string | null
          cam_angajator?: number
          cas?: number
          cass?: number
          contract_id?: string | null
          cost_total_angajator?: number
          created_at?: string
          created_by?: string | null
          deducere_personala?: number
          deleted_at?: string | null
          diurna_impozabila?: number
          diurna_neimpozabila?: number
          employee_id: string
          id?: string
          impozit?: number
          indemnizatie_cm_angajator?: number
          indemnizatie_cm_fnuass?: number
          indemnizatie_co?: number
          net?: number
          net_de_plata?: number
          nr_tichete?: number
          ore_lucrate?: number
          ore_noapte?: number
          ore_repaus?: number
          ore_sarbatoare?: number
          ore_supl_compensate?: number
          ore_suplimentare?: number
          organization_id: string
          period_id: string
          prime_total?: number
          rest_de_plata?: number
          retineri_total?: number
          scutire_fiscala?: number
          settings_snapshot: Json
          spor_noapte?: number
          spor_repaus?: number
          spor_sarbatoare?: number
          status?: Database["public"]["Enums"]["payroll_entry_status"]
          suma_ore_suplimentare?: number
          updated_at?: string
          updated_by?: string | null
          valoare_tichete?: number
          zile_absenta_nemotivata?: number
          zile_cm_angajator?: number
          zile_cm_fnuass?: number
          zile_concediu_medical?: number
          zile_concediu_odihna?: number
          zile_fara_plata?: number
          zile_lucrate?: number
          zile_lucratoare_luna: number
          zile_repaus_lucrate?: number
          zile_sarbatoare_lucrate?: number
        }
        Update: {
          avantaje_natura?: number
          baza_cas?: number
          baza_cas_cass?: number
          baza_cass?: number
          baza_impozit?: number
          baza_salariu?: number
          baza_zilnica_cm?: number
          brut?: number
          calc_breakdown?: Json
          calc_warnings?: Json
          calculat_la?: string | null
          cam_angajator?: number
          cas?: number
          cass?: number
          contract_id?: string | null
          cost_total_angajator?: number
          created_at?: string
          created_by?: string | null
          deducere_personala?: number
          deleted_at?: string | null
          diurna_impozabila?: number
          diurna_neimpozabila?: number
          employee_id?: string
          id?: string
          impozit?: number
          indemnizatie_cm_angajator?: number
          indemnizatie_cm_fnuass?: number
          indemnizatie_co?: number
          net?: number
          net_de_plata?: number
          nr_tichete?: number
          ore_lucrate?: number
          ore_noapte?: number
          ore_repaus?: number
          ore_sarbatoare?: number
          ore_supl_compensate?: number
          ore_suplimentare?: number
          organization_id?: string
          period_id?: string
          prime_total?: number
          rest_de_plata?: number
          retineri_total?: number
          scutire_fiscala?: number
          settings_snapshot?: Json
          spor_noapte?: number
          spor_repaus?: number
          spor_sarbatoare?: number
          status?: Database["public"]["Enums"]["payroll_entry_status"]
          suma_ore_suplimentare?: number
          updated_at?: string
          updated_by?: string | null
          valoare_tichete?: number
          zile_absenta_nemotivata?: number
          zile_cm_angajator?: number
          zile_cm_fnuass?: number
          zile_concediu_medical?: number
          zile_concediu_odihna?: number
          zile_fara_plata?: number
          zile_lucrate?: number
          zile_lucratoare_luna?: number
          zile_repaus_lucrate?: number
          zile_sarbatoare_lucrate?: number
        }
        Relationships: [
          {
            foreignKeyName: "payroll_entries_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "employment_contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_entries_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_entries_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_entries_period_id_fkey"
            columns: ["period_id"]
            isOneToOne: false
            referencedRelation: "payroll_periods"
            referencedColumns: ["id"]
          },
        ]
      }
      payroll_garnishments: {
        Row: {
          activa: boolean
          created_at: string
          created_by: string | null
          creditor: string
          data_inceput: string
          data_sfarsit: string | null
          deleted_at: string | null
          dosar: string
          employee_id: string
          executor: string | null
          id: string
          observatii: string | null
          organization_id: string
          prioritate: number
          sold_ramas: number | null
          suma_lunara: number
          suma_recuperata: number
          suma_totala: number
          tip_creanta: Database["public"]["Enums"]["garnishment_claim_type"]
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          activa?: boolean
          created_at?: string
          created_by?: string | null
          creditor: string
          data_inceput: string
          data_sfarsit?: string | null
          deleted_at?: string | null
          dosar: string
          employee_id: string
          executor?: string | null
          id?: string
          observatii?: string | null
          organization_id: string
          prioritate?: number
          sold_ramas?: number | null
          suma_lunara: number
          suma_recuperata?: number
          suma_totala: number
          tip_creanta?: Database["public"]["Enums"]["garnishment_claim_type"]
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          activa?: boolean
          created_at?: string
          created_by?: string | null
          creditor?: string
          data_inceput?: string
          data_sfarsit?: string | null
          deleted_at?: string | null
          dosar?: string
          employee_id?: string
          executor?: string | null
          id?: string
          observatii?: string | null
          organization_id?: string
          prioritate?: number
          sold_ramas?: number | null
          suma_lunara?: number
          suma_recuperata?: number
          suma_totala?: number
          tip_creanta?: Database["public"]["Enums"]["garnishment_claim_type"]
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payroll_garnishments_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_garnishments_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      payroll_periods: {
        Row: {
          an: number
          aprobat_de: string | null
          aprobat_la: string | null
          attendance_period_id: string
          calculat_de: string | null
          calculat_la: string | null
          created_at: string
          created_by: string | null
          data_plata: string | null
          deleted_at: string | null
          id: string
          inchis_de: string | null
          inchis_la: string | null
          luna: number
          observatii: string | null
          organization_id: string
          settings_id: string
          status: Database["public"]["Enums"]["payroll_period_status"]
          total_brut: number
          total_cost_angajator: number
          total_net: number
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          an: number
          aprobat_de?: string | null
          aprobat_la?: string | null
          attendance_period_id: string
          calculat_de?: string | null
          calculat_la?: string | null
          created_at?: string
          created_by?: string | null
          data_plata?: string | null
          deleted_at?: string | null
          id?: string
          inchis_de?: string | null
          inchis_la?: string | null
          luna: number
          observatii?: string | null
          organization_id: string
          settings_id: string
          status?: Database["public"]["Enums"]["payroll_period_status"]
          total_brut?: number
          total_cost_angajator?: number
          total_net?: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          an?: number
          aprobat_de?: string | null
          aprobat_la?: string | null
          attendance_period_id?: string
          calculat_de?: string | null
          calculat_la?: string | null
          created_at?: string
          created_by?: string | null
          data_plata?: string | null
          deleted_at?: string | null
          id?: string
          inchis_de?: string | null
          inchis_la?: string | null
          luna?: number
          observatii?: string | null
          organization_id?: string
          settings_id?: string
          status?: Database["public"]["Enums"]["payroll_period_status"]
          total_brut?: number
          total_cost_angajator?: number
          total_net?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payroll_periods_attendance_period_id_fkey"
            columns: ["attendance_period_id"]
            isOneToOne: false
            referencedRelation: "attendance_periods"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_periods_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_periods_settings_id_fkey"
            columns: ["settings_id"]
            isOneToOne: false
            referencedRelation: "payroll_settings"
            referencedColumns: ["id"]
          },
        ]
      }
      payroll_personal_deduction_brackets: {
        Row: {
          created_at: string
          created_by: string | null
          deleted_at: string | null
          id: string
          nr_persoane_intretinere_max: number | null
          nr_persoane_intretinere_min: number
          ordine: number
          organization_id: string
          settings_id: string
          updated_at: string
          updated_by: string | null
          valoare: number
          venit_brut_max: number
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          id?: string
          nr_persoane_intretinere_max?: number | null
          nr_persoane_intretinere_min: number
          ordine?: number
          organization_id: string
          settings_id: string
          updated_at?: string
          updated_by?: string | null
          valoare: number
          venit_brut_max: number
        }
        Update: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          id?: string
          nr_persoane_intretinere_max?: number | null
          nr_persoane_intretinere_min?: number
          ordine?: number
          organization_id?: string
          settings_id?: string
          updated_at?: string
          updated_by?: string | null
          valoare?: number
          venit_brut_max?: number
        }
        Relationships: [
          {
            foreignKeyName: "payroll_personal_deduction_brackets_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_personal_deduction_brackets_settings_id_fkey"
            columns: ["settings_id"]
            isOneToOne: false
            referencedRelation: "payroll_settings"
            referencedColumns: ["id"]
          },
        ]
      }
      payroll_prior_income: {
        Row: {
          an: number
          created_at: string
          created_by: string | null
          deleted_at: string | null
          drepturi_salariale: number
          employee_id: string
          id: string
          luna: number
          organization_id: string
          sursa: string | null
          updated_at: string
          updated_by: string | null
          venit_brut: number
          zile_lucrate: number
        }
        Insert: {
          an: number
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          drepturi_salariale?: number
          employee_id: string
          id?: string
          luna: number
          organization_id: string
          sursa?: string | null
          updated_at?: string
          updated_by?: string | null
          venit_brut?: number
          zile_lucrate?: number
        }
        Update: {
          an?: number
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          drepturi_salariale?: number
          employee_id?: string
          id?: string
          luna?: number
          organization_id?: string
          sursa?: string | null
          updated_at?: string
          updated_by?: string | null
          venit_brut?: number
          zile_lucrate?: number
        }
        Relationships: [
          {
            foreignKeyName: "payroll_prior_income_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_prior_income_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      payroll_settings: {
        Row: {
          aplica_minim_contributii: boolean
          casa_sanatate_angajator: string | null
          cont_avansuri: string
          cont_cas_retinut: string
          cont_cass_retinut: string
          cont_cheltuiala_contributie_angajator: string
          cont_cheltuiala_salarii: string
          cont_impozit: string
          cont_retineri_terti: string
          cont_salarii_datorate: string
          cota_cam_angajator: number
          cota_cas: number
          cota_cass: number
          cota_impozit: number
          created_at: string
          created_by: string | null
          deleted_at: string | null
          functie_declarant: string
          id: string
          luni_medie_indemnizatie_co: number
          mod_calcul_indemnizatie_co: string
          norma_zilnica_ore: number
          note: string | null
          organization_id: string
          plafon_poprire_unica: number
          plafon_popriri_concurente: number
          plata_avans: boolean
          procent_ore_suplimentare: number
          procent_spor_noapte: number
          procent_spor_sarbatoare: number
          procent_spor_weekend: number
          rotunjire_lei: boolean
          salariu_minim_brut: number
          tichete_furnizor: string | null
          tichete_impozabile: boolean
          tichete_supuse_cass: boolean
          updated_at: string
          updated_by: string | null
          valabil_de_la: string
          valoare_tichet_masa: number
          verificat_de_contabil: boolean
          verificat_la: string | null
          zile_avertizare_termen_compensare: number
          ziua_plata_avans: number | null
          ziua_plata_lichidare: number | null
        }
        Insert: {
          aplica_minim_contributii?: boolean
          casa_sanatate_angajator?: string | null
          cont_avansuri?: string
          cont_cas_retinut?: string
          cont_cass_retinut?: string
          cont_cheltuiala_contributie_angajator?: string
          cont_cheltuiala_salarii?: string
          cont_impozit?: string
          cont_retineri_terti?: string
          cont_salarii_datorate?: string
          cota_cam_angajator: number
          cota_cas: number
          cota_cass: number
          cota_impozit: number
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          functie_declarant?: string
          id?: string
          luni_medie_indemnizatie_co?: number
          mod_calcul_indemnizatie_co?: string
          norma_zilnica_ore?: number
          note?: string | null
          organization_id: string
          plafon_poprire_unica?: number
          plafon_popriri_concurente?: number
          plata_avans?: boolean
          procent_ore_suplimentare?: number
          procent_spor_noapte?: number
          procent_spor_sarbatoare?: number
          procent_spor_weekend?: number
          rotunjire_lei?: boolean
          salariu_minim_brut?: number
          tichete_furnizor?: string | null
          tichete_impozabile?: boolean
          tichete_supuse_cass?: boolean
          updated_at?: string
          updated_by?: string | null
          valabil_de_la: string
          valoare_tichet_masa?: number
          verificat_de_contabil?: boolean
          verificat_la?: string | null
          zile_avertizare_termen_compensare?: number
          ziua_plata_avans?: number | null
          ziua_plata_lichidare?: number | null
        }
        Update: {
          aplica_minim_contributii?: boolean
          casa_sanatate_angajator?: string | null
          cont_avansuri?: string
          cont_cas_retinut?: string
          cont_cass_retinut?: string
          cont_cheltuiala_contributie_angajator?: string
          cont_cheltuiala_salarii?: string
          cont_impozit?: string
          cont_retineri_terti?: string
          cont_salarii_datorate?: string
          cota_cam_angajator?: number
          cota_cas?: number
          cota_cass?: number
          cota_impozit?: number
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          functie_declarant?: string
          id?: string
          luni_medie_indemnizatie_co?: number
          mod_calcul_indemnizatie_co?: string
          norma_zilnica_ore?: number
          note?: string | null
          organization_id?: string
          plafon_poprire_unica?: number
          plafon_popriri_concurente?: number
          plata_avans?: boolean
          procent_ore_suplimentare?: number
          procent_spor_noapte?: number
          procent_spor_sarbatoare?: number
          procent_spor_weekend?: number
          rotunjire_lei?: boolean
          salariu_minim_brut?: number
          tichete_furnizor?: string | null
          tichete_impozabile?: boolean
          tichete_supuse_cass?: boolean
          updated_at?: string
          updated_by?: string | null
          valabil_de_la?: string
          valoare_tichet_masa?: number
          verificat_de_contabil?: boolean
          verificat_la?: string | null
          zile_avertizare_termen_compensare?: number
          ziua_plata_avans?: number | null
          ziua_plata_lichidare?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "payroll_settings_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      per_diem_calculations: {
        Row: {
          business_trip_id: string
          calculat_la: string
          created_at: string
          curs_incomplet: boolean
          detalii: Json
          id: string
          organization_id: string
          parte_impozabila_lei: number | null
          parte_neimpozabila_lei: number | null
          plafon_neimpozabil_lei: number | null
          policy_id: string
          updated_at: string
          valoare_lei: number | null
          zile_total: number
        }
        Insert: {
          business_trip_id: string
          calculat_la?: string
          created_at?: string
          curs_incomplet?: boolean
          detalii?: Json
          id?: string
          organization_id: string
          parte_impozabila_lei?: number | null
          parte_neimpozabila_lei?: number | null
          plafon_neimpozabil_lei?: number | null
          policy_id: string
          updated_at?: string
          valoare_lei?: number | null
          zile_total: number
        }
        Update: {
          business_trip_id?: string
          calculat_la?: string
          created_at?: string
          curs_incomplet?: boolean
          detalii?: Json
          id?: string
          organization_id?: string
          parte_impozabila_lei?: number | null
          parte_neimpozabila_lei?: number | null
          plafon_neimpozabil_lei?: number | null
          policy_id?: string
          updated_at?: string
          valoare_lei?: number | null
          zile_total?: number
        }
        Relationships: [
          {
            foreignKeyName: "per_diem_calculations_business_trip_id_fkey"
            columns: ["business_trip_id"]
            isOneToOne: true
            referencedRelation: "business_trips"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "per_diem_calculations_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "per_diem_calculations_policy_id_fkey"
            columns: ["policy_id"]
            isOneToOne: false
            referencedRelation: "per_diem_policies"
            referencedColumns: ["id"]
          },
        ]
      }
      per_diem_country_rates: {
        Row: {
          categorie: string
          country_id: string
          created_at: string
          created_by: string | null
          de_verificat_de_jurist: boolean
          deleted_at: string | null
          id: string
          moneda: string
          observatii: string | null
          sursa: string
          updated_at: string
          updated_by: string | null
          valabil_de_la: string
          valabil_pana: string | null
          valoare: number
        }
        Insert: {
          categorie?: string
          country_id: string
          created_at?: string
          created_by?: string | null
          de_verificat_de_jurist?: boolean
          deleted_at?: string | null
          id?: string
          moneda: string
          observatii?: string | null
          sursa?: string
          updated_at?: string
          updated_by?: string | null
          valabil_de_la: string
          valabil_pana?: string | null
          valoare: number
        }
        Update: {
          categorie?: string
          country_id?: string
          created_at?: string
          created_by?: string | null
          de_verificat_de_jurist?: boolean
          deleted_at?: string | null
          id?: string
          moneda?: string
          observatii?: string | null
          sursa?: string
          updated_at?: string
          updated_by?: string | null
          valabil_de_la?: string
          valabil_pana?: string | null
          valoare?: number
        }
        Relationships: [
          {
            foreignKeyName: "per_diem_country_rates_country_id_fkey"
            columns: ["country_id"]
            isOneToOne: false
            referencedRelation: "countries"
            referencedColumns: ["id"]
          },
        ]
      }
      per_diem_policies: {
        Row: {
          acorda_diurna_ziua_trecerii: boolean
          categorie_barem: string
          country_id_intern: string
          created_at: string
          created_by: string | null
          deleted_at: string | null
          denumire: string
          diurna_baza_legala_interna: number
          diurna_externa_zi: number | null
          diurna_interna_zi: number
          fractiune_zi_partiala: number
          id: string
          mod_calcul_zile: Database["public"]["Enums"]["per_diem_mod_calcul_zile"]
          moneda_diurna_externa: string | null
          moneda_interna: string
          moneda_tarif_km: string
          multiplu_diurna_externa: number
          multiplu_plafon_neimpozabil: number
          observatii: string | null
          organization_id: string
          plafon_salarii_baza_luna: number
          prag_ore_minim: number
          prag_ore_zi_intreaga: number
          regula_tara_trecere: Database["public"]["Enums"]["per_diem_border_rule"]
          tarif_km_auto_personal: number
          updated_at: string
          updated_by: string | null
          valabil_de_la: string
          valabil_pana: string | null
        }
        Insert: {
          acorda_diurna_ziua_trecerii?: boolean
          categorie_barem?: string
          country_id_intern: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire: string
          diurna_baza_legala_interna: number
          diurna_externa_zi?: number | null
          diurna_interna_zi: number
          fractiune_zi_partiala: number
          id?: string
          mod_calcul_zile?: Database["public"]["Enums"]["per_diem_mod_calcul_zile"]
          moneda_diurna_externa?: string | null
          moneda_interna: string
          moneda_tarif_km: string
          multiplu_diurna_externa: number
          multiplu_plafon_neimpozabil: number
          observatii?: string | null
          organization_id: string
          plafon_salarii_baza_luna: number
          prag_ore_minim: number
          prag_ore_zi_intreaga: number
          regula_tara_trecere?: Database["public"]["Enums"]["per_diem_border_rule"]
          tarif_km_auto_personal: number
          updated_at?: string
          updated_by?: string | null
          valabil_de_la: string
          valabil_pana?: string | null
        }
        Update: {
          acorda_diurna_ziua_trecerii?: boolean
          categorie_barem?: string
          country_id_intern?: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire?: string
          diurna_baza_legala_interna?: number
          diurna_externa_zi?: number | null
          diurna_interna_zi?: number
          fractiune_zi_partiala?: number
          id?: string
          mod_calcul_zile?: Database["public"]["Enums"]["per_diem_mod_calcul_zile"]
          moneda_diurna_externa?: string | null
          moneda_interna?: string
          moneda_tarif_km?: string
          multiplu_diurna_externa?: number
          multiplu_plafon_neimpozabil?: number
          observatii?: string | null
          organization_id?: string
          plafon_salarii_baza_luna?: number
          prag_ore_minim?: number
          prag_ore_zi_intreaga?: number
          regula_tara_trecere?: Database["public"]["Enums"]["per_diem_border_rule"]
          tarif_km_auto_personal?: number
          updated_at?: string
          updated_by?: string | null
          valabil_de_la?: string
          valabil_pana?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "per_diem_policies_country_id_intern_fkey"
            columns: ["country_id_intern"]
            isOneToOne: false
            referencedRelation: "countries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "per_diem_policies_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      per_diem_valori_legale: {
        Row: {
          created_at: string
          created_by: string | null
          deleted_at: string | null
          diurna_baza_legala_interna: number
          id: string
          multiplu_plafon_neimpozabil: number
          plafon_salarii_baza_luna: number
          sursa: string
          updated_at: string
          updated_by: string | null
          valabil_de_la: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          diurna_baza_legala_interna: number
          id?: string
          multiplu_plafon_neimpozabil: number
          plafon_salarii_baza_luna: number
          sursa: string
          updated_at?: string
          updated_by?: string | null
          valabil_de_la: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          diurna_baza_legala_interna?: number
          id?: string
          multiplu_plafon_neimpozabil?: number
          plafon_salarii_baza_luna?: number
          sursa?: string
          updated_at?: string
          updated_by?: string | null
          valabil_de_la?: string
        }
        Relationships: []
      }
      personnel_authorizations: {
        Row: {
          created_at: string
          created_by: string | null
          deleted_at: string | null
          emis_la: string | null
          emitent: string
          employee_id: string
          grupa: string | null
          id: string
          numar: string
          observatii: string | null
          organization_id: string
          suspendata_la: string | null
          tip: string
          updated_at: string
          updated_by: string | null
          valabil_pana: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          emis_la?: string | null
          emitent: string
          employee_id: string
          grupa?: string | null
          id?: string
          numar: string
          observatii?: string | null
          organization_id: string
          suspendata_la?: string | null
          tip: string
          updated_at?: string
          updated_by?: string | null
          valabil_pana: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          emis_la?: string | null
          emitent?: string
          employee_id?: string
          grupa?: string | null
          id?: string
          numar?: string
          observatii?: string | null
          organization_id?: string
          suspendata_la?: string | null
          tip?: string
          updated_at?: string
          updated_by?: string | null
          valabil_pana?: string
        }
        Relationships: [
          {
            foreignKeyName: "personnel_authorizations_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "personnel_authorizations_org_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      platform_admins: {
        Row: {
          created_at: string
          granted_at: string
          granted_by: string | null
          id: string
          motiv: string | null
          revoked_at: string | null
          revoked_by: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          granted_at?: string
          granted_by?: string | null
          id?: string
          motiv?: string | null
          revoked_at?: string | null
          revoked_by?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          granted_at?: string
          granted_by?: string | null
          id?: string
          motiv?: string | null
          revoked_at?: string | null
          revoked_by?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      pontaj_arhive_lunare: {
        Row: {
          an: number
          checksum: string
          continut: Json
          created_at: string
          created_by: string | null
          deleted_at: string | null
          generat_de: string | null
          generat_la: string
          id: string
          inlocuita_de: string | null
          luna: number
          motiv: Database["public"]["Enums"]["pontaj_arhiva_motiv"]
          numar_angajati: number
          organization_id: string
          period_id: string | null
          status_perioada:
            | Database["public"]["Enums"]["attendance_period_status"]
            | null
          total_ore: number
          total_ore_noapte: number
          total_ore_suplimentare: number
          updated_at: string
          updated_by: string | null
          versiune: number
        }
        Insert: {
          an: number
          checksum: string
          continut: Json
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          generat_de?: string | null
          generat_la?: string
          id?: string
          inlocuita_de?: string | null
          luna: number
          motiv: Database["public"]["Enums"]["pontaj_arhiva_motiv"]
          numar_angajati: number
          organization_id: string
          period_id?: string | null
          status_perioada?:
            | Database["public"]["Enums"]["attendance_period_status"]
            | null
          total_ore: number
          total_ore_noapte: number
          total_ore_suplimentare: number
          updated_at?: string
          updated_by?: string | null
          versiune?: number
        }
        Update: {
          an?: number
          checksum?: string
          continut?: Json
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          generat_de?: string | null
          generat_la?: string
          id?: string
          inlocuita_de?: string | null
          luna?: number
          motiv?: Database["public"]["Enums"]["pontaj_arhiva_motiv"]
          numar_angajati?: number
          organization_id?: string
          period_id?: string | null
          status_perioada?:
            | Database["public"]["Enums"]["attendance_period_status"]
            | null
          total_ore?: number
          total_ore_noapte?: number
          total_ore_suplimentare?: number
          updated_at?: string
          updated_by?: string | null
          versiune?: number
        }
        Relationships: [
          {
            foreignKeyName: "pontaj_arhive_lunare_inlocuita_de_fkey"
            columns: ["inlocuita_de"]
            isOneToOne: false
            referencedRelation: "pontaj_arhive_lunare"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pontaj_arhive_lunare_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pontaj_arhive_lunare_period_id_fkey"
            columns: ["period_id"]
            isOneToOne: false
            referencedRelation: "attendance_periods"
            referencedColumns: ["id"]
          },
        ]
      }
      ppe_issuances: {
        Row: {
          articol: string
          cantitate: number
          cod_articol: string | null
          created_at: string
          created_by: string | null
          data_inlocuirii: string | null
          data_predarii: string
          deleted_at: string | null
          durata_utilizare_luni: number | null
          employee_id: string
          id: string
          observatii: string | null
          organization_id: string
          returnat_la: string | null
          semnatura_confirmata: boolean
          unitate: string
          updated_at: string
          updated_by: string | null
          valoare: number | null
        }
        Insert: {
          articol: string
          cantitate?: number
          cod_articol?: string | null
          created_at?: string
          created_by?: string | null
          data_inlocuirii?: string | null
          data_predarii: string
          deleted_at?: string | null
          durata_utilizare_luni?: number | null
          employee_id: string
          id?: string
          observatii?: string | null
          organization_id: string
          returnat_la?: string | null
          semnatura_confirmata?: boolean
          unitate?: string
          updated_at?: string
          updated_by?: string | null
          valoare?: number | null
        }
        Update: {
          articol?: string
          cantitate?: number
          cod_articol?: string | null
          created_at?: string
          created_by?: string | null
          data_inlocuirii?: string | null
          data_predarii?: string
          deleted_at?: string | null
          durata_utilizare_luni?: number | null
          employee_id?: string
          id?: string
          observatii?: string | null
          organization_id?: string
          returnat_la?: string | null
          semnatura_confirmata?: boolean
          unitate?: string
          updated_at?: string
          updated_by?: string | null
          valoare?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "ppe_issuances_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ppe_issuances_org_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      prevention_plan_measures: {
        Row: {
          assessment_id: string | null
          cost_estimat: number | null
          cost_realizat: number | null
          created_at: string
          created_by: string | null
          deleted_at: string | null
          id: string
          masura: string
          observatii: string | null
          organization_id: string
          realizat_la: string | null
          responsabil_employee_id: string | null
          status: Database["public"]["Enums"]["ssm_measure_status"]
          termen: string
          tip: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          assessment_id?: string | null
          cost_estimat?: number | null
          cost_realizat?: number | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          id?: string
          masura: string
          observatii?: string | null
          organization_id: string
          realizat_la?: string | null
          responsabil_employee_id?: string | null
          status?: Database["public"]["Enums"]["ssm_measure_status"]
          termen: string
          tip?: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          assessment_id?: string | null
          cost_estimat?: number | null
          cost_realizat?: number | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          id?: string
          masura?: string
          observatii?: string | null
          organization_id?: string
          realizat_la?: string | null
          responsabil_employee_id?: string | null
          status?: Database["public"]["Enums"]["ssm_measure_status"]
          termen?: string
          tip?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "prevention_plan_measures_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "risk_assessments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "prevention_plan_measures_org_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "prevention_plan_measures_responsabil_employee_id_fkey"
            columns: ["responsabil_employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_path: string | null
          created_at: string
          deleted_at: string | null
          email: string
          full_name: string | null
          id: string
          last_organization_id: string | null
          last_seen_at: string | null
          locale: Database["public"]["Enums"]["locale_code"]
          phone: string | null
          timezone: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          avatar_path?: string | null
          created_at?: string
          deleted_at?: string | null
          email: string
          full_name?: string | null
          id: string
          last_organization_id?: string | null
          last_seen_at?: string | null
          locale?: Database["public"]["Enums"]["locale_code"]
          phone?: string | null
          timezone?: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          avatar_path?: string | null
          created_at?: string
          deleted_at?: string | null
          email?: string
          full_name?: string | null
          id?: string
          last_organization_id?: string | null
          last_seen_at?: string | null
          locale?: Database["public"]["Enums"]["locale_code"]
          phone?: string | null
          timezone?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profiles_last_organization_id_fkey"
            columns: ["last_organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      public_holidays: {
        Row: {
          an: number
          created_at: string
          data: string
          deleted_at: string | null
          denumire: string
          id: string
          tara: string
          temei_legal: string | null
          tip: Database["public"]["Enums"]["holiday_type"]
          updated_at: string
        }
        Insert: {
          an: number
          created_at?: string
          data: string
          deleted_at?: string | null
          denumire: string
          id?: string
          tara?: string
          temei_legal?: string | null
          tip: Database["public"]["Enums"]["holiday_type"]
          updated_at?: string
        }
        Update: {
          an?: number
          created_at?: string
          data?: string
          deleted_at?: string | null
          denumire?: string
          id?: string
          tara?: string
          temei_legal?: string | null
          tip?: Database["public"]["Enums"]["holiday_type"]
          updated_at?: string
        }
        Relationships: []
      }
      puncte_lucru: {
        Row: {
          activ: boolean
          adresa: string | null
          cod_pontaj: string | null
          cod_postal: string | null
          created_at: string
          created_by: string | null
          deleted_at: string | null
          denumire: string
          id: string
          judet: string | null
          observatii: string | null
          oras: string | null
          organization_id: string
          sediu_principal: boolean
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          activ?: boolean
          adresa?: string | null
          cod_pontaj?: string | null
          cod_postal?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire: string
          id?: string
          judet?: string | null
          observatii?: string | null
          oras?: string | null
          organization_id: string
          sediu_principal?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          activ?: boolean
          adresa?: string | null
          cod_pontaj?: string | null
          cod_postal?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire?: string
          id?: string
          judet?: string | null
          observatii?: string | null
          oras?: string | null
          organization_id?: string
          sediu_principal?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "puncte_lucru_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      push_livrari: {
        Row: {
          created_at: string
          created_by: string | null
          deleted_at: string | null
          dispozitiv_id: string
          eroare: string | null
          id: string
          incercari: number
          notification_id: string
          stare: Database["public"]["Enums"]["stare_livrare_push"]
          trimis_la: string | null
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          dispozitiv_id: string
          eroare?: string | null
          id?: string
          incercari?: number
          notification_id: string
          stare?: Database["public"]["Enums"]["stare_livrare_push"]
          trimis_la?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          dispozitiv_id?: string
          eroare?: string | null
          id?: string
          incercari?: number
          notification_id?: string
          stare?: Database["public"]["Enums"]["stare_livrare_push"]
          trimis_la?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "push_livrari_dispozitiv_id_fkey"
            columns: ["dispozitiv_id"]
            isOneToOne: false
            referencedRelation: "dispozitive_push"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "push_livrari_notification_id_fkey"
            columns: ["notification_id"]
            isOneToOne: false
            referencedRelation: "notifications"
            referencedColumns: ["id"]
          },
        ]
      }
      rate_limits: {
        Row: {
          count: number
          created_at: string
          key: string
          updated_at: string
          window_start: string
        }
        Insert: {
          count?: number
          created_at?: string
          key: string
          updated_at?: string
          window_start: string
        }
        Update: {
          count?: number
          created_at?: string
          key?: string
          updated_at?: string
          window_start?: string
        }
        Relationships: []
      }
      reges_apeluri: {
        Row: {
          cale: string
          consumer_id: string | null
          created_at: string
          created_by: string | null
          durata_ms: number | null
          eroare: string | null
          http_status: number | null
          id: string
          mesaj_id: string | null
          metoda: string
          organization_id: string
        }
        Insert: {
          cale: string
          consumer_id?: string | null
          created_at?: string
          created_by?: string | null
          durata_ms?: number | null
          eroare?: string | null
          http_status?: number | null
          id?: string
          mesaj_id?: string | null
          metoda: string
          organization_id: string
        }
        Update: {
          cale?: string
          consumer_id?: string | null
          created_at?: string
          created_by?: string | null
          durata_ms?: number | null
          eroare?: string | null
          http_status?: number | null
          id?: string
          mesaj_id?: string | null
          metoda?: string
          organization_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reges_apeluri_mesaj_fk"
            columns: ["mesaj_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "reges_mesaje"
            referencedColumns: ["id", "organization_id"]
          },
          {
            foreignKeyName: "reges_apeluri_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      reges_credentiale: {
        Row: {
          acces_token_ciphertext: string | null
          acces_token_iv: string | null
          acces_token_key_version: number | null
          acces_token_tag: string | null
          activ: boolean
          client_id: string
          client_secret_ciphertext: string | null
          client_secret_iv: string | null
          client_secret_key_version: number | null
          client_secret_tag: string | null
          consumer_id: string
          created_at: string
          created_by: string | null
          cui_angajator: string
          deleted_at: string | null
          mediu: Database["public"]["Enums"]["reges_mediu"]
          organization_id: string
          parola_ciphertext: string | null
          parola_iv: string | null
          parola_key_version: number | null
          parola_tag: string | null
          reimprospatare_ciphertext: string | null
          reimprospatare_iv: string | null
          reimprospatare_key_version: number | null
          reimprospatare_tag: string | null
          token_expira_la: string | null
          updated_at: string
          updated_by: string | null
          utilizator: string
          verificat_la: string | null
          verificat_mesaj: string | null
          verificat_ok: boolean | null
        }
        Insert: {
          acces_token_ciphertext?: string | null
          acces_token_iv?: string | null
          acces_token_key_version?: number | null
          acces_token_tag?: string | null
          activ?: boolean
          client_id?: string
          client_secret_ciphertext?: string | null
          client_secret_iv?: string | null
          client_secret_key_version?: number | null
          client_secret_tag?: string | null
          consumer_id?: string
          created_at?: string
          created_by?: string | null
          cui_angajator: string
          deleted_at?: string | null
          mediu?: Database["public"]["Enums"]["reges_mediu"]
          organization_id: string
          parola_ciphertext?: string | null
          parola_iv?: string | null
          parola_key_version?: number | null
          parola_tag?: string | null
          reimprospatare_ciphertext?: string | null
          reimprospatare_iv?: string | null
          reimprospatare_key_version?: number | null
          reimprospatare_tag?: string | null
          token_expira_la?: string | null
          updated_at?: string
          updated_by?: string | null
          utilizator: string
          verificat_la?: string | null
          verificat_mesaj?: string | null
          verificat_ok?: boolean | null
        }
        Update: {
          acces_token_ciphertext?: string | null
          acces_token_iv?: string | null
          acces_token_key_version?: number | null
          acces_token_tag?: string | null
          activ?: boolean
          client_id?: string
          client_secret_ciphertext?: string | null
          client_secret_iv?: string | null
          client_secret_key_version?: number | null
          client_secret_tag?: string | null
          consumer_id?: string
          created_at?: string
          created_by?: string | null
          cui_angajator?: string
          deleted_at?: string | null
          mediu?: Database["public"]["Enums"]["reges_mediu"]
          organization_id?: string
          parola_ciphertext?: string | null
          parola_iv?: string | null
          parola_key_version?: number | null
          parola_tag?: string | null
          reimprospatare_ciphertext?: string | null
          reimprospatare_iv?: string | null
          reimprospatare_key_version?: number | null
          reimprospatare_tag?: string | null
          token_expira_la?: string | null
          updated_at?: string
          updated_by?: string | null
          utilizator?: string
          verificat_la?: string | null
          verificat_mesaj?: string | null
          verificat_ok?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "reges_credentiale_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: true
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      reges_evenimente: {
        Row: {
          contract_id: string | null
          created_at: string
          created_by: string | null
          data_evenimentului: string
          deleted_at: string | null
          employee_id: string
          eroare: string | null
          event_type: Database["public"]["Enums"]["reges_tip_eveniment"]
          export_checksum: string | null
          export_path: string | null
          id: string
          numar_inregistrare: string | null
          observatii: string | null
          organization_id: string
          payload: Json
          status: Database["public"]["Enums"]["reges_stare_eveniment"]
          termen_transmitere: string
          transmis_de: string | null
          transmis_la: string | null
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          contract_id?: string | null
          created_at?: string
          created_by?: string | null
          data_evenimentului: string
          deleted_at?: string | null
          employee_id: string
          eroare?: string | null
          event_type: Database["public"]["Enums"]["reges_tip_eveniment"]
          export_checksum?: string | null
          export_path?: string | null
          id?: string
          numar_inregistrare?: string | null
          observatii?: string | null
          organization_id: string
          payload?: Json
          status?: Database["public"]["Enums"]["reges_stare_eveniment"]
          termen_transmitere: string
          transmis_de?: string | null
          transmis_la?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          contract_id?: string | null
          created_at?: string
          created_by?: string | null
          data_evenimentului?: string
          deleted_at?: string | null
          employee_id?: string
          eroare?: string | null
          event_type?: Database["public"]["Enums"]["reges_tip_eveniment"]
          export_checksum?: string | null
          export_path?: string | null
          id?: string
          numar_inregistrare?: string | null
          observatii?: string | null
          organization_id?: string
          payload?: Json
          status?: Database["public"]["Enums"]["reges_stare_eveniment"]
          termen_transmitere?: string
          transmis_de?: string | null
          transmis_la?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "reges_evenimente_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "employment_contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reges_evenimente_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reges_evenimente_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      reges_inchiriere: {
        Row: {
          actualizat_la: string
          cheie: string
          detinut_de: string
          expira_la: string
        }
        Insert: {
          actualizat_la?: string
          cheie: string
          detinut_de: string
          expira_la: string
        }
        Update: {
          actualizat_la?: string
          cheie?: string
          detinut_de?: string
          expira_la?: string
        }
        Relationships: []
      }
      reges_mesaje: {
        Row: {
          asteapta_rezultate_conexe: boolean
          cerere_rezumat: Json
          contract_id: string | null
          created_at: string
          created_by: string | null
          deleted_at: string | null
          depinde_de: string | null
          employee_id: string | null
          eroare: string | null
          eveniment_id: string | null
          http_status: number | null
          id: string
          incercari: number
          message_id: string
          operatie: Database["public"]["Enums"]["reges_operatie"]
          ordine: number
          organization_id: string
          raspuns_la: string | null
          referinta_id: string | null
          referinta_sec_id: string | null
          response_id: string | null
          rezultat_cod: string | null
          rezultat_mesaj: string | null
          rezultat_tip: string | null
          stare: Database["public"]["Enums"]["reges_stare_mesaj"]
          tip: Database["public"]["Enums"]["reges_tip_mesaj"]
          trimis_de: string | null
          trimis_la: string | null
          updated_at: string
          updated_by: string | null
          urmatoarea_incercare_la: string | null
        }
        Insert: {
          asteapta_rezultate_conexe?: boolean
          cerere_rezumat?: Json
          contract_id?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          depinde_de?: string | null
          employee_id?: string | null
          eroare?: string | null
          eveniment_id?: string | null
          http_status?: number | null
          id?: string
          incercari?: number
          message_id?: string
          operatie: Database["public"]["Enums"]["reges_operatie"]
          ordine?: number
          organization_id: string
          raspuns_la?: string | null
          referinta_id?: string | null
          referinta_sec_id?: string | null
          response_id?: string | null
          rezultat_cod?: string | null
          rezultat_mesaj?: string | null
          rezultat_tip?: string | null
          stare?: Database["public"]["Enums"]["reges_stare_mesaj"]
          tip: Database["public"]["Enums"]["reges_tip_mesaj"]
          trimis_de?: string | null
          trimis_la?: string | null
          updated_at?: string
          updated_by?: string | null
          urmatoarea_incercare_la?: string | null
        }
        Update: {
          asteapta_rezultate_conexe?: boolean
          cerere_rezumat?: Json
          contract_id?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          depinde_de?: string | null
          employee_id?: string | null
          eroare?: string | null
          eveniment_id?: string | null
          http_status?: number | null
          id?: string
          incercari?: number
          message_id?: string
          operatie?: Database["public"]["Enums"]["reges_operatie"]
          ordine?: number
          organization_id?: string
          raspuns_la?: string | null
          referinta_id?: string | null
          referinta_sec_id?: string | null
          response_id?: string | null
          rezultat_cod?: string | null
          rezultat_mesaj?: string | null
          rezultat_tip?: string | null
          stare?: Database["public"]["Enums"]["reges_stare_mesaj"]
          tip?: Database["public"]["Enums"]["reges_tip_mesaj"]
          trimis_de?: string | null
          trimis_la?: string | null
          updated_at?: string
          updated_by?: string | null
          urmatoarea_incercare_la?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "reges_mesaje_contract_fk"
            columns: ["contract_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "employment_contracts"
            referencedColumns: ["id", "organization_id"]
          },
          {
            foreignKeyName: "reges_mesaje_depinde_fk"
            columns: ["depinde_de", "organization_id"]
            isOneToOne: false
            referencedRelation: "reges_mesaje"
            referencedColumns: ["id", "organization_id"]
          },
          {
            foreignKeyName: "reges_mesaje_employee_fk"
            columns: ["employee_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id", "organization_id"]
          },
          {
            foreignKeyName: "reges_mesaje_eveniment_fk"
            columns: ["eveniment_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "reges_evenimente"
            referencedColumns: ["id", "organization_id"]
          },
          {
            foreignKeyName: "reges_mesaje_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      reges_nomenclatoare: {
        Row: {
          activ: boolean
          cod: string | null
          continut: Json
          created_at: string
          created_by: string | null
          id: string
          nume: string
          organization_id: string | null
          parinte_reges_id: string | null
          reges_id: string
          sincronizat_la: string
          tip: string
          updated_at: string
          updated_by: string | null
          versiune: number | null
        }
        Insert: {
          activ?: boolean
          cod?: string | null
          continut?: Json
          created_at?: string
          created_by?: string | null
          id?: string
          nume: string
          organization_id?: string | null
          parinte_reges_id?: string | null
          reges_id: string
          sincronizat_la?: string
          tip: string
          updated_at?: string
          updated_by?: string | null
          versiune?: number | null
        }
        Update: {
          activ?: boolean
          cod?: string | null
          continut?: Json
          created_at?: string
          created_by?: string | null
          id?: string
          nume?: string
          organization_id?: string | null
          parinte_reges_id?: string | null
          reges_id?: string
          sincronizat_la?: string
          tip?: string
          updated_at?: string
          updated_by?: string | null
          versiune?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "reges_nomenclatoare_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      reges_propuneri: {
        Row: {
          angajator_partener_cui: string | null
          angajator_partener_nume: string | null
          contract_id: string | null
          created_at: string
          created_by: string | null
          data_inceput: string | null
          data_sfarsit: string | null
          deleted_at: string | null
          directie: Database["public"]["Enums"]["reges_directie_propunere"]
          fel: Database["public"]["Enums"]["reges_fel_propunere"]
          id: string
          mesaj_id: string | null
          observatii: string | null
          organization_id: string
          primita_la: string | null
          raspuns_de: string | null
          raspuns_la: string | null
          reges_contract_id: string | null
          reges_propunere_id: string | null
          salariat_cnp_last4: string | null
          salariat_nume: string | null
          stare: Database["public"]["Enums"]["reges_stare_propunere"]
          temei_legal: string | null
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          angajator_partener_cui?: string | null
          angajator_partener_nume?: string | null
          contract_id?: string | null
          created_at?: string
          created_by?: string | null
          data_inceput?: string | null
          data_sfarsit?: string | null
          deleted_at?: string | null
          directie: Database["public"]["Enums"]["reges_directie_propunere"]
          fel: Database["public"]["Enums"]["reges_fel_propunere"]
          id?: string
          mesaj_id?: string | null
          observatii?: string | null
          organization_id: string
          primita_la?: string | null
          raspuns_de?: string | null
          raspuns_la?: string | null
          reges_contract_id?: string | null
          reges_propunere_id?: string | null
          salariat_cnp_last4?: string | null
          salariat_nume?: string | null
          stare?: Database["public"]["Enums"]["reges_stare_propunere"]
          temei_legal?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          angajator_partener_cui?: string | null
          angajator_partener_nume?: string | null
          contract_id?: string | null
          created_at?: string
          created_by?: string | null
          data_inceput?: string | null
          data_sfarsit?: string | null
          deleted_at?: string | null
          directie?: Database["public"]["Enums"]["reges_directie_propunere"]
          fel?: Database["public"]["Enums"]["reges_fel_propunere"]
          id?: string
          mesaj_id?: string | null
          observatii?: string | null
          organization_id?: string
          primita_la?: string | null
          raspuns_de?: string | null
          raspuns_la?: string | null
          reges_contract_id?: string | null
          reges_propunere_id?: string | null
          salariat_cnp_last4?: string | null
          salariat_nume?: string | null
          stare?: Database["public"]["Enums"]["reges_stare_propunere"]
          temei_legal?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "reges_propuneri_contract_fk"
            columns: ["contract_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "employment_contracts"
            referencedColumns: ["id", "organization_id"]
          },
          {
            foreignKeyName: "reges_propuneri_mesaj_fk"
            columns: ["mesaj_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "reges_mesaje"
            referencedColumns: ["id", "organization_id"]
          },
          {
            foreignKeyName: "reges_propuneri_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      reges_termene: {
        Row: {
          cod_revisal: string | null
          created_at: string
          created_by: string | null
          deleted_at: string | null
          descriere: string | null
          event_type: Database["public"]["Enums"]["reges_tip_eveniment"]
          id: string
          organization_id: string | null
          reper: string
          termen_zile: number
          updated_at: string
          updated_by: string | null
          valabil_de_la: string
          valabil_pana: string | null
          zile_lucratoare: boolean
        }
        Insert: {
          cod_revisal?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          descriere?: string | null
          event_type: Database["public"]["Enums"]["reges_tip_eveniment"]
          id?: string
          organization_id?: string | null
          reper?: string
          termen_zile: number
          updated_at?: string
          updated_by?: string | null
          valabil_de_la: string
          valabil_pana?: string | null
          zile_lucratoare?: boolean
        }
        Update: {
          cod_revisal?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          descriere?: string | null
          event_type?: Database["public"]["Enums"]["reges_tip_eveniment"]
          id?: string
          organization_id?: string | null
          reper?: string
          termen_zile?: number
          updated_at?: string
          updated_by?: string | null
          valabil_de_la?: string
          valabil_pana?: string | null
          zile_lucratoare?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "reges_termene_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      registru_documente: {
        Row: {
          an: number
          angajat_id: string | null
          anulat_la: string | null
          compartiment: string | null
          conexat_la: string | null
          continut_rezumat: string
          created_at: string
          created_by: string | null
          data_document_emitent: string | null
          data_expedierii: string | null
          data_inregistrare: string
          destinatar: string | null
          emitent: string | null
          entitate_id: string | null
          entitate_tip: string
          id: string
          indicativ_dosar: string | null
          inregistrat_retroactiv: boolean
          mod_rezolvare: string | null
          motiv_anulare: string | null
          numar: number
          numar_afisat: string
          numar_anexe: number | null
          numar_document_emitent: string | null
          numar_file: number | null
          organization_id: string
          punct_lucru_id: string | null
          rezolvat_de: string | null
          rezolvat_la: string | null
          sens: Database["public"]["Enums"]["registru_sens"]
          tip_document: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          an: number
          angajat_id?: string | null
          anulat_la?: string | null
          compartiment?: string | null
          conexat_la?: string | null
          continut_rezumat: string
          created_at?: string
          created_by?: string | null
          data_document_emitent?: string | null
          data_expedierii?: string | null
          data_inregistrare: string
          destinatar?: string | null
          emitent?: string | null
          entitate_id?: string | null
          entitate_tip: string
          id?: string
          indicativ_dosar?: string | null
          inregistrat_retroactiv?: boolean
          mod_rezolvare?: string | null
          motiv_anulare?: string | null
          numar: number
          numar_afisat: string
          numar_anexe?: number | null
          numar_document_emitent?: string | null
          numar_file?: number | null
          organization_id: string
          punct_lucru_id?: string | null
          rezolvat_de?: string | null
          rezolvat_la?: string | null
          sens: Database["public"]["Enums"]["registru_sens"]
          tip_document: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          an?: number
          angajat_id?: string | null
          anulat_la?: string | null
          compartiment?: string | null
          conexat_la?: string | null
          continut_rezumat?: string
          created_at?: string
          created_by?: string | null
          data_document_emitent?: string | null
          data_expedierii?: string | null
          data_inregistrare?: string
          destinatar?: string | null
          emitent?: string | null
          entitate_id?: string | null
          entitate_tip?: string
          id?: string
          indicativ_dosar?: string | null
          inregistrat_retroactiv?: boolean
          mod_rezolvare?: string | null
          motiv_anulare?: string | null
          numar?: number
          numar_afisat?: string
          numar_anexe?: number | null
          numar_document_emitent?: string | null
          numar_file?: number | null
          organization_id?: string
          punct_lucru_id?: string | null
          rezolvat_de?: string | null
          rezolvat_la?: string | null
          sens?: Database["public"]["Enums"]["registru_sens"]
          tip_document?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "registru_documente_angajat_id_fkey"
            columns: ["angajat_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "registru_documente_conexat_la_fkey"
            columns: ["conexat_la"]
            isOneToOne: false
            referencedRelation: "registru_documente"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "registru_documente_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "registru_documente_punct_lucru_id_fkey"
            columns: ["punct_lucru_id"]
            isOneToOne: false
            referencedRelation: "puncte_lucru"
            referencedColumns: ["id"]
          },
        ]
      }
      registru_exercitii: {
        Row: {
          amprenta: string | null
          an: number
          created_at: string
          created_by: string | null
          id: string
          inchis_de: string | null
          inchis_la: string | null
          motiv_redeschidere: string | null
          numar_de_pornire: number
          organization_id: string
          redeschis_de: string | null
          redeschis_la: string | null
          stare: Database["public"]["Enums"]["registru_stare_exercitiu"]
          total_inregistrari: number | null
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          amprenta?: string | null
          an: number
          created_at?: string
          created_by?: string | null
          id?: string
          inchis_de?: string | null
          inchis_la?: string | null
          motiv_redeschidere?: string | null
          numar_de_pornire?: number
          organization_id: string
          redeschis_de?: string | null
          redeschis_la?: string | null
          stare?: Database["public"]["Enums"]["registru_stare_exercitiu"]
          total_inregistrari?: number | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          amprenta?: string | null
          an?: number
          created_at?: string
          created_by?: string | null
          id?: string
          inchis_de?: string | null
          inchis_la?: string | null
          motiv_redeschidere?: string | null
          numar_de_pornire?: number
          organization_id?: string
          redeschis_de?: string | null
          redeschis_la?: string | null
          stare?: Database["public"]["Enums"]["registru_stare_exercitiu"]
          total_inregistrari?: number | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "registru_exercitii_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      retention_policies: {
        Row: {
          anonymize_only: boolean
          created_at: string
          created_by: string | null
          deleted_at: string | null
          enabled: boolean
          entity_type: string
          id: string
          legal_basis: string | null
          organization_id: string | null
          retention_months: number
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          anonymize_only?: boolean
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          enabled?: boolean
          entity_type: string
          id?: string
          legal_basis?: string | null
          organization_id?: string | null
          retention_months: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          anonymize_only?: boolean
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          enabled?: boolean
          entity_type?: string
          id?: string
          legal_basis?: string | null
          organization_id?: string | null
          retention_months?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "retention_policies_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      risk_assessment_items: {
        Row: {
          assessment_id: string
          consecinta: string | null
          created_at: string
          created_by: string | null
          deleted_at: string | null
          factor_risc: string
          gravitate: number
          id: string
          masuri: string | null
          nivel_risc: number | null
          organization_id: string
          pericol: string
          probabilitate: number
          responsabil_employee_id: string | null
          termen: string | null
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          assessment_id: string
          consecinta?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          factor_risc: string
          gravitate: number
          id?: string
          masuri?: string | null
          nivel_risc?: number | null
          organization_id: string
          pericol: string
          probabilitate: number
          responsabil_employee_id?: string | null
          termen?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          assessment_id?: string
          consecinta?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          factor_risc?: string
          gravitate?: number
          id?: string
          masuri?: string | null
          nivel_risc?: number | null
          organization_id?: string
          pericol?: string
          probabilitate?: number
          responsabil_employee_id?: string | null
          termen?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "risk_assessment_items_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "risk_assessments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "risk_assessment_items_org_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "risk_assessment_items_responsabil_employee_id_fkey"
            columns: ["responsabil_employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
        ]
      }
      risk_assessments: {
        Row: {
          aprobat_de: string | null
          aprobat_la: string | null
          cod: string
          created_at: string
          created_by: string | null
          data_evaluarii: string
          deleted_at: string | null
          denumire: string
          department_id: string | null
          evaluator: string | null
          id: string
          job_position_id: string | null
          locatie: string | null
          metoda: string
          organization_id: string
          status: string
          updated_at: string
          updated_by: string | null
          valabil_pana: string | null
        }
        Insert: {
          aprobat_de?: string | null
          aprobat_la?: string | null
          cod: string
          created_at?: string
          created_by?: string | null
          data_evaluarii: string
          deleted_at?: string | null
          denumire: string
          department_id?: string | null
          evaluator?: string | null
          id?: string
          job_position_id?: string | null
          locatie?: string | null
          metoda?: string
          organization_id: string
          status?: string
          updated_at?: string
          updated_by?: string | null
          valabil_pana?: string | null
        }
        Update: {
          aprobat_de?: string | null
          aprobat_la?: string | null
          cod?: string
          created_at?: string
          created_by?: string | null
          data_evaluarii?: string
          deleted_at?: string | null
          denumire?: string
          department_id?: string | null
          evaluator?: string | null
          id?: string
          job_position_id?: string | null
          locatie?: string | null
          metoda?: string
          organization_id?: string
          status?: string
          updated_at?: string
          updated_by?: string | null
          valabil_pana?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "risk_assessments_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "risk_assessments_job_position_id_fkey"
            columns: ["job_position_id"]
            isOneToOne: false
            referencedRelation: "job_positions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "risk_assessments_org_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      role_permissions: {
        Row: {
          action: string
          created_at: string
          created_by: string | null
          deleted_at: string | null
          id: string
          member_id: string | null
          organization_id: string | null
          resource: string
          role: Database["public"]["Enums"]["app_role"]
          scope: Database["public"]["Enums"]["permission_scope"]
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          action: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          id?: string
          member_id?: string | null
          organization_id?: string | null
          resource: string
          role: Database["public"]["Enums"]["app_role"]
          scope?: Database["public"]["Enums"]["permission_scope"]
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          id?: string
          member_id?: string | null
          organization_id?: string | null
          resource?: string
          role?: Database["public"]["Enums"]["app_role"]
          scope?: Database["public"]["Enums"]["permission_scope"]
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "role_permissions_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "organization_members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "role_permissions_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      safety_committee_meetings: {
        Row: {
          created_at: string
          created_by: string | null
          data: string
          deleted_at: string | null
          hotarari: string | null
          id: string
          numar_lucratori_la_data: number | null
          numar_proces_verbal: string | null
          ora: string | null
          ordine_de_zi: string
          organization_id: string
          participanti: string | null
          prag_obligativitate: number | null
          presedinte_employee_id: string | null
          secretar_employee_id: string | null
          tip: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          data: string
          deleted_at?: string | null
          hotarari?: string | null
          id?: string
          numar_lucratori_la_data?: number | null
          numar_proces_verbal?: string | null
          ora?: string | null
          ordine_de_zi: string
          organization_id: string
          participanti?: string | null
          prag_obligativitate?: number | null
          presedinte_employee_id?: string | null
          secretar_employee_id?: string | null
          tip?: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          data?: string
          deleted_at?: string | null
          hotarari?: string | null
          id?: string
          numar_lucratori_la_data?: number | null
          numar_proces_verbal?: string | null
          ora?: string | null
          ordine_de_zi?: string
          organization_id?: string
          participanti?: string | null
          prag_obligativitate?: number | null
          presedinte_employee_id?: string | null
          secretar_employee_id?: string | null
          tip?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "safety_committee_meetings_org_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "safety_committee_meetings_presedinte_employee_id_fkey"
            columns: ["presedinte_employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "safety_committee_meetings_secretar_employee_id_fkey"
            columns: ["secretar_employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
        ]
      }
      salary_component_types: {
        Row: {
          activ: boolean
          cod: string
          cod_revisal: string | null
          created_at: string
          created_by: string | null
          deleted_at: string | null
          denumire: string
          id: string
          impozabil: boolean
          intra_in_baza_cas: boolean
          intra_in_baza_cass: boolean
          kind: Database["public"]["Enums"]["salary_component_kind"]
          ordine: number
          organization_id: string | null
          reges_tip_spor_id: string | null
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          activ?: boolean
          cod: string
          cod_revisal?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire: string
          id?: string
          impozabil?: boolean
          intra_in_baza_cas?: boolean
          intra_in_baza_cass?: boolean
          kind: Database["public"]["Enums"]["salary_component_kind"]
          ordine?: number
          organization_id?: string | null
          reges_tip_spor_id?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          activ?: boolean
          cod?: string
          cod_revisal?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire?: string
          id?: string
          impozabil?: boolean
          intra_in_baza_cas?: boolean
          intra_in_baza_cass?: boolean
          kind?: Database["public"]["Enums"]["salary_component_kind"]
          ordine?: number
          organization_id?: string | null
          reges_tip_spor_id?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "salary_component_types_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      salary_components: {
        Row: {
          component_type_id: string
          contract_id: string | null
          created_at: string
          created_by: string | null
          deleted_at: string | null
          employee_id: string
          id: string
          kind: Database["public"]["Enums"]["salary_component_kind"]
          moneda: string
          observatii: string | null
          organization_id: string
          procent: number | null
          suma: number | null
          updated_at: string
          updated_by: string | null
          valabil_de_la: string
          valabil_pana: string | null
        }
        Insert: {
          component_type_id: string
          contract_id?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          employee_id: string
          id?: string
          kind: Database["public"]["Enums"]["salary_component_kind"]
          moneda?: string
          observatii?: string | null
          organization_id: string
          procent?: number | null
          suma?: number | null
          updated_at?: string
          updated_by?: string | null
          valabil_de_la: string
          valabil_pana?: string | null
        }
        Update: {
          component_type_id?: string
          contract_id?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          employee_id?: string
          id?: string
          kind?: Database["public"]["Enums"]["salary_component_kind"]
          moneda?: string
          observatii?: string | null
          organization_id?: string
          procent?: number | null
          suma?: number | null
          updated_at?: string
          updated_by?: string | null
          valabil_de_la?: string
          valabil_pana?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "salary_components_component_type_id_fkey"
            columns: ["component_type_id"]
            isOneToOne: false
            referencedRelation: "salary_component_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "salary_components_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "employment_contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "salary_components_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "salary_components_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      setari_pontare_rapida: {
        Row: {
          created_at: string
          created_by: string | null
          deleted_at: string | null
          id: string
          mod_pontare_rapida: Database["public"]["Enums"]["mod_pontare_rapida"]
          necesita_aprobare: boolean
          organization_id: string
          program_start: string | null
          updated_at: string
          updated_by: string | null
          varianta_pontaj: Database["public"]["Enums"]["varianta_pontaj"]
          verificare_pontare: Database["public"]["Enums"]["verificare_pontare"]
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          id?: string
          mod_pontare_rapida?: Database["public"]["Enums"]["mod_pontare_rapida"]
          necesita_aprobare?: boolean
          organization_id: string
          program_start?: string | null
          updated_at?: string
          updated_by?: string | null
          varianta_pontaj?: Database["public"]["Enums"]["varianta_pontaj"]
          verificare_pontare?: Database["public"]["Enums"]["verificare_pontare"]
        }
        Update: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          id?: string
          mod_pontare_rapida?: Database["public"]["Enums"]["mod_pontare_rapida"]
          necesita_aprobare?: boolean
          organization_id?: string
          program_start?: string | null
          updated_at?: string
          updated_by?: string | null
          varianta_pontaj?: Database["public"]["Enums"]["varianta_pontaj"]
          verificare_pontare?: Database["public"]["Enums"]["verificare_pontare"]
        }
        Relationships: [
          {
            foreignKeyName: "setari_pontare_rapida_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      ssm_legal_parameters: {
        Row: {
          cod: string
          created_at: string
          created_by: string | null
          de_verificat_de_jurist: boolean
          deleted_at: string | null
          denumire: string
          id: string
          observatii: string | null
          organization_id: string
          temei_legal: string | null
          unitate: string
          updated_at: string
          updated_by: string | null
          valabil_de_la: string
          valoare: number
        }
        Insert: {
          cod: string
          created_at?: string
          created_by?: string | null
          de_verificat_de_jurist?: boolean
          deleted_at?: string | null
          denumire: string
          id?: string
          observatii?: string | null
          organization_id: string
          temei_legal?: string | null
          unitate: string
          updated_at?: string
          updated_by?: string | null
          valabil_de_la: string
          valoare: number
        }
        Update: {
          cod?: string
          created_at?: string
          created_by?: string | null
          de_verificat_de_jurist?: boolean
          deleted_at?: string | null
          denumire?: string
          id?: string
          observatii?: string | null
          organization_id?: string
          temei_legal?: string | null
          unitate?: string
          updated_at?: string
          updated_by?: string | null
          valabil_de_la?: string
          valoare?: number
        }
        Relationships: [
          {
            foreignKeyName: "ssm_legal_parameters_org_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      ssm_training_type_periods: {
        Row: {
          created_at: string
          created_by: string | null
          de_verificat_de_jurist: boolean
          deleted_at: string | null
          durata_minima_ore: number
          id: string
          organization_id: string
          periodicitate_luni: number | null
          temei_legal: string | null
          training_type_id: string
          updated_at: string
          updated_by: string | null
          valabil_de_la: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          de_verificat_de_jurist?: boolean
          deleted_at?: string | null
          durata_minima_ore?: number
          id?: string
          organization_id: string
          periodicitate_luni?: number | null
          temei_legal?: string | null
          training_type_id: string
          updated_at?: string
          updated_by?: string | null
          valabil_de_la: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          de_verificat_de_jurist?: boolean
          deleted_at?: string | null
          durata_minima_ore?: number
          id?: string
          organization_id?: string
          periodicitate_luni?: number | null
          temei_legal?: string | null
          training_type_id?: string
          updated_at?: string
          updated_by?: string | null
          valabil_de_la?: string
        }
        Relationships: [
          {
            foreignKeyName: "ssm_training_type_periods_org_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ssm_training_type_periods_training_type_id_fkey"
            columns: ["training_type_id"]
            isOneToOne: false
            referencedRelation: "ssm_training_types"
            referencedColumns: ["id"]
          },
        ]
      }
      ssm_training_types: {
        Row: {
          activ: boolean
          cine_poate_instrui: string
          cod: string
          created_at: string
          created_by: string | null
          deleted_at: string | null
          denumire: string
          domeniu: Database["public"]["Enums"]["ssm_domain"]
          id: string
          obligatoriu: boolean
          organization_id: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          activ?: boolean
          cine_poate_instrui?: string
          cod: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire: string
          domeniu: Database["public"]["Enums"]["ssm_domain"]
          id?: string
          obligatoriu?: boolean
          organization_id: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          activ?: boolean
          cine_poate_instrui?: string
          cod?: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire?: string
          domeniu?: Database["public"]["Enums"]["ssm_domain"]
          id?: string
          obligatoriu?: boolean
          organization_id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ssm_training_types_org_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      ssm_trainings: {
        Row: {
          created_at: string
          created_by: string | null
          data_instruirii: string
          deleted_at: string | null
          durata_ore: number
          employee_id: string
          id: string
          lector_employee_id: string | null
          lector_extern: string | null
          materiale: string | null
          observatii: string | null
          organization_id: string
          semnat_la: string | null
          semnatura_confirmata: boolean
          tematica: string | null
          test_punctaj: number | null
          training_type_id: string
          updated_at: string
          updated_by: string | null
          urmatoarea_scadenta: string | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          data_instruirii: string
          deleted_at?: string | null
          durata_ore?: number
          employee_id: string
          id?: string
          lector_employee_id?: string | null
          lector_extern?: string | null
          materiale?: string | null
          observatii?: string | null
          organization_id: string
          semnat_la?: string | null
          semnatura_confirmata?: boolean
          tematica?: string | null
          test_punctaj?: number | null
          training_type_id: string
          updated_at?: string
          updated_by?: string | null
          urmatoarea_scadenta?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          data_instruirii?: string
          deleted_at?: string | null
          durata_ore?: number
          employee_id?: string
          id?: string
          lector_employee_id?: string | null
          lector_extern?: string | null
          materiale?: string | null
          observatii?: string | null
          organization_id?: string
          semnat_la?: string | null
          semnatura_confirmata?: boolean
          tematica?: string | null
          test_punctaj?: number | null
          training_type_id?: string
          updated_at?: string
          updated_by?: string | null
          urmatoarea_scadenta?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ssm_trainings_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ssm_trainings_lector_employee_id_fkey"
            columns: ["lector_employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ssm_trainings_org_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ssm_trainings_training_type_id_fkey"
            columns: ["training_type_id"]
            isOneToOne: false
            referencedRelation: "ssm_training_types"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_attachments: {
        Row: {
          created_at: string
          created_by: string | null
          deleted_at: string | null
          denumire: string
          id: string
          marime_bytes: number | null
          mime: string | null
          organization_id: string
          storage_path: string
          ticket_id: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire: string
          id?: string
          marime_bytes?: number | null
          mime?: string | null
          organization_id: string
          storage_path: string
          ticket_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire?: string
          id?: string
          marime_bytes?: number | null
          mime?: string | null
          organization_id?: string
          storage_path?: string
          ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ticket_attachments_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ticket_attachments_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_comments: {
        Row: {
          autor_employee_id: string | null
          continut: string
          created_at: string
          created_by: string | null
          deleted_at: string | null
          id: string
          intern: boolean
          organization_id: string
          ticket_id: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          autor_employee_id?: string | null
          continut: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          id?: string
          intern?: boolean
          organization_id: string
          ticket_id: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          autor_employee_id?: string | null
          continut?: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          id?: string
          intern?: boolean
          organization_id?: string
          ticket_id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ticket_comments_autor_employee_id_fkey"
            columns: ["autor_employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ticket_comments_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ticket_comments_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_history: {
        Row: {
          actor_user_id: string | null
          camp: string
          created_at: string
          id: string
          motiv: string | null
          organization_id: string
          ticket_id: string
          valoare_noua: string | null
          valoare_veche: string | null
        }
        Insert: {
          actor_user_id?: string | null
          camp: string
          created_at?: string
          id?: string
          motiv?: string | null
          organization_id: string
          ticket_id: string
          valoare_noua?: string | null
          valoare_veche?: string | null
        }
        Update: {
          actor_user_id?: string | null
          camp?: string
          created_at?: string
          id?: string
          motiv?: string | null
          organization_id?: string
          ticket_id?: string
          valoare_noua?: string | null
          valoare_veche?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ticket_history_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ticket_history_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_watchers: {
        Row: {
          created_at: string
          created_by: string | null
          deleted_at: string | null
          employee_id: string
          id: string
          organization_id: string
          ticket_id: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          employee_id: string
          id?: string
          organization_id: string
          ticket_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          employee_id?: string
          id?: string
          organization_id?: string
          ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ticket_watchers_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ticket_watchers_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ticket_watchers_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      tickets: {
        Row: {
          adresa_livrare: string | null
          aplicatie: string | null
          aprobare_ceruta: boolean
          aprobat_de_employee_id: string | null
          asignat_employee_id: string | null
          blocheaza_activitatea: boolean | null
          closed_at: string | null
          context: Json | null
          cost_estimat: number | null
          created_at: string
          created_by: string | null
          decizie_la: string | null
          deleted_at: string | null
          denumire_hardware: string | null
          department_id: string | null
          descriere: string
          id: string
          inventory_item_id: string | null
          loc_livrare: Database["public"]["Enums"]["ticket_delivery"] | null
          locatie: string | null
          modul: string | null
          motiv_necesitate: string | null
          motiv_respingere: string | null
          numar_afisat: string
          numar_licente: number | null
          organization_id: string
          parent_ticket_id: string | null
          pasi_efectuati: string | null
          prioritate: Database["public"]["Enums"]["ticket_priority"]
          prioritate_manuala: boolean
          prioritate_motiv: string | null
          rezultat_asteptat: string | null
          rezultat_obtinut: string | null
          sla_policy_id: string | null
          solicitant_employee_id: string
          status: Database["public"]["Enums"]["ticket_status"]
          tip: Database["public"]["Enums"]["ticket_type"]
          titlu: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          adresa_livrare?: string | null
          aplicatie?: string | null
          aprobare_ceruta?: boolean
          aprobat_de_employee_id?: string | null
          asignat_employee_id?: string | null
          blocheaza_activitatea?: boolean | null
          closed_at?: string | null
          context?: Json | null
          cost_estimat?: number | null
          created_at?: string
          created_by?: string | null
          decizie_la?: string | null
          deleted_at?: string | null
          denumire_hardware?: string | null
          department_id?: string | null
          descriere: string
          id?: string
          inventory_item_id?: string | null
          loc_livrare?: Database["public"]["Enums"]["ticket_delivery"] | null
          locatie?: string | null
          modul?: string | null
          motiv_necesitate?: string | null
          motiv_respingere?: string | null
          numar_afisat: string
          numar_licente?: number | null
          organization_id: string
          parent_ticket_id?: string | null
          pasi_efectuati?: string | null
          prioritate?: Database["public"]["Enums"]["ticket_priority"]
          prioritate_manuala?: boolean
          prioritate_motiv?: string | null
          rezultat_asteptat?: string | null
          rezultat_obtinut?: string | null
          sla_policy_id?: string | null
          solicitant_employee_id: string
          status?: Database["public"]["Enums"]["ticket_status"]
          tip: Database["public"]["Enums"]["ticket_type"]
          titlu: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          adresa_livrare?: string | null
          aplicatie?: string | null
          aprobare_ceruta?: boolean
          aprobat_de_employee_id?: string | null
          asignat_employee_id?: string | null
          blocheaza_activitatea?: boolean | null
          closed_at?: string | null
          context?: Json | null
          cost_estimat?: number | null
          created_at?: string
          created_by?: string | null
          decizie_la?: string | null
          deleted_at?: string | null
          denumire_hardware?: string | null
          department_id?: string | null
          descriere?: string
          id?: string
          inventory_item_id?: string | null
          loc_livrare?: Database["public"]["Enums"]["ticket_delivery"] | null
          locatie?: string | null
          modul?: string | null
          motiv_necesitate?: string | null
          motiv_respingere?: string | null
          numar_afisat?: string
          numar_licente?: number | null
          organization_id?: string
          parent_ticket_id?: string | null
          pasi_efectuati?: string | null
          prioritate?: Database["public"]["Enums"]["ticket_priority"]
          prioritate_manuala?: boolean
          prioritate_motiv?: string | null
          rezultat_asteptat?: string | null
          rezultat_obtinut?: string | null
          sla_policy_id?: string | null
          solicitant_employee_id?: string
          status?: Database["public"]["Enums"]["ticket_status"]
          tip?: Database["public"]["Enums"]["ticket_type"]
          titlu?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tickets_aprobat_de_employee_id_fkey"
            columns: ["aprobat_de_employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tickets_asignat_employee_id_fkey"
            columns: ["asignat_employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tickets_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tickets_inventory_item_id_fkey"
            columns: ["inventory_item_id"]
            isOneToOne: false
            referencedRelation: "inventory_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tickets_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tickets_parent_ticket_id_fkey"
            columns: ["parent_ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tickets_solicitant_employee_id_fkey"
            columns: ["solicitant_employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
        ]
      }
      trip_expenses: {
        Row: {
          aprobata: boolean
          aprobata_de: string | null
          aprobata_la: string | null
          business_trip_id: string
          created_at: string
          created_by: string | null
          curs_valutar: number
          data_cheltuielii: string
          deleted_at: string | null
          descriere: string | null
          document_cale: string | null
          document_numar: string | null
          document_tip: string | null
          id: string
          moneda: string
          motiv_respingere: string | null
          organization_id: string
          suma: number
          suma_lei: number | null
          tip: Database["public"]["Enums"]["trip_expense_type"]
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          aprobata?: boolean
          aprobata_de?: string | null
          aprobata_la?: string | null
          business_trip_id: string
          created_at?: string
          created_by?: string | null
          curs_valutar: number
          data_cheltuielii: string
          deleted_at?: string | null
          descriere?: string | null
          document_cale?: string | null
          document_numar?: string | null
          document_tip?: string | null
          id?: string
          moneda: string
          motiv_respingere?: string | null
          organization_id: string
          suma: number
          suma_lei?: number | null
          tip: Database["public"]["Enums"]["trip_expense_type"]
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          aprobata?: boolean
          aprobata_de?: string | null
          aprobata_la?: string | null
          business_trip_id?: string
          created_at?: string
          created_by?: string | null
          curs_valutar?: number
          data_cheltuielii?: string
          deleted_at?: string | null
          descriere?: string | null
          document_cale?: string | null
          document_numar?: string | null
          document_tip?: string | null
          id?: string
          moneda?: string
          motiv_respingere?: string | null
          organization_id?: string
          suma?: number
          suma_lei?: number | null
          tip?: Database["public"]["Enums"]["trip_expense_type"]
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "trip_expenses_business_trip_id_fkey"
            columns: ["business_trip_id"]
            isOneToOne: false
            referencedRelation: "business_trips"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trip_expenses_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      trip_route_templates: {
        Row: {
          created_at: string
          created_by: string | null
          de_la_loc: string
          deleted_at: string | null
          denumire: string
          id: string
          km_estimat: number | null
          organization_id: string
          pana_la_loc: string
          scop: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          de_la_loc: string
          deleted_at?: string | null
          denumire: string
          id?: string
          km_estimat?: number | null
          organization_id: string
          pana_la_loc: string
          scop: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          de_la_loc?: string
          deleted_at?: string | null
          denumire?: string
          id?: string
          km_estimat?: number | null
          organization_id?: string
          pana_la_loc?: string
          scop?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "trip_route_templates_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      trip_sheet_curse: {
        Row: {
          created_at: string
          created_by: string | null
          de_la_loc: string | null
          deleted_at: string | null
          e_transport: Database["public"]["Enums"]["e_transport_incadrare"]
          id: string
          km_parcursi: number | null
          km_plecare: number
          km_sosire: number | null
          observatii: string | null
          ordine: number
          organization_id: string
          pana_la_loc: string | null
          plecare_la: string
          scop: string | null
          sosire_la: string | null
          trip_sheet_id: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          de_la_loc?: string | null
          deleted_at?: string | null
          e_transport?: Database["public"]["Enums"]["e_transport_incadrare"]
          id?: string
          km_parcursi?: number | null
          km_plecare: number
          km_sosire?: number | null
          observatii?: string | null
          ordine?: number
          organization_id: string
          pana_la_loc?: string | null
          plecare_la: string
          scop?: string | null
          sosire_la?: string | null
          trip_sheet_id: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          de_la_loc?: string | null
          deleted_at?: string | null
          e_transport?: Database["public"]["Enums"]["e_transport_incadrare"]
          id?: string
          km_parcursi?: number | null
          km_plecare?: number
          km_sosire?: number | null
          observatii?: string | null
          ordine?: number
          organization_id?: string
          pana_la_loc?: string | null
          plecare_la?: string
          scop?: string | null
          sosire_la?: string | null
          trip_sheet_id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "trip_sheet_curse_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trip_sheet_curse_trip_sheet_id_fkey"
            columns: ["trip_sheet_id"]
            isOneToOne: false
            referencedRelation: "trip_sheets"
            referencedColumns: ["id"]
          },
        ]
      }
      trip_sheet_uit: {
        Row: {
          created_at: string
          created_by: string | null
          cursa_id: string
          data_inceput: string
          deleted_at: string | null
          expira_la: string | null
          id: string
          observatii: string | null
          organization_id: string
          trip_sheet_id: string
          uit: string
          updated_at: string
          updated_by: string | null
          valabilitate_zile: number
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          cursa_id: string
          data_inceput: string
          deleted_at?: string | null
          expira_la?: string | null
          id?: string
          observatii?: string | null
          organization_id: string
          trip_sheet_id: string
          uit: string
          updated_at?: string
          updated_by?: string | null
          valabilitate_zile?: number
        }
        Update: {
          created_at?: string
          created_by?: string | null
          cursa_id?: string
          data_inceput?: string
          deleted_at?: string | null
          expira_la?: string | null
          id?: string
          observatii?: string | null
          organization_id?: string
          trip_sheet_id?: string
          uit?: string
          updated_at?: string
          updated_by?: string | null
          valabilitate_zile?: number
        }
        Relationships: [
          {
            foreignKeyName: "trip_sheet_uit_cursa_id_fkey"
            columns: ["cursa_id"]
            isOneToOne: false
            referencedRelation: "trip_sheet_curse"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trip_sheet_uit_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trip_sheet_uit_trip_sheet_id_fkey"
            columns: ["trip_sheet_id"]
            isOneToOne: false
            referencedRelation: "trip_sheets"
            referencedColumns: ["id"]
          },
        ]
      }
      trip_sheets: {
        Row: {
          aprobat_de: string | null
          aprobat_la: string | null
          business_trip_id: string | null
          created_at: string
          created_by: string | null
          data: string | null
          deleted_at: string | null
          employee_id: string
          id: string
          km_parcursi: number | null
          km_plecare: number
          km_sosire: number | null
          motiv_respingere: string | null
          norma_l_100km: number | null
          numar: string | null
          observatii: string | null
          organization_id: string
          plecare_la: string
          scop: string | null
          sosire_la: string | null
          status: Database["public"]["Enums"]["trip_sheet_status"]
          traseu: string | null
          trimis_la: string | null
          updated_at: string
          updated_by: string | null
          vehicle_id: string
          vehicle_reservation_id: string | null
          vehicul_categorie:
            | Database["public"]["Enums"]["vehicle_category"]
            | null
          vehicul_combustibil: Database["public"]["Enums"]["fuel_type"] | null
          vehicul_nr: string | null
        }
        Insert: {
          aprobat_de?: string | null
          aprobat_la?: string | null
          business_trip_id?: string | null
          created_at?: string
          created_by?: string | null
          data?: string | null
          deleted_at?: string | null
          employee_id: string
          id?: string
          km_parcursi?: number | null
          km_plecare: number
          km_sosire?: number | null
          motiv_respingere?: string | null
          norma_l_100km?: number | null
          numar?: string | null
          observatii?: string | null
          organization_id: string
          plecare_la: string
          scop?: string | null
          sosire_la?: string | null
          status?: Database["public"]["Enums"]["trip_sheet_status"]
          traseu?: string | null
          trimis_la?: string | null
          updated_at?: string
          updated_by?: string | null
          vehicle_id: string
          vehicle_reservation_id?: string | null
          vehicul_categorie?:
            | Database["public"]["Enums"]["vehicle_category"]
            | null
          vehicul_combustibil?: Database["public"]["Enums"]["fuel_type"] | null
          vehicul_nr?: string | null
        }
        Update: {
          aprobat_de?: string | null
          aprobat_la?: string | null
          business_trip_id?: string | null
          created_at?: string
          created_by?: string | null
          data?: string | null
          deleted_at?: string | null
          employee_id?: string
          id?: string
          km_parcursi?: number | null
          km_plecare?: number
          km_sosire?: number | null
          motiv_respingere?: string | null
          norma_l_100km?: number | null
          numar?: string | null
          observatii?: string | null
          organization_id?: string
          plecare_la?: string
          scop?: string | null
          sosire_la?: string | null
          status?: Database["public"]["Enums"]["trip_sheet_status"]
          traseu?: string | null
          trimis_la?: string | null
          updated_at?: string
          updated_by?: string | null
          vehicle_id?: string
          vehicle_reservation_id?: string | null
          vehicul_categorie?:
            | Database["public"]["Enums"]["vehicle_category"]
            | null
          vehicul_combustibil?: Database["public"]["Enums"]["fuel_type"] | null
          vehicul_nr?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "trip_sheets_business_trip_id_fkey"
            columns: ["business_trip_id"]
            isOneToOne: false
            referencedRelation: "business_trips"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trip_sheets_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trip_sheets_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trip_sheets_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trip_sheets_vehicle_reservation_id_fkey"
            columns: ["vehicle_reservation_id"]
            isOneToOne: false
            referencedRelation: "vehicle_reservations"
            referencedColumns: ["id"]
          },
        ]
      }
      vehicle_assignments: {
        Row: {
          created_at: string
          created_by: string | null
          de_la: string
          deleted_at: string | null
          employee_id: string
          folosinta_personala: boolean
          id: string
          km_predare: number | null
          km_restituire: number | null
          observatii: string | null
          organization_id: string
          pana_la: string | null
          updated_at: string
          updated_by: string | null
          vehicle_id: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          de_la: string
          deleted_at?: string | null
          employee_id: string
          folosinta_personala?: boolean
          id?: string
          km_predare?: number | null
          km_restituire?: number | null
          observatii?: string | null
          organization_id: string
          pana_la?: string | null
          updated_at?: string
          updated_by?: string | null
          vehicle_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          de_la?: string
          deleted_at?: string | null
          employee_id?: string
          folosinta_personala?: boolean
          id?: string
          km_predare?: number | null
          km_restituire?: number | null
          observatii?: string | null
          organization_id?: string
          pana_la?: string | null
          updated_at?: string
          updated_by?: string | null
          vehicle_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vehicle_assignments_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicle_assignments_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicle_assignments_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      vehicle_consumption_norms: {
        Row: {
          created_at: string
          created_by: string | null
          decizie_data: string | null
          decizie_numar: string | null
          deleted_at: string | null
          id: string
          l_100km: number
          observatii: string | null
          organization_id: string
          updated_at: string
          updated_by: string | null
          valabil_de_la: string
          vehicle_id: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          decizie_data?: string | null
          decizie_numar?: string | null
          deleted_at?: string | null
          id?: string
          l_100km: number
          observatii?: string | null
          organization_id: string
          updated_at?: string
          updated_by?: string | null
          valabil_de_la: string
          vehicle_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          decizie_data?: string | null
          decizie_numar?: string | null
          deleted_at?: string | null
          id?: string
          l_100km?: number
          observatii?: string | null
          organization_id?: string
          updated_at?: string
          updated_by?: string | null
          valabil_de_la?: string
          vehicle_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vehicle_consumption_norms_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicle_consumption_norms_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      vehicle_costuri: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          organization_id: string
          updated_at: string
          updated_by: string | null
          valoare_achizitie: number | null
          vehicle_id: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          organization_id: string
          updated_at?: string
          updated_by?: string | null
          valoare_achizitie?: number | null
          vehicle_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          organization_id?: string
          updated_at?: string
          updated_by?: string | null
          valoare_achizitie?: number | null
          vehicle_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vc_vehicul_fk"
            columns: ["vehicle_id"]
            isOneToOne: true
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicle_costuri_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      vehicle_document_costuri: {
        Row: {
          cost: number | null
          created_at: string
          created_by: string | null
          document_id: string
          id: string
          organization_id: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          cost?: number | null
          created_at?: string
          created_by?: string | null
          document_id: string
          id?: string
          organization_id: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          cost?: number | null
          created_at?: string
          created_by?: string | null
          document_id?: string
          id?: string
          organization_id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "vdc_document_fk"
            columns: ["document_id"]
            isOneToOne: true
            referencedRelation: "vehicle_documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicle_document_costuri_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      vehicle_document_type_setari: {
        Row: {
          activ: boolean
          created_at: string
          created_by: string | null
          deleted_at: string | null
          document_type_id: string
          id: string
          obligatoriu: boolean
          organization_id: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          activ?: boolean
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          document_type_id: string
          id?: string
          obligatoriu?: boolean
          organization_id: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          activ?: boolean
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          document_type_id?: string
          id?: string
          obligatoriu?: boolean
          organization_id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "vehicle_document_type_setari_document_type_id_fkey"
            columns: ["document_type_id"]
            isOneToOne: false
            referencedRelation: "vehicle_document_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicle_document_type_setari_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      vehicle_document_types: {
        Row: {
          activ: boolean
          categorii_aplicabile:
            | Database["public"]["Enums"]["vehicle_category"][]
            | null
          cere_expirare: boolean
          cod: string
          created_at: string
          created_by: string | null
          deleted_at: string | null
          denumire: string
          descriere: string | null
          id: string
          masa_max_kg: number | null
          obligatoriu: boolean
          ordine: number
          organization_id: string | null
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          activ?: boolean
          categorii_aplicabile?:
            | Database["public"]["Enums"]["vehicle_category"][]
            | null
          cere_expirare?: boolean
          cod: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire: string
          descriere?: string | null
          id?: string
          masa_max_kg?: number | null
          obligatoriu?: boolean
          ordine?: number
          organization_id?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          activ?: boolean
          categorii_aplicabile?:
            | Database["public"]["Enums"]["vehicle_category"][]
            | null
          cere_expirare?: boolean
          cod?: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire?: string
          descriere?: string | null
          id?: string
          masa_max_kg?: number | null
          obligatoriu?: boolean
          ordine?: number
          organization_id?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "vehicle_document_types_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      vehicle_documents: {
        Row: {
          cost: number | null
          created_at: string
          created_by: string | null
          deleted_at: string | null
          document_type_id: string
          emitent: string | null
          este_curent: boolean
          expira_la: string | null
          fisier_checksum: string | null
          fisier_nume: string | null
          fisier_path: string | null
          id: string
          numar: string | null
          observatii: string | null
          organization_id: string
          updated_at: string
          updated_by: string | null
          valabil_de_la: string | null
          vehicle_id: string
        }
        Insert: {
          cost?: number | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          document_type_id: string
          emitent?: string | null
          este_curent?: boolean
          expira_la?: string | null
          fisier_checksum?: string | null
          fisier_nume?: string | null
          fisier_path?: string | null
          id?: string
          numar?: string | null
          observatii?: string | null
          organization_id: string
          updated_at?: string
          updated_by?: string | null
          valabil_de_la?: string | null
          vehicle_id: string
        }
        Update: {
          cost?: number | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          document_type_id?: string
          emitent?: string | null
          este_curent?: boolean
          expira_la?: string | null
          fisier_checksum?: string | null
          fisier_nume?: string | null
          fisier_path?: string | null
          id?: string
          numar?: string | null
          observatii?: string | null
          organization_id?: string
          updated_at?: string
          updated_by?: string | null
          valabil_de_la?: string | null
          vehicle_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vehicle_documents_document_type_id_fkey"
            columns: ["document_type_id"]
            isOneToOne: false
            referencedRelation: "vehicle_document_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicle_documents_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicle_documents_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      vehicle_exit_obligations: {
        Row: {
          cod: string
          created_at: string
          created_by: string | null
          deleted_at: string | null
          denumire: string
          depinde_de: string | null
          exit_id: string
          finalizat_de: string | null
          finalizat_la: string | null
          id: string
          natura: string
          nota: string | null
          nu_se_aplica: boolean
          ordine: number
          organization_id: string
          temei: string | null
          termen: string | null
          updated_at: string
          updated_by: string | null
          vehicle_id: string
          zile_dupa_dependenta: number | null
        }
        Insert: {
          cod: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire: string
          depinde_de?: string | null
          exit_id: string
          finalizat_de?: string | null
          finalizat_la?: string | null
          id?: string
          natura: string
          nota?: string | null
          nu_se_aplica?: boolean
          ordine: number
          organization_id: string
          temei?: string | null
          termen?: string | null
          updated_at?: string
          updated_by?: string | null
          vehicle_id: string
          zile_dupa_dependenta?: number | null
        }
        Update: {
          cod?: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire?: string
          depinde_de?: string | null
          exit_id?: string
          finalizat_de?: string | null
          finalizat_la?: string | null
          id?: string
          natura?: string
          nota?: string | null
          nu_se_aplica?: boolean
          ordine?: number
          organization_id?: string
          temei?: string | null
          termen?: string | null
          updated_at?: string
          updated_by?: string | null
          vehicle_id?: string
          zile_dupa_dependenta?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "vehicle_exit_obligations_exit_id_fkey"
            columns: ["exit_id"]
            isOneToOne: false
            referencedRelation: "vehicle_exits"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicle_exit_obligations_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicle_exit_obligations_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      vehicle_exits: {
        Row: {
          anulat_de: string | null
          anulat_la: string | null
          created_at: string
          created_by: string | null
          cumparator: string | null
          data_iesire: string
          deleted_at: string | null
          destinatie_epava:
            | Database["public"]["Enums"]["vehicle_exit_wreck"]
            | null
          id: string
          incident_id: string | null
          km_iesire: number | null
          motiv: string
          motiv_anulare: string | null
          motiv_radiere:
            | Database["public"]["Enums"]["vehicle_exit_dereg_reason"]
            | null
          nr_document: string | null
          observatii: string | null
          organization_id: string
          pastreaza_numarul: boolean
          preluata_din_istoric: boolean
          pret: number | null
          tip: Database["public"]["Enums"]["vehicle_exit_type"]
          updated_at: string
          updated_by: string | null
          vehicle_id: string
        }
        Insert: {
          anulat_de?: string | null
          anulat_la?: string | null
          created_at?: string
          created_by?: string | null
          cumparator?: string | null
          data_iesire: string
          deleted_at?: string | null
          destinatie_epava?:
            | Database["public"]["Enums"]["vehicle_exit_wreck"]
            | null
          id?: string
          incident_id?: string | null
          km_iesire?: number | null
          motiv: string
          motiv_anulare?: string | null
          motiv_radiere?:
            | Database["public"]["Enums"]["vehicle_exit_dereg_reason"]
            | null
          nr_document?: string | null
          observatii?: string | null
          organization_id: string
          pastreaza_numarul?: boolean
          preluata_din_istoric?: boolean
          pret?: number | null
          tip: Database["public"]["Enums"]["vehicle_exit_type"]
          updated_at?: string
          updated_by?: string | null
          vehicle_id: string
        }
        Update: {
          anulat_de?: string | null
          anulat_la?: string | null
          created_at?: string
          created_by?: string | null
          cumparator?: string | null
          data_iesire?: string
          deleted_at?: string | null
          destinatie_epava?:
            | Database["public"]["Enums"]["vehicle_exit_wreck"]
            | null
          id?: string
          incident_id?: string | null
          km_iesire?: number | null
          motiv?: string
          motiv_anulare?: string | null
          motiv_radiere?:
            | Database["public"]["Enums"]["vehicle_exit_dereg_reason"]
            | null
          nr_document?: string | null
          observatii?: string | null
          organization_id?: string
          pastreaza_numarul?: boolean
          preluata_din_istoric?: boolean
          pret?: number | null
          tip?: Database["public"]["Enums"]["vehicle_exit_type"]
          updated_at?: string
          updated_by?: string | null
          vehicle_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vehicle_exits_incident_id_fkey"
            columns: ["incident_id"]
            isOneToOne: false
            referencedRelation: "vehicle_incidents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicle_exits_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicle_exits_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      vehicle_expenses: {
        Row: {
          categorie: Database["public"]["Enums"]["vehicle_expense_category"]
          created_at: string
          created_by: string | null
          data_cheltuielii: string
          deleted_at: string | null
          id: string
          km_bord: number | null
          litri: number | null
          numar_document: string | null
          observatii: string | null
          organization_id: string
          suma: number
          updated_at: string
          updated_by: string | null
          vehicle_id: string
        }
        Insert: {
          categorie: Database["public"]["Enums"]["vehicle_expense_category"]
          created_at?: string
          created_by?: string | null
          data_cheltuielii: string
          deleted_at?: string | null
          id?: string
          km_bord?: number | null
          litri?: number | null
          numar_document?: string | null
          observatii?: string | null
          organization_id: string
          suma: number
          updated_at?: string
          updated_by?: string | null
          vehicle_id: string
        }
        Update: {
          categorie?: Database["public"]["Enums"]["vehicle_expense_category"]
          created_at?: string
          created_by?: string | null
          data_cheltuielii?: string
          deleted_at?: string | null
          id?: string
          km_bord?: number | null
          litri?: number | null
          numar_document?: string | null
          observatii?: string | null
          organization_id?: string
          suma?: number
          updated_at?: string
          updated_by?: string | null
          vehicle_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vehicle_expenses_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicle_expenses_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      vehicle_fines: {
        Row: {
          autoritate: string | null
          constatata_la: string
          created_at: string
          created_by: string | null
          data_pv: string | null
          deleted_at: string | null
          desemnat_la: string | null
          fapta: string
          id: string
          locul: string | null
          motiv: string | null
          numar_pv: string
          observatii: string | null
          organization_id: string
          primita_la: string
          raspuns_numar: string | null
          raspuns_trimis_la: string | null
          sofer_desemnat_id: string | null
          stadiu: Database["public"]["Enums"]["amenda_stadiu"]
          suma: number | null
          termen_raspuns: string | null
          updated_at: string
          updated_by: string | null
          vehicle_id: string
        }
        Insert: {
          autoritate?: string | null
          constatata_la: string
          created_at?: string
          created_by?: string | null
          data_pv?: string | null
          deleted_at?: string | null
          desemnat_la?: string | null
          fapta: string
          id?: string
          locul?: string | null
          motiv?: string | null
          numar_pv: string
          observatii?: string | null
          organization_id: string
          primita_la?: string
          raspuns_numar?: string | null
          raspuns_trimis_la?: string | null
          sofer_desemnat_id?: string | null
          stadiu?: Database["public"]["Enums"]["amenda_stadiu"]
          suma?: number | null
          termen_raspuns?: string | null
          updated_at?: string
          updated_by?: string | null
          vehicle_id: string
        }
        Update: {
          autoritate?: string | null
          constatata_la?: string
          created_at?: string
          created_by?: string | null
          data_pv?: string | null
          deleted_at?: string | null
          desemnat_la?: string | null
          fapta?: string
          id?: string
          locul?: string | null
          motiv?: string | null
          numar_pv?: string
          observatii?: string | null
          organization_id?: string
          primita_la?: string
          raspuns_numar?: string | null
          raspuns_trimis_la?: string | null
          sofer_desemnat_id?: string | null
          stadiu?: Database["public"]["Enums"]["amenda_stadiu"]
          suma?: number | null
          termen_raspuns?: string | null
          updated_at?: string
          updated_by?: string | null
          vehicle_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vehicle_fines_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicle_fines_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vf_sofer_fk"
            columns: ["sofer_desemnat_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id", "organization_id"]
          },
        ]
      }
      vehicle_fiscal_regimes: {
        Row: {
          chirie_lunara: number | null
          contract_data: string | null
          contract_numar: string | null
          created_at: string
          created_by: string | null
          deleted_at: string | null
          exceptie:
            | Database["public"]["Enums"]["vehicle_exceptie_fiscala"]
            | null
          id: string
          motiv: string
          organization_id: string
          proprietar_employee_id: string | null
          regim: Database["public"]["Enums"]["vehicle_fiscal_regime"]
          titlu_folosinta: Database["public"]["Enums"]["vehicle_titlu_folosinta"]
          updated_at: string
          updated_by: string | null
          valabil_de_la: string
          vehicle_id: string
        }
        Insert: {
          chirie_lunara?: number | null
          contract_data?: string | null
          contract_numar?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          exceptie?:
            | Database["public"]["Enums"]["vehicle_exceptie_fiscala"]
            | null
          id?: string
          motiv: string
          organization_id: string
          proprietar_employee_id?: string | null
          regim: Database["public"]["Enums"]["vehicle_fiscal_regime"]
          titlu_folosinta?: Database["public"]["Enums"]["vehicle_titlu_folosinta"]
          updated_at?: string
          updated_by?: string | null
          valabil_de_la: string
          vehicle_id: string
        }
        Update: {
          chirie_lunara?: number | null
          contract_data?: string | null
          contract_numar?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          exceptie?:
            | Database["public"]["Enums"]["vehicle_exceptie_fiscala"]
            | null
          id?: string
          motiv?: string
          organization_id?: string
          proprietar_employee_id?: string | null
          regim?: Database["public"]["Enums"]["vehicle_fiscal_regime"]
          titlu_folosinta?: Database["public"]["Enums"]["vehicle_titlu_folosinta"]
          updated_at?: string
          updated_by?: string | null
          valabil_de_la?: string
          vehicle_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vehicle_fiscal_regimes_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicle_fiscal_regimes_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vfr_proprietar_fk"
            columns: ["proprietar_employee_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id", "organization_id"]
          },
        ]
      }
      vehicle_handovers: {
        Row: {
          alocare_predata_id: string | null
          alocare_primita_id: string | null
          anulat_la: string | null
          anvelope: string | null
          confirmat_predator_de: string | null
          confirmat_predator_la: string | null
          confirmat_primitor_de: string | null
          confirmat_primitor_la: string | null
          created_at: string
          created_by: string | null
          data_pv: string
          daune: Json
          daune_constatate: boolean | null
          deleted_at: string | null
          documente_bord: string[]
          dotari: string[]
          finalizat_de: string | null
          finalizat_la: string | null
          id: string
          km_bord: number | null
          moment: string
          motiv_anulare: string | null
          nivel_rezervor:
            | Database["public"]["Enums"]["pv_nivel_rezervor"]
            | null
          numar: string
          numar_chei: number | null
          numar_registru: string | null
          observatii: string | null
          organization_id: string
          predator_employee_id: string | null
          primitor_employee_id: string | null
          scan_path: string | null
          snapshot: Json | null
          sofer_employee_id: string | null
          stare: Database["public"]["Enums"]["pv_vehicul_stare"]
          stare_generala:
            | Database["public"]["Enums"]["pv_stare_generala"]
            | null
          tip: Database["public"]["Enums"]["pv_vehicul_tip"]
          updated_at: string
          updated_by: string | null
          vehicle_id: string
        }
        Insert: {
          alocare_predata_id?: string | null
          alocare_primita_id?: string | null
          anulat_la?: string | null
          anvelope?: string | null
          confirmat_predator_de?: string | null
          confirmat_predator_la?: string | null
          confirmat_primitor_de?: string | null
          confirmat_primitor_la?: string | null
          created_at?: string
          created_by?: string | null
          data_pv?: string
          daune?: Json
          daune_constatate?: boolean | null
          deleted_at?: string | null
          documente_bord?: string[]
          dotari?: string[]
          finalizat_de?: string | null
          finalizat_la?: string | null
          id?: string
          km_bord?: number | null
          moment?: string
          motiv_anulare?: string | null
          nivel_rezervor?:
            | Database["public"]["Enums"]["pv_nivel_rezervor"]
            | null
          numar?: string
          numar_chei?: number | null
          numar_registru?: string | null
          observatii?: string | null
          organization_id: string
          predator_employee_id?: string | null
          primitor_employee_id?: string | null
          scan_path?: string | null
          snapshot?: Json | null
          sofer_employee_id?: string | null
          stare?: Database["public"]["Enums"]["pv_vehicul_stare"]
          stare_generala?:
            | Database["public"]["Enums"]["pv_stare_generala"]
            | null
          tip?: Database["public"]["Enums"]["pv_vehicul_tip"]
          updated_at?: string
          updated_by?: string | null
          vehicle_id: string
        }
        Update: {
          alocare_predata_id?: string | null
          alocare_primita_id?: string | null
          anulat_la?: string | null
          anvelope?: string | null
          confirmat_predator_de?: string | null
          confirmat_predator_la?: string | null
          confirmat_primitor_de?: string | null
          confirmat_primitor_la?: string | null
          created_at?: string
          created_by?: string | null
          data_pv?: string
          daune?: Json
          daune_constatate?: boolean | null
          deleted_at?: string | null
          documente_bord?: string[]
          dotari?: string[]
          finalizat_de?: string | null
          finalizat_la?: string | null
          id?: string
          km_bord?: number | null
          moment?: string
          motiv_anulare?: string | null
          nivel_rezervor?:
            | Database["public"]["Enums"]["pv_nivel_rezervor"]
            | null
          numar?: string
          numar_chei?: number | null
          numar_registru?: string | null
          observatii?: string | null
          organization_id?: string
          predator_employee_id?: string | null
          primitor_employee_id?: string | null
          scan_path?: string | null
          snapshot?: Json | null
          sofer_employee_id?: string | null
          stare?: Database["public"]["Enums"]["pv_vehicul_stare"]
          stare_generala?:
            | Database["public"]["Enums"]["pv_stare_generala"]
            | null
          tip?: Database["public"]["Enums"]["pv_vehicul_tip"]
          updated_at?: string
          updated_by?: string | null
          vehicle_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vehicle_handovers_alocare_predata_id_fkey"
            columns: ["alocare_predata_id"]
            isOneToOne: false
            referencedRelation: "vehicle_assignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicle_handovers_alocare_primita_id_fkey"
            columns: ["alocare_primita_id"]
            isOneToOne: false
            referencedRelation: "vehicle_assignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicle_handovers_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicle_handovers_predator_employee_id_fkey"
            columns: ["predator_employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicle_handovers_primitor_employee_id_fkey"
            columns: ["primitor_employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicle_handovers_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      vehicle_incidents: {
        Row: {
          asigurator: string | null
          cost_estimat: number | null
          cost_final: number | null
          created_at: string
          created_by: string | null
          declarat_de_employee_id: string | null
          deleted_at: string | null
          descriere: string
          despagubire: number | null
          dosar_numar: string | null
          id: string
          inchis_la: string | null
          locul: string | null
          observatii: string | null
          organization_id: string
          produs_la: string
          sofer_id: string | null
          stadiu: Database["public"]["Enums"]["incident_stadiu"]
          tip: Database["public"]["Enums"]["incident_tip"]
          updated_at: string
          updated_by: string | null
          vehicle_id: string
          work_accident_id: string | null
        }
        Insert: {
          asigurator?: string | null
          cost_estimat?: number | null
          cost_final?: number | null
          created_at?: string
          created_by?: string | null
          declarat_de_employee_id?: string | null
          deleted_at?: string | null
          descriere: string
          despagubire?: number | null
          dosar_numar?: string | null
          id?: string
          inchis_la?: string | null
          locul?: string | null
          observatii?: string | null
          organization_id: string
          produs_la: string
          sofer_id?: string | null
          stadiu?: Database["public"]["Enums"]["incident_stadiu"]
          tip: Database["public"]["Enums"]["incident_tip"]
          updated_at?: string
          updated_by?: string | null
          vehicle_id: string
          work_accident_id?: string | null
        }
        Update: {
          asigurator?: string | null
          cost_estimat?: number | null
          cost_final?: number | null
          created_at?: string
          created_by?: string | null
          declarat_de_employee_id?: string | null
          deleted_at?: string | null
          descriere?: string
          despagubire?: number | null
          dosar_numar?: string | null
          id?: string
          inchis_la?: string | null
          locul?: string | null
          observatii?: string | null
          organization_id?: string
          produs_la?: string
          sofer_id?: string | null
          stadiu?: Database["public"]["Enums"]["incident_stadiu"]
          tip?: Database["public"]["Enums"]["incident_tip"]
          updated_at?: string
          updated_by?: string | null
          vehicle_id?: string
          work_accident_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "vehicle_incidents_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicle_incidents_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicle_incidents_work_accident_id_fkey"
            columns: ["work_accident_id"]
            isOneToOne: false
            referencedRelation: "work_accidents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vi_declarant_fk"
            columns: ["declarat_de_employee_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id", "organization_id"]
          },
          {
            foreignKeyName: "vi_sofer_fk"
            columns: ["sofer_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id", "organization_id"]
          },
        ]
      }
      vehicle_reservations: {
        Row: {
          anulat_de: string | null
          anulat_la: string | null
          created_at: string
          created_by: string | null
          de_la: string
          decis_de: string | null
          decis_la: string | null
          deleted_at: string | null
          destinatie: string | null
          employee_id: string
          id: string
          motiv_anulare: string | null
          motiv_respingere: string | null
          observatii: string | null
          organization_id: string
          pana_la: string
          scop: string
          status: Database["public"]["Enums"]["vehicle_reservation_status"]
          updated_at: string
          updated_by: string | null
          vehicle_id: string
        }
        Insert: {
          anulat_de?: string | null
          anulat_la?: string | null
          created_at?: string
          created_by?: string | null
          de_la: string
          decis_de?: string | null
          decis_la?: string | null
          deleted_at?: string | null
          destinatie?: string | null
          employee_id: string
          id?: string
          motiv_anulare?: string | null
          motiv_respingere?: string | null
          observatii?: string | null
          organization_id: string
          pana_la: string
          scop: string
          status?: Database["public"]["Enums"]["vehicle_reservation_status"]
          updated_at?: string
          updated_by?: string | null
          vehicle_id: string
        }
        Update: {
          anulat_de?: string | null
          anulat_la?: string | null
          created_at?: string
          created_by?: string | null
          de_la?: string
          decis_de?: string | null
          decis_la?: string | null
          deleted_at?: string | null
          destinatie?: string | null
          employee_id?: string
          id?: string
          motiv_anulare?: string | null
          motiv_respingere?: string | null
          observatii?: string | null
          organization_id?: string
          pana_la?: string
          scop?: string
          status?: Database["public"]["Enums"]["vehicle_reservation_status"]
          updated_at?: string
          updated_by?: string | null
          vehicle_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vehicle_reservations_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicle_reservations_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicle_reservations_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      vehicle_service_entries: {
        Row: {
          anvelope_montate:
            | Database["public"]["Enums"]["vehicle_tire_set"]
            | null
          cost_manopera: number
          cost_piese: number
          cost_total: number | null
          created_at: string
          created_by: string | null
          data_interventiei: string
          deleted_at: string | null
          descriere: string
          furnizor: string | null
          id: string
          km: number
          numar_factura: string | null
          observatii: string | null
          organization_id: string
          plan_id: string | null
          tip: Database["public"]["Enums"]["vehicle_service_type"]
          updated_at: string
          updated_by: string | null
          vehicle_id: string
        }
        Insert: {
          anvelope_montate?:
            | Database["public"]["Enums"]["vehicle_tire_set"]
            | null
          cost_manopera?: number
          cost_piese?: number
          cost_total?: number | null
          created_at?: string
          created_by?: string | null
          data_interventiei: string
          deleted_at?: string | null
          descriere: string
          furnizor?: string | null
          id?: string
          km: number
          numar_factura?: string | null
          observatii?: string | null
          organization_id: string
          plan_id?: string | null
          tip: Database["public"]["Enums"]["vehicle_service_type"]
          updated_at?: string
          updated_by?: string | null
          vehicle_id: string
        }
        Update: {
          anvelope_montate?:
            | Database["public"]["Enums"]["vehicle_tire_set"]
            | null
          cost_manopera?: number
          cost_piese?: number
          cost_total?: number | null
          created_at?: string
          created_by?: string | null
          data_interventiei?: string
          deleted_at?: string | null
          descriere?: string
          furnizor?: string | null
          id?: string
          km?: number
          numar_factura?: string | null
          observatii?: string | null
          organization_id?: string
          plan_id?: string | null
          tip?: Database["public"]["Enums"]["vehicle_service_type"]
          updated_at?: string
          updated_by?: string | null
          vehicle_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vehicle_service_entries_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicle_service_entries_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "vehicle_service_plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicle_service_entries_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      vehicle_service_plans: {
        Row: {
          activ: boolean
          baza_data: string
          baza_km: number
          created_at: string
          created_by: string | null
          deleted_at: string | null
          denumire: string
          id: string
          interval_km: number | null
          interval_luni: number | null
          observatii: string | null
          organization_id: string
          prag_avertizare_km: number
          tip: Database["public"]["Enums"]["vehicle_service_type"]
          ultima_data: string
          ultimii_km: number
          updated_at: string
          updated_by: string | null
          urmatoarea_data: string | null
          urmatorii_km: number | null
          vehicle_id: string
        }
        Insert: {
          activ?: boolean
          baza_data: string
          baza_km: number
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire: string
          id?: string
          interval_km?: number | null
          interval_luni?: number | null
          observatii?: string | null
          organization_id: string
          prag_avertizare_km?: number
          tip?: Database["public"]["Enums"]["vehicle_service_type"]
          ultima_data?: string
          ultimii_km?: number
          updated_at?: string
          updated_by?: string | null
          urmatoarea_data?: string | null
          urmatorii_km?: number | null
          vehicle_id: string
        }
        Update: {
          activ?: boolean
          baza_data?: string
          baza_km?: number
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          denumire?: string
          id?: string
          interval_km?: number | null
          interval_luni?: number | null
          observatii?: string | null
          organization_id?: string
          prag_avertizare_km?: number
          tip?: Database["public"]["Enums"]["vehicle_service_type"]
          ultima_data?: string
          ultimii_km?: number
          updated_at?: string
          updated_by?: string | null
          urmatoarea_data?: string | null
          urmatorii_km?: number | null
          vehicle_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vehicle_service_plans_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicle_service_plans_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      vehicles: {
        Row: {
          an_fabricatie: number | null
          anvelope_montate:
            | Database["public"]["Enums"]["vehicle_tire_set"]
            | null
          capacitate_cilindrica: number | null
          categorie: Database["public"]["Enums"]["vehicle_category"]
          consum_mediu_declarat: number | null
          created_at: string
          created_by: string | null
          culoare: string | null
          data_achizitie: string | null
          data_iesire: string | null
          deleted_at: string | null
          department_id: string | null
          employee_id: string | null
          id: string
          km_curent: number
          marca: string
          masa_maxima_kg: number | null
          model: string
          motiv_iesire: string | null
          nr_inmatriculare: string
          numar_locuri: number | null
          observatii: string | null
          organization_id: string
          pool: boolean
          prag_salt_km: number | null
          status: Database["public"]["Enums"]["vehicle_status"]
          tip_combustibil: Database["public"]["Enums"]["fuel_type"]
          updated_at: string
          updated_by: string | null
          valoare_achizitie: number | null
          vin: string | null
        }
        Insert: {
          an_fabricatie?: number | null
          anvelope_montate?:
            | Database["public"]["Enums"]["vehicle_tire_set"]
            | null
          capacitate_cilindrica?: number | null
          categorie?: Database["public"]["Enums"]["vehicle_category"]
          consum_mediu_declarat?: number | null
          created_at?: string
          created_by?: string | null
          culoare?: string | null
          data_achizitie?: string | null
          data_iesire?: string | null
          deleted_at?: string | null
          department_id?: string | null
          employee_id?: string | null
          id?: string
          km_curent?: number
          marca: string
          masa_maxima_kg?: number | null
          model: string
          motiv_iesire?: string | null
          nr_inmatriculare: string
          numar_locuri?: number | null
          observatii?: string | null
          organization_id: string
          pool?: boolean
          prag_salt_km?: number | null
          status?: Database["public"]["Enums"]["vehicle_status"]
          tip_combustibil?: Database["public"]["Enums"]["fuel_type"]
          updated_at?: string
          updated_by?: string | null
          valoare_achizitie?: number | null
          vin?: string | null
        }
        Update: {
          an_fabricatie?: number | null
          anvelope_montate?:
            | Database["public"]["Enums"]["vehicle_tire_set"]
            | null
          capacitate_cilindrica?: number | null
          categorie?: Database["public"]["Enums"]["vehicle_category"]
          consum_mediu_declarat?: number | null
          created_at?: string
          created_by?: string | null
          culoare?: string | null
          data_achizitie?: string | null
          data_iesire?: string | null
          deleted_at?: string | null
          department_id?: string | null
          employee_id?: string | null
          id?: string
          km_curent?: number
          marca?: string
          masa_maxima_kg?: number | null
          model?: string
          motiv_iesire?: string | null
          nr_inmatriculare?: string
          numar_locuri?: number | null
          observatii?: string | null
          organization_id?: string
          pool?: boolean
          prag_salt_km?: number | null
          status?: Database["public"]["Enums"]["vehicle_status"]
          tip_combustibil?: Database["public"]["Enums"]["fuel_type"]
          updated_at?: string
          updated_by?: string | null
          valoare_achizitie?: number | null
          vin?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "vehicles_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicles_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicles_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      work_accidents: {
        Row: {
          cercetare_finalizata_la: string | null
          comunicat_la_itm_la: string | null
          created_at: string
          created_by: string | null
          data_producerii: string
          deleted_at: string | null
          employee_id: string | null
          id: string
          imprejurari: string
          locul: string
          numar_intern: string | null
          numar_proces_verbal: string | null
          ora_producerii: string | null
          organization_id: string
          termen_comunicare_ore: number | null
          tip: Database["public"]["Enums"]["ssm_accident_type"]
          updated_at: string
          updated_by: string | null
          urmari: string | null
          zile_incapacitate: number
        }
        Insert: {
          cercetare_finalizata_la?: string | null
          comunicat_la_itm_la?: string | null
          created_at?: string
          created_by?: string | null
          data_producerii: string
          deleted_at?: string | null
          employee_id?: string | null
          id?: string
          imprejurari: string
          locul: string
          numar_intern?: string | null
          numar_proces_verbal?: string | null
          ora_producerii?: string | null
          organization_id: string
          termen_comunicare_ore?: number | null
          tip: Database["public"]["Enums"]["ssm_accident_type"]
          updated_at?: string
          updated_by?: string | null
          urmari?: string | null
          zile_incapacitate?: number
        }
        Update: {
          cercetare_finalizata_la?: string | null
          comunicat_la_itm_la?: string | null
          created_at?: string
          created_by?: string | null
          data_producerii?: string
          deleted_at?: string | null
          employee_id?: string | null
          id?: string
          imprejurari?: string
          locul?: string
          numar_intern?: string | null
          numar_proces_verbal?: string | null
          ora_producerii?: string | null
          organization_id?: string
          termen_comunicare_ore?: number | null
          tip?: Database["public"]["Enums"]["ssm_accident_type"]
          updated_at?: string
          updated_by?: string | null
          urmari?: string | null
          zile_incapacitate?: number
        }
        Relationships: [
          {
            foreignKeyName: "work_accidents_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_accidents_org_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      work_permits: {
        Row: {
          cetatenie: string
          created_at: string
          created_by: string | null
          deleted_at: string | null
          document_id: string | null
          emis_de: string | null
          emis_la: string | null
          employee_id: string
          id: string
          notificat_la: string | null
          numar: string
          numar_pasaport: string | null
          observatii: string | null
          organization_id: string
          tip_permis: string
          updated_at: string
          updated_by: string | null
          valabil_de_la: string
          valabil_pana: string
        }
        Insert: {
          cetatenie: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          document_id?: string | null
          emis_de?: string | null
          emis_la?: string | null
          employee_id: string
          id?: string
          notificat_la?: string | null
          numar: string
          numar_pasaport?: string | null
          observatii?: string | null
          organization_id: string
          tip_permis: string
          updated_at?: string
          updated_by?: string | null
          valabil_de_la: string
          valabil_pana: string
        }
        Update: {
          cetatenie?: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          document_id?: string | null
          emis_de?: string | null
          emis_la?: string | null
          employee_id?: string
          id?: string
          notificat_la?: string | null
          numar?: string
          numar_pasaport?: string | null
          observatii?: string | null
          organization_id?: string
          tip_permis?: string
          updated_at?: string
          updated_by?: string | null
          valabil_de_la?: string
          valabil_pana?: string
        }
        Relationships: [
          {
            foreignKeyName: "work_permits_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "employee_documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_permits_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_permits_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      accept_invitation: { Args: { p_token: string }; Returns: Json }
      aloca_numar_contract: {
        Args: { p_organization_id: string }
        Returns: string
      }
      aloca_numar_tichet: {
        Args: { p_organization_id: string }
        Returns: string
      }
      aplica_drepturi_concediu: {
        Args: { p_an: number; p_organization_id: string; p_simulare?: boolean }
        Returns: {
          drept_nou: number
          drept_vechi: number
          employee_id: string
          leave_type_id: string
          ramase_dupa: number
        }[]
      }
      avantaj_natura_flota: {
        Args: {
          p_employee_id: string
          p_luna: string
          p_organization_id: string
        }
        Returns: {
          assignment_id: string
          chirie_lunara: number
          de_la: string
          pana_la: string
          regim: Database["public"]["Enums"]["vehicle_fiscal_regime"]
          regim_impozitare: Database["public"]["Enums"]["regim_impozitare"]
          titlu_folosinta: Database["public"]["Enums"]["vehicle_titlu_folosinta"]
          valoare_intrare: number
          vehicle_id: string
          vehicul_nr: string
        }[]
      }
      checklist_salveaza_sablon: { Args: { p_sablon: Json }; Returns: string }
      consume_rate_limit: {
        Args: { p_key: string; p_limit: number; p_window_seconds: number }
        Returns: boolean
      }
      decide_zi_pontaj: {
        Args: {
          p_aproba: boolean
          p_entry_id: string
          p_motiv?: string | null
          p_organization_id: string
        }
        Returns: string
      }
      drepturile_mele_concediu: {
        Args: { p_an: number; p_organization_id: string }
        Returns: {
          denumire: string
          leave_type_id: string
          reglementat: boolean
          scade_din_sold: boolean
          temei_legal: string
          zile: number
        }[]
      }
      flota_fiscal_luna: {
        Args: { p_luna: string; p_organization_id: string }
        Returns: {
          categorie: Database["public"]["Enums"]["vehicle_category"]
          exceptie: Database["public"]["Enums"]["vehicle_exceptie_fiscala"]
          foi_aprobate: number
          foi_neaprobate: number
          km_aprobati: number
          marca: string
          masa_maxima_kg: number
          model: string
          norma_de_la: string
          norma_l_100km: number
          nr_inmatriculare: string
          numar_locuri: number
          regim: Database["public"]["Enums"]["vehicle_fiscal_regime"]
          regim_de_la: string
          status: Database["public"]["Enums"]["vehicle_status"]
          titlu_folosinta: Database["public"]["Enums"]["vehicle_titlu_folosinta"]
          vehicle_id: string
          zile_fara_regim: number
          zile_integral: number
          zile_luna: number
        }[]
      }
      flota_prag_salt_km: { Args: { p_vehicle_id: string }; Returns: number }
      hr_read_sensitive: {
        Args: { p_employee: string }
        Returns: {
          banca: string
          cnp_ciphertext: string
          cnp_iv: string
          cnp_key_version: number
          cnp_last4: string
          cnp_tag: string
          employee_id: string
          iban_ciphertext: string
          iban_iv: string
          iban_key_version: number
          iban_last4: string
          iban_tag: string
          organization_id: string
        }[]
      }
      hr_write_sensitive: {
        Args: {
          p_banca?: string | null
          p_cnp_ciphertext?: string | null
          p_cnp_hash?: string | null
          p_cnp_iv?: string | null
          p_cnp_key_version?: number | null
          p_cnp_last4?: string | null
          p_cnp_tag?: string | null
          p_employee: string
          p_iban_ciphertext?: string | null
          p_iban_hash?: string | null
          p_iban_iv?: string | null
          p_iban_key_version?: number | null
          p_iban_last4?: string | null
          p_iban_tag?: string | null
        }
        Returns: string
      }
      inchide_exercitiu_registru: {
        Args: { p_an: number; p_organization_id: string }
        Returns: string
      }
      incidente_declarate_de_mine: {
        Args: {
          p_dupa_id?: string | null
          p_dupa_produs_la?: string
          p_limita: number
          p_organization_id: string
        }
        Returns: {
          descriere: string
          id: string
          inchis_la: string | null
          locul: string | null
          produs_la: string
          stadiu: Database["public"]["Enums"]["incident_stadiu"]
          tip: Database["public"]["Enums"]["incident_tip"]
          total: number
          vehicle_id: string
        }[]
      }
      inregistreaza_document_generat: {
        Args: {
          p_continut_rezumat: string
          p_entitate_id?: string | null
          p_entitate_tip: string
          p_organization_id: string
          p_punct_lucru_id?: string | null
          p_tip_document: string
        }
        Returns: string
      }
      inregistreaza_document_manual: {
        Args: {
          p_angajat_id?: string | null
          p_continut_rezumat: string
          p_data_document_emitent?: string | null
          p_emitent?: string | null
          p_numar_anexe?: number | null
          p_numar_document_emitent?: string | null
          p_numar_file?: number | null
          p_organization_id: string
          p_punct_lucru_id?: string | null
          p_sens: string
          p_tip_document: string
        }
        Returns: string
      }
      inregistreaza_organizatie: {
        Args: {
          p_cui: string
          p_email: string
          p_expira_la: string
          p_firma: string
          p_nume: string
          p_prenume: string
          p_telefon?: string | null
          p_token_hash: string
        }
        Returns: Json
      }
      lantul_meu_de_sefi: {
        Args: { p_org: string }
        Returns: {
          department_denumire: string | null
          department_id: string | null
          full_name: string
          functie: string | null
          id: string
          manager_employee_id: string | null
          marca: string
          pozitie: number
          user_id: string | null
        }[]
      }
      log_audit_event: {
        Args: {
          p_action: Database["public"]["Enums"]["audit_action"]
          p_after?: Json | null
          p_before?: Json | null
          p_entity_id?: string | null
          p_entity_type?: string | null
          p_error_code?: string | null
          p_ip?: string | null
          p_organization_id?: string | null
          p_request_id?: string | null
          p_status?: Database["public"]["Enums"]["audit_status"]
          p_user_agent?: string | null
        }
        Returns: string
      }
      ocuparea_vehiculelor_pool: {
        Args: { p_de_la: string; p_organization_id: string; p_pana_la: string }
        Returns: {
          a_mea: boolean
          de_la: string
          pana_la: string
          rezervare_id: string | null
          status: string | null
          sursa: string
          vehicle_id: string
        }[]
      }
      org_read_sensitive: {
        Args: { p_organization_id: string }
        Returns: {
          cnp_ciphertext: string
          cnp_iv: string
          cnp_key_version: number
          cnp_last4: string
          cnp_tag: string
          organization_id: string
        }[]
      }
      org_write_sensitive: {
        Args: {
          p_cnp_ciphertext?: string | null
          p_cnp_hash?: string | null
          p_cnp_iv?: string | null
          p_cnp_key_version?: number | null
          p_cnp_last4?: string | null
          p_cnp_tag?: string | null
          p_organization_id: string
        }
        Returns: string
      }
      payroll_scrie_popriri: {
        Args: { p_period_id: string; p_randuri: Json }
        Returns: {
          inserate: number
          sterse: number
        }[]
      }
      payroll_scrie_rezultate: {
        Args: { p_period_id: string; p_randuri: Json }
        Returns: {
          actualizate: number
          inserate: number
        }[]
      }
      peek_invitation: { Args: { p_token: string }; Returns: Json }
      pontaj_agregat_salarizare: {
        Args: { p_period_id: string }
        Returns: {
          employee_id: string
          ore_lucrate: number
          ore_noapte: number
          ore_normale_repaus: number
          ore_normale_sarbatoare: number
          ore_normale_zi: number
          ore_suplimentare_repaus: number
          ore_suplimentare_sarbatoare: number
          ore_suplimentare_zi: number
          zile_absenta_nemotivata: number
          zile_concediu_medical: number
          zile_concediu_odihna: number
          zile_fara_plata: number
          zile_lucrate: number
          zile_repaus_lucrate: number
          zile_sarbatoare_lucrate: number
        }[]
      }
      push_ia_din_coada: {
        Args: { p_max_incercari?: number; p_plafon?: number }
        Returns: {
          corp: string
          dispozitiv_id: string
          id: string
          incercari: number
          jeton: string
          link: string
          titlu: string
        }[]
      }
      redeschide_exercitiu_registru: {
        Args: { p_an: number; p_motiv: string; p_organization_id: string }
        Returns: undefined
      }
      reges_ia_inchirierea: {
        Args: { p_cheie: string; p_detinator: string; p_secunde?: number }
        Returns: boolean
      }
      reges_lasa_inchirierea: {
        Args: { p_cheie: string; p_detinator: string }
        Returns: undefined
      }
      reges_read_credentiale: {
        Args: { p_org: string }
        Returns: {
          activ: boolean
          client_id: string
          client_secret_ciphertext: string
          client_secret_iv: string
          client_secret_key_version: number
          client_secret_tag: string
          consumer_id: string
          cui_angajator: string
          mediu: Database["public"]["Enums"]["reges_mediu"]
          organization_id: string
          parola_ciphertext: string
          parola_iv: string
          parola_key_version: number
          parola_tag: string
          token_expira_la: string
          utilizator: string
          verificat_la: string
          verificat_mesaj: string
          verificat_ok: boolean
        }[]
      }
      reges_write_credentiale: {
        Args: {
          p_client_id: string
          p_client_secret_ciphertext?: string | null
          p_client_secret_iv?: string | null
          p_client_secret_key_version?: number | null
          p_client_secret_tag?: string | null
          p_cui_angajator: string
          p_mediu: Database["public"]["Enums"]["reges_mediu"]
          p_org: string
          p_parola_ciphertext?: string | null
          p_parola_iv?: string | null
          p_parola_key_version?: number | null
          p_parola_tag?: string | null
          p_utilizator: string
        }
        Returns: undefined
      }
      reinnoieste_autorizatie_iscir: {
        Args: {
          p_autorizatie: string
          p_conditii?: string | null
          p_emis_la?: string | null
          p_emitent?: string | null
          p_numar?: string | null
          p_scadenta_verificare_tehnica?: string | null
          p_valabil_pana: string
        }
        Returns: string
      }
      repotriveste_tranzactii_card: {
        Args: { p_organization_id: string; p_scrieri: Json }
        Returns: number
      }
      sedii_pentru_pontaj: {
        Args: { p_organization_id: string }
        Returns: {
          denumire: string
          din_contract: boolean
          id: string
        }[]
      }
      seed_leave_balances: {
        Args: {
          p_an: number
          p_employee: string
          p_zile_odihna_override?: number | null
        }
        Returns: undefined
      }
      set_member_avatar: {
        Args: {
          p_avatar_path: string
          p_organization_id: string
          p_user_id: string
        }
        Returns: undefined
      }
      setarile_rezervarilor: {
        Args: { p_organization_id: string }
        Returns: {
          cu_aprobare: boolean
          max_zile: number
          obligatorie: boolean
        }[]
      }
      seteaza_zile_concediu_implicit: {
        Args: { p_organization_id: string; p_zile: number }
        Returns: undefined
      }
      sofer_sugerat: {
        Args: {
          p_moment: string
          p_organization_id: string
          p_vehicle_id: string
        }
        Returns: {
          employee_id: string
          referinta_id: string
          sursa: string
        }[]
      }
      sterge_logic: {
        Args: { p_ids: string[]; p_tabela: string }
        Returns: string[]
      }
      sterge_sablon_evaluare: {
        Args: { p_id: string; p_organization_id: string }
        Returns: string
      }
      submit_demo_request: {
        Args: {
          p_email: string
          p_firma: string
          p_mesaj?: string | null
          p_nr_angajati?: Database["public"]["Enums"]["employee_band"] | null
          p_nume: string
          p_telefon?: string | null
        }
        Returns: string
      }
      tehnicieni_mentenanta: {
        Args: { p_organization_id: string }
        Returns: {
          full_name: string | null
          id: string
        }[]
      }
      trimite_saptamana_pontaj: {
        Args: {
          p_employee_id?: string | null
          p_lucreaza_weekend?: boolean
          p_organization_id: string
          p_saptamana_start: string
          p_status: Database["public"]["Enums"]["attendance_week_status"]
          p_zile: Json
        }
        Returns: Json
      }
      urmatoarea_marca: { Args: { p_organization_id: string }; Returns: string }
      verificari_soferi: {
        Args: {
          p_employee_ids: string[]
          p_organization_id: string
          p_zi: string
        }
        Returns: {
          aviz: string
          concediu: string
          contract_incetat: boolean
          delegatie: boolean
          employee_id: string
          permis_categorii: string[]
          permis_exista: boolean
          permis_expira_la: string
        }[]
      }
    }
    Enums: {
      amenda_stadiu:
        | "primita"
        | "sofer_desemnat"
        | "raspuns_trimis"
        | "platita"
        | "contestata"
        | "anulata"
      app_role: "super_admin" | "org_admin" | "manager" | "hr" | "employee"
      approval_step_kind: "manager_direct" | "rol" | "permisiune" | "utilizator"
      approval_task_status:
        | "in_asteptare"
        | "aprobata"
        | "respinsa"
        | "delegata"
        | "expirata"
        | "anulata"
      attendance_day_type:
        | "lucratoare"
        | "weekend"
        | "sarbatoare"
        | "concediu"
        | "medical"
        | "absenta_nemotivata"
        | "delegatie"
        | "fara_plata"
      attendance_entry_source:
        | "manuala"
        | "import"
        | "sincronizare_concedii"
        | "pontare_rapida"
        | "saptamana"
      attendance_period_status: "deschisa" | "in_aprobare" | "blocata"
      attendance_presence_kind:
        | "birou"
        | "homeoffice"
        | "deplasare"
        | "delegatie"
      attendance_week_status: "ciorna" | "trimisa" | "aprobata" | "respinsa"
      audit_action:
        | "create"
        | "update"
        | "delete"
        | "restore"
        | "view"
        | "export"
        | "import"
        | "login"
        | "logout"
        | "login_failed"
        | "password_reset"
        | "invite_sent"
        | "invite_accepted"
        | "invite_revoked"
        | "member_added"
        | "member_removed"
        | "role_changed"
        | "permission_changed"
        | "feature_toggled"
        | "org_created"
        | "org_activated"
        | "org_suspended"
        | "tenant_switch"
        | "tenant_forged"
        | "rate_limited"
        | "email_sent"
        | "demo_requested"
        | "impersonation_start"
        | "impersonation_end"
      audit_status: "success" | "failure" | "denied"
      bonus_rule_criterion:
        | "toti"
        | "departament"
        | "functie"
        | "vechime"
        | "nivel_incadrare"
      bonus_rule_kind: "procent_din_baza" | "suma_fixa"
      business_trip_status:
        | "ciorna"
        | "in_aprobare"
        | "aprobata"
        | "respinsa"
        | "anulata"
        | "incheiata"
        | "decontata"
      business_trip_transport:
        | "auto_serviciu"
        | "auto_personal"
        | "tren"
        | "avion"
        | "autocar"
        | "naval"
        | "mixt"
        | "altul"
      checklist_fel_pas:
        | "bifa"
        | "fisier"
        | "semnatura"
        | "curs"
        | "automat"
        | "citire"
      checklist_instanta_status: "in_curs" | "finalizata" | "anulata"
      checklist_item_status: "de_facut" | "in_lucru" | "bifat" | "neaplicabil"
      checklist_responsabil_tip:
        | "rol"
        | "angajat"
        | "manager_direct"
        | "subiect"
      checklist_tip: "onboarding" | "offboarding" | "transfer" | "altul"
      checklist_tip_dovada: "niciuna" | "bifa" | "document" | "semnatura"
      checklist_verificare:
        | "inventar_returnat"
        | "acces_revocat"
        | "documente_semnate"
        | "curs_finalizat"
      conditii_munca: "normale" | "deosebite" | "speciale"
      contract_duration: "nedeterminat" | "determinat"
      contract_status: "proiect" | "activ" | "suspendat" | "incetat" | "anulat"
      curs_criteriu: "toti" | "departament" | "functie" | "rol" | "angajat"
      curs_item_status: "neinceput" | "in_curs" | "finalizat"
      curs_link_furnizor: "youtube" | "vimeo" | "loom"
      curs_material_fel: "pdf" | "video"
      curs_material_sursa: "fisier" | "link"
      curs_motiv: "manual" | "regula" | "recertificare"
      curs_status: "neinceput" | "in_curs" | "finalizat" | "expirat" | "anulat"
      curs_treapta_dovada: "bifa" | "parcurgere" | "test" | "declaratie"
      demo_request_status:
        | "new"
        | "contacted"
        | "qualified"
        | "converted"
        | "rejected"
        | "spam"
      dependent_relation: "copil" | "sot_sotie" | "parinte" | "alta_ruda"
      e_transport_incadrare:
        | "neaplicabil"
        | "risc_fiscal_national"
        | "international"
      email_status:
        | "queued"
        | "sent"
        | "delivered"
        | "bounced"
        | "complained"
        | "failed"
      employee_band: "1-9" | "10-49" | "50-249" | "250+"
      employee_status:
        | "candidat"
        | "activ"
        | "suspendat"
        | "preaviz"
        | "incetat"
        | "arhivat"
      equipment_status:
        | "in_functiune"
        | "in_reparatie"
        | "in_conservare"
        | "casat"
      evaluation_status: "draft" | "finalizat"
      exemption_type:
        | "it"
        | "constructii"
        | "agricultura"
        | "industrie_alimentara"
        | "persoana_handicap"
        | "cercetare_dezvoltare"
      fault_status:
        | "nou"
        | "in_analiza"
        | "in_lucru"
        | "in_asteptare"
        | "rezolvat"
        | "inchis"
        | "respins"
        | "retrasa"
      fault_urgency: "scazuta" | "medie" | "ridicata" | "critica"
      feature_group:
        | "core"
        | "hr"
        | "operations"
        | "finance"
        | "communication"
        | "portal"
      fuel_card_status: "activ" | "blocat" | "anulat"
      fuel_card_tx_categorie:
        | "combustibil"
        | "adblue"
        | "taxa_drum"
        | "spalatorie"
        | "parcare"
        | "magazin"
        | "corectie"
        | "altele"
      fuel_card_tx_potrivire:
        | "potrivita"
        | "diferenta"
        | "fara_alimentare"
        | "fara_foaie"
        | "vehicul_necunoscut"
        | "card_necunoscut"
        | "necombustibil"
        | "ignorata"
      fuel_type:
        | "benzina"
        | "motorina"
        | "gpl"
        | "gnc"
        | "electric"
        | "hibrid"
        | "hibrid_plugin"
        | "altul"
      garnishment_claim_type: "intretinere" | "alta"
      gen: "masculin" | "feminin" | "nedeclarat"
      holiday_compensation_type: "zi_libera" | "spor"
      holiday_type: "fix" | "mobil"
      incident_stadiu:
        | "raportat"
        | "constatat"
        | "la_asigurator"
        | "in_reparatie"
        | "inchis"
      incident_tip:
        | "coliziune"
        | "avarie"
        | "furt_vandalism"
        | "fenomen_natural"
        | "altul"
      inventory_import_status: "in_lucru" | "finalizat" | "esuat" | "revocat"
      inventory_item_stare: "nou" | "bun" | "uzat" | "defect"
      inventory_item_status: "in_stoc" | "alocat" | "in_reparatie" | "casat"
      invitation_status: "pending" | "accepted" | "expired" | "revoked"
      iscir_regim: "inregistrat" | "neinregistrat_rsvti"
      kpi_indicator_tip: "masurat" | "apreciat"
      kpi_sens: "crestere" | "descrestere"
      leave_accrual_event:
        | "drept_initial"
        | "acumulare_lunara"
        | "reportare"
        | "expirare_reportate"
        | "consum"
        | "restituire"
        | "ajustare_manuala"
        | "corectie_incadrare"
      leave_day_portion: "zi_intreaga" | "prima_jumatate" | "a_doua_jumatate"
      leave_request_status:
        | "ciorna"
        | "trimisa"
        | "in_aprobare"
        | "aprobata"
        | "respinsa"
        | "anulata"
        | "intrerupta"
      leave_rounding_mode:
        | "fara_rotunjire"
        | "jumatate_in_sus"
        | "jumatate_in_jos"
        | "zi_in_sus"
        | "zi_in_jos"
        | "matematic"
      leave_rule_criterion:
        | "vechime"
        | "conditii_munca"
        | "grad_handicap"
        | "varsta_sub_18"
        | "departament"
        | "functie"
      leave_variant_condition:
        | "atestat"
        | "grad_handicap"
        | "grad_rudenie"
        | "varsta_copil"
        | "alta"
      locale_code: "ro-RO" | "en-US"
      maintenance_kind:
        | "preventiva"
        | "predictiva"
        | "corectiva"
        | "verificare_legala"
      maintenance_result: "reusita" | "partiala" | "esuata" | "amanata"
      medical_payer: "angajator" | "fnuass" | "mixt"
      member_status: "active" | "suspended" | "inactive"
      meter_kind: "ore" | "km" | "cicluri"
      mod_pontare_rapida: "oprit" | "confirmare" | "ceas" | "ambele"
      notification_kind:
        | "info"
        | "success"
        | "warning"
        | "error"
        | "task"
        | "reminder"
        | "approval"
        | "announcement"
      odometer_anomaly_type: "regres" | "salt"
      org_holiday_kind: "liber_suplimentar" | "zi_recuperare"
      organization_status: "pending" | "active" | "suspended" | "archived"
      payroll_bonus_type:
        | "prima_performanta"
        | "prima_proiect"
        | "prima_vacanta"
        | "spor_conditii"
        | "alta"
      payroll_deduction_type:
        | "avans"
        | "poprire"
        | "imputatie"
        | "rata_interna"
        | "retinere_sindicat"
        | "alta"
      payroll_entry_status: "draft" | "calculat"
      payroll_period_status: "draft" | "calculat" | "aprobat" | "inchis"
      per_diem_border_rule:
        | "tara_plecare"
        | "tara_sosire"
        | "tara_cu_valoare_mai_mare"
        | "durata_maxima"
      per_diem_mod_calcul_zile: "ferestre_24h" | "zile_calendaristice"
      permission_scope: "none" | "own" | "team" | "all"
      plan_type: "trial" | "starter" | "professional" | "enterprise"
      platforma_mobila: "ios" | "android"
      pontaj_arhiva_motiv: "blocare" | "matura_lunara"
      pozitie_antet: "antet" | "subsol"
      pv_nivel_rezervor:
        | "rezerva"
        | "sfert"
        | "jumatate"
        | "trei_sferturi"
        | "plin"
      pv_stare_generala: "buna" | "uzura_normala" | "necesita_interventie"
      pv_vehicul_stare: "ciorna" | "finalizat"
      pv_vehicul_tip: "predare" | "restituire" | "transfer"
      reges_directie_propunere: "trimisa" | "primita"
      reges_fel_propunere: "detasare" | "mutare"
      reges_mediu: "test" | "productie"
      reges_operatie:
        | "InregistrareSalariat"
        | "ModificareSalariat"
        | "AdaugareContract"
        | "ModificareContract"
        | "RadiereContract"
        | "IncetareContract"
        | "CorectieIncetareContract"
        | "AnulareIncetareContract"
        | "SuspendareContract"
        | "CorectieSuspendareContract"
        | "ModificareSuspendareContract"
        | "IncetareSuspendareContract"
        | "ReactivareContract"
        | "CorectieReactivareContract"
        | "AnulareReactivareContract"
        | "PropunereDetasareContract"
        | "AcceptarePropunereDetasareContract"
        | "RespingerePropunereDetasareContract"
        | "IncetarePropunereDetasareContract"
        | "PropunereMutareContract"
        | "AcceptarePropunereMutareContract"
        | "RespingerePropunereMutareContract"
        | "IncetarePropunereMutareContract"
      reges_stare_eveniment:
        | "de_pregatit"
        | "pregatit"
        | "transmis"
        | "confirmat"
        | "respins"
        | "anulat"
      reges_stare_mesaj:
        | "de_transmis"
        | "in_curs"
        | "asteapta_raspuns"
        | "reusit"
        | "esuat"
        | "anulat"
      reges_stare_propunere:
        | "noua"
        | "acceptata"
        | "respinsa"
        | "incetata"
        | "expirata"
      reges_stare_suspendare: "activa" | "incetata" | "anulata"
      reges_sursa_suspendare: "manuala" | "concediu" | "absenta_nemotivata"
      reges_tip_eveniment:
        | "angajare"
        | "modificare_salariu"
        | "modificare_functie"
        | "modificare_norma"
        | "modificare_durata"
        | "suspendare"
        | "reluare_activitate"
        | "detasare"
        | "incetare"
        | "corectie"
        | "suspendare_nemotivata"
        | "reluare_nemotivata"
      reges_tip_mesaj:
        | "salariat"
        | "contract"
        | "propunere_detasare"
        | "propunere_mutare"
      regim_impozitare: "micro" | "profit" | "specific"
      registru_sens: "intrare" | "iesire" | "intern"
      registru_stare_exercitiu: "deschis" | "inchis"
      salary_component_kind:
        | "spor_procent"
        | "spor_suma"
        | "indemnizatie"
        | "prima_recurenta"
        | "beneficiu_natura"
      special_regime: "ucenicie" | "internship" | "zilier"
      ssm_accident_type: "usor" | "grav" | "mortal" | "colectiv"
      ssm_domain: "ssm" | "psi"
      ssm_exam_result: "apt" | "apt_conditionat" | "inapt_temporar" | "inapt"
      ssm_exam_type: "angajare" | "periodic" | "reluare" | "adaptare"
      ssm_measure_status:
        | "planificata"
        | "in_lucru"
        | "realizata"
        | "amanata"
        | "anulata"
      stare_civila: "necasatorit" | "casatorit" | "divortat" | "vaduv"
      stare_livrare_push:
        | "in_asteptare"
        | "in_lucru"
        | "trimis"
        | "esuat"
        | "abandonat"
      subscription_status_type:
        | "trialing"
        | "active"
        | "past_due"
        | "canceled"
        | "expired"
      ticket_delivery: "birou" | "domiciliu"
      ticket_priority: "scazuta" | "normala" | "ridicata" | "critica"
      ticket_status:
        | "nou"
        | "in_aprobare"
        | "respins"
        | "in_lucru"
        | "in_asteptare"
        | "rezolvat"
        | "inchis"
        | "anulat"
        | "redeschis"
      ticket_type: "software" | "hardware" | "defectiune" | "bug_erp"
      trip_expense_type:
        | "cazare"
        | "transport"
        | "combustibil"
        | "taxa_drum"
        | "parcare"
        | "alta"
      trip_sheet_status: "draft" | "trimis" | "aprobat" | "respins"
      varianta_pontaj: "zilnic" | "saptamanal"
      vehicle_category:
        | "autoturism"
        | "autoutilitara"
        | "camion"
        | "autobuz"
        | "microbuz"
        | "remorca"
        | "semiremorca"
        | "utilaj"
        | "motocicleta"
        | "altele"
      vehicle_exceptie_fiscala:
        | "urgenta_paza_curierat"
        | "agenti_vanzari_achizitii"
        | "transport_persoane_plata"
        | "servicii_plata"
        | "marfa_comerciala"
      vehicle_exit_dereg_reason: "export" | "furt" | "retragere_depozitare"
      vehicle_exit_type:
        | "vanzare"
        | "casare"
        | "dauna_totala"
        | "radiere"
        | "restituire_leasing"
      vehicle_exit_wreck: "instrainata" | "casata"
      vehicle_expense_category:
        | "combustibil_fara_foaie"
        | "parcare"
        | "spalatorie"
        | "taxa_drum"
        | "taxa_pod"
        | "tollro"
        | "altele"
      vehicle_fiscal_regime:
        | "limitat_50"
        | "integral_exclusiv_economic"
        | "exceptat_categorie"
        | "peste_3500_sau_9_locuri"
      vehicle_reservation_status:
        | "ceruta"
        | "confirmata"
        | "respinsa"
        | "anulata"
      vehicle_service_type:
        | "revizie"
        | "reparatie"
        | "anvelope"
        | "dauna"
        | "altele"
      vehicle_status: "activ" | "in_service" | "vandut" | "casat"
      vehicle_tire_set: "vara" | "iarna" | "all_season"
      vehicle_titlu_folosinta:
        | "proprietate"
        | "leasing_financiar"
        | "leasing_operational"
        | "inchiriat"
        | "comodat"
        | "chirie_persoana_fizica"
      verificare_pontare: "fara" | "cod_qr" | "optional"
      work_mode: "sediu" | "telemunca" | "domiciliu" | "mixt"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      amenda_stadiu: [
        "primita",
        "sofer_desemnat",
        "raspuns_trimis",
        "platita",
        "contestata",
        "anulata",
      ],
      app_role: ["super_admin", "org_admin", "manager", "hr", "employee"],
      approval_step_kind: ["manager_direct", "rol", "permisiune", "utilizator"],
      approval_task_status: [
        "in_asteptare",
        "aprobata",
        "respinsa",
        "delegata",
        "expirata",
        "anulata",
      ],
      attendance_day_type: [
        "lucratoare",
        "weekend",
        "sarbatoare",
        "concediu",
        "medical",
        "absenta_nemotivata",
        "delegatie",
        "fara_plata",
      ],
      attendance_entry_source: [
        "manuala",
        "import",
        "sincronizare_concedii",
        "pontare_rapida",
        "saptamana",
      ],
      attendance_period_status: ["deschisa", "in_aprobare", "blocata"],
      attendance_presence_kind: [
        "birou",
        "homeoffice",
        "deplasare",
        "delegatie",
      ],
      attendance_week_status: ["ciorna", "trimisa", "aprobata", "respinsa"],
      audit_action: [
        "create",
        "update",
        "delete",
        "restore",
        "view",
        "export",
        "import",
        "login",
        "logout",
        "login_failed",
        "password_reset",
        "invite_sent",
        "invite_accepted",
        "invite_revoked",
        "member_added",
        "member_removed",
        "role_changed",
        "permission_changed",
        "feature_toggled",
        "org_created",
        "org_activated",
        "org_suspended",
        "tenant_switch",
        "tenant_forged",
        "rate_limited",
        "email_sent",
        "demo_requested",
        "impersonation_start",
        "impersonation_end",
      ],
      audit_status: ["success", "failure", "denied"],
      bonus_rule_criterion: [
        "toti",
        "departament",
        "functie",
        "vechime",
        "nivel_incadrare",
      ],
      bonus_rule_kind: ["procent_din_baza", "suma_fixa"],
      business_trip_status: [
        "ciorna",
        "in_aprobare",
        "aprobata",
        "respinsa",
        "anulata",
        "incheiata",
        "decontata",
      ],
      business_trip_transport: [
        "auto_serviciu",
        "auto_personal",
        "tren",
        "avion",
        "autocar",
        "naval",
        "mixt",
        "altul",
      ],
      checklist_fel_pas: [
        "bifa",
        "fisier",
        "semnatura",
        "curs",
        "automat",
        "citire",
      ],
      checklist_instanta_status: ["in_curs", "finalizata", "anulata"],
      checklist_item_status: ["de_facut", "in_lucru", "bifat", "neaplicabil"],
      checklist_responsabil_tip: [
        "rol",
        "angajat",
        "manager_direct",
        "subiect",
      ],
      checklist_tip: ["onboarding", "offboarding", "transfer", "altul"],
      checklist_tip_dovada: ["niciuna", "bifa", "document", "semnatura"],
      checklist_verificare: [
        "inventar_returnat",
        "acces_revocat",
        "documente_semnate",
        "curs_finalizat",
      ],
      conditii_munca: ["normale", "deosebite", "speciale"],
      contract_duration: ["nedeterminat", "determinat"],
      contract_status: ["proiect", "activ", "suspendat", "incetat", "anulat"],
      curs_criteriu: ["toti", "departament", "functie", "rol", "angajat"],
      curs_item_status: ["neinceput", "in_curs", "finalizat"],
      curs_link_furnizor: ["youtube", "vimeo", "loom"],
      curs_material_fel: ["pdf", "video"],
      curs_material_sursa: ["fisier", "link"],
      curs_motiv: ["manual", "regula", "recertificare"],
      curs_status: ["neinceput", "in_curs", "finalizat", "expirat", "anulat"],
      curs_treapta_dovada: ["bifa", "parcurgere", "test", "declaratie"],
      demo_request_status: [
        "new",
        "contacted",
        "qualified",
        "converted",
        "rejected",
        "spam",
      ],
      dependent_relation: ["copil", "sot_sotie", "parinte", "alta_ruda"],
      e_transport_incadrare: [
        "neaplicabil",
        "risc_fiscal_national",
        "international",
      ],
      email_status: [
        "queued",
        "sent",
        "delivered",
        "bounced",
        "complained",
        "failed",
      ],
      employee_band: ["1-9", "10-49", "50-249", "250+"],
      employee_status: [
        "candidat",
        "activ",
        "suspendat",
        "preaviz",
        "incetat",
        "arhivat",
      ],
      equipment_status: [
        "in_functiune",
        "in_reparatie",
        "in_conservare",
        "casat",
      ],
      evaluation_status: ["draft", "finalizat"],
      exemption_type: [
        "it",
        "constructii",
        "agricultura",
        "industrie_alimentara",
        "persoana_handicap",
        "cercetare_dezvoltare",
      ],
      fault_status: [
        "nou",
        "in_analiza",
        "in_lucru",
        "in_asteptare",
        "rezolvat",
        "inchis",
        "respins",
        "retrasa",
      ],
      fault_urgency: ["scazuta", "medie", "ridicata", "critica"],
      feature_group: [
        "core",
        "hr",
        "operations",
        "finance",
        "communication",
        "portal",
      ],
      fuel_card_status: ["activ", "blocat", "anulat"],
      fuel_card_tx_categorie: [
        "combustibil",
        "adblue",
        "taxa_drum",
        "spalatorie",
        "parcare",
        "magazin",
        "corectie",
        "altele",
      ],
      fuel_card_tx_potrivire: [
        "potrivita",
        "diferenta",
        "fara_alimentare",
        "fara_foaie",
        "vehicul_necunoscut",
        "card_necunoscut",
        "necombustibil",
        "ignorata",
      ],
      fuel_type: [
        "benzina",
        "motorina",
        "gpl",
        "gnc",
        "electric",
        "hibrid",
        "hibrid_plugin",
        "altul",
      ],
      garnishment_claim_type: ["intretinere", "alta"],
      gen: ["masculin", "feminin", "nedeclarat"],
      holiday_compensation_type: ["zi_libera", "spor"],
      holiday_type: ["fix", "mobil"],
      incident_stadiu: [
        "raportat",
        "constatat",
        "la_asigurator",
        "in_reparatie",
        "inchis",
      ],
      incident_tip: [
        "coliziune",
        "avarie",
        "furt_vandalism",
        "fenomen_natural",
        "altul",
      ],
      inventory_import_status: ["in_lucru", "finalizat", "esuat", "revocat"],
      inventory_item_stare: ["nou", "bun", "uzat", "defect"],
      inventory_item_status: ["in_stoc", "alocat", "in_reparatie", "casat"],
      invitation_status: ["pending", "accepted", "expired", "revoked"],
      iscir_regim: ["inregistrat", "neinregistrat_rsvti"],
      kpi_indicator_tip: ["masurat", "apreciat"],
      kpi_sens: ["crestere", "descrestere"],
      leave_accrual_event: [
        "drept_initial",
        "acumulare_lunara",
        "reportare",
        "expirare_reportate",
        "consum",
        "restituire",
        "ajustare_manuala",
        "corectie_incadrare",
      ],
      leave_day_portion: ["zi_intreaga", "prima_jumatate", "a_doua_jumatate"],
      leave_request_status: [
        "ciorna",
        "trimisa",
        "in_aprobare",
        "aprobata",
        "respinsa",
        "anulata",
        "intrerupta",
      ],
      leave_rounding_mode: [
        "fara_rotunjire",
        "jumatate_in_sus",
        "jumatate_in_jos",
        "zi_in_sus",
        "zi_in_jos",
        "matematic",
      ],
      leave_rule_criterion: [
        "vechime",
        "conditii_munca",
        "grad_handicap",
        "varsta_sub_18",
        "departament",
        "functie",
      ],
      leave_variant_condition: [
        "atestat",
        "grad_handicap",
        "grad_rudenie",
        "varsta_copil",
        "alta",
      ],
      locale_code: ["ro-RO", "en-US"],
      maintenance_kind: [
        "preventiva",
        "predictiva",
        "corectiva",
        "verificare_legala",
      ],
      maintenance_result: ["reusita", "partiala", "esuata", "amanata"],
      medical_payer: ["angajator", "fnuass", "mixt"],
      member_status: ["active", "suspended", "inactive"],
      meter_kind: ["ore", "km", "cicluri"],
      mod_pontare_rapida: ["oprit", "confirmare", "ceas", "ambele"],
      notification_kind: [
        "info",
        "success",
        "warning",
        "error",
        "task",
        "reminder",
        "approval",
        "announcement",
      ],
      odometer_anomaly_type: ["regres", "salt"],
      org_holiday_kind: ["liber_suplimentar", "zi_recuperare"],
      organization_status: ["pending", "active", "suspended", "archived"],
      payroll_bonus_type: [
        "prima_performanta",
        "prima_proiect",
        "prima_vacanta",
        "spor_conditii",
        "alta",
      ],
      payroll_deduction_type: [
        "avans",
        "poprire",
        "imputatie",
        "rata_interna",
        "retinere_sindicat",
        "alta",
      ],
      payroll_entry_status: ["draft", "calculat"],
      payroll_period_status: ["draft", "calculat", "aprobat", "inchis"],
      per_diem_border_rule: [
        "tara_plecare",
        "tara_sosire",
        "tara_cu_valoare_mai_mare",
        "durata_maxima",
      ],
      per_diem_mod_calcul_zile: ["ferestre_24h", "zile_calendaristice"],
      permission_scope: ["none", "own", "team", "all"],
      plan_type: ["trial", "starter", "professional", "enterprise"],
      platforma_mobila: ["ios", "android"],
      pontaj_arhiva_motiv: ["blocare", "matura_lunara"],
      pozitie_antet: ["antet", "subsol"],
      pv_nivel_rezervor: [
        "rezerva",
        "sfert",
        "jumatate",
        "trei_sferturi",
        "plin",
      ],
      pv_stare_generala: ["buna", "uzura_normala", "necesita_interventie"],
      pv_vehicul_stare: ["ciorna", "finalizat"],
      pv_vehicul_tip: ["predare", "restituire", "transfer"],
      reges_directie_propunere: ["trimisa", "primita"],
      reges_fel_propunere: ["detasare", "mutare"],
      reges_mediu: ["test", "productie"],
      reges_operatie: [
        "InregistrareSalariat",
        "ModificareSalariat",
        "AdaugareContract",
        "ModificareContract",
        "RadiereContract",
        "IncetareContract",
        "CorectieIncetareContract",
        "AnulareIncetareContract",
        "SuspendareContract",
        "CorectieSuspendareContract",
        "ModificareSuspendareContract",
        "IncetareSuspendareContract",
        "ReactivareContract",
        "CorectieReactivareContract",
        "AnulareReactivareContract",
        "PropunereDetasareContract",
        "AcceptarePropunereDetasareContract",
        "RespingerePropunereDetasareContract",
        "IncetarePropunereDetasareContract",
        "PropunereMutareContract",
        "AcceptarePropunereMutareContract",
        "RespingerePropunereMutareContract",
        "IncetarePropunereMutareContract",
      ],
      reges_stare_eveniment: [
        "de_pregatit",
        "pregatit",
        "transmis",
        "confirmat",
        "respins",
        "anulat",
      ],
      reges_stare_mesaj: [
        "de_transmis",
        "in_curs",
        "asteapta_raspuns",
        "reusit",
        "esuat",
        "anulat",
      ],
      reges_stare_propunere: [
        "noua",
        "acceptata",
        "respinsa",
        "incetata",
        "expirata",
      ],
      reges_stare_suspendare: ["activa", "incetata", "anulata"],
      reges_sursa_suspendare: ["manuala", "concediu", "absenta_nemotivata"],
      reges_tip_eveniment: [
        "angajare",
        "modificare_salariu",
        "modificare_functie",
        "modificare_norma",
        "modificare_durata",
        "suspendare",
        "reluare_activitate",
        "detasare",
        "incetare",
        "corectie",
        "suspendare_nemotivata",
        "reluare_nemotivata",
      ],
      reges_tip_mesaj: [
        "salariat",
        "contract",
        "propunere_detasare",
        "propunere_mutare",
      ],
      regim_impozitare: ["micro", "profit", "specific"],
      registru_sens: ["intrare", "iesire", "intern"],
      registru_stare_exercitiu: ["deschis", "inchis"],
      salary_component_kind: [
        "spor_procent",
        "spor_suma",
        "indemnizatie",
        "prima_recurenta",
        "beneficiu_natura",
      ],
      special_regime: ["ucenicie", "internship", "zilier"],
      ssm_accident_type: ["usor", "grav", "mortal", "colectiv"],
      ssm_domain: ["ssm", "psi"],
      ssm_exam_result: ["apt", "apt_conditionat", "inapt_temporar", "inapt"],
      ssm_exam_type: ["angajare", "periodic", "reluare", "adaptare"],
      ssm_measure_status: [
        "planificata",
        "in_lucru",
        "realizata",
        "amanata",
        "anulata",
      ],
      stare_civila: ["necasatorit", "casatorit", "divortat", "vaduv"],
      stare_livrare_push: [
        "in_asteptare",
        "in_lucru",
        "trimis",
        "esuat",
        "abandonat",
      ],
      subscription_status_type: [
        "trialing",
        "active",
        "past_due",
        "canceled",
        "expired",
      ],
      ticket_delivery: ["birou", "domiciliu"],
      ticket_priority: ["scazuta", "normala", "ridicata", "critica"],
      ticket_status: [
        "nou",
        "in_aprobare",
        "respins",
        "in_lucru",
        "in_asteptare",
        "rezolvat",
        "inchis",
        "anulat",
        "redeschis",
      ],
      ticket_type: ["software", "hardware", "defectiune", "bug_erp"],
      trip_expense_type: [
        "cazare",
        "transport",
        "combustibil",
        "taxa_drum",
        "parcare",
        "alta",
      ],
      trip_sheet_status: ["draft", "trimis", "aprobat", "respins"],
      varianta_pontaj: ["zilnic", "saptamanal"],
      vehicle_category: [
        "autoturism",
        "autoutilitara",
        "camion",
        "autobuz",
        "microbuz",
        "remorca",
        "semiremorca",
        "utilaj",
        "motocicleta",
        "altele",
      ],
      vehicle_exceptie_fiscala: [
        "urgenta_paza_curierat",
        "agenti_vanzari_achizitii",
        "transport_persoane_plata",
        "servicii_plata",
        "marfa_comerciala",
      ],
      vehicle_exit_dereg_reason: ["export", "furt", "retragere_depozitare"],
      vehicle_exit_type: [
        "vanzare",
        "casare",
        "dauna_totala",
        "radiere",
        "restituire_leasing",
      ],
      vehicle_exit_wreck: ["instrainata", "casata"],
      vehicle_expense_category: [
        "combustibil_fara_foaie",
        "parcare",
        "spalatorie",
        "taxa_drum",
        "taxa_pod",
        "tollro",
        "altele",
      ],
      vehicle_fiscal_regime: [
        "limitat_50",
        "integral_exclusiv_economic",
        "exceptat_categorie",
        "peste_3500_sau_9_locuri",
      ],
      vehicle_reservation_status: [
        "ceruta",
        "confirmata",
        "respinsa",
        "anulata",
      ],
      vehicle_service_type: [
        "revizie",
        "reparatie",
        "anvelope",
        "dauna",
        "altele",
      ],
      vehicle_status: ["activ", "in_service", "vandut", "casat"],
      vehicle_tire_set: ["vara", "iarna", "all_season"],
      vehicle_titlu_folosinta: [
        "proprietate",
        "leasing_financiar",
        "leasing_operational",
        "inchiriat",
        "comodat",
        "chirie_persoana_fizica",
      ],
      verificare_pontare: ["fara", "cod_qr", "optional"],
      work_mode: ["sediu", "telemunca", "domiciliu", "mixt"],
    },
  },
} as const

