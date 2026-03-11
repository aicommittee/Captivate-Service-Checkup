export type UserRole = "admin" | "manager" | "technician";
export type TuneupStatus = "draft" | "completed";
export type CheckStatus = "yes" | "no" | "na";
export type SystemStatus = "pass" | "caution" | "fail";
export type PriorityLevel = "urgent" | "30-days" | "90-days";
export type PhotoType = "before" | "after" | "general";

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string;
          email: string;
          role: UserRole;
          avatar_url: string | null;
          active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name: string;
          email: string;
          role?: UserRole;
          avatar_url?: string | null;
          active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          full_name?: string;
          email?: string;
          role?: UserRole;
          avatar_url?: string | null;
          active?: boolean;
          updated_at?: string;
        };
      };
      tuneups: {
        Row: {
          id: string;
          display_id: string;
          project_name: string;
          site_address: string;
          site_city: string;
          site_state: string;
          site_zip: string;
          tuneup_date: string;
          previous_tuneup_date: string | null;
          work_order: string | null;
          status: TuneupStatus;
          tech_notes: string;
          technician_id: string;
          created_by: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          display_id?: string;
          project_name: string;
          site_address: string;
          site_city: string;
          site_state: string;
          site_zip: string;
          tuneup_date?: string;
          previous_tuneup_date?: string | null;
          work_order?: string | null;
          status?: TuneupStatus;
          tech_notes?: string;
          technician_id: string;
          created_by: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          project_name?: string;
          site_address?: string;
          site_city?: string;
          site_state?: string;
          site_zip?: string;
          tuneup_date?: string;
          previous_tuneup_date?: string | null;
          work_order?: string | null;
          status?: TuneupStatus;
          tech_notes?: string;
          technician_id?: string;
          updated_at?: string;
        };
      };
      checklist_sections: {
        Row: {
          id: string;
          tuneup_id: string;
          section_key: string;
          title: string;
          icon: string;
          sort_order: number;
          updates_performed: string;
          notes: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          tuneup_id: string;
          section_key: string;
          title: string;
          icon: string;
          sort_order?: number;
          updates_performed?: string;
          notes?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          section_key?: string;
          title?: string;
          icon?: string;
          sort_order?: number;
          updates_performed?: string;
          notes?: string;
          updated_at?: string;
        };
      };
      checklist_items: {
        Row: {
          id: string;
          section_id: string;
          item_key: string;
          label: string;
          status: CheckStatus;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          section_id: string;
          item_key: string;
          label: string;
          status?: CheckStatus;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          item_key?: string;
          label?: string;
          status?: CheckStatus;
          sort_order?: number;
          updated_at?: string;
        };
      };
      ap_locations: {
        Row: {
          id: string;
          section_id: string;
          location: string;
          speed: string;
          notes: string;
          sort_order: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          section_id: string;
          location?: string;
          speed?: string;
          notes?: string;
          sort_order?: number;
          created_at?: string;
        };
        Update: {
          location?: string;
          speed?: string;
          notes?: string;
          sort_order?: number;
        };
      };
      findings: {
        Row: {
          id: string;
          tuneup_id: string;
          system: string;
          finding: string;
          recommendation: string;
          status: SystemStatus;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          tuneup_id: string;
          system: string;
          finding: string;
          recommendation: string;
          status: SystemStatus;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          system?: string;
          finding?: string;
          recommendation?: string;
          status?: SystemStatus;
          sort_order?: number;
          updated_at?: string;
        };
      };
      service_estimates: {
        Row: {
          id: string;
          tuneup_id: string;
          description: string;
          status: SystemStatus;
          cost: number;
          priority: PriorityLevel;
          approved: boolean;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          tuneup_id: string;
          description: string;
          status: SystemStatus;
          cost?: number;
          priority?: PriorityLevel;
          approved?: boolean;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          description?: string;
          status?: SystemStatus;
          cost?: number;
          priority?: PriorityLevel;
          approved?: boolean;
          sort_order?: number;
          updated_at?: string;
        };
      };
      photos: {
        Row: {
          id: string;
          tuneup_id: string;
          checklist_item_id: string | null;
          finding_id: string | null;
          storage_path: string;
          file_name: string;
          caption: string;
          photo_type: PhotoType;
          uploaded_by: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          tuneup_id: string;
          checklist_item_id?: string | null;
          finding_id?: string | null;
          storage_path: string;
          file_name: string;
          caption?: string;
          photo_type?: PhotoType;
          uploaded_by: string;
          created_at?: string;
        };
        Update: {
          checklist_item_id?: string | null;
          finding_id?: string | null;
          caption?: string;
          photo_type?: PhotoType;
        };
      };
    };
    Enums: {
      user_role: UserRole;
      tuneup_status: TuneupStatus;
      check_status: CheckStatus;
      system_status: SystemStatus;
      priority_level: PriorityLevel;
    };
  };
};
