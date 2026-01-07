import { supabase } from "@/integrations/supabase/client";

// Track a blog view
export const trackBlogView = async (blogId: string): Promise<void> => {
  try {
    await supabase.rpc('increment_blog_view', { blog_uuid: blogId });
  } catch (error) {
    console.error('Error tracking blog view:', error);
  }
};

// Calculate reading time (average 200 words per minute)
export const calculateReadingTime = (content: string): number => {
  if (!content) return 1;
  
  // Strip HTML tags and count words
  const text = content.replace(/<[^>]*>/g, '');
  const wordCount = text.trim().split(/\s+/).length;
  const minutes = Math.ceil(wordCount / 200);
  
  return Math.max(1, minutes);
};

export interface BlogAnalytics {
  totalViews: number;
  viewsToday: number;
  viewsThisWeek: number;
  viewsThisMonth: number;
  popularPosts: Array<{
    id: string;
    title: string;
    slug: string;
    view_count: number;
  }>;
  recentViews: Array<{
    date: string;
    count: number;
  }>;
}

// Fetch blog analytics for dashboard
export const fetchBlogAnalytics = async (): Promise<BlogAnalytics> => {
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString();
  const weekStart = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();

  // Get total views
  const { count: totalViews } = await supabase
    .from('blog_views')
    .select('*', { count: 'exact', head: true });

  // Get views today
  const { count: viewsToday } = await supabase
    .from('blog_views')
    .select('*', { count: 'exact', head: true })
    .gte('viewed_at', todayStart);

  // Get views this week
  const { count: viewsThisWeek } = await supabase
    .from('blog_views')
    .select('*', { count: 'exact', head: true })
    .gte('viewed_at', weekStart);

  // Get views this month
  const { count: viewsThisMonth } = await supabase
    .from('blog_views')
    .select('*', { count: 'exact', head: true })
    .gte('viewed_at', monthStart);

  // Get popular posts
  const { data: popularPosts } = await supabase
    .from('blogs')
    .select('id, title, slug, view_count')
    .eq('status', 'published')
    .order('view_count', { ascending: false })
    .limit(5);

  // Get views for last 7 days
  const recentViews: Array<{ date: string; count: number }> = [];
  for (let i = 6; i >= 0; i--) {
    const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
    const dayStart = new Date(date.getFullYear(), date.getMonth(), date.getDate()).toISOString();
    const dayEnd = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1).toISOString();
    
    const { count } = await supabase
      .from('blog_views')
      .select('*', { count: 'exact', head: true })
      .gte('viewed_at', dayStart)
      .lt('viewed_at', dayEnd);
    
    recentViews.push({
      date: date.toLocaleDateString('en-US', { weekday: 'short' }),
      count: count || 0
    });
  }

  return {
    totalViews: totalViews || 0,
    viewsToday: viewsToday || 0,
    viewsThisWeek: viewsThisWeek || 0,
    viewsThisMonth: viewsThisMonth || 0,
    popularPosts: popularPosts || [],
    recentViews
  };
};
