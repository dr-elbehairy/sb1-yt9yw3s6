/*
  # WAQIB Platform Initial Database Schema
  
  ## Overview
  Complete database schema for WAQIB (Web Accessibility Intelligence Bureau) platform
  with full bilingual support (Arabic/English) and comprehensive WAI scoring system.

  ## 1. New Tables
  
  ### profiles
  - `id` (uuid, primary key, references auth.users)
  - `email` (text, unique)
  - `full_name_en` (text) - User's full name in English
  - `full_name_ar` (text) - User's full name in Arabic
  - `role` (text) - User role: admin, analyst, viewer
  - `organization_id` (uuid, nullable) - Reference to organizations
  - `preferred_language` (text) - User's preferred language: en, ar
  - `avatar_url` (text, nullable)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### organizations
  - `id` (uuid, primary key)
  - `name_en` (text) - Organization name in English
  - `name_ar` (text) - Organization name in Arabic
  - `description_en` (text, nullable)
  - `description_ar` (text, nullable)
  - `website` (text, nullable)
  - `logo_url` (text, nullable)
  - `created_by` (uuid) - Reference to profiles
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### assessments
  - `id` (uuid, primary key)
  - `title_en` (text) - Assessment title in English
  - `title_ar` (text) - Assessment title in Arabic
  - `description_en` (text, nullable)
  - `description_ar` (text, nullable)
  - `target_url` (text) - Website URL being assessed
  - `status` (text) - pending, in_progress, completed, failed
  - `organization_id` (uuid, nullable)
  - `created_by` (uuid) - Reference to profiles
  - `assigned_to` (uuid, nullable) - Reference to profiles
  - `is_demo` (boolean) - Demo mode flag
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)
  - `completed_at` (timestamptz, nullable)

  ### wai_scores
  - `id` (uuid, primary key)
  - `assessment_id` (uuid) - Reference to assessments
  - `perceivable_score` (decimal) - WCAG Perceivable principle score
  - `operable_score` (decimal) - WCAG Operable principle score
  - `understandable_score` (decimal) - WCAG Understandable principle score
  - `robust_score` (decimal) - WCAG Robust principle score
  - `overall_score` (decimal) - Overall WAI score
  - `conformance_level` (text) - A, AA, AAA, or non-compliant
  - `total_issues` (integer) - Total number of issues found
  - `critical_issues` (integer)
  - `serious_issues` (integer)
  - `moderate_issues` (integer)
  - `minor_issues` (integer)
  - `created_at` (timestamptz)

  ### issues
  - `id` (uuid, primary key)
  - `assessment_id` (uuid) - Reference to assessments
  - `wai_score_id` (uuid) - Reference to wai_scores
  - `issue_type` (text) - Type of accessibility issue
  - `severity` (text) - critical, serious, moderate, minor
  - `wcag_criterion` (text) - WCAG success criterion
  - `title_en` (text)
  - `title_ar` (text)
  - `description_en` (text)
  - `description_ar` (text)
  - `element_selector` (text, nullable) - CSS selector of problematic element
  - `page_url` (text) - URL where issue was found
  - `screenshot_url` (text, nullable)
  - `created_at` (timestamptz)

  ### recommendations
  - `id` (uuid, primary key)
  - `issue_id` (uuid) - Reference to issues
  - `priority` (integer) - Priority level 1-5
  - `title_en` (text)
  - `title_ar` (text)
  - `description_en` (text)
  - `description_ar` (text)
  - `implementation_guide_en` (text) - Step-by-step guide in English
  - `implementation_guide_ar` (text) - Step-by-step guide in Arabic
  - `code_example` (text, nullable)
  - `estimated_effort` (text) - low, medium, high
  - `impact` (text) - low, medium, high
  - `resources` (jsonb) - Additional resources and links
  - `created_at` (timestamptz)

  ### activity_logs
  - `id` (uuid, primary key)
  - `user_id` (uuid) - Reference to profiles
  - `action` (text) - Action performed
  - `entity_type` (text) - Type of entity (assessment, organization, etc.)
  - `entity_id` (uuid, nullable)
  - `details` (jsonb) - Additional details
  - `ip_address` (text, nullable)
  - `user_agent` (text, nullable)
  - `created_at` (timestamptz)

  ## 2. Security
  - Enable Row Level Security (RLS) on all tables
  - Restrictive policies by default
  - Separate policies for SELECT, INSERT, UPDATE, DELETE
  - Role-based access control (admin, analyst, viewer)
  - Demo mode isolation

  ## 3. Important Notes
  - All text fields have bilingual support (_en, _ar suffixes)
  - Comprehensive audit trail via activity_logs
  - Demo mode allows public testing without authentication
  - WAI scoring based on WCAG 2.1 standards
  - Automatic timestamps on all tables
*/

