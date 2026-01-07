-- Create a table for blog post views
CREATE TABLE public.blog_views (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    blog_id UUID NOT NULL REFERENCES public.blogs(id) ON DELETE CASCADE,
    viewed_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    ip_hash TEXT,
    user_agent TEXT
);

-- Create index for faster queries
CREATE INDEX idx_blog_views_blog_id ON public.blog_views(blog_id);
CREATE INDEX idx_blog_views_viewed_at ON public.blog_views(viewed_at);

-- Enable Row Level Security
ALTER TABLE public.blog_views ENABLE ROW LEVEL SECURITY;

-- Public users can insert views (for tracking)
CREATE POLICY "Anyone can insert blog views"
ON public.blog_views
FOR INSERT
WITH CHECK (true);

-- Only authenticated users can read views (for analytics)
CREATE POLICY "Authenticated users can read blog views"
ON public.blog_views
FOR SELECT
USING (auth.role() = 'authenticated');

-- Add view_count column to blogs table for quick access
ALTER TABLE public.blogs ADD COLUMN view_count INTEGER NOT NULL DEFAULT 0;

-- Create function to increment view count
CREATE OR REPLACE FUNCTION public.increment_blog_view(blog_uuid UUID)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    -- Insert view record
    INSERT INTO public.blog_views (blog_id) VALUES (blog_uuid);
    
    -- Increment counter on blogs table
    UPDATE public.blogs SET view_count = view_count + 1 WHERE id = blog_uuid;
END;
$$;