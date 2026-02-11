export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name_en: string
          full_name_ar: string
          role: 'admin' | 'analyst' | 'viewer'
          organization_id: string | null
          preferred_language: 'en' | 'ar'
          avatar_url: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name_en: string
          full_name_ar: string
          role?: 'admin' | 'analyst' | 'viewer'
          organization_id?: string | null
          preferred_language?: 'en' | 'ar'
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name_en?: string
          full_name_ar?: string
          role?: 'admin' | 'analyst' | 'viewer'
          organization_id?: string | null
          preferred_language?: 'en' | 'ar'
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      organizations: {
        Row: {
          id: string
          name_en: string
          name_ar: string
          description_en: string | null
          description_ar: string | null
          website: string | null
          logo_url: string | null
          created_by: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name_en: string
          name_ar: string
          description_en?: string | null
          description_ar?: string | null
          website?: string | null
          logo_url?: string | null
          created_by: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name_en?: string
          name_ar?: string
          description_en?: string | null
          description_ar?: string | null
          website?: string | null
          logo_url?: string | null
          created_by?: string
          created_at?: string
          updated_at?: string
        }
      }
      assessments: {
        Row: {
          id: string
          title_en: string
          title_ar: string
          description_en: string | null
          description_ar: string | null
          target_url: string
          status: 'pending' | 'in_progress' | 'completed' | 'failed'
          organization_id: string | null
          created_by: string
          assigned_to: string | null
          is_demo: boolean
          created_at: string
          updated_at: string
          completed_at: string | null
        }
        Insert: {
          id?: string
          title_en: string
          title_ar: string
          description_en?: string | null
          description_ar?: string | null
          target_url: string
          status?: 'pending' | 'in_progress' | 'completed' | 'failed'
          organization_id?: string | null
          created_by: string
          assigned_to?: string | null
          is_demo?: boolean
          created_at?: string
          updated_at?: string
          completed_at?: string | null
        }
        Update: {
          id?: string
          title_en?: string
          title_ar?: string
          description_en?: string | null
          description_ar?: string | null
          target_url?: string
          status?: 'pending' | 'in_progress' | 'completed' | 'failed'
          organization_id?: string | null
          created_by?: string
          assigned_to?: string | null
          is_demo?: boolean
          created_at?: string
          updated_at?: string
          completed_at?: string | null
        }
      }
      wai_scores: {
        Row: {
          id: string
          assessment_id: string
          perceivable_score: number
          operable_score: number
          understandable_score: number
          robust_score: number
          overall_score: number
          conformance_level: 'A' | 'AA' | 'AAA' | 'non-compliant'
          total_issues: number
          critical_issues: number
          serious_issues: number
          moderate_issues: number
          minor_issues: number
          created_at: string
        }
        Insert: {
          id?: string
          assessment_id: string
          perceivable_score?: number
          operable_score?: number
          understandable_score?: number
          robust_score?: number
          overall_score?: number
          conformance_level?: 'A' | 'AA' | 'AAA' | 'non-compliant'
          total_issues?: number
          critical_issues?: number
          serious_issues?: number
          moderate_issues?: number
          minor_issues?: number
          created_at?: string
        }
        Update: {
          id?: string
          assessment_id?: string
          perceivable_score?: number
          operable_score?: number
          understandable_score?: number
          robust_score?: number
          overall_score?: number
          conformance_level?: 'A' | 'AA' | 'AAA' | 'non-compliant'
          total_issues?: number
          critical_issues?: number
          serious_issues?: number
          moderate_issues?: number
          minor_issues?: number
          created_at?: string
        }
      }
      issues: {
        Row: {
          id: string
          assessment_id: string
          wai_score_id: string
          issue_type: string
          severity: 'critical' | 'serious' | 'moderate' | 'minor'
          wcag_criterion: string
          title_en: string
          title_ar: string
          description_en: string
          description_ar: string
          element_selector: string | null
          page_url: string
          screenshot_url: string | null
          created_at: string
        }
        Insert: {
          id?: string
          assessment_id: string
          wai_score_id: string
          issue_type: string
          severity: 'critical' | 'serious' | 'moderate' | 'minor'
          wcag_criterion: string
          title_en: string
          title_ar: string
          description_en: string
          description_ar: string
          element_selector?: string | null
          page_url: string
          screenshot_url?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          assessment_id?: string
          wai_score_id?: string
          issue_type?: string
          severity?: 'critical' | 'serious' | 'moderate' | 'minor'
          wcag_criterion?: string
          title_en?: string
          title_ar?: string
          description_en?: string
          description_ar?: string
          element_selector?: string | null
          page_url?: string
          screenshot_url?: string | null
          created_at?: string
        }
      }
      recommendations: {
        Row: {
          id: string
          issue_id: string
          priority: number
          title_en: string
          title_ar: string
          description_en: string
          description_ar: string
          implementation_guide_en: string
          implementation_guide_ar: string
          code_example: string | null
          estimated_effort: 'low' | 'medium' | 'high'
          impact: 'low' | 'medium' | 'high'
          resources: Json
          created_at: string
        }
        Insert: {
          id?: string
          issue_id: string
          priority?: number
          title_en: string
          title_ar: string
          description_en: string
          description_ar: string
          implementation_guide_en: string
          implementation_guide_ar: string
          code_example?: string | null
          estimated_effort: 'low' | 'medium' | 'high'
          impact: 'low' | 'medium' | 'high'
          resources?: Json
          created_at?: string
        }
        Update: {
          id?: string
          issue_id?: string
          priority?: number
          title_en?: string
          title_ar?: string
          description_en?: string
          description_ar?: string
          implementation_guide_en?: string
          implementation_guide_ar?: string
          code_example?: string | null
          estimated_effort?: 'low' | 'medium' | 'high'
          impact?: 'low' | 'medium' | 'high'
          resources?: Json
          created_at?: string
        }
      }
      activity_logs: {
        Row: {
          id: string
          user_id: string | null
          action: string
          entity_type: string
          entity_id: string | null
          details: Json
          ip_address: string | null
          user_agent: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id?: string | null
          action: string
          entity_type: string
          entity_id?: string | null
          details?: Json
          ip_address?: string | null
          user_agent?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string | null
          action?: string
          entity_type?: string
          entity_id?: string | null
          details?: Json
          ip_address?: string | null
          user_agent?: string | null
          created_at?: string
        }
      }
    }
  }
}
