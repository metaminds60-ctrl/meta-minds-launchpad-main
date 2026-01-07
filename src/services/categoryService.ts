import { supabase } from "@/integrations/supabase/client";

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  created_at: string;
}

// Fetch all categories
export const fetchCategories = async (): Promise<Category[]> => {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('name');

  if (error) throw error;
  return data as Category[];
};

// Fetch categories for a specific blog
export const fetchBlogCategories = async (blogId: string): Promise<Category[]> => {
  const { data, error } = await supabase
    .from('blog_categories')
    .select('category_id, categories(*)')
    .eq('blog_id', blogId);

  if (error) throw error;
  return data?.map((item: any) => item.categories).filter(Boolean) as Category[];
};

// Update blog categories
export const updateBlogCategories = async (blogId: string, categoryIds: string[]): Promise<void> => {
  // Delete existing relationships
  const { error: deleteError } = await supabase
    .from('blog_categories')
    .delete()
    .eq('blog_id', blogId);

  if (deleteError) throw deleteError;

  // Insert new relationships
  if (categoryIds.length > 0) {
    const { error: insertError } = await supabase
      .from('blog_categories')
      .insert(categoryIds.map(categoryId => ({
        blog_id: blogId,
        category_id: categoryId
      })));

    if (insertError) throw insertError;
  }
};

// Create a new category
export const createCategory = async (name: string, description?: string): Promise<Category> => {
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  
  const { data, error } = await supabase
    .from('categories')
    .insert({ name, slug, description })
    .select()
    .single();

  if (error) throw error;
  return data as Category;
};

// Delete a category
export const deleteCategory = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from('categories')
    .delete()
    .eq('id', id);

  if (error) throw error;
};

// Fetch published blogs with their categories
export const fetchPublishedBlogsWithCategories = async (categorySlug?: string): Promise<any[]> => {
  let query = supabase
    .from('blogs')
    .select(`
      *,
      blog_categories(
        categories(*)
      )
    `)
    .eq('status', 'published')
    .order('created_at', { ascending: false });

  const { data, error } = await query;

  if (error) throw error;
  
  // Transform data and filter by category if needed
  let blogs = data?.map((blog: any) => ({
    ...blog,
    categories: blog.blog_categories?.map((bc: any) => bc.categories).filter(Boolean) || []
  })) || [];

  // Filter by category slug if provided
  if (categorySlug) {
    blogs = blogs.filter((blog: any) => 
      blog.categories.some((cat: Category) => cat.slug === categorySlug)
    );
  }

  return blogs;
};
