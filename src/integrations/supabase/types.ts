export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5";
  };
  public: {
    Tables: {
      app_owners: {
        Row: {
          created_at: string;
          user_id: string;
        };
        Insert: {
          created_at?: string;
          user_id: string;
        };
        Update: {
          created_at?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      course_sections: {
        Row: {
          course_id: string;
          created_at: string;
          id: string;
          kind: string;
          slug: string;
          sort_order: number;
          title: string;
          updated_at: string;
        };
        Insert: {
          course_id: string;
          created_at?: string;
          id?: string;
          kind: string;
          slug: string;
          sort_order?: number;
          title: string;
          updated_at?: string;
        };
        Update: {
          course_id?: string;
          created_at?: string;
          id?: string;
          kind?: string;
          slug?: string;
          sort_order?: number;
          title?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "course_sections_course_id_fkey";
            columns: ["course_id"];
            isOneToOne: false;
            referencedRelation: "courses";
            referencedColumns: ["id"];
          },
        ];
      };
      courses: {
        Row: {
          created_at: string;
          created_by: string | null;
          exam_board: string;
          id: string;
          notes_repo_path: string;
          qualification: string | null;
          slug: string;
          sort_order: number;
          title: string;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          created_by?: string | null;
          exam_board?: string;
          id?: string;
          notes_repo_path?: string;
          qualification?: string | null;
          slug: string;
          sort_order?: number;
          title: string;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          created_by?: string | null;
          exam_board?: string;
          id?: string;
          notes_repo_path?: string;
          qualification?: string | null;
          slug?: string;
          sort_order?: number;
          title?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      mock_scores: {
        Row: {
          board: string;
          created_at: string;
          id: string;
          marks: Json;
          max_marks: Json;
          mock_color: string;
          mock_date: string;
          mock_label: string;
          notes: string | null;
          qual: string;
          subject: string;
          tier: string;
          user_id: string;
        };
        Insert: {
          board: string;
          created_at?: string;
          id?: string;
          marks?: Json;
          max_marks?: Json;
          mock_color?: string;
          mock_date?: string;
          mock_label: string;
          notes?: string | null;
          qual: string;
          subject: string;
          tier: string;
          user_id: string;
        };
        Update: {
          board?: string;
          created_at?: string;
          id?: string;
          marks?: Json;
          max_marks?: Json;
          mock_color?: string;
          mock_date?: string;
          mock_label?: string;
          notes?: string | null;
          qual?: string;
          subject?: string;
          tier?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      note_nodes: {
        Row: {
          content: string;
          created_at: string;
          id: string;
          parent_id: string | null;
          section_id: string;
          sort_order: number;
          source_type: string | null;
          source_url: string | null;
          title: string;
          updated_at: string;
        };
        Insert: {
          content?: string;
          created_at?: string;
          id?: string;
          parent_id?: string | null;
          section_id: string;
          sort_order?: number;
          source_type?: string | null;
          source_url?: string | null;
          title: string;
          updated_at?: string;
        };
        Update: {
          content?: string;
          created_at?: string;
          id?: string;
          parent_id?: string | null;
          section_id?: string;
          sort_order?: number;
          source_type?: string | null;
          source_url?: string | null;
          title?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "note_nodes_parent_id_fkey";
            columns: ["parent_id"];
            isOneToOne: false;
            referencedRelation: "note_nodes";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "note_nodes_section_id_fkey";
            columns: ["section_id"];
            isOneToOne: false;
            referencedRelation: "course_sections";
            referencedColumns: ["id"];
          },
        ];
      };
      page_files: {
        Row: {
          created_at: string;
          id: string;
          is_image: boolean;
          mime: string;
          name: string;
          page_id: string;
          sort: number;
          storage_path: string;
        };
        Insert: {
          created_at?: string;
          id?: string;
          is_image?: boolean;
          mime: string;
          name: string;
          page_id: string;
          sort?: number;
          storage_path: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          is_image?: boolean;
          mime?: string;
          name?: string;
          page_id?: string;
          sort?: number;
          storage_path?: string;
        };
        Relationships: [
          {
            foreignKeyName: "page_files_page_id_fkey";
            columns: ["page_id"];
            isOneToOne: false;
            referencedRelation: "pages";
            referencedColumns: ["id"];
          },
        ];
      };
      page_visits: {
        Row: {
          created_at: string;
          id: string;
          path: string;
          user_id: string | null;
        };
        Insert: {
          created_at?: string;
          id?: string;
          path: string;
          user_id?: string | null;
        };
        Update: {
          created_at?: string;
          id?: string;
          path?: string;
          user_id?: string | null;
        };
        Relationships: [];
      };
      pages: {
        Row: {
          created_at: string;
          created_by: string | null;
          footer_column: string | null;
          id: string;
          placement: string;
          slug: string;
          sort_order: number;
          text: string;
          title: string;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          created_by?: string | null;
          footer_column?: string | null;
          id?: string;
          placement?: string;
          slug: string;
          sort_order?: number;
          text?: string;
          title: string;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          created_by?: string | null;
          footer_column?: string | null;
          id?: string;
          placement?: string;
          slug?: string;
          sort_order?: number;
          text?: string;
          title?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      paper_buttons: {
        Row: {
          created_at: string;
          id: string;
          label: string;
          row_id: string;
          sort_order: number;
          storage_path: string | null;
          url: string | null;
        };
        Insert: {
          created_at?: string;
          id?: string;
          label: string;
          row_id: string;
          sort_order?: number;
          storage_path?: string | null;
          url?: string | null;
        };
        Update: {
          created_at?: string;
          id?: string;
          label?: string;
          row_id?: string;
          sort_order?: number;
          storage_path?: string | null;
          url?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "paper_buttons_row_id_fkey";
            columns: ["row_id"];
            isOneToOne: false;
            referencedRelation: "paper_rows";
            referencedColumns: ["id"];
          },
        ];
      };
      paper_groups: {
        Row: {
          created_at: string;
          id: string;
          section_id: string;
          sort_order: number;
          title: string;
        };
        Insert: {
          created_at?: string;
          id?: string;
          section_id: string;
          sort_order?: number;
          title: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          section_id?: string;
          sort_order?: number;
          title?: string;
        };
        Relationships: [
          {
            foreignKeyName: "paper_groups_section_id_fkey";
            columns: ["section_id"];
            isOneToOne: false;
            referencedRelation: "course_sections";
            referencedColumns: ["id"];
          },
        ];
      };
      paper_rows: {
        Row: {
          created_at: string;
          id: string;
          sort_order: number;
          subgroup_id: string;
          title: string;
        };
        Insert: {
          created_at?: string;
          id?: string;
          sort_order?: number;
          subgroup_id: string;
          title: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          sort_order?: number;
          subgroup_id?: string;
          title?: string;
        };
        Relationships: [
          {
            foreignKeyName: "paper_rows_subgroup_id_fkey";
            columns: ["subgroup_id"];
            isOneToOne: false;
            referencedRelation: "paper_subgroups";
            referencedColumns: ["id"];
          },
        ];
      };
      paper_subgroups: {
        Row: {
          created_at: string;
          group_id: string;
          id: string;
          sort_order: number;
          title: string;
        };
        Insert: {
          created_at?: string;
          group_id: string;
          id?: string;
          sort_order?: number;
          title: string;
        };
        Update: {
          created_at?: string;
          group_id?: string;
          id?: string;
          sort_order?: number;
          title?: string;
        };
        Relationships: [
          {
            foreignKeyName: "paper_subgroups_group_id_fkey";
            columns: ["group_id"];
            isOneToOne: false;
            referencedRelation: "paper_groups";
            referencedColumns: ["id"];
          },
        ];
      };
      pinned_subjects: {
        Row: {
          board: string;
          created_at: string;
          id: string;
          qual: string;
          subject: string;
          tier: string;
          user_id: string;
        };
        Insert: {
          board: string;
          created_at?: string;
          id?: string;
          qual: string;
          subject: string;
          tier: string;
          user_id: string;
        };
        Update: {
          board?: string;
          created_at?: string;
          id?: string;
          qual?: string;
          subject?: string;
          tier?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      profiles: {
        Row: {
          created_at: string;
          display_name: string | null;
          email: string | null;
          id: string;
          suspended_until: string | null;
          terms_accepted_at: string | null;
          terms_version: string | null;
        };
        Insert: {
          created_at?: string;
          display_name?: string | null;
          email?: string | null;
          id: string;
          suspended_until?: string | null;
          terms_accepted_at?: string | null;
          terms_version?: string | null;
        };
        Update: {
          created_at?: string;
          display_name?: string | null;
          email?: string | null;
          id?: string;
          suspended_until?: string | null;
          terms_accepted_at?: string | null;
          terms_version?: string | null;
        };
        Relationships: [];
      };
      user_roles: {
        Row: {
          id: string;
          role: Database["public"]["Enums"]["app_role"];
          user_id: string;
        };
        Insert: {
          id?: string;
          role: Database["public"]["Enums"]["app_role"];
          user_id: string;
        };
        Update: {
          id?: string;
          role?: Database["public"]["Enums"]["app_role"];
          user_id?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"];
          _user_id: string;
        };
        Returns: boolean;
      };
      is_owner: { Args: { _user_id: string }; Returns: boolean };
    };
    Enums: {
      app_role: "admin" | "student";
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    keyof DefaultSchema["Enums"] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    keyof DefaultSchema["CompositeTypes"] | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "student"],
    },
  },
} as const;