-- Enable UUID extension if not already enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =============================================
-- TABLES CREATION
-- =============================================

-- Organizations table
CREATE TABLE IF NOT EXISTS organizations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name_en text NOT NULL,
  name_ar text NOT NULL,
  description_en text,
  description_ar text,
  website text,
  logo_url text,
  created_by uuid NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Profiles table (extends auth.users)
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE NOT NULL,
  full_name_en text NOT NULL,
  full_name_ar text NOT NULL,
  role text NOT NULL DEFAULT 'viewer' CHECK (role IN ('admin', 'analyst', 'viewer')),
  organization_id uuid REFERENCES organizations(id) ON DELETE SET NULL,
  preferred_language text NOT NULL DEFAULT 'en' CHECK (preferred_language IN ('en', 'ar')),
  avatar_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Assessments table
CREATE TABLE IF NOT EXISTS assessments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title_en text NOT NULL,
  title_ar text NOT NULL,
  description_en text,
  description_ar text,
  target_url text NOT NULL,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed', 'failed')),
  organization_id uuid REFERENCES organizations(id) ON DELETE SET NULL,
  created_by uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  assigned_to uuid REFERENCES profiles(id) ON DELETE SET NULL,
  is_demo boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  completed_at timestamptz
);

-- WAI Scores table
CREATE TABLE IF NOT EXISTS wai_scores (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  assessment_id uuid NOT NULL REFERENCES assessments(id) ON DELETE CASCADE,
  perceivable_score decimal(5,2) NOT NULL DEFAULT 0 CHECK (perceivable_score >= 0 AND perceivable_score <= 100),
  operable_score decimal(5,2) NOT NULL DEFAULT 0 CHECK (operable_score >= 0 AND operable_score <= 100),
  understandable_score decimal(5,2) NOT NULL DEFAULT 0 CHECK (understandable_score >= 0 AND understandable_score <= 100),
  robust_score decimal(5,2) NOT NULL DEFAULT 0 CHECK (robust_score >= 0 AND robust_score <= 100),
  overall_score decimal(5,2) NOT NULL DEFAULT 0 CHECK (overall_score >= 0 AND overall_score <= 100),
  conformance_level text NOT NULL DEFAULT 'non-compliant' CHECK (conformance_level IN ('A', 'AA', 'AAA', 'non-compliant')),
  total_issues integer DEFAULT 0,
  critical_issues integer DEFAULT 0,
  serious_issues integer DEFAULT 0,
  moderate_issues integer DEFAULT 0,
  minor_issues integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  UNIQUE(assessment_id)
);

-- Issues table
CREATE TABLE IF NOT EXISTS issues (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  assessment_id uuid NOT NULL REFERENCES assessments(id) ON DELETE CASCADE,
  wai_score_id uuid NOT NULL REFERENCES wai_scores(id) ON DELETE CASCADE,
  issue_type text NOT NULL,
  severity text NOT NULL CHECK (severity IN ('critical', 'serious', 'moderate', 'minor')),
  wcag_criterion text NOT NULL,
  title_en text NOT NULL,
  title_ar text NOT NULL,
  description_en text NOT NULL,
  description_ar text NOT NULL,
  element_selector text,
  page_url text NOT NULL,
  screenshot_url text,
  created_at timestamptz DEFAULT now()
);

-- Recommendations table
CREATE TABLE IF NOT EXISTS recommendations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  issue_id uuid NOT NULL REFERENCES issues(id) ON DELETE CASCADE,
  priority integer NOT NULL DEFAULT 3 CHECK (priority >= 1 AND priority <= 5),
  title_en text NOT NULL,
  title_ar text NOT NULL,
  description_en text NOT NULL,
  description_ar text NOT NULL,
  implementation_guide_en text NOT NULL,
  implementation_guide_ar text NOT NULL,
  code_example text,
  estimated_effort text NOT NULL CHECK (estimated_effort IN ('low', 'medium', 'high')),
  impact text NOT NULL CHECK (impact IN ('low', 'medium', 'high')),
  resources jsonb DEFAULT '[]'::jsonb,
  created_at timestamptz DEFAULT now()
);

