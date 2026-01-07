import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Eye, FilePlus, TrendingUp, BarChart3, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { fetchAllBlogs, Blog } from '@/services/blogService';
import { fetchBlogAnalytics, BlogAnalytics } from '@/services/analyticsService';

const Dashboard = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [analytics, setAnalytics] = useState<BlogAnalytics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [blogsData, analyticsData] = await Promise.all([
          fetchAllBlogs(),
          fetchBlogAnalytics()
        ]);
        setBlogs(blogsData);
        setAnalytics(analyticsData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const publishedCount = blogs.filter(b => b.status === 'published').length;
  const draftCount = blogs.filter(b => b.status === 'draft').length;
  const recentBlogs = blogs.slice(0, 5);

  const stats = [
    { label: 'Total Posts', value: blogs.length, icon: FileText, color: 'text-primary' },
    { label: 'Published', value: publishedCount, icon: Eye, color: 'text-green-500' },
    { label: 'Drafts', value: draftCount, icon: TrendingUp, color: 'text-yellow-500' },
    { label: 'Total Views', value: analytics?.totalViews || 0, icon: BarChart3, color: 'text-blue-500' },
  ];

  const viewStats = [
    { label: 'Today', value: analytics?.viewsToday || 0 },
    { label: 'This Week', value: analytics?.viewsThisWeek || 0 },
    { label: 'This Month', value: analytics?.viewsThisMonth || 0 },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome to your blog management dashboard</p>
        </div>
        <Link to="/admin/blogs/new">
          <Button className="bg-gradient-primary text-primary-foreground">
            <FilePlus className="w-4 h-4 mr-2" />
            New Post
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="p-6 rounded-2xl glass-card"
            >
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-xl bg-muted ${stat.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-3xl font-bold">
                    {loading ? '...' : stat.value.toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Analytics Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Views Chart */}
        <div className="rounded-2xl glass-card p-6">
          <div className="flex items-center gap-2 mb-6">
            <BarChart3 className="w-5 h-5 text-primary" />
            <h2 className="font-heading text-xl font-semibold">Views Last 7 Days</h2>
          </div>
          
          {loading ? (
            <div className="h-40 flex items-center justify-center text-muted-foreground">Loading...</div>
          ) : (
            <div className="space-y-4">
              {/* Simple bar chart */}
              <div className="flex items-end justify-between gap-2 h-32">
                {analytics?.recentViews.map((day, index) => {
                  const maxViews = Math.max(...(analytics.recentViews.map(d => d.count) || [1]), 1);
                  const height = (day.count / maxViews) * 100;
                  return (
                    <div key={index} className="flex-1 flex flex-col items-center gap-1">
                      <span className="text-xs text-muted-foreground">{day.count}</span>
                      <div 
                        className="w-full bg-primary/20 rounded-t-sm relative overflow-hidden"
                        style={{ height: `${Math.max(height, 4)}%` }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-t from-primary to-primary/60" />
                      </div>
                      <span className="text-xs text-muted-foreground">{day.date}</span>
                    </div>
                  );
                })}
              </div>
              
              {/* View stats */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
                {viewStats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="text-2xl font-bold">{stat.value.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Popular Posts */}
        <div className="rounded-2xl glass-card p-6">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="w-5 h-5 text-primary" />
            <h2 className="font-heading text-xl font-semibold">Popular Posts</h2>
          </div>
          
          {loading ? (
            <div className="h-40 flex items-center justify-center text-muted-foreground">Loading...</div>
          ) : analytics?.popularPosts && analytics.popularPosts.length > 0 ? (
            <div className="space-y-3">
              {analytics.popularPosts.map((post, index) => (
                <Link
                  key={post.id}
                  to={`/admin/blogs/edit/${post.id}`}
                  className="flex items-center gap-4 p-3 rounded-xl hover:bg-muted/50 transition-colors"
                >
                  <span className="w-6 h-6 rounded-full bg-primary/20 text-primary text-sm font-bold flex items-center justify-center">
                    {index + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium truncate">{post.title}</h3>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Eye className="w-4 h-4" />
                    {post.view_count.toLocaleString()}
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="h-40 flex items-center justify-center text-muted-foreground">
              No published posts yet
            </div>
          )}
        </div>
      </div>

      {/* Recent Posts */}
      <div className="rounded-2xl glass-card p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary" />
            <h2 className="font-heading text-xl font-semibold">Recent Posts</h2>
          </div>
          <Link to="/admin/blogs">
            <Button variant="ghost" size="sm">View All</Button>
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-8 text-muted-foreground">Loading...</div>
        ) : recentBlogs.length > 0 ? (
          <div className="space-y-4">
            {recentBlogs.map((blog) => (
              <Link
                key={blog.id}
                to={`/admin/blogs/edit/${blog.id}`}
                className="flex items-center justify-between p-4 rounded-xl hover:bg-muted/50 transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium truncate">{blog.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {new Date(blog.created_at).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Eye className="w-4 h-4" />
                    {(blog as any).view_count?.toLocaleString() || 0}
                  </span>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      blog.status === 'published'
                        ? 'bg-green-500/10 text-green-500'
                        : 'bg-yellow-500/10 text-yellow-500'
                    }`}
                  >
                    {blog.status}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-muted-foreground mb-4">No blog posts yet</p>
            <Link to="/admin/blogs/new">
              <Button>Create your first post</Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
