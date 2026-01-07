-- Create categories table
CREATE TABLE public.categories (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL UNIQUE,
    slug TEXT NOT NULL UNIQUE,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create junction table for blog-category relationships (many-to-many)
CREATE TABLE public.blog_categories (
    blog_id UUID NOT NULL REFERENCES public.blogs(id) ON DELETE CASCADE,
    category_id UUID NOT NULL REFERENCES public.categories(id) ON DELETE CASCADE,
    PRIMARY KEY (blog_id, category_id)
);

-- Create indexes
CREATE INDEX idx_blog_categories_blog_id ON public.blog_categories(blog_id);
CREATE INDEX idx_blog_categories_category_id ON public.blog_categories(category_id);

-- Enable RLS on categories
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;

-- Anyone can read categories
CREATE POLICY "Anyone can read categories"
ON public.categories
FOR SELECT
USING (true);

-- Only authenticated users can manage categories
CREATE POLICY "Authenticated users can create categories"
ON public.categories
FOR INSERT
WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update categories"
ON public.categories
FOR UPDATE
USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can delete categories"
ON public.categories
FOR DELETE
USING (auth.role() = 'authenticated');

-- Enable RLS on blog_categories
ALTER TABLE public.blog_categories ENABLE ROW LEVEL SECURITY;

-- Anyone can read blog-category links
CREATE POLICY "Anyone can read blog categories"
ON public.blog_categories
FOR SELECT
USING (true);

-- Only authenticated users can manage blog-category links
CREATE POLICY "Authenticated users can manage blog categories"
ON public.blog_categories
FOR ALL
USING (auth.role() = 'authenticated');

-- Insert some default categories
INSERT INTO public.categories (name, slug, description) VALUES
('Digital Marketing', 'digital-marketing', 'Tips and strategies for digital marketing'),
('SEO', 'seo', 'Search engine optimization guides'),
('Social Media', 'social-media', 'Social media marketing insights'),
('Content Strategy', 'content-strategy', 'Content creation and strategy'),
('Analytics', 'analytics', 'Data and analytics insights');