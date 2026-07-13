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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      advertisements: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          created_at: string | null
          description: string | null
          end_date: string
          id: string
          image_url: string | null
          is_active: boolean | null
          is_premium: boolean | null
          link_url: string | null
          profile_id: string
          rejected_reason: string | null
          start_date: string
          status: string | null
          title: string
          views: number | null
        }
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string | null
          description?: string | null
          end_date: string
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          is_premium?: boolean | null
          link_url?: string | null
          profile_id: string
          rejected_reason?: string | null
          start_date: string
          status?: string | null
          title: string
          views?: number | null
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string | null
          description?: string | null
          end_date?: string
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          is_premium?: boolean | null
          link_url?: string | null
          profile_id?: string
          rejected_reason?: string | null
          start_date?: string
          status?: string | null
          title?: string
          views?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "advertisements_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      announcements: {
        Row: {
          announcement_type: Database["public"]["Enums"]["announcement_type"]
          content: string | null
          created_at: string | null
          id: string
          is_active: boolean | null
          target_profile_id: string | null
          title: string
        }
        Insert: {
          announcement_type?: Database["public"]["Enums"]["announcement_type"]
          content?: string | null
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          target_profile_id?: string | null
          title: string
        }
        Update: {
          announcement_type?: Database["public"]["Enums"]["announcement_type"]
          content?: string | null
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          target_profile_id?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "announcements_target_profile_id_fkey"
            columns: ["target_profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      business_deals: {
        Row: {
          amount: number
          buyer_name: string | null
          buyer_profile_id: string | null
          created_at: string | null
          deal_date: string
          description: string | null
          id: string
          seller_profile_id: string
          status: string | null
          title: string
        }
        Insert: {
          amount: number
          buyer_name?: string | null
          buyer_profile_id?: string | null
          created_at?: string | null
          deal_date?: string
          description?: string | null
          id?: string
          seller_profile_id: string
          status?: string | null
          title: string
        }
        Update: {
          amount?: number
          buyer_name?: string | null
          buyer_profile_id?: string | null
          created_at?: string | null
          deal_date?: string
          description?: string | null
          id?: string
          seller_profile_id?: string
          status?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "business_deals_buyer_profile_id_fkey"
            columns: ["buyer_profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_deals_seller_profile_id_fkey"
            columns: ["seller_profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      event_registrations: {
        Row: {
          attended: boolean | null
          event_id: string
          id: string
          profile_id: string
          registered_at: string | null
        }
        Insert: {
          attended?: boolean | null
          event_id: string
          id?: string
          profile_id: string
          registered_at?: string | null
        }
        Update: {
          attended?: boolean | null
          event_id?: string
          id?: string
          profile_id?: string
          registered_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "event_registrations_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_registrations_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          created_at: string | null
          description: string | null
          event_date: string
          event_time: string | null
          event_type: Database["public"]["Enums"]["event_type"]
          id: string
          is_active: boolean | null
          is_vip: boolean | null
          location: string | null
          meeting_url: string | null
          required_plan: Database["public"]["Enums"]["membership_plan"]
          spots_remaining: number | null
          title: string
          total_spots: number | null
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          event_date: string
          event_time?: string | null
          event_type: Database["public"]["Enums"]["event_type"]
          id?: string
          is_active?: boolean | null
          is_vip?: boolean | null
          location?: string | null
          meeting_url?: string | null
          required_plan?: Database["public"]["Enums"]["membership_plan"]
          spots_remaining?: number | null
          title: string
          total_spots?: number | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          event_date?: string
          event_time?: string | null
          event_type?: Database["public"]["Enums"]["event_type"]
          id?: string
          is_active?: boolean | null
          is_vip?: boolean | null
          location?: string | null
          meeting_url?: string | null
          required_plan?: Database["public"]["Enums"]["membership_plan"]
          spots_remaining?: number | null
          title?: string
          total_spots?: number | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          company_name: string
          created_at: string | null
          description: string | null
          email: string | null
          employee_count: string | null
          id: string
          instagram: string | null
          investment_amount: number | null
          is_approved: boolean | null
          is_new_member: boolean | null
          linkedin: string | null
          logo_url: string | null
          onboarding_completed: boolean | null
          owner_name: string
          photo_url: string | null
          plan: Database["public"]["Enums"]["membership_plan"]
          referral_code: string | null
          referred_by: string | null
          segment: string | null
          services: string[] | null
          title: string | null
          updated_at: string | null
          user_id: string
          website: string | null
          whatsapp: string | null
          years_in_business: number | null
        }
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          company_name?: string
          created_at?: string | null
          description?: string | null
          email?: string | null
          employee_count?: string | null
          id?: string
          instagram?: string | null
          investment_amount?: number | null
          is_approved?: boolean | null
          is_new_member?: boolean | null
          linkedin?: string | null
          logo_url?: string | null
          onboarding_completed?: boolean | null
          owner_name?: string
          photo_url?: string | null
          plan?: Database["public"]["Enums"]["membership_plan"]
          referral_code?: string | null
          referred_by?: string | null
          segment?: string | null
          services?: string[] | null
          title?: string | null
          updated_at?: string | null
          user_id: string
          website?: string | null
          whatsapp?: string | null
          years_in_business?: number | null
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          company_name?: string
          created_at?: string | null
          description?: string | null
          email?: string | null
          employee_count?: string | null
          id?: string
          instagram?: string | null
          investment_amount?: number | null
          is_approved?: boolean | null
          is_new_member?: boolean | null
          linkedin?: string | null
          logo_url?: string | null
          onboarding_completed?: boolean | null
          owner_name?: string
          photo_url?: string | null
          plan?: Database["public"]["Enums"]["membership_plan"]
          referral_code?: string | null
          referred_by?: string | null
          segment?: string | null
          services?: string[] | null
          title?: string | null
          updated_at?: string | null
          user_id?: string
          website?: string | null
          whatsapp?: string | null
          years_in_business?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "profiles_referred_by_fkey"
            columns: ["referred_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      referral_stats: {
        Row: {
          bronze_referrals: number | null
          id: string
          ouro_referrals: number | null
          pending_referrals: number | null
          prata_referrals: number | null
          profile_id: string
          rank_position: number | null
          total_referrals: number | null
          updated_at: string | null
        }
        Insert: {
          bronze_referrals?: number | null
          id?: string
          ouro_referrals?: number | null
          pending_referrals?: number | null
          prata_referrals?: number | null
          profile_id: string
          rank_position?: number | null
          total_referrals?: number | null
          updated_at?: string | null
        }
        Update: {
          bronze_referrals?: number | null
          id?: string
          ouro_referrals?: number | null
          pending_referrals?: number | null
          prata_referrals?: number | null
          profile_id?: string
          rank_position?: number | null
          total_referrals?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "referral_stats_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      referrals: {
        Row: {
          approved_at: string | null
          counted_for_upgrade: boolean | null
          created_at: string | null
          expires_at: string | null
          id: string
          referred_id: string
          referred_plan: Database["public"]["Enums"]["membership_plan"]
          referrer_id: string
          status: Database["public"]["Enums"]["referral_status"]
        }
        Insert: {
          approved_at?: string | null
          counted_for_upgrade?: boolean | null
          created_at?: string | null
          expires_at?: string | null
          id?: string
          referred_id: string
          referred_plan: Database["public"]["Enums"]["membership_plan"]
          referrer_id: string
          status?: Database["public"]["Enums"]["referral_status"]
        }
        Update: {
          approved_at?: string | null
          counted_for_upgrade?: boolean | null
          created_at?: string | null
          expires_at?: string | null
          id?: string
          referred_id?: string
          referred_plan?: Database["public"]["Enums"]["membership_plan"]
          referrer_id?: string
          status?: Database["public"]["Enums"]["referral_status"]
        }
        Relationships: [
          {
            foreignKeyName: "referrals_referred_id_fkey"
            columns: ["referred_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "referrals_referrer_id_fkey"
            columns: ["referrer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      sales_ranking: {
        Row: {
          contribution_amount: number | null
          contribution_paid: boolean | null
          eligible_for_spotlight: boolean | null
          id: string
          profile_id: string
          rank_position: number | null
          total_deals: number | null
          total_sales: number | null
          updated_at: string | null
        }
        Insert: {
          contribution_amount?: number | null
          contribution_paid?: boolean | null
          eligible_for_spotlight?: boolean | null
          id?: string
          profile_id: string
          rank_position?: number | null
          total_deals?: number | null
          total_sales?: number | null
          updated_at?: string | null
        }
        Update: {
          contribution_amount?: number | null
          contribution_paid?: boolean | null
          eligible_for_spotlight?: boolean | null
          id?: string
          profile_id?: string
          rank_position?: number | null
          total_deals?: number | null
          total_sales?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      spotlight_presentations: {
        Row: {
          created_at: string | null
          event_date: string
          id: string
          notes: string | null
          presentation_type: string | null
          profile_id: string
        }
        Insert: {
          created_at?: string | null
          event_date: string
          id?: string
          notes?: string | null
          presentation_type?: string | null
          profile_id: string
        }
        Update: {
          created_at?: string | null
          event_date?: string
          id?: string
          notes?: string | null
          presentation_type?: string | null
          profile_id?: string
        }
        Relationships: []
      }
      training_progress: {
        Row: {
          completed: boolean | null
          completed_at: string | null
          created_at: string | null
          id: string
          profile_id: string
          progress: number | null
          training_id: string
        }
        Insert: {
          completed?: boolean | null
          completed_at?: string | null
          created_at?: string | null
          id?: string
          profile_id: string
          progress?: number | null
          training_id: string
        }
        Update: {
          completed?: boolean | null
          completed_at?: string | null
          created_at?: string | null
          id?: string
          profile_id?: string
          progress?: number | null
          training_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "training_progress_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "training_progress_training_id_fkey"
            columns: ["training_id"]
            isOneToOne: false
            referencedRelation: "trainings"
            referencedColumns: ["id"]
          },
        ]
      }
      trainings: {
        Row: {
          category: Database["public"]["Enums"]["training_category"]
          created_at: string | null
          description: string | null
          duration: string | null
          id: string
          is_active: boolean | null
          required_plan: Database["public"]["Enums"]["membership_plan"]
          thumbnail_url: string | null
          title: string
          video_url: string | null
        }
        Insert: {
          category: Database["public"]["Enums"]["training_category"]
          created_at?: string | null
          description?: string | null
          duration?: string | null
          id?: string
          is_active?: boolean | null
          required_plan?: Database["public"]["Enums"]["membership_plan"]
          thumbnail_url?: string | null
          title: string
          video_url?: string | null
        }
        Update: {
          category?: Database["public"]["Enums"]["training_category"]
          created_at?: string | null
          description?: string | null
          duration?: string | null
          id?: string
          is_active?: boolean | null
          required_plan?: Database["public"]["Enums"]["membership_plan"]
          thumbnail_url?: string | null
          title?: string
          video_url?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      nw_season_points: {
        Args: { p_profile: string }
        Returns: number
      }
      nw_lifetime_points: {
        Args: { p_profile: string }
        Returns: number
      }
      nw_reward_tier: {
        Args: { p_points: number }
        Returns: string
      }
      nw_annual_ranking: {
        Args: { p_limit?: number }
        Returns: {
          profile_id: string
          owner_name: string
          company_name: string
          photo_url: string
          points: number
          rank_position: number
        }[]
      }
    }
    Enums: {
      announcement_type: "info" | "warning" | "success" | "new_member"
      app_role: "admin" | "moderator" | "user"
      event_type: "presencial" | "online"
      membership_plan: "bronze" | "prata" | "ouro"
      referral_status: "pending" | "approved" | "rejected" | "expired"
      training_category:
        | "vendas"
        | "marketing"
        | "financeiro"
        | "lideranca"
        | "networking"
        | "ia_tecnologia"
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
      announcement_type: ["info", "warning", "success", "new_member"],
      app_role: ["admin", "moderator", "user"],
      event_type: ["presencial", "online"],
      membership_plan: ["bronze", "prata", "ouro"],
      referral_status: ["pending", "approved", "rejected", "expired"],
      training_category: [
        "vendas",
        "marketing",
        "financeiro",
        "lideranca",
        "networking",
        "ia_tecnologia",
      ],
    },
  },
} as const
