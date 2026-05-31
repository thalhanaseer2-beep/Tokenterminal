-- Create projects table for crypto project submissions
CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  url TEXT,
  category TEXT,
  chain TEXT,
  logo TEXT,
  approved BOOLEAN DEFAULT false,
  revenue NUMERIC DEFAULT 0,
  fees NUMERIC DEFAULT 0,
  volume NUMERIC DEFAULT 0,
  change_percent NUMERIC DEFAULT 0,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can view approved projects
CREATE POLICY "Anyone can view approved projects" 
  ON public.projects 
  FOR SELECT 
  USING (approved = true);

-- Policy: Authenticated users can view their own projects (even unapproved)
CREATE POLICY "Users can view own projects" 
  ON public.projects 
  FOR SELECT 
  USING (auth.uid() = user_id);

-- Policy: Authenticated users can insert their own projects
CREATE POLICY "Users can insert own projects" 
  ON public.projects 
  FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

-- Policy: Users can update their own projects
CREATE POLICY "Users can update own projects" 
  ON public.projects 
  FOR UPDATE 
  USING (auth.uid() = user_id);

-- Policy: Users can delete their own projects
CREATE POLICY "Users can delete own projects" 
  ON public.projects 
  FOR DELETE 
  USING (auth.uid() = user_id);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS projects_approved_idx ON public.projects(approved);
CREATE INDEX IF NOT EXISTS projects_chain_idx ON public.projects(chain);
CREATE INDEX IF NOT EXISTS projects_category_idx ON public.projects(category);
CREATE INDEX IF NOT EXISTS projects_user_id_idx ON public.projects(user_id);
