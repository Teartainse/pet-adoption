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
      adoption_applications: {
        Row: {
          applicant_address: string | null
          applicant_email: string | null
          applicant_id: string
          applicant_name: string
          applicant_phone: string
          children_ages: string | null
          created_at: string | null
          experience_with_pets: string | null
          has_children: boolean | null
          has_other_pets: boolean | null
          has_yard: boolean | null
          household_members: number | null
          id: string
          living_situation: string | null
          notes: string | null
          other_pets_description: string | null
          pet_id: string
          publisher_id: string
          reason_for_adoption: string
          rejection_reason: string | null
          reviewed_at: string | null
          status: string | null
          updated_at: string | null
          work_schedule: string | null
        }
        Insert: {
          applicant_address?: string | null
          applicant_email?: string | null
          applicant_id: string
          applicant_name: string
          applicant_phone: string
          children_ages?: string | null
          created_at?: string | null
          experience_with_pets?: string | null
          has_children?: boolean | null
          has_other_pets?: boolean | null
          has_yard?: boolean | null
          household_members?: number | null
          id?: string
          living_situation?: string | null
          notes?: string | null
          other_pets_description?: string | null
          pet_id: string
          publisher_id: string
          reason_for_adoption: string
          rejection_reason?: string | null
          reviewed_at?: string | null
          status?: string | null
          updated_at?: string | null
          work_schedule?: string | null
        }
        Update: {
          applicant_address?: string | null
          applicant_email?: string | null
          applicant_id?: string
          applicant_name?: string
          applicant_phone?: string
          children_ages?: string | null
          created_at?: string | null
          experience_with_pets?: string | null
          has_children?: boolean | null
          has_other_pets?: boolean | null
          has_yard?: boolean | null
          household_members?: number | null
          id?: string
          living_situation?: string | null
          notes?: string | null
          other_pets_description?: string | null
          pet_id?: string
          publisher_id?: string
          reason_for_adoption?: string
          rejection_reason?: string | null
          reviewed_at?: string | null
          status?: string | null
          updated_at?: string | null
          work_schedule?: string | null
        }
        Relationships: []
      }
      favorites: {
        Row: {
          created_at: string | null
          id: string
          pet_id: string
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          pet_id: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          pet_id?: string
          user_id?: string
        }
        Relationships: []
      }
      messages: {
        Row: {
          content: string
          created_at: string | null
          id: string
          is_read: boolean | null
          read_at: string | null
          receiver_id: string
          related_application_id: string | null
          related_pet_id: string | null
          sender_id: string | null
          title: string
          type: string | null
        }
        Insert: {
          content: string
          created_at?: string | null
          id?: string
          is_read?: boolean | null
          read_at?: string | null
          receiver_id: string
          related_application_id?: string | null
          related_pet_id?: string | null
          sender_id?: string | null
          title: string
          type?: string | null
        }
        Update: {
          content?: string
          created_at?: string | null
          id?: string
          is_read?: boolean | null
          read_at?: string | null
          receiver_id?: string
          related_application_id?: string | null
          related_pet_id?: string | null
          sender_id?: string | null
          title?: string
          type?: string | null
        }
        Relationships: []
      }
      pets: {
        Row: {
          adoption_fee: number | null
          adoption_requirements: string | null
          age_months: number | null
          age_years: number | null
          breed: string | null
          city: string | null
          color: string | null
          cover_image: string | null
          created_at: string | null
          description: string | null
          district: string | null
          gender: string | null
          health_status: string | null
          id: string
          images: string[] | null
          is_neutered: boolean | null
          is_vaccinated: boolean | null
          name: string
          personality: string[] | null
          publisher_id: string
          size: string | null
          species: string
          status: string | null
          updated_at: string | null
          view_count: number | null
          weight: number | null
        }
        Insert: {
          adoption_fee?: number | null
          adoption_requirements?: string | null
          age_months?: number | null
          age_years?: number | null
          breed?: string | null
          city?: string | null
          color?: string | null
          cover_image?: string | null
          created_at?: string | null
          description?: string | null
          district?: string | null
          gender?: string | null
          health_status?: string | null
          id?: string
          images?: string[] | null
          is_neutered?: boolean | null
          is_vaccinated?: boolean | null
          name: string
          personality?: string[] | null
          publisher_id: string
          size?: string | null
          species: string
          status?: string | null
          updated_at?: string | null
          view_count?: number | null
          weight?: number | null
        }
        Update: {
          adoption_fee?: number | null
          adoption_requirements?: string | null
          age_months?: number | null
          age_years?: number | null
          breed?: string | null
          city?: string | null
          color?: string | null
          cover_image?: string | null
          created_at?: string | null
          description?: string | null
          district?: string | null
          gender?: string | null
          health_status?: string | null
          id?: string
          images?: string[] | null
          is_neutered?: boolean | null
          is_vaccinated?: boolean | null
          name?: string
          personality?: string[] | null
          publisher_id?: string
          size?: string | null
          species?: string
          status?: string | null
          updated_at?: string | null
          view_count?: number | null
          weight?: number | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          address: string | null
          avatar_url: string | null
          bio: string | null
          city: string | null
          created_at: string | null
          email: string | null
          full_name: string | null
          id: string
          is_verified: boolean | null
          phone: string | null
          role: string | null
          updated_at: string | null
        }
        Insert: {
          address?: string | null
          avatar_url?: string | null
          bio?: string | null
          city?: string | null
          created_at?: string | null
          email?: string | null
          full_name?: string | null
          id: string
          is_verified?: boolean | null
          phone?: string | null
          role?: string | null
          updated_at?: string | null
        }
        Update: {
          address?: string | null
          avatar_url?: string | null
          bio?: string | null
          city?: string | null
          created_at?: string | null
          email?: string | null
          full_name?: string | null
          id?: string
          is_verified?: boolean | null
          phone?: string | null
          role?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      success_stories: {
        Row: {
          adopter_id: string | null
          content: string
          created_at: string | null
          id: string
          images: string[] | null
          is_featured: boolean | null
          is_published: boolean | null
          pet_id: string | null
          pet_name: string | null
          pet_species: string | null
          title: string
          updated_at: string | null
        }
        Insert: {
          adopter_id?: string | null
          content: string
          created_at?: string | null
          id?: string
          images?: string[] | null
          is_featured?: boolean | null
          is_published?: boolean | null
          pet_id?: string | null
          pet_name?: string | null
          pet_species?: string | null
          title: string
          updated_at?: string | null
        }
        Update: {
          adopter_id?: string | null
          content?: string
          created_at?: string | null
          id?: string
          images?: string[] | null
          is_featured?: boolean | null
          is_published?: boolean | null
          pet_id?: string | null
          pet_name?: string | null
          pet_species?: string | null
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

export type Tables<
  TableName extends keyof Database["public"]["Tables"]
> = Database["public"]["Tables"][TableName]["Row"]

export type TablesInsert<
  TableName extends keyof Database["public"]["Tables"]
> = Database["public"]["Tables"][TableName]["Insert"]

export type TablesUpdate<
  TableName extends keyof Database["public"]["Tables"]
> = Database["public"]["Tables"][TableName]["Update"]

// 简化的类型别名
export type Profile = Tables<"profiles">
export type Pet = Tables<"pets">
export type AdoptionApplication = Tables<"adoption_applications">
export type Favorite = Tables<"favorites">
export type Message = Tables<"messages">
export type SuccessStory = Tables<"success_stories">
