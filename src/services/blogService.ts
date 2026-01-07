import { supabase } from "@/integrations/supabase/client";

export interface Blog {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string | null;
  featured_image: string | null;
  seo_title: string | null;
  seo_description: string | null;
  status: 'draft' | 'published';
  author_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface BlogFormData {
  title: string;
  slug: string;
  excerpt?: string;
  content?: string;
  featured_image?: string;
  seo_title?: string;
  seo_description?: string;
  status: 'draft' | 'published';
}

// Generate slug from title
export const generateSlug = (title: string): string => {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
};

// Fetch all blogs (for admin)
export const fetchAllBlogs = async (): Promise<Blog[]> => {
  const { data, error } = await supabase
    .from('blogs')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data as Blog[];
};

// Fetch published blogs only (for public)
export const fetchPublishedBlogs = async (): Promise<Blog[]> => {
  const { data, error } = await supabase
    .from('blogs')
    .select('*')
    .eq('status', 'published')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data as Blog[];
};

// Fetch single blog by ID
export const fetchBlogById = async (id: string): Promise<Blog | null> => {
  const { data, error } = await supabase
    .from('blogs')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) throw error;
  return data as Blog | null;
};

// Fetch single blog by slug (for public)
export const fetchBlogBySlug = async (slug: string): Promise<Blog | null> => {
  const { data, error } = await supabase
    .from('blogs')
    .select('*')
    .eq('slug', slug)
    .eq('status', 'published')
    .maybeSingle();

  if (error) throw error;
  return data as Blog | null;
};

// Create new blog
export const createBlog = async (blogData: BlogFormData): Promise<Blog> => {
  const { data: { user } } = await supabase.auth.getUser();
  
  const { data, error } = await supabase
    .from('blogs')
    .insert({
      ...blogData,
      author_id: user?.id || null,
    })
    .select()
    .single();

  if (error) throw error;
  return data as Blog;
};

// Update existing blog
export const updateBlog = async (id: string, blogData: Partial<BlogFormData>): Promise<Blog> => {
  const { data, error } = await supabase
    .from('blogs')
    .update(blogData)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data as Blog;
};

// Delete blog
export const deleteBlog = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from('blogs')
    .delete()
    .eq('id', id);

  if (error) throw error;
};

// Toggle blog status
export const toggleBlogStatus = async (id: string, currentStatus: 'draft' | 'published'): Promise<Blog> => {
  const newStatus = currentStatus === 'draft' ? 'published' : 'draft';
  return updateBlog(id, { status: newStatus });
};
