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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      accreditation: {
        Row: {
          accreditation_name: string
          created_at: string
          grade_or_status: string | null
          id: string
          institution_id: string
          source_url: string | null
          validity: string | null
        }
        Insert: {
          accreditation_name: string
          created_at?: string
          grade_or_status?: string | null
          id?: string
          institution_id: string
          source_url?: string | null
          validity?: string | null
        }
        Update: {
          accreditation_name?: string
          created_at?: string
          grade_or_status?: string | null
          id?: string
          institution_id?: string
          source_url?: string | null
          validity?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "accreditation_institution_id_fkey"
            columns: ["institution_id"]
            isOneToOne: false
            referencedRelation: "institutions"
            referencedColumns: ["id"]
          },
        ]
      }
      courses: {
        Row: {
          annual_fees: number | null
          course_name: string
          created_at: string
          duration: string | null
          id: string
          institution_id: string
          source_url: string | null
        }
        Insert: {
          annual_fees?: number | null
          course_name: string
          created_at?: string
          duration?: string | null
          id?: string
          institution_id: string
          source_url?: string | null
        }
        Update: {
          annual_fees?: number | null
          course_name?: string
          created_at?: string
          duration?: string | null
          id?: string
          institution_id?: string
          source_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "courses_institution_id_fkey"
            columns: ["institution_id"]
            isOneToOne: false
            referencedRelation: "institutions"
            referencedColumns: ["id"]
          },
        ]
      }
      data_sources: {
        Row: {
          created_at: string
          id: string
          institution_id: string
          last_checked: string | null
          source_name: string
          source_url: string
        }
        Insert: {
          created_at?: string
          id?: string
          institution_id: string
          last_checked?: string | null
          source_name: string
          source_url: string
        }
        Update: {
          created_at?: string
          id?: string
          institution_id?: string
          last_checked?: string | null
          source_name?: string
          source_url?: string
        }
        Relationships: [
          {
            foreignKeyName: "data_sources_institution_id_fkey"
            columns: ["institution_id"]
            isOneToOne: false
            referencedRelation: "institutions"
            referencedColumns: ["id"]
          },
        ]
      }
      facilities: {
        Row: {
          created_at: string
          hostel: string | null
          id: string
          institution_id: string
          laboratories: string | null
          library: string | null
          other_facilities: string | null
          sports: string | null
          transport: string | null
        }
        Insert: {
          created_at?: string
          hostel?: string | null
          id?: string
          institution_id: string
          laboratories?: string | null
          library?: string | null
          other_facilities?: string | null
          sports?: string | null
          transport?: string | null
        }
        Update: {
          created_at?: string
          hostel?: string | null
          id?: string
          institution_id?: string
          laboratories?: string | null
          library?: string | null
          other_facilities?: string | null
          sports?: string | null
          transport?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "facilities_institution_id_fkey"
            columns: ["institution_id"]
            isOneToOne: true
            referencedRelation: "institutions"
            referencedColumns: ["id"]
          },
        ]
      }
      institutions: {
        Row: {
          address: string | null
          city: string | null
          created_at: string
          district: string | null
          id: string
          institution_type: string | null
          introduction: string | null
          last_verified_at: string | null
          logo_url: string | null
          name: string
          official_website: string | null
          slug: string
          source_url: string | null
          state: string
          updated_at: string
          verification_status: string
        }
        Insert: {
          address?: string | null
          city?: string | null
          created_at?: string
          district?: string | null
          id?: string
          institution_type?: string | null
          introduction?: string | null
          last_verified_at?: string | null
          logo_url?: string | null
          name: string
          official_website?: string | null
          slug: string
          source_url?: string | null
          state?: string
          updated_at?: string
          verification_status?: string
        }
        Update: {
          address?: string | null
          city?: string | null
          created_at?: string
          district?: string | null
          id?: string
          institution_type?: string | null
          introduction?: string | null
          last_verified_at?: string | null
          logo_url?: string | null
          name?: string
          official_website?: string | null
          slug?: string
          source_url?: string | null
          state?: string
          updated_at?: string
          verification_status?: string
        }
        Relationships: []
      }
      placements: {
        Row: {
          average_package: number | null
          course_name: string | null
          created_at: string
          highest_package: number | null
          id: string
          institution_id: string
          placement_percentage: number | null
          placement_year: number | null
          source_url: string | null
        }
        Insert: {
          average_package?: number | null
          course_name?: string | null
          created_at?: string
          highest_package?: number | null
          id?: string
          institution_id: string
          placement_percentage?: number | null
          placement_year?: number | null
          source_url?: string | null
        }
        Update: {
          average_package?: number | null
          course_name?: string | null
          created_at?: string
          highest_package?: number | null
          id?: string
          institution_id?: string
          placement_percentage?: number | null
          placement_year?: number | null
          source_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "placements_institution_id_fkey"
            columns: ["institution_id"]
            isOneToOne: false
            referencedRelation: "institutions"
            referencedColumns: ["id"]
          },
        ]
      }
      reviews: {
        Row: {
          author_name: string
          body: string
          created_at: string
          id: string
          institution_id: string | null
          institution_slug: string
          program: string | null
          rating: number
          title: string
          verification_status: string
        }
        Insert: {
          author_name?: string
          body: string
          created_at?: string
          id?: string
          institution_id?: string | null
          institution_slug: string
          program?: string | null
          rating: number
          title: string
          verification_status?: string
        }
        Update: {
          author_name?: string
          body?: string
          created_at?: string
          id?: string
          institution_id?: string | null
          institution_slug?: string
          program?: string | null
          rating?: number
          title?: string
          verification_status?: string
        }
        Relationships: [
          {
            foreignKeyName: "reviews_institution_id_fkey"
            columns: ["institution_id"]
            isOneToOne: false
            referencedRelation: "institutions"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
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
      institution_is_public: { Args: { _id: string }; Returns: boolean }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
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
      app_role: ["admin", "moderator", "user"],
    },
  },
} as const
