-- Create enum for blog status
CREATE TYPE public.blog_status AS ENUM ('draft', 'published');

-- Create blogs table
CREATE TABLE public.blogs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    excerpt TEXT,
    content TEXT,
    featured_image TEXT,
    seo_title TEXT,
    seo_description TEXT,
    status blog_status NOT NULL DEFAULT 'draft',
    author_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.blogs ENABLE ROW LEVEL SECURITY;

-- Create function to check if user is admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM auth.users 
    WHERE id = auth.uid()
  )
$$;

-- Policy: Anyone can read published blogs
CREATE POLICY "Anyone can read published blogs"
ON public.blogs
FOR SELECT
USING (status = 'published');

-- Policy: Authenticated users can read all blogs (for admin)
CREATE POLICY "Authenticated users can read all blogs"
ON public.blogs
FOR SELECT
TO authenticated
USING (true);

-- Policy: Authenticated users can insert blogs
CREATE POLICY "Authenticated users can create blogs"
ON public.blogs
FOR INSERT
TO authenticated
WITH CHECK (true);

-- Policy: Authenticated users can update blogs
CREATE POLICY "Authenticated users can update blogs"
ON public.blogs
FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

-- Policy: Authenticated users can delete blogs
CREATE POLICY "Authenticated users can delete blogs"
ON public.blogs
FOR DELETE
TO authenticated
USING (true);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_blogs_updated_at
BEFORE UPDATE ON public.blogs
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Create index for faster slug lookups
CREATE INDEX idx_blogs_slug ON public.blogs(slug);
CREATE INDEX idx_blogs_status ON public.blogs(status);
CREATE INDEX idx_blogs_created_at ON public.blogs(created_at DESC);