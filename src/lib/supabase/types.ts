export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string;
          school: string;
          degree: string;
          graduation_year: number;
          preferred_location: string;
          phone: string | null;
          has_cv: boolean;
          skills: string[];
          interests: string[];
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name: string;
          school: string;
          degree: string;
          graduation_year: number;
          preferred_location: string;
          phone?: string | null;
          has_cv?: boolean;
          skills?: string[];
          interests?: string[];
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["profiles"]["Insert"]>;
      };
      internship_listings: {
        Row: {
          id: string;
          slug: string;
          company_id: string;
          title: string;
          location: string;
          country: string;
          mode: string;
          compensation: string;
          field: string;
          duration: string;
          deadline: string;
          posted_at: string;
          summary: string;
          description: string;
          requirements: string[];
          preferred_qualifications: string[];
          skills: string[];
          application_url: string;
          target_graduation_years: number[];
          featured: boolean;
          created_at: string;
        };
        Insert: Omit<
          Database["public"]["Tables"]["internship_listings"]["Row"],
          "created_at"
        > & { created_at?: string };
        Update: Partial<
          Database["public"]["Tables"]["internship_listings"]["Insert"]
        >;
      };
      saved_internships: {
        Row: {
          id: string;
          user_id: string;
          internship_id: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          internship_id: string;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["saved_internships"]["Insert"]>;
      };
      tracked_applications: {
        Row: {
          id: string;
          user_id: string;
          internship_id: string | null;
          title: string;
          company: string;
          location: string;
          status: string;
          notes: string;
          applied_at: string | null;
          deadline: string | null;
          follow_up_date: string | null;
          contact_name: string | null;
          contact_email: string | null;
          source: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          internship_id?: string | null;
          title: string;
          company: string;
          location: string;
          status: string;
          notes?: string;
          applied_at?: string | null;
          deadline?: string | null;
          follow_up_date?: string | null;
          contact_name?: string | null;
          contact_email?: string | null;
          source?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<
          Database["public"]["Tables"]["tracked_applications"]["Insert"]
        >;
      };
      cvs: {
        Row: {
          id: string;
          user_id: string;
          template: string;
          title: string;
          content: Json;
          completion_score: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          template: string;
          title: string;
          content: Json;
          completion_score?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["cvs"]["Insert"]>;
      };
      reminders: {
        Row: {
          id: string;
          user_id: string;
          tracked_application_id: string | null;
          label: string;
          reminder_date: string;
          reminder_type: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          tracked_application_id?: string | null;
          label: string;
          reminder_date: string;
          reminder_type: string;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["reminders"]["Insert"]>;
      };
      user_preferences: {
        Row: {
          user_id: string;
          preferred_fields: string[];
          preferred_location: string;
          wants_paid_only: boolean;
          modes: string[];
          created_at: string;
          updated_at: string;
        };
        Insert: {
          user_id: string;
          preferred_fields?: string[];
          preferred_location?: string;
          wants_paid_only?: boolean;
          modes?: string[];
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<
          Database["public"]["Tables"]["user_preferences"]["Insert"]
        >;
      };
    };
  };
}
