export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type UserRole = 'admin' | 'client';
export type ClientStatus = 'lead' | 'active' | 'paused' | 'completed' | 'archived';
export type ClientMemberRole = 'owner' | 'member';
export type ProjectStatus =
  | 'onboarding'
  | 'discovery'
  | 'design'
  | 'development'
  | 'client_review'
  | 'revisions'
  | 'qa'
  | 'ready_to_launch'
  | 'launched'
  | 'completed'
  | 'paused'
  | 'cancelled';
export type MilestoneStatus = 'pending' | 'in_progress' | 'completed' | 'blocked';
export type MessageType = 'text' | 'system' | 'status_update' | 'file';
export type FileCategory =
  | 'logo'
  | 'brand_asset'
  | 'content'
  | 'reference'
  | 'image'
  | 'document'
  | 'contract'
  | 'deliverable'
  | 'other';
export type VoiceRecordingType = 'project_brief' | 'feedback' | 'revision' | 'general';
export type TranscriptionStatus = 'none' | 'pending' | 'processing' | 'completed' | 'failed';
export type RevisionStatus = 'submitted' | 'reviewing' | 'in_progress' | 'completed' | 'rejected';
export type RevisionPriority = 'low' | 'normal' | 'high' | 'urgent';
export type PaymentStatus =
  | 'pending'
  | 'processing'
  | 'paid'
  | 'failed'
  | 'refunded'
  | 'partially_refunded'
  | 'cancelled';
export type PaymentType = 'deposit' | 'milestone' | 'final' | 'care_plan' | 'other';
export type NotificationType =
  | 'message'
  | 'project_update'
  | 'milestone'
  | 'revision'
  | 'file'
  | 'payment'
  | 'launch'
  | 'general';
