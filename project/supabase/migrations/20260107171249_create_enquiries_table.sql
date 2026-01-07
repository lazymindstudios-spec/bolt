/*
  # Create enquiries table

  ## Overview
  This migration creates a table to store contact form enquiries from potential clients.

  ## New Tables
  
  ### `enquiries`
  Stores contact form submissions from the website
  - `id` (uuid, primary key) - Unique identifier for each enquiry
  - `name` (text) - Full name of the person submitting the enquiry
  - `email` (text) - Contact email address
  - `phone` (text, optional) - Contact phone number
  - `company` (text, optional) - Company name
  - `message` (text) - Enquiry message content
  - `created_at` (timestamptz) - Timestamp when enquiry was submitted
  
  ## Security
  - Enable RLS on `enquiries` table
  - Allow anyone to insert enquiries (public form submissions)
  - Only authenticated admin users can view enquiries (if needed in future)
*/

CREATE TABLE IF NOT EXISTS enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  company text,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;

-- Allow anyone to submit enquiries (public form)
CREATE POLICY "Anyone can submit enquiries"
  ON enquiries
  FOR INSERT
  TO anon
  WITH CHECK (true);