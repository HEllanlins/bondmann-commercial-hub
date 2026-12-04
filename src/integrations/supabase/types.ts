export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      ai_conversations: {
        Row: {
          assistant: string
          created_at: string
          id: string
          title: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assistant?: string
          created_at?: string
          id?: string
          title?: string | null
          user_id?: string
        }
        Update: {
          assistant?: string
          created_at?: string
          id?: string
          title?: string | null
          user_id?: string
        }
        Relationships: []
      }
      ai_messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string
          id: string
          role: string
        }
        ComputedFields: never
        Insert: {
          content: string
          conversation_id: string
          created_at?: string
          id?: string
          role: string
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
          role?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "ai_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      applications: {
        Row: {
          created_at: string
          description: string | null
          id: string
          name: string
          segment_id: string | null
          slug: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          name: string
          segment_id?: string | null
          slug: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          segment_id?: string | null
          slug?: string
        }
        Relationships: [
          {
            foreignKeyName: "applications_segment_id_fkey"
            columns: ["segment_id"]
            isOneToOne: false
            referencedRelation: "segments"
            referencedColumns: ["id"]
          },
        ]
      }
      companies: {
        Row: {
          activity: string | null
          address: string | null
          archived_at: string | null
          city: string | null
          cnpj: string | null
          coordinates_verified: boolean
          created_at: string
          email: string | null
          geocoded_address: string | null
          geocoded_at: string | null
          id: string
          latitude: number | null
          longitude: number | null
          name: string
          neighborhood: string | null
          notes: string | null
          organization_id: string | null
          owner_id: string
          phone: string | null
          place_id: string | null
          postal_code: string | null
          potential: string | null
          segment_id: string | null
          source: string
          stage: string
          state: string | null
          trade_name: string | null
          updated_at: string
          website: string | null
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          activity?: string | null
          address?: string | null
          archived_at?: string | null
          city?: string | null
          cnpj?: string | null
          coordinates_verified?: boolean
          created_at?: string
          email?: string | null
          geocoded_address?: string | null
          geocoded_at?: string | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          name: string
          neighborhood?: string | null
          notes?: string | null
          organization_id?: string | null
          owner_id?: string
          phone?: string | null
          place_id?: string | null
          postal_code?: string | null
          potential?: string | null
          segment_id?: string | null
          source?: string
          stage?: string
          state?: string | null
          trade_name?: string | null
          updated_at?: string
          website?: string | null
          whatsapp?: string | null
        }
        Update: {
          activity?: string | null
          address?: string | null
          archived_at?: string | null
          city?: string | null
          cnpj?: string | null
          coordinates_verified?: boolean
          created_at?: string
          email?: string | null
          geocoded_address?: string | null
          geocoded_at?: string | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          name?: string
          neighborhood?: string | null
          notes?: string | null
          organization_id?: string | null
          owner_id?: string
          phone?: string | null
          place_id?: string | null
          postal_code?: string | null
          potential?: string | null
          segment_id?: string | null
          source?: string
          stage?: string
          state?: string | null
          trade_name?: string | null
          updated_at?: string
          website?: string | null
          whatsapp?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "companies_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "companies_segment_id_fkey"
            columns: ["segment_id"]
            isOneToOne: false
            referencedRelation: "segments"
            referencedColumns: ["id"]
          },
        ]
      }
      company_events: {
        Row: {
          company_id: string
          created_at: string
          description: string
          id: string
          kind: string
          owner_id: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          description: string
          id?: string
          kind: string
          owner_id?: string
        }
        Update: {
          company_id?: string
          created_at?: string
          description?: string
          id?: string
          kind?: string
          owner_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "company_events_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      follow_ups: {
        Row: {
          company_id: string | null
          created_at: string
          done: boolean
          due_at: string | null
          id: string
          notes: string | null
          organization_id: string | null
          owner_id: string
          priority: string
          status: string
          title: string
          visit_id: string | null
        }
        ComputedFields: never
        Insert: {
          company_id?: string | null
          created_at?: string
          done?: boolean
          due_at?: string | null
          id?: string
          notes?: string | null
          organization_id?: string | null
          owner_id?: string
          priority?: string
          status?: string
          title: string
          visit_id?: string | null
        }
        Update: {
          company_id?: string | null
          created_at?: string
          done?: boolean
          due_at?: string | null
          id?: string
          notes?: string | null
          organization_id?: string | null
          owner_id?: string
          priority?: string
          status?: string
          title?: string
          visit_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "follow_ups_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "follow_ups_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "follow_ups_visit_id_fkey"
            columns: ["visit_id"]
            isOneToOne: false
            referencedRelation: "visits"
            referencedColumns: ["id"]
          },
        ]
      }
      map_provider_limits: {
        Row: {
          available_at: string
          provider: string
        }
        ComputedFields: never
        Insert: {
          available_at: string
          provider: string
        }
        Update: {
          available_at?: string
          provider?: string
        }
        Relationships: []
      }
      map_service_cache: {
        Row: {
          cache_key: string
          expires_at: string
          owner_id: string | null
          payload: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          cache_key: string
          expires_at: string
          owner_id?: string | null
          payload: NonNullable<Json>
        }
        Update: {
          cache_key?: string
          expires_at?: string
          owner_id?: string | null
          payload?: NonNullable<Json>
        }
        Relationships: []
      }
      opportunities: {
        Row: {
          company_id: string
          created_at: string
          id: string
          notes: string | null
          organization_id: string | null
          owner_id: string
          product_ids: string[]
          stage: string
          title: string
          updated_at: string
          value_cents: number | null
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          id?: string
          notes?: string | null
          organization_id?: string | null
          owner_id?: string
          product_ids?: string[]
          stage?: string
          title: string
          updated_at?: string
          value_cents?: number | null
        }
        Update: {
          company_id?: string
          created_at?: string
          id?: string
          notes?: string | null
          organization_id?: string | null
          owner_id?: string
          product_ids?: string[]
          stage?: string
          title?: string
          updated_at?: string
          value_cents?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "opportunities_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "opportunities_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organization_invites: {
        Row: {
          created_at: string
          email: string
          email_sent_at: string | null
          id: string
          invited_by: string
          organization_id: string
          permissions: string[]
          role: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          email_sent_at?: string | null
          id?: string
          invited_by?: string
          organization_id: string
          permissions?: string[]
          role?: string
          status?: string
        }
        Update: {
          created_at?: string
          email?: string
          email_sent_at?: string | null
          id?: string
          invited_by?: string
          organization_id?: string
          permissions?: string[]
          role?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "organization_invites_organization_id_fkey"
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
          id: string
          organization_id: string
          permissions: string[]
          role: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          organization_id: string
          permissions?: string[]
          role?: string
          status?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          organization_id?: string
          permissions?: string[]
          role?: string
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "organization_members_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "organization_members_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      organizations: {
        Row: {
          created_at: string
          email: string | null
          id: string
          join_code: string
          name: string
          owner_id: string
          phone: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          id?: string
          join_code?: string
          name: string
          owner_id: string
          phone?: string | null
        }
        Update: {
          created_at?: string
          email?: string | null
          id?: string
          join_code?: string
          name?: string
          owner_id?: string
          phone?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "organizations_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      platform_accounts: {
        Row: {
          created_at: string
          kind: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          kind?: string
          user_id: string
        }
        Update: {
          created_at?: string
          kind?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "platform_accounts_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      platform_events: {
        Row: {
          actor_id: string | null
          created_at: string
          details: NonNullable<Json>
          event: string
          id: string
          organization_id: string | null
          subject_user_id: string | null
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          created_at?: string
          details?: NonNullable<Json>
          event: string
          id?: string
          organization_id?: string | null
          subject_user_id?: string | null
        }
        Update: {
          actor_id?: string | null
          created_at?: string
          details?: NonNullable<Json>
          event?: string
          id?: string
          organization_id?: string | null
          subject_user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "platform_events_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "platform_events_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "platform_events_subject_user_id_fkey"
            columns: ["subject_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      platform_features: {
        Row: {
          created_at: string
          description: string
          id: string
          implementation_key: string | null
          name: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string
          id: string
          implementation_key?: string | null
          name: string
          status?: string
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          implementation_key?: string | null
          name?: string
          status?: string
        }
        Relationships: []
      }
      platform_plan_features: {
        Row: {
          feature_id: string
          plan_id: string
        }
        ComputedFields: never
        Insert: {
          feature_id: string
          plan_id: string
        }
        Update: {
          feature_id?: string
          plan_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "platform_plan_features_feature_id_fkey"
            columns: ["feature_id"]
            isOneToOne: false
            referencedRelation: "platform_features"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "platform_plan_features_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "platform_plans"
            referencedColumns: ["id"]
          },
        ]
      }
      platform_plans: {
        Row: {
          active: boolean
          audience: string
          benefits: string[]
          billing_interval: string
          created_at: string
          description: string
          discount_percent: number
          id: string
          max_users: number
          name: string
          offer_active: boolean
          price_cents: number | null
          stripe_price_id: string | null
          stripe_product_id: string | null
          trial_days: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          audience: string
          benefits?: string[]
          billing_interval?: string
          created_at?: string
          description?: string
          discount_percent?: number
          id: string
          max_users?: number
          name: string
          offer_active?: boolean
          price_cents?: number | null
          stripe_price_id?: string | null
          stripe_product_id?: string | null
          trial_days?: number
        }
        Update: {
          active?: boolean
          audience?: string
          benefits?: string[]
          billing_interval?: string
          created_at?: string
          description?: string
          discount_percent?: number
          id?: string
          max_users?: number
          name?: string
          offer_active?: boolean
          price_cents?: number | null
          stripe_price_id?: string | null
          stripe_product_id?: string | null
          trial_days?: number
        }
        Relationships: []
      }
      platform_settings: {
        Row: {
          commercial_email: string | null
          id: string
        }
        ComputedFields: never
        Insert: {
          commercial_email?: string | null
          id?: string
        }
        Update: {
          commercial_email?: string | null
          id?: string
        }
        Relationships: []
      }
      platform_subscriptions: {
        Row: {
          admin_notes: string | null
          blocked_reason: string | null
          created_at: string
          custom_price_cents: number | null
          discount_percent: number
          granted_by: string | null
          id: string
          last_payment_at: string | null
          organization_id: string | null
          payment_method: string | null
          plan_id: string
          renews_at: string | null
          started_at: string | null
          status: string
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          trial_ends_at: string | null
          updated_at: string
          user_id: string | null
          valid_until: string | null
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          blocked_reason?: string | null
          created_at?: string
          custom_price_cents?: number | null
          discount_percent?: number
          granted_by?: string | null
          id?: string
          last_payment_at?: string | null
          organization_id?: string | null
          payment_method?: string | null
          plan_id: string
          renews_at?: string | null
          started_at?: string | null
          status?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          trial_ends_at?: string | null
          updated_at?: string
          user_id?: string | null
          valid_until?: string | null
        }
        Update: {
          admin_notes?: string | null
          blocked_reason?: string | null
          created_at?: string
          custom_price_cents?: number | null
          discount_percent?: number
          granted_by?: string | null
          id?: string
          last_payment_at?: string | null
          organization_id?: string | null
          payment_method?: string | null
          plan_id?: string
          renews_at?: string | null
          started_at?: string | null
          status?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          trial_ends_at?: string | null
          updated_at?: string
          user_id?: string | null
          valid_until?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "platform_subscriptions_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "platform_subscriptions_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "platform_plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "platform_subscriptions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      product_applications: {
        Row: {
          application_id: string
          product_id: string
        }
        ComputedFields: never
        Insert: {
          application_id: string
          product_id: string
        }
        Update: {
          application_id?: string
          product_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_applications_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "applications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_applications_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_requests: {
        Row: {
          created_at: string
          id: string
          notes: string | null
          product_id: string | null
          quantity: number
          status: string
          unit: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          notes?: string | null
          product_id?: string | null
          quantity: number
          status?: string
          unit?: string
          user_id?: string
        }
        Update: {
          created_at?: string
          id?: string
          notes?: string | null
          product_id?: string | null
          quantity?: number
          status?: string
          unit?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_requests_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_requests_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          availability: string
          category: string | null
          code: string | null
          created_at: string
          datasheet_url: string | null
          description: string | null
          features: string[]
          id: string
          image_url: string | null
          is_published: boolean
          name: string
          notes: string | null
          segment_id: string | null
          status: string
          technical_info: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          availability?: string
          category?: string | null
          code?: string | null
          created_at?: string
          datasheet_url?: string | null
          description?: string | null
          features?: string[]
          id?: string
          image_url?: string | null
          is_published?: boolean
          name: string
          notes?: string | null
          segment_id?: string | null
          status?: string
          technical_info?: string | null
          updated_at?: string
        }
        Update: {
          availability?: string
          category?: string | null
          code?: string | null
          created_at?: string
          datasheet_url?: string | null
          description?: string | null
          features?: string[]
          id?: string
          image_url?: string | null
          is_published?: boolean
          name?: string
          notes?: string | null
          segment_id?: string | null
          status?: string
          technical_info?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "products_segment_id_fkey"
            columns: ["segment_id"]
            isOneToOne: false
            referencedRelation: "segments"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          company_name: string | null
          created_at: string
          email: string | null
          full_name: string | null
          id: string
          phone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          company_name?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id: string
          phone?: string | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          company_name?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      role_permissions: {
        Row: {
          created_at: string
          id: string
          permission: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          permission: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          permission?: string
          user_id?: string
        }
        Relationships: []
      }
      route_execution_events: {
        Row: {
          company_id: string | null
          created_at: string
          id: string
          kind: string
          organization_id: string | null
          owner_id: string
          route_id: string
        }
        ComputedFields: never
        Insert: {
          company_id?: string | null
          created_at?: string
          id?: string
          kind: string
          organization_id?: string | null
          owner_id?: string
          route_id: string
        }
        Update: {
          company_id?: string | null
          created_at?: string
          id?: string
          kind?: string
          organization_id?: string | null
          owner_id?: string
          route_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "route_execution_events_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "route_execution_events_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "route_execution_events_route_id_fkey"
            columns: ["route_id"]
            isOneToOne: false
            referencedRelation: "routes"
            referencedColumns: ["id"]
          },
        ]
      }
      route_stops: {
        Row: {
          company_id: string
          completed_at: string | null
          created_at: string
          id: string
          planned_time: string | null
          position: number
          route_id: string
          status: string
          visit_id: string | null
        }
        ComputedFields: never
        Insert: {
          company_id: string
          completed_at?: string | null
          created_at?: string
          id?: string
          planned_time?: string | null
          position?: number
          route_id: string
          status?: string
          visit_id?: string | null
        }
        Update: {
          company_id?: string
          completed_at?: string | null
          created_at?: string
          id?: string
          planned_time?: string | null
          position?: number
          route_id?: string
          status?: string
          visit_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "route_stops_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "route_stops_route_id_fkey"
            columns: ["route_id"]
            isOneToOne: false
            referencedRelation: "routes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "route_stops_visit_id_fkey"
            columns: ["visit_id"]
            isOneToOne: false
            referencedRelation: "visits"
            referencedColumns: ["id"]
          },
        ]
      }
      routes: {
        Row: {
          created_at: string
          finished_at: string | null
          id: string
          name: string | null
          organization_id: string | null
          owner_id: string
          route_date: string
          route_plan: Json | null
          start_label: string | null
          start_lat: number | null
          start_lng: number | null
          started_at: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          finished_at?: string | null
          id?: string
          name?: string | null
          organization_id?: string | null
          owner_id?: string
          route_date?: string
          route_plan?: Json | null
          start_label?: string | null
          start_lat?: number | null
          start_lng?: number | null
          started_at?: string | null
          status?: string
        }
        Update: {
          created_at?: string
          finished_at?: string | null
          id?: string
          name?: string | null
          organization_id?: string | null
          owner_id?: string
          route_date?: string
          route_plan?: Json | null
          start_label?: string | null
          start_lat?: number | null
          start_lng?: number | null
          started_at?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "routes_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      segments: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          keywords: string[]
          name: string
          needs: string[]
          potential: string
          slug: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          keywords?: string[]
          name: string
          needs?: string[]
          potential?: string
          slug: string
          sort_order?: number
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          keywords?: string[]
          name?: string
          needs?: string[]
          potential?: string
          slug?: string
          sort_order?: number
        }
        Relationships: []
      }
      stripe_events: {
        Row: {
          created_at: string
          id: string
          type: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id: string
          type: string
        }
        Update: {
          created_at?: string
          id?: string
          type?: string
        }
        Relationships: []
      }
      subscription_payments: {
        Row: {
          amount_cents: number
          created_at: string
          id: string
          method: string | null
          notes: string | null
          paid_at: string
          recorded_by: string
          status: string
          stripe_ref: string | null
          subscription_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          created_at?: string
          id?: string
          method?: string | null
          notes?: string | null
          paid_at?: string
          recorded_by?: string
          status?: string
          stripe_ref?: string | null
          subscription_id: string
        }
        Update: {
          amount_cents?: number
          created_at?: string
          id?: string
          method?: string | null
          notes?: string | null
          paid_at?: string
          recorded_by?: string
          status?: string
          stripe_ref?: string | null
          subscription_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "subscription_payments_subscription_id_fkey"
            columns: ["subscription_id"]
            isOneToOne: false
            referencedRelation: "platform_subscriptions"
            referencedColumns: ["id"]
          },
        ]
      }
      subscription_requests: {
        Row: {
          company_name: string | null
          contract_type: string
          created_at: string
          email: string
          full_name: string
          id: string
          notes: string | null
          organization_id: string | null
          phone: string | null
          plan_id: string
          price_cents_snapshot: number | null
          review_notes: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          seats: number | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          company_name?: string | null
          contract_type: string
          created_at?: string
          email: string
          full_name: string
          id?: string
          notes?: string | null
          organization_id?: string | null
          phone?: string | null
          plan_id: string
          price_cents_snapshot?: number | null
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          seats?: number | null
          status?: string
          user_id?: string
        }
        Update: {
          company_name?: string | null
          contract_type?: string
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          notes?: string | null
          organization_id?: string | null
          phone?: string | null
          plan_id?: string
          price_cents_snapshot?: number | null
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          seats?: number | null
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "subscription_requests_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "subscription_requests_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "platform_plans"
            referencedColumns: ["id"]
          },
        ]
      }
      system_heartbeat: {
        Row: {
          id: boolean
          last_ping_at: string
        }
        ComputedFields: never
        Insert: {
          id?: boolean
          last_ping_at?: string
        }
        Update: {
          id?: boolean
          last_ping_at?: string
        }
        Relationships: []
      }
      trial_grants: {
        Row: {
          created_at: string
          granted_by: string | null
          id: string
          organization_id: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          granted_by?: string | null
          id?: string
          organization_id?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          granted_by?: string | null
          id?: string
          organization_id?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "trial_grants_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      user_notifications: {
        Row: {
          body: string
          created_at: string
          dedupe_key: string | null
          email_sent_at: string | null
          id: string
          kind: string
          link: string | null
          read_at: string | null
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          dedupe_key?: string | null
          email_sent_at?: string | null
          id?: string
          kind: string
          link?: string | null
          read_at?: string | null
          title: string
          user_id: string
        }
        Update: {
          body?: string
          created_at?: string
          dedupe_key?: string | null
          email_sent_at?: string | null
          id?: string
          kind?: string
          link?: string | null
          read_at?: string | null
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      user_settings: {
        Row: {
          preferences: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          preferences?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Update: {
          preferences?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      visits: {
        Row: {
          arrived_at: string | null
          company_id: string | null
          created_at: string
          departed_at: string | null
          done_at: string | null
          duration_minutes: number
          fixed_time: boolean
          id: string
          next_step: string | null
          notes: string | null
          organization_id: string | null
          owner_id: string
          result: string | null
          scheduled_for: string | null
          status: string
          summary: string | null
        }
        ComputedFields: never
        Insert: {
          arrived_at?: string | null
          company_id?: string | null
          created_at?: string
          departed_at?: string | null
          done_at?: string | null
          duration_minutes?: number
          fixed_time?: boolean
          id?: string
          next_step?: string | null
          notes?: string | null
          organization_id?: string | null
          owner_id?: string
          result?: string | null
          scheduled_for?: string | null
          status?: string
          summary?: string | null
        }
        Update: {
          arrived_at?: string | null
          company_id?: string | null
          created_at?: string
          departed_at?: string | null
          done_at?: string | null
          duration_minutes?: number
          fixed_time?: boolean
          id?: string
          next_step?: string | null
          notes?: string | null
          organization_id?: string | null
          owner_id?: string
          result?: string | null
          scheduled_for?: string | null
          status?: string
          summary?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "visits_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "visits_organization_id_fkey"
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
      admin_list_users: {
        Args: Record<PropertyKey, never>
        Returns: {
          banned_until: string
          created_at: string
          email: string
          email_confirmed_at: string
          full_name: string
          id: string
          last_sign_in_at: string
          role: Database["public"]["Enums"]["app_role"]
        }[]
      }
      admin_set_user_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: undefined
      }
      can_use_feature: { Args: { _key: string }; Returns: boolean }
      can_use_hub: { Args: Record<PropertyKey, never>; Returns: boolean }
      can_view_owner: { Args: { _owner: string }; Returns: boolean }
      claim_map_provider: { Args: { _provider: string }; Returns: boolean }
      commercial_action: {
        Args: { _action: string; _payload?: Json }
        Returns: Json
      }
      complete_route_stop: {
        Args: { _skip?: boolean; _stop: string }
        Returns: undefined
      }
      current_subscription: {
        Args: Record<PropertyKey, never>
        Returns: {
          admin_notes: string | null
          blocked_reason: string | null
          created_at: string
          custom_price_cents: number | null
          discount_percent: number
          granted_by: string | null
          id: string
          last_payment_at: string | null
          organization_id: string | null
          payment_method: string | null
          plan_id: string
          renews_at: string | null
          started_at: string | null
          status: string
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          trial_ends_at: string | null
          updated_at: string
          user_id: string | null
          valid_until: string | null
        }
        SetofOptions: {
          from: "*"
          to: "platform_subscriptions"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      has_permission: {
        Args: { _permission: string; _user_id: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      hub_context: { Args: Record<PropertyKey, never>; Returns: Json }
      is_staff: { Args: { _user_id: string }; Returns: boolean }
      keepalive_ping: { Args: Record<PropertyKey, never>; Returns: Json }
      my_org: { Args: Record<PropertyKey, never>; Returns: string }
      org_manager: { Args: { _org: string }; Returns: boolean }
      owns_organization: { Args: { _id: string }; Returns: boolean }
      platform_action: {
        Args: { _action: string; _payload?: Json }
        Returns: Json
      }
      platform_has_access: { Args: { _area: string }; Returns: boolean }
      platform_save_plan: {
        Args: { _features: string[]; _id: string; _values: Json }
        Returns: undefined
      }
      platform_snapshot: { Args: Record<PropertyKey, never>; Returns: Json }
      release_map_provider: { Args: { _provider: string }; Returns: undefined }
      save_route_plan: {
        Args: {
          _ids: string[]
          _lat: number
          _lng: number
          _plan: Json
          _route: string
        }
        Returns: undefined
      }
      save_visit_result: {
        Args: {
          _follow_at?: string
          _next?: string
          _notes?: string
          _products?: string[]
          _result: string
          _visit: string
        }
        Returns: undefined
      }
    }
    Enums: {
      app_role: "admin" | "colaborador" | "cliente" | "funcionario"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
      app_role: ["admin", "colaborador", "cliente", "funcionario"],
    },
  },
} as const