export type ApprovalType = 'design' | 'content' | 'staging' | 'launch' | 'other';
export type ApprovalStatus = 'pending' | 'approved' | 'changes_requested';
export type CarePlanStatus = 'trial' | 'active' | 'past_due' | 'cancelled' | 'expired';

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          email: string;
          avatar_url: string | null;
          role: UserRole;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name?: string | null;
          email: string;
          avatar_url?: string | null;
          role?: UserRole;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          full_name?: string | null;
          email?: string;
          avatar_url?: string | null;
          role?: UserRole;
          created_at?: string;
          updated_at?: string;
        };
      };
      clients: {
        Row: {
          id: string;
          company_name: string;
          display_name: string;
          email: string | null;
          phone: string | null;
          website: string | null;
          country: string | null;
          timezone: string | null;
          billing_email: string | null;
          stripe_customer_id: string | null;
          status: ClientStatus;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          company_name: string;
          display_name: string;
          email?: string | null;
          phone?: string | null;
          website?: string | null;
          country?: string | null;
          timezone?: string | null;
          billing_email?: string | null;
          stripe_customer_id?: string | null;
          status?: ClientStatus;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          company_name?: string;
          display_name?: string;
          email?: string | null;
          phone?: string | null;
          website?: string | null;
          country?: string | null;
          timezone?: string | null;
          billing_email?: string | null;
          stripe_customer_id?: string | null;
          status?: ClientStatus;
          created_at?: string;
          updated_at?: string;
        };
      };
      client_members: {
        Row: {
          id: string;
          client_id: string;
          user_id: string;
          role: ClientMemberRole;
          created_at: string;
        };
        Insert: {
          id?: string;
          client_id: string;
          user_id: string;
          role?: ClientMemberRole;
          created_at?: string;
        };
        Update: {
          id?: string;
          client_id?: string;
          user_id?: string;
          role?: ClientMemberRole;
          created_at?: string;
        };
      };
      projects: {
        Row: {
          id: string;
          client_id: string;
          project_name: string;
          project_slug: string;
          project_type: string;
          package_name: string;
          status: ProjectStatus;
          progress: number;
          currency: string;
          total_price: number;
          amount_paid: number;
          start_date: string | null;
          target_launch_date: string | null;
          completed_at: string | null;
          description: string | null;
          staging_url: string | null;
          production_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          client_id: string;
          project_name: string;
          project_slug: string;
          project_type?: string;
          package_name?: string;
          status?: ProjectStatus;
          progress?: number;
          currency?: string;
          total_price?: number;
          amount_paid?: number;
          start_date?: string | null;
          target_launch_date?: string | null;
          completed_at?: string | null;
          description?: string | null;
          staging_url?: string | null;
          production_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          client_id?: string;
          project_name?: string;
          project_slug?: string;
          project_type?: string;
          package_name?: string;
          status?: ProjectStatus;
          progress?: number;
          currency?: string;
          total_price?: number;
          amount_paid?: number;
          start_date?: string | null;
          target_launch_date?: string | null;
          completed_at?: string | null;
          description?: string | null;
          staging_url?: string | null;
          production_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      project_milestones: {
        Row: {
          id: string;
          project_id: string;
          title: string;
          description: string | null;
          status: MilestoneStatus;
          sort_order: number;
          due_date: string | null;
          completed_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          project_id: string;
          title: string;
          description?: string | null;
          status?: MilestoneStatus;
          sort_order?: number;
          due_date?: string | null;
          completed_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          project_id?: string;
          title?: string;
          description?: string | null;
          status?: MilestoneStatus;
          sort_order?: number;
          due_date?: string | null;
          completed_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      messages: {
        Row: {
          id: string;
          project_id: string;
          sender_id: string;
          body: string;
          message_type: MessageType;
          edited_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          project_id: string;
          sender_id: string;
          body: string;
          message_type?: MessageType;
          edited_at?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          project_id?: string;
          sender_id?: string;
          body?: string;
          message_type?: MessageType;
          edited_at?: string | null;
          created_at?: string;
        };
      };
      files: {
        Row: {
          id: string;
          project_id: string;
          uploaded_by: string;
          original_filename: string;
          storage_path: string;
          mime_type: string;
          file_size: number;
          category: FileCategory;
          description: string | null;
          is_deliverable: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          project_id: string;
          uploaded_by: string;
          original_filename: string;
          storage_path: string;
          mime_type: string;
          file_size: number;
          category?: FileCategory;
          description?: string | null;
          is_deliverable?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          project_id?: string;
          uploaded_by?: string;
          original_filename?: string;
          storage_path?: string;
          mime_type?: string;
          file_size?: number;
          category?: FileCategory;
          description?: string | null;
          is_deliverable?: boolean;
          created_at?: string;
        };
      };
      voice_recordings: {
        Row: {
          id: string;
          project_id: string;
          uploaded_by: string;
          storage_path: string;
          original_filename: string;
          duration_seconds: number;
          mime_type: string;
          file_size: number;
          recording_type: VoiceRecordingType;
          transcript: string | null;
          transcription_status: TranscriptionStatus;
          created_at: string;
        };
        Insert: {
          id?: string;
          project_id: string;
          uploaded_by: string;
          storage_path: string;
          original_filename: string;
          duration_seconds: number;
          mime_type?: string;
          file_size?: number;
          recording_type?: VoiceRecordingType;
          transcript?: string | null;
          transcription_status?: TranscriptionStatus;
          created_at?: string;
        };
        Update: {
          id?: string;
          project_id?: string;
          uploaded_by?: string;
          storage_path?: string;
          original_filename?: string;
          duration_seconds?: number;
          mime_type?: string;
          file_size?: number;
          recording_type?: VoiceRecordingType;
          transcript?: string | null;
          transcription_status?: TranscriptionStatus;
          created_at?: string;
        };
      };
      revisions: {
        Row: {
          id: string;
          project_id: string;
          submitted_by: string;
          title: string;
          description: string;
          status: RevisionStatus;
          priority: RevisionPriority;
          round_number: number;
          created_at: string;
          updated_at: string;
          resolved_at: string | null;
        };
        Insert: {
          id?: string;
          project_id: string;
          submitted_by: string;
          title: string;
          description: string;
          status?: RevisionStatus;
          priority?: RevisionPriority;
          round_number?: number;
          created_at?: string;
          updated_at?: string;
          resolved_at?: string | null;
        };
        Update: {
          id?: string;
          project_id?: string;
          submitted_by?: string;
          title?: string;
          description?: string;
          status?: RevisionStatus;
          priority?: RevisionPriority;
          round_number?: number;
          created_at?: string;
          updated_at?: string;
          resolved_at?: string | null;
        };
      };
      payments: {
        Row: {
          id: string;
          project_id: string;
          client_id: string;
          stripe_customer_id: string | null;
          stripe_checkout_session_id: string | null;
          stripe_payment_intent_id: string | null;
          stripe_invoice_id: string | null;
          amount: number;
          currency: string;
          status: PaymentStatus;
          payment_type: PaymentType;
          paid_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          project_id: string;
          client_id: string;
          stripe_customer_id?: string | null;
          stripe_checkout_session_id?: string | null;
          stripe_payment_intent_id?: string | null;
          stripe_invoice_id?: string | null;
          amount: number;
          currency?: string;
          status?: PaymentStatus;
          payment_type?: PaymentType;
          paid_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          project_id?: string;
          client_id?: string;
          stripe_customer_id?: string | null;
          stripe_checkout_session_id?: string | null;
          stripe_payment_intent_id?: string | null;
          stripe_invoice_id?: string | null;
          amount?: number;
          currency?: string;
          status?: PaymentStatus;
          payment_type?: PaymentType;
          paid_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      notifications: {
        Row: {
          id: string;
          user_id: string;
          project_id: string;
          type: NotificationType;
          title: string;
          body: string;
          action_url: string | null;
          read_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          project_id: string;
          type: NotificationType;
          title: string;
          body: string;
          action_url?: string | null;
          read_at?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          project_id?: string;
          type?: NotificationType;
          title?: string;
          body?: string;
          action_url?: string | null;
          read_at?: string | null;
          created_at?: string;
        };
      };
      project_activity: {
        Row: {
          id: string;
          project_id: string;
          actor_id: string | null;
          activity_type: string;
          title: string;
          description: string | null;
          metadata: Json | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          project_id: string;
          actor_id?: string | null;
          activity_type: string;
          title: string;
          description?: string | null;
          metadata?: Json | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          project_id?: string;
          actor_id?: string | null;
          activity_type?: string;
          title?: string;
          description?: string | null;
          metadata?: Json | null;
          created_at?: string;
        };
      };
      project_briefs: {
        Row: {
          id: string;
          project_id: string;
          business_name: string;
          business_description: string | null;
          target_audience: string | null;
          primary_goal: string | null;
          preferred_style: string | null;
          preferred_colors: string | null;
          competitors: string | null;
          reference_websites: string | null;
          required_pages: Json | null;
          additional_notes: string | null;
          submitted_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          project_id: string;
          business_name: string;
          business_description?: string | null;
          target_audience?: string | null;
          primary_goal?: string | null;
          preferred_style?: string | null;
          preferred_colors?: string | null;
          competitors?: string | null;
          reference_websites?: string | null;
          required_pages?: Json | null;
          additional_notes?: string | null;
          submitted_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          project_id?: string;
          business_name?: string;
          business_description?: string | null;
          target_audience?: string | null;
          primary_goal?: string | null;
          preferred_style?: string | null;
          preferred_colors?: string | null;
          competitors?: string | null;
          reference_websites?: string | null;
          required_pages?: Json | null;
          additional_notes?: string | null;
          submitted_at?: string;
          updated_at?: string;
        };
      };
      approvals: {
        Row: {
          id: string;
          project_id: string;
          approval_type: ApprovalType;
          title: string;
          description: string | null;
          status: ApprovalStatus;
          requested_by: string | null;
          approved_by: string | null;
          requested_at: string;
          responded_at: string | null;
        };
        Insert: {
          id?: string;
          project_id: string;
          approval_type: ApprovalType;
          title: string;
          description?: string | null;
          status?: ApprovalStatus;
          requested_by?: string | null;
          approved_by?: string | null;
          requested_at?: string;
          responded_at?: string | null;
        };
        Update: {
          id?: string;
          project_id?: string;
          approval_type?: ApprovalType;
          title?: string;
          description?: string | null;
          status?: ApprovalStatus;
          requested_by?: string | null;
          approved_by?: string | null;
          requested_at?: string;
          responded_at?: string | null;
        };
      };
      care_plans: {
        Row: {
          id: string;
          client_id: string;
          project_id: string | null;
          plan_name: string;
          status: CarePlanStatus;
          monthly_price: number;
          currency: string;
          stripe_subscription_id: string | null;
          started_at: string | null;
          renews_at: string | null;
          cancelled_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          client_id: string;
          project_id?: string | null;
          plan_name: string;
          status?: CarePlanStatus;
          monthly_price: number;
          currency?: string;
          stripe_subscription_id?: string | null;
          started_at?: string | null;
          renews_at?: string | null;
          cancelled_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          client_id?: string;
          project_id?: string | null;
          plan_name?: string;
          status?: CarePlanStatus;
          monthly_price?: number;
          currency?: string;
          stripe_subscription_id?: string | null;
          started_at?: string | null;
          renews_at?: string | null;
          cancelled_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      is_admin: {
        Args: Record<PropertyKey, never>;
        Returns: boolean;
      };
      user_has_client_access: {
        Args: { target_client_id: string };
        Returns: boolean;
      };
      user_has_project_access: {
        Args: { target_project_id: string };
        Returns: boolean;
      };
    };
    Enums: {
      user_role: UserRole;
      client_status: ClientStatus;
      client_member_role: ClientMemberRole;
      project_status: ProjectStatus;
      milestone_status: MilestoneStatus;
      message_type: MessageType;
      file_category: FileCategory;
      voice_recording_type: VoiceRecordingType;
      transcription_status: TranscriptionStatus;
      revision_status: RevisionStatus;
      revision_priority: RevisionPriority;
      payment_status: PaymentStatus;
      payment_type: PaymentType;
      notification_type: NotificationType;
      approval_type: ApprovalType;
      approval_status: ApprovalStatus;
      care_plan_status: CarePlanStatus;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
}
