import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, Eye, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';
import RichTextEditor from '../components/RichTextEditor';
import ImageUpload from '../components/ImageUpload';
import CategorySelector from '../components/CategorySelector';
import { createBlog, generateSlug, BlogFormData } from '@/services/blogService';
import { updateBlogCategories } from '@/services/categoryService';

const NewBlog = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [autoSlug, setAutoSlug] = useState(true);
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
    
    // Disable auto-slug when user manually edits slug
    if (field === 'slug') {
      setAutoSlug(false);
    }
  };

  const handleSubmit = async (status: 'draft' | 'published') => {
    if (!formData.title.trim()) {
      toast.error('Title is required');
      return;
    }

    if (!formData.slug.trim()) {
      toast.error('Slug is required');
      return;
    }

    setLoading(true);

    try {
      const blog = await createBlog({
        ...formData,
        status,
      });

      // Save categories
      if (selectedCategories.length > 0) {
        await updateBlogCategories(blog.id, selectedCategories);
      }

      toast.success(status === 'published' ? 'Blog published!' : 'Draft saved!');
      navigate('/admin/blogs');
    } catch (error: any) {
      console.error('Error creating blog:', error);
      if (error.message?.includes('duplicate key')) {
        toast.error('A blog with this slug already exists');
      } else {
        toast.error('Failed to create blog post');
      }
    } finally {
      setLoading(false);
    }
  };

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
            <h1 className="font-heading text-2xl font-bold">New Blog Post</h1>
            <p className="text-muted-foreground text-sm">Create a new article</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={() => handleSubmit('draft')}
            disabled={loading}
          >
            {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
            Save Draft
          </Button>
          <Button
            onClick={() => handleSubmit('published')}
            disabled={loading}
            className="bg-gradient-primary text-primary-foreground"
          >
            {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Eye className="w-4 h-4 mr-2" />}
            Publish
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
        </div>
      </div>
    </div>
  );
};

export default NewBlog;