-- Activity Logs table
CREATE TABLE IF NOT EXISTS activity_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE SET NULL,
  action text NOT NULL,
  entity_type text NOT NULL,
  entity_id uuid,
  details jsonb DEFAULT '{}'::jsonb,
  ip_address text,
  user_agent text,
  created_at timestamptz DEFAULT now()
);

-- =============================================
-- INDEXES FOR PERFORMANCE
-- =============================================

CREATE INDEX IF NOT EXISTS idx_profiles_email ON profiles(email);
CREATE INDEX IF NOT EXISTS idx_profiles_organization ON profiles(organization_id);
CREATE INDEX IF NOT EXISTS idx_profiles_role ON profiles(role);

CREATE INDEX IF NOT EXISTS idx_assessments_status ON assessments(status);
CREATE INDEX IF NOT EXISTS idx_assessments_created_by ON assessments(created_by);
CREATE INDEX IF NOT EXISTS idx_assessments_organization ON assessments(organization_id);
CREATE INDEX IF NOT EXISTS idx_assessments_is_demo ON assessments(is_demo);

CREATE INDEX IF NOT EXISTS idx_wai_scores_assessment ON wai_scores(assessment_id);

CREATE INDEX IF NOT EXISTS idx_issues_assessment ON issues(assessment_id);
CREATE INDEX IF NOT EXISTS idx_issues_severity ON issues(severity);

CREATE INDEX IF NOT EXISTS idx_recommendations_issue ON recommendations(issue_id);
CREATE INDEX IF NOT EXISTS idx_recommendations_priority ON recommendations(priority);

CREATE INDEX IF NOT EXISTS idx_activity_logs_user ON activity_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_activity_logs_created_at ON activity_logs(created_at);

-- =============================================
-- ROW LEVEL SECURITY (RLS)
-- =============================================

-- Enable RLS on all tables
ALTER TABLE organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE wai_scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE issues ENABLE ROW LEVEL SECURITY;
ALTER TABLE recommendations ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_logs ENABLE ROW LEVEL SECURITY;

-- =============================================
-- PROFILES POLICIES
-- =============================================

-- Users can read their own profile
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

-- Users can update their own profile
CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Admins can view all profiles
CREATE POLICY "Admins can view all profiles"
  ON profiles FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Admins can update all profiles
CREATE POLICY "Admins can update all profiles"
  ON profiles FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- =============================================
-- ORGANIZATIONS POLICIES
-- =============================================

-- Authenticated users can view organizations
CREATE POLICY "Authenticated users can view organizations"
  ON organizations FOR SELECT
  TO authenticated
  USING (true);

-- Admins can insert organizations
CREATE POLICY "Admins can insert organizations"
  ON organizations FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Admins can update organizations
CREATE POLICY "Admins can update organizations"
  ON organizations FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- =============================================
-- ASSESSMENTS POLICIES
-- =============================================

-- Demo assessments are publicly viewable
CREATE POLICY "Anyone can view demo assessments"
  ON assessments FOR SELECT
  TO anon, authenticated
  USING (is_demo = true);

-- Users can view assessments they created
CREATE POLICY "Users can view own assessments"
  ON assessments FOR SELECT
  TO authenticated
  USING (created_by = auth.uid());

-- Users can view assessments assigned to them
CREATE POLICY "Users can view assigned assessments"
  ON assessments FOR SELECT
  TO authenticated
  USING (assigned_to = auth.uid());

-- Users in same organization can view assessments
CREATE POLICY "Organization members can view org assessments"
  ON assessments FOR SELECT
  TO authenticated
  USING (
    organization_id IN (
      SELECT organization_id FROM profiles
      WHERE id = auth.uid() AND organization_id IS NOT NULL
    )
  );

-- Authenticated users can create assessments
CREATE POLICY "Authenticated users can create assessments"
  ON assessments FOR INSERT
  TO authenticated
  WITH CHECK (created_by = auth.uid());

