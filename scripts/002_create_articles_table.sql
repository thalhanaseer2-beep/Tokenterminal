-- Create articles table for the blog/research section
CREATE TABLE IF NOT EXISTS articles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Research',
  image_url TEXT,
  author_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  author_name TEXT NOT NULL DEFAULT 'Anonymous',
  reading_time INTEGER NOT NULL DEFAULT 5,
  published BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE articles ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can read published articles (PUBLIC)
CREATE POLICY "articles_select_published" ON articles 
  FOR SELECT 
  USING (published = true);

-- Policy: Authors can view their own articles (including unpublished)
CREATE POLICY "articles_select_own" ON articles 
  FOR SELECT 
  USING (auth.uid() = author_id);

-- Policy: Authenticated users can insert their own articles
CREATE POLICY "articles_insert_own" ON articles 
  FOR INSERT 
  WITH CHECK (auth.uid() = author_id);

-- Policy: Authors can update their own articles
CREATE POLICY "articles_update_own" ON articles 
  FOR UPDATE 
  USING (auth.uid() = author_id);

-- Policy: Authors can delete their own articles
CREATE POLICY "articles_delete_own" ON articles 
  FOR DELETE 
  USING (auth.uid() = author_id);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_articles_published ON articles(published);
CREATE INDEX IF NOT EXISTS idx_articles_category ON articles(category);
CREATE INDEX IF NOT EXISTS idx_articles_author_id ON articles(author_id);
CREATE INDEX IF NOT EXISTS idx_articles_created_at ON articles(created_at DESC);
