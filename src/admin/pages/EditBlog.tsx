import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, Eye, Loader2, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { toast } from 'sonner';
import RichTextEditor from '../components/RichTextEditor';
import ImageUpload from '../components/ImageUpload';
import CategorySelector from '../components/CategorySelector';
import { fetchBlogById, updateBlog, deleteBlog, generateSlug, Blog, BlogFormData } from '@/services/blogService';
import { fetchBlogCategories, updateBlogCategories } from '@/services/categoryService';

const EditBlog = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [autoSlug, setAutoSlug] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const [formData, setFormData] = useState<BlogFormData>({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    featured_image: '',
    seo_title: '',
    seo_description: '',
    status: 'draft',
  });

  useEffect(() => {
    const loadBlog = async () => {
      if (!id) {
        navigate('/admin/blogs');
        return;
      }

      try {
        const blog = await fetchBlogById(id);
        if (!blog) {
          toast.error('Blog not found');
          navigate('/admin/blogs');
          return;
        }

        setFormData({
          title: blog.title,
          slug: blog.slug,
          excerpt: blog.excerpt || '',
          content: blog.content || '',
          featured_image: blog.featured_image || '',
          seo_title: blog.seo_title || '',
          seo_description: blog.seo_description || '',
          status: blog.status,
        });

        // Load categories
        const categories = await fetchBlogCategories(id);
        setSelectedCategories(categories.map(c => c.id));
      } catch (error) {
        console.error('Error loading blog:', error);
        toast.error('Failed to load blog');
        navigate('/admin/blogs');
      } finally {
        setLoading(false);
      }
    };

    loadBlog();
  }, [id, navigate]);

  // Auto-generate slug from title
  useEffect(() => {
    if (autoSlug && formData.title) {
      setFormData(prev => ({
        ...prev,
        slug: generateSlug(formData.title),
      }));
    }
  }, [formData.title, autoSlug]);

  const handleChange = (field: keyof BlogFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    if (field === 'slug') {
      setAutoSlug(false);
    }
  };

  const handleSubmit = async (status: 'draft' | 'published') => {
    if (!id) return;

    if (!formData.title.trim()) {
      toast.error('Title is required');
      return;
    }

    if (!formData.slug.trim()) {
      toast.error('Slug is required');
      return;
    }

    setSaving(true);

    try {
      await updateBlog(id, {
        ...formData,
        status,
      });

      // Update categories
      await updateBlogCategories(id, selectedCategories);

      toast.success(status === 'published' ? 'Blog published!' : 'Changes saved!');
    } catch (error: any) {
      console.error('Error updating blog:', error);
      if (error.message?.includes('duplicate key')) {
        toast.error('A blog with this slug already exists');
      } else {
        toast.error('Failed to update blog post');
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!id) return;

    setDeleting(true);
    try {
      await deleteBlog(id);
      toast.success('Blog deleted');
      navigate('/admin/blogs');
    } catch (error) {
      console.error('Error deleting blog:', error);
      toast.error('Failed to delete blog');
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate('/admin/blogs')}
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="font-heading text-2xl font-bold">Edit Blog Post</h1>
            <p className="text-muted-foreground text-sm">
              Status: <span className={formData.status === 'published' ? 'text-green-500' : 'text-yellow-500'}>
                {formData.status}
              </span>
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="destructive"
            size="icon"
            onClick={() => setShowDelete(true)}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            onClick={() => handleSubmit('draft')}
            disabled={saving}
          >
            {saving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
            Save Draft
          </Button>
          <Button
            onClick={() => handleSubmit('published')}
            disabled={saving}
            className="bg-gradient-primary text-primary-foreground"
          >
            {saving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Eye className="w-4 h-4 mr-2" />}
            {formData.status === 'published' ? 'Update' : 'Publish'}
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title">Title *</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => handleChange('title', e.target.value)}
              placeholder="Enter blog title..."
              className="text-lg"
            />
          </div>

          {/* Slug */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="slug">URL Slug *</Label>
              <label className="flex items-center gap-2 text-sm text-muted-foreground">
                <Switch
                  checked={autoSlug}
                  onCheckedChange={setAutoSlug}
                />
                Auto-generate
              </label>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">/blog/</span>
              <Input
                id="slug"
                value={formData.slug}
                onChange={(e) => handleChange('slug', e.target.value)}
                placeholder="blog-post-slug"
              />
            </div>
          </div>

          {/* Excerpt */}
          <div className="space-y-2">
            <Label htmlFor="excerpt">Excerpt</Label>
            <Textarea
              id="excerpt"
              value={formData.excerpt}
              onChange={(e) => handleChange('excerpt', e.target.value)}
              placeholder="Brief description of the blog post..."
              rows={3}
            />
          </div>

          {/* Content */}
          <div className="space-y-2">
            <Label>Content</Label>
            <RichTextEditor
              value={formData.content || ''}
              onChange={(value) => handleChange('content', value)}
            />
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Featured Image */}
          <div className="rounded-xl glass-card p-4 space-y-4">
            <h3 className="font-semibold">Featured Image</h3>
            <ImageUpload
              value={formData.featured_image || ''}
              onChange={(url) => handleChange('featured_image', url)}
            />
          </div>

          {/* Categories */}
          <div className="rounded-xl glass-card p-4 space-y-4">
            <h3 className="font-semibold">Categories</h3>
            <CategorySelector
              selectedIds={selectedCategories}
              onChange={setSelectedCategories}
            />
          </div>

          {/* SEO Settings */}
          <div className="rounded-xl glass-card p-4 space-y-4">
            <h3 className="font-semibold">SEO Settings</h3>
            
            <div className="space-y-2">
              <Label htmlFor="seo_title">SEO Title</Label>
              <Input
                id="seo_title"
                value={formData.seo_title}
                onChange={(e) => handleChange('seo_title', e.target.value)}
                placeholder="SEO optimized title..."
              />
              <p className="text-xs text-muted-foreground">
                {(formData.seo_title || formData.title).length}/60 characters
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="seo_description">Meta Description</Label>
              <Textarea
                id="seo_description"
                value={formData.seo_description}
                onChange={(e) => handleChange('seo_description', e.target.value)}
                placeholder="SEO meta description..."
                rows={3}
              />
              <p className="text-xs text-muted-foreground">
                {(formData.seo_description || formData.excerpt || '').length}/160 characters
              </p>
            </div>
          </div>

          {/* View Post */}
          {formData.status === 'published' && (
            <a
              href={`/blog/${formData.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <Button variant="outline" className="w-full">
                <Eye className="w-4 h-4 mr-2" />
                View Published Post
              </Button>
            </a>
          )}
        </div>
      </div>

      {/* Delete Dialog */}
      <AlertDialog open={showDelete} onOpenChange={setShowDelete}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Blog Post</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{formData.title}"? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={deleting}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {deleting ? 'Deleting...' : 'Delete'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default EditBlog;
