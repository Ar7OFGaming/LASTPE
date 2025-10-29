-- Fix profiles table schema
-- Add missing columns to profiles table

-- Add email column to profiles table
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS email VARCHAR(255);

-- Add company_id column to profiles table  
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS company_id UUID REFERENCES companies(id) ON DELETE CASCADE;

-- Add employee_name column to profiles table
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS employee_name VARCHAR(255);

-- Add employee_email column to profiles table
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS employee_email VARCHAR(255);

-- Add gmail column to profiles table (for backward compatibility)
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS gmail VARCHAR(255);

-- Create index on email column
CREATE INDEX IF NOT EXISTS idx_profiles_email ON profiles(email);

-- Create index on employee_email column
CREATE INDEX IF NOT EXISTS idx_profiles_employee_email ON profiles(employee_email);

-- Create index on gmail column
CREATE INDEX IF NOT EXISTS idx_profiles_gmail ON profiles(gmail);

-- Create index on company_id column
CREATE INDEX IF NOT EXISTS idx_profiles_company_id ON profiles(company_id);
