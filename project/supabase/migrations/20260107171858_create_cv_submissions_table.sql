/*
  # Create CV submissions table

  ## Overview
  This migration creates a table to store CV (resume) submissions from job seekers.

  ## New Tables
  
  ### `cv_submissions`
  Stores CV/resume submissions from job seekers
  - `id` (uuid, primary key) - Unique identifier for each submission
  - `full_name` (text) - Full name of the job seeker
  - `email` (text) - Contact email address
  - `phone` (text, optional) - Contact phone number
  - `position` (text, optional) - Desired position or job category
  - `cv_url` (text) - URL/path to the uploaded CV file
  - `created_at` (timestamptz) - Timestamp when submission was created
  
  ## Security
  - Enable RLS on `cv_submissions` table
  - Allow anyone to insert CV submissions (public form submissions)
  - Only authenticated admin users can view submissions (if needed in future)
*/

CREATE TABLE IF NOT EXISTS cv_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  phone text,
  position text,
  cv_url text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE cv_submissions ENABLE ROW LEVEL SECURITY;

-- Allow anyone to submit CVs (public form)
CREATE POLICY "Anyone can submit CVs"
  ON cv_submissions
  FOR INSERT
  TO anon
  WITH CHECK (true);