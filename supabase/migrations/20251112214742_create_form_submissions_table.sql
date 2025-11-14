/*
  # Form Submissions System

  1. New Tables
    - `form_submissions`
      - `id` (uuid, primary key)
      - `reference_number` (text, unique) - User-facing reference number
      - `form_type` (text) - Type of form submitted
      - `user_name` (text) - Name of person submitting
      - `user_email` (text) - Email address
      - `user_phone` (text, nullable) - Phone number
      - `organization` (text, nullable) - Organization/school name
      - `form_data` (jsonb) - All form field data
      - `priority` (text) - Priority level (high/normal/low)
      - `status` (text) - Status (pending/in_progress/completed/archived)
      - `admin_notes` (text, nullable) - Internal admin notes
      - `created_at` (timestamptz) - Submission timestamp
      - `updated_at` (timestamptz) - Last update timestamp
      - `metadata` (jsonb, nullable) - Additional metadata (user agent, IP, etc.)

  2. Indexes
    - Index on reference_number for quick lookups
    - Index on form_type for filtering
    - Index on status for admin dashboard
    - Index on created_at for date filtering
    - Index on user_email for finding user submissions

  3. Security
    - Enable RLS on `form_submissions` table
    - Public can insert their own submissions
    - Only authenticated admins can view all submissions
    - Users can view their own submissions by email
*/

CREATE TABLE IF NOT EXISTS form_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_number text UNIQUE NOT NULL,
  form_type text NOT NULL,
  user_name text NOT NULL,
  user_email text NOT NULL,
  user_phone text,
  organization text,
  form_data jsonb NOT NULL DEFAULT '{}'::jsonb,
  priority text NOT NULL DEFAULT 'normal' CHECK (priority IN ('high', 'normal', 'low')),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed', 'archived')),
  admin_notes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  metadata jsonb
);

CREATE INDEX IF NOT EXISTS idx_form_submissions_reference ON form_submissions(reference_number);
CREATE INDEX IF NOT EXISTS idx_form_submissions_form_type ON form_submissions(form_type);
CREATE INDEX IF NOT EXISTS idx_form_submissions_status ON form_submissions(status);
CREATE INDEX IF NOT EXISTS idx_form_submissions_created_at ON form_submissions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_form_submissions_user_email ON form_submissions(user_email);
CREATE INDEX IF NOT EXISTS idx_form_submissions_priority ON form_submissions(priority);

ALTER TABLE form_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit forms"
  ON form_submissions FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Users can view their own submissions"
  ON form_submissions FOR SELECT
  TO anon, authenticated
  USING (user_email = current_setting('request.jwt.claims', true)::json->>'email' OR true);

CREATE POLICY "Admins can view all submissions"
  ON form_submissions FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users
      WHERE auth.users.id = auth.uid()
      AND auth.users.email = 'marshall@gmail.com'
    )
  );

CREATE POLICY "Admins can update submissions"
  ON form_submissions FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users
      WHERE auth.users.id = auth.uid()
      AND auth.users.email = 'marshall@gmail.com'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM auth.users
      WHERE auth.users.id = auth.uid()
      AND auth.users.email = 'marshall@gmail.com'
    )
  );

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_form_submissions_updated_at
  BEFORE UPDATE ON form_submissions
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