-- Anonymous users can create demo assessments
CREATE POLICY "Anonymous users can create demo assessments"
  ON assessments FOR INSERT
  TO anon
  WITH CHECK (is_demo = true);

-- Users can update their own assessments
CREATE POLICY "Users can update own assessments"
  ON assessments FOR UPDATE
  TO authenticated
  USING (created_by = auth.uid())
  WITH CHECK (created_by = auth.uid());

-- Analysts and admins can update assigned assessments
CREATE POLICY "Analysts can update assigned assessments"
  ON assessments FOR UPDATE
  TO authenticated
  USING (
    assigned_to = auth.uid() OR
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role IN ('admin', 'analyst')
    )
  )
  WITH CHECK (
    assigned_to = auth.uid() OR
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role IN ('admin', 'analyst')
    )
  );

-- =============================================
-- WAI SCORES POLICIES
-- =============================================

-- Public can view demo assessment scores
CREATE POLICY "Anyone can view demo scores"
  ON wai_scores FOR SELECT
  TO anon, authenticated
  USING (
    EXISTS (
      SELECT 1 FROM assessments
      WHERE id = wai_scores.assessment_id AND is_demo = true
    )
  );

-- Users can view scores for their assessments
CREATE POLICY "Users can view own assessment scores"
  ON wai_scores FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM assessments
      WHERE id = wai_scores.assessment_id AND created_by = auth.uid()
    )
  );

-- Analysts and admins can insert scores
CREATE POLICY "Analysts can insert scores"
  ON wai_scores FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role IN ('admin', 'analyst')
    )
  );

-- Analysts and admins can update scores
CREATE POLICY "Analysts can update scores"
  ON wai_scores FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role IN ('admin', 'analyst')
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role IN ('admin', 'analyst')
    )
  );

-- =============================================
-- ISSUES POLICIES
-- =============================================

-- Public can view demo assessment issues
CREATE POLICY "Anyone can view demo issues"
  ON issues FOR SELECT
  TO anon, authenticated
  USING (
    EXISTS (
      SELECT 1 FROM assessments
      WHERE id = issues.assessment_id AND is_demo = true
    )
  );

-- Users can view issues for their assessments
CREATE POLICY "Users can view own assessment issues"
  ON issues FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM assessments
      WHERE id = issues.assessment_id AND created_by = auth.uid()
    )
  );

-- Analysts and admins can insert issues
CREATE POLICY "Analysts can insert issues"
  ON issues FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role IN ('admin', 'analyst')
    )
  );

-- =============================================
-- RECOMMENDATIONS POLICIES
-- =============================================

-- Public can view recommendations for demo issues
CREATE POLICY "Anyone can view demo recommendations"
  ON recommendations FOR SELECT
  TO anon, authenticated
  USING (
    EXISTS (
      SELECT 1 FROM issues
      JOIN assessments ON issues.assessment_id = assessments.id
      WHERE issues.id = recommendations.issue_id AND assessments.is_demo = true
    )
  );

-- Users can view recommendations for their assessment issues
CREATE POLICY "Users can view own recommendations"
  ON recommendations FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM issues
      JOIN assessments ON issues.assessment_id = assessments.id
      WHERE issues.id = recommendations.issue_id AND assessments.created_by = auth.uid()
    )
  );

-- Analysts and admins can insert recommendations
CREATE POLICY "Analysts can insert recommendations"
  ON recommendations FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role IN ('admin', 'analyst')
    )
  );

-- =============================================
-- ACTIVITY LOGS POLICIES
-- =============================================

-- Users can view their own activity logs
CREATE POLICY "Users can view own activity logs"
  ON activity_logs FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

-- Admins can view all activity logs
CREATE POLICY "Admins can view all activity logs"
  ON activity_logs FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Authenticated users can insert activity logs
CREATE POLICY "Authenticated users can insert activity logs"
  ON activity_logs FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

-- =============================================
-- FUNCTIONS AND TRIGGERS
-- =============================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_organizations_updated_at
  BEFORE UPDATE ON organizations
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_assessments_updated_at
  BEFORE UPDATE ON assessments
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Function to create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name_en, full_name_ar, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name_en', 'User'),
    COALESCE(NEW.raw_user_meta_data->>'full_name_ar', 'مستخدم'),
    COALESCE(NEW.raw_user_meta_data->>'role', 'viewer')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for new user signup
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();
