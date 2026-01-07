import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Calendar, Clock, ArrowLeft, ArrowRight, Share2, 
  Twitter, Linkedin, Facebook, Copy, Check, Tag, Loader2
} from 'lucide-react';
import { useState, useEffect, useRef, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import SEO from '@/components/SEO';
import AnimatedSection from '@/components/AnimatedSection';
import { blogPosts as staticBlogPosts } from '@/data/blogPosts';
import { toast } from 'sonner';
import { getArticleSchema, getBreadcrumbSchema, SITE_CONFIG } from '@/lib/seo';
import { fetchBlogBySlug, Blog } from '@/services/blogService';
import { trackBlogView, calculateReadingTime } from '@/services/analyticsService';
import { parseMarkdownToHtml } from '@/lib/markdownParser';
import TableOfContents from '@/components/TableOfContents';
import { usePrismHighlight } from '@/hooks/usePrismHighlight';

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const [dbBlog, setDbBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);
  const viewTracked = useRef(false);

  // Try to find the post from static data first
  const staticPost = staticBlogPosts.find(p => p.slug === slug);

  useEffect(() => {
    const loadBlog = async () => {
      if (!slug) return;
      
      try {
        const blog = await fetchBlogBySlug(slug);
        setDbBlog(blog);
        
        // Track view for database blogs
        if (blog && !viewTracked.current) {
          viewTracked.current = true;
          trackBlogView(blog.id);
        }
      } catch (error) {
        console.error('Error fetching blog:', error);
      } finally {
        setLoading(false);
      }
    };

    loadBlog();
  }, [slug]);

  // Reset view tracking when slug changes
  useEffect(() => {
    viewTracked.current = false;
  }, [slug]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // Determine which post to display (DB takes precedence)
  const post = dbBlog ? {
    id: dbBlog.id,
    slug: dbBlog.slug,
    title: dbBlog.title,
    excerpt: dbBlog.excerpt || '',
    content: dbBlog.content || '',
    image: dbBlog.featured_image || 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=800&h=500&fit=crop',
    category: 'Blog',
    author: 'Meta Minds',
    authorImage: undefined as string | undefined,
    authorBio: undefined as string | undefined,
    date: dbBlog.created_at,
    readTime: `${calculateReadingTime(dbBlog.content || '')} min read`,
    featured: false,
    tags: [] as string[],
    seoTitle: dbBlog.seo_title,
    seoDescription: dbBlog.seo_description,
  } : staticPost;

  // Get navigation for static posts only
  const currentIndex = staticBlogPosts.findIndex(p => p.slug === slug);
  const prevPost = !dbBlog && currentIndex > 0 ? staticBlogPosts[currentIndex - 1] : null;
  const nextPost = !dbBlog && currentIndex < staticBlogPosts.length - 1 ? staticBlogPosts[currentIndex + 1] : null;

  // Get related posts from static data
  const relatedPosts = post && !dbBlog ? staticBlogPosts
    .filter(p => p.category === post.category && p.id !== post.id)
    .slice(0, 3) : [];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Article Not Found</h1>
          <p className="text-muted-foreground mb-8">The article you're looking for doesn't exist.</p>
          <Link to="/blog">
            <Button>Back to Blog</Button>
          </Link>
        </div>
      </div>
    );
  }

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    toast.success('Link copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  const shareLinks = {
    twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(shareUrl)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
  };

  // Generate structured data for the article
  const articleSchema = getArticleSchema({
    title: post.title,
    description: post.excerpt,
    url: `${SITE_CONFIG.url}/blog/${post.slug}`,
    image: post.image,
    datePublished: post.date,
    author: post.author,
    authorImage: post.authorImage,
  });

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: SITE_CONFIG.url },
    { name: 'Blog', url: `${SITE_CONFIG.url}/blog` },
    { name: post.title, url: `${SITE_CONFIG.url}/blog/${post.slug}` },
  ]);

  // Parse markdown content using the dedicated parser
  const renderedContent = useMemo(() => {
    return parseMarkdownToHtml(post.content);
  }, [post.content]);

  // Apply syntax highlighting to code blocks
  usePrismHighlight([renderedContent]);

  // Get SEO values with fallbacks
  const seoTitle = (dbBlog?.seo_title || post.title) + ' | Meta Minds Blog';
  const seoDescription = dbBlog?.seo_description || post.excerpt;

  return (
    <>
      <SEO 
        title={seoTitle}
        description={seoDescription}
        canonical={`${SITE_CONFIG.url}/blog/${post.slug}`}
        ogType="article"
        ogImage={post.image}
        author={post.author}
        publishedTime={post.date}
        keywords={post.tags}
        structuredData={[articleSchema, breadcrumbSchema]}
      />

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-30" />
        <div className="absolute inset-0 bg-radial-gradient" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto">
            {/* Back Button */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-8"
            >
              <Link to="/blog" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                <ArrowLeft className="w-4 h-4" />
                Back to Blog
              </Link>
            </motion.div>

            {/* Category & Meta */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-wrap items-center gap-4 mb-6"
            >
              <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-sm font-medium">
                {post.category}
              </span>
              <span className="flex items-center gap-1 text-sm text-muted-foreground">
                <Calendar className="w-4 h-4" />
                {new Date(post.date).toLocaleDateString('en-US', { 
                  month: 'long', 
                  day: 'numeric', 
                  year: 'numeric' 
                })}
              </span>
              <span className="flex items-center gap-1 text-sm text-muted-foreground">
                <Clock className="w-4 h-4" />
                {post.readTime}
              </span>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6"
            >
              {post.title}
            </motion.h1>

            {/* Excerpt */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg text-muted-foreground mb-8"
            >
              {post.excerpt}
            </motion.p>

            {/* Author */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex items-center gap-4"
            >
              {post.authorImage ? (
                <img
                  src={post.authorImage}
                  alt={post.author}
                  className="w-12 h-12 rounded-full object-cover border-2 border-primary/20"
                />
              ) : (
                <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground font-bold">
                  {post.author.charAt(0)}
                </div>
              )}
              <div>
                <div className="font-semibold">{post.author}</div>
                <div className="text-sm text-muted-foreground">Author</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="pb-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="max-w-4xl mx-auto"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[16/9]">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="grid lg:grid-cols-[1fr_200px] gap-12">
              {/* Main Content */}
              <AnimatedSection>
                <article className="blog-content max-w-none">
                  <div dangerouslySetInnerHTML={{ __html: renderedContent }} />
                </article>

                {/* Tags */}
                {post.tags.length > 0 && (
                  <div className="mt-12 pt-8 border-t border-border">
                    <div className="flex flex-wrap items-center gap-2">
                      <Tag className="w-4 h-4 text-muted-foreground" />
                      {post.tags.map(tag => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full bg-muted text-muted-foreground text-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </AnimatedSection>

              {/* Sidebar - Share & TOC */}
              <aside className="hidden lg:block">
                <div className="sticky top-32 space-y-6">
                  {/* Table of Contents */}
                  <TableOfContents content={post.content} />
                  
                  {/* Share */}
                  <div className="p-4 rounded-xl glass-card">
                    <h4 className="font-semibold mb-4">Share Article</h4>
                    <div className="flex flex-col gap-2">
                      <a
                        href={shareLinks.twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted transition-colors text-sm"
                      >
                        <Twitter className="w-4 h-4" />
                        Twitter
                      </a>
                      <a
                        href={shareLinks.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted transition-colors text-sm"
                      >
                        <Linkedin className="w-4 h-4" />
                        LinkedIn
                      </a>
                      <a
                        href={shareLinks.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted transition-colors text-sm"
                      >
                        <Facebook className="w-4 h-4" />
                        Facebook
                      </a>
                      <button
                        onClick={handleCopyLink}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted transition-colors text-sm text-left"
                      >
                        {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                        {copied ? 'Copied!' : 'Copy Link'}
                      </button>
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      {/* Author Bio */}
      {post.authorBio && (
        <section className="py-12 border-y border-border bg-muted/20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="max-w-4xl mx-auto">
                <div className="flex flex-col sm:flex-row items-start gap-6 p-6 rounded-2xl glass-card">
                  {post.authorImage && (
                    <img
                      src={post.authorImage}
                      alt={post.author}
                      className="w-20 h-20 rounded-full object-cover border-2 border-primary/20"
                    />
                  )}
                  <div>
                    <h3 className="font-heading text-xl font-semibold mb-2">About {post.author}</h3>
                    <p className="text-muted-foreground">{post.authorBio}</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>
      )}

      {/* Post Navigation */}
      {(prevPost || nextPost) && (
        <section className="py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="grid md:grid-cols-2 gap-6">
                {prevPost && (
                  <AnimatedSection>
                    <Link
                      to={`/blog/${prevPost.slug}`}
                      className="group block p-6 rounded-2xl glass-card hover:border-primary/30 transition-all"
                    >
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                        Previous Article
                      </div>
                      <h4 className="font-heading font-semibold group-hover:text-primary transition-colors line-clamp-2">
                        {prevPost.title}
                      </h4>
                    </Link>
                  </AnimatedSection>
                )}
                {nextPost && (
                  <AnimatedSection delay={0.1}>
                    <Link
                      to={`/blog/${nextPost.slug}`}
                      className="group block p-6 rounded-2xl glass-card hover:border-primary/30 transition-all text-right"
                    >
                      <div className="flex items-center justify-end gap-2 text-sm text-muted-foreground mb-2">
                        Next Article
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                      <h4 className="font-heading font-semibold group-hover:text-primary transition-colors line-clamp-2">
                        {nextPost.title}
                      </h4>
                    </Link>
                  </AnimatedSection>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Related Articles */}
      {relatedPosts.length > 0 && (
        <section className="py-16 bg-muted/20 border-t border-border">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection className="text-center mb-12">
              <h2 className="font-heading text-2xl lg:text-3xl font-bold">
                Related <span className="text-gradient">Articles</span>
              </h2>
            </AnimatedSection>

            <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {relatedPosts.map((relatedPost, index) => (
                <AnimatedSection key={relatedPost.id} delay={index * 0.1}>
                  <Link to={`/blog/${relatedPost.slug}`}>
                    <motion.article
                      whileHover={{ y: -5 }}
                      className="group rounded-2xl glass-card overflow-hidden h-full"
                    >
                      <div className="relative overflow-hidden aspect-[16/9]">
                        <img
                          src={relatedPost.image}
                          alt={relatedPost.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          loading="lazy"
                        />
                      </div>
                      <div className="p-5">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                          <span className="px-2 py-0.5 rounded-md bg-muted text-xs">
                            {relatedPost.category}
                          </span>
                          <span>{relatedPost.readTime}</span>
                        </div>
                        <h3 className="font-heading font-semibold group-hover:text-primary transition-colors line-clamp-2">
                          {relatedPost.title}
                        </h3>
                      </div>
                    </motion.article>
                  </Link>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default BlogPost;
