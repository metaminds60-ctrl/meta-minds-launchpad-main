export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  author: string;
  authorImage?: string;
  authorBio?: string;
  date: string;
  readTime: string;
  featured: boolean;
  tags: string[];
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    slug: 'ultimate-guide-to-seo-2024',
    title: 'The Ultimate Guide to SEO in 2024',
    excerpt: 'Master the latest SEO strategies and techniques to dominate search rankings. From technical SEO to content optimization, we cover everything you need to know.',
    content: `
## Introduction

Search Engine Optimization (SEO) continues to evolve at a rapid pace. As we navigate through 2024, staying ahead of the curve is more critical than ever for businesses looking to maintain their competitive edge online.

In this comprehensive guide, we'll explore the most effective SEO strategies that are driving results this year, from technical optimizations to content excellence.

## 1. Core Web Vitals and Page Experience

Google's emphasis on user experience has never been stronger. Core Web Vitals—Largest Contentful Paint (LCP), First Input Delay (FID), and Cumulative Layout Shift (CLS)—remain crucial ranking factors.

### Key Optimizations:
- **LCP**: Aim for under 2.5 seconds by optimizing images, implementing lazy loading, and using a CDN
- **FID**: Keep it under 100ms by minimizing JavaScript execution time
- **CLS**: Maintain below 0.1 by reserving space for dynamic content

## 2. AI-Powered Content Strategy

With the rise of AI tools, content creation has transformed. However, Google's helpful content update emphasizes the importance of human expertise and original insights.

### Best Practices:
- Use AI as a research and ideation tool, not a replacement for human creativity
- Focus on E-E-A-T (Experience, Expertise, Authoritativeness, Trustworthiness)
- Create content that answers questions AI cannot—personal experiences, case studies, and original research

## 3. Voice Search Optimization

Voice search continues to grow, with over 50% of adults using voice assistants daily. Optimizing for conversational queries is essential.

### Implementation Tips:
- Target long-tail, conversational keywords
- Structure content with clear Q&A formats
- Optimize for featured snippets
- Ensure mobile-first indexing is properly configured

## 4. Video SEO

Video content is dominating search results. YouTube is the second-largest search engine, and Google increasingly features video content in SERPs.

### Video Optimization Checklist:
- Create engaging thumbnails with text overlays
- Write detailed video descriptions with target keywords
- Add timestamps and chapters for better user experience
- Implement video schema markup

## 5. Local SEO Excellence

For businesses with physical locations, local SEO remains a goldmine of opportunity.

### Local SEO Essentials:
- Claim and optimize your Google Business Profile
- Maintain consistent NAP (Name, Address, Phone) across all directories
- Encourage and respond to customer reviews
- Create location-specific landing pages

## 6. Technical SEO Foundations

A strong technical foundation ensures search engines can crawl and index your content effectively.

### Technical Priorities:
- Implement proper XML sitemaps and robots.txt
- Fix broken links and redirect chains
- Ensure mobile responsiveness
- Use structured data markup extensively
- Optimize site architecture and internal linking

## Conclusion

SEO in 2024 is about creating genuine value for users while maintaining technical excellence. Focus on user experience, create content that showcases your expertise, and stay adaptable as algorithms evolve.

The businesses that succeed are those that view SEO not as a checkbox exercise, but as an integral part of their overall digital strategy.

---

*Ready to dominate search rankings? [Contact us](/contact) for a free SEO audit and strategy session.*
    `,
    image: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=800&h=500&fit=crop',
    category: 'SEO',
    author: 'James Chen',
    authorImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop',
    authorBio: 'James is our Head of SEO with over 10 years of experience in search engine optimization and digital marketing strategy.',
    date: '2024-01-15',
    readTime: '12 min read',
    featured: true,
    tags: ['SEO', 'Digital Marketing', 'Content Strategy', 'Technical SEO'],
  },
  {
    id: 2,
    slug: 'react-vs-nextjs-which-to-choose',
    title: 'React vs Next.js: Which Should You Choose?',
    excerpt: 'A comprehensive comparison of React and Next.js to help you make the right decision for your next web development project.',
    content: `
## Introduction

Choosing the right technology stack is one of the most important decisions in any web development project. React and Next.js are both powerful options, but they serve different purposes and excel in different scenarios.

In this article, we'll dive deep into both technologies to help you make an informed decision.

## Understanding React

React is a JavaScript library for building user interfaces, created by Facebook (now Meta) in 2013. It's component-based, declarative, and has become one of the most popular frontend technologies.

### React Strengths:
- **Flexibility**: Complete control over your architecture
- **Massive Ecosystem**: Thousands of libraries and tools
- **Learning Resources**: Extensive documentation and community support
- **Job Market**: High demand for React developers

### React Limitations:
- No built-in routing or SSR
- Requires additional configuration for SEO
- More decisions to make about architecture

## Understanding Next.js

Next.js is a React framework created by Vercel that provides additional features out of the box, including server-side rendering, static site generation, and file-based routing.

### Next.js Strengths:
- **Built-in SSR and SSG**: Better SEO and performance
- **File-based Routing**: Simple and intuitive
- **API Routes**: Backend functionality without a separate server
- **Image Optimization**: Automatic image optimization
- **Zero Config**: Works out of the box

### Next.js Considerations:
- Steeper learning curve if you're new to React
- More opinionated about project structure
- Hosting considerations (though Vercel makes this easy)

## When to Choose React (with Vite or CRA)

Choose pure React when:

1. **Building a SPA**: Single-page applications where SEO isn't critical
2. **Internal Tools**: Admin dashboards and internal business applications
3. **Maximum Flexibility**: You need complete control over every aspect
4. **Integration with Existing Backend**: You have a separate API server

## When to Choose Next.js

Choose Next.js when:

1. **SEO is Critical**: E-commerce, blogs, marketing sites
2. **Performance Matters**: You need the fastest possible load times
3. **Full-Stack Capabilities**: You want API routes alongside your frontend
4. **Static Sites**: Documentation, landing pages, portfolios
5. **Hybrid Rendering**: Different pages need different rendering strategies

## Performance Comparison

| Metric | React (CSR) | Next.js (SSR/SSG) |
|--------|-------------|-------------------|
| Initial Load | Slower | Faster |
| SEO | Requires work | Excellent |
| Time to Interactive | Moderate | Fast |
| Bundle Size | Smaller core | Slightly larger |

## Real-World Decision Framework

Ask yourself these questions:

1. Does my project need SEO? → Yes = Next.js
2. Am I building an internal tool? → Yes = React might be simpler
3. Do I need server-side functionality? → Yes = Next.js
4. Is this a static content site? → Yes = Next.js with SSG
5. Do I need maximum flexibility? → Yes = React

## Conclusion

There's no universally "better" choice—it depends entirely on your project requirements. React offers flexibility and simplicity, while Next.js provides a more complete solution with excellent performance characteristics.

For most modern web applications, especially those requiring good SEO and performance, Next.js is an excellent default choice. However, React with Vite remains a solid option for SPAs and internal applications.

---

*Need help choosing the right tech stack for your project? [Get in touch](/contact) for a free consultation.*
    `,
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=500&fit=crop',
    category: 'Development',
    author: 'Sarah Ahmed',
    authorImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
    authorBio: 'Sarah is a Senior Full-Stack Developer specializing in React, Next.js, and modern web technologies.',
    date: '2024-01-10',
    readTime: '8 min read',
    featured: true,
    tags: ['React', 'Next.js', 'Web Development', 'JavaScript'],
  },
  {
    id: 3,
    slug: 'social-media-marketing-strategies',
    title: '10 Social Media Marketing Strategies That Work',
    excerpt: 'Proven social media strategies to grow your brand presence and engage your audience across all major platforms.',
    content: `
## Introduction

Social media marketing has evolved far beyond posting occasional updates. In 2024, success requires a strategic, data-driven approach that prioritizes authentic engagement and value creation.

Here are 10 proven strategies that are driving real results.

## 1. Platform-Specific Content Strategy

Each platform has its own culture, audience expectations, and content formats. What works on TikTok won't necessarily work on LinkedIn.

### Platform Best Practices:
- **Instagram**: High-quality visuals, Stories, Reels, and carousels
- **LinkedIn**: Professional insights, industry thought leadership
- **TikTok**: Authentic, entertaining, trend-aware content
- **Twitter/X**: Real-time engagement, concise messaging
- **YouTube**: Long-form educational and entertainment content

## 2. User-Generated Content (UGC)

UGC is 42% more effective than branded content. Encourage your community to create content featuring your products or services.

### UGC Implementation:
- Create branded hashtags
- Run contests and challenges
- Feature customer content prominently
- Build a community of brand advocates

## 3. Influencer Partnerships

Micro-influencers (10K-100K followers) often deliver better ROI than mega-influencers due to higher engagement rates and more authentic connections.

### Partnership Tips:
- Choose influencers aligned with your brand values
- Focus on long-term relationships over one-off posts
- Give creators creative freedom
- Track results with unique discount codes or UTM links

## 4. Video-First Content

Video content generates 1200% more shares than text and images combined. Prioritize video across all platforms.

### Video Content Ideas:
- Behind-the-scenes glimpses
- Product tutorials and demos
- Customer testimonials
- Live Q&A sessions
- Educational content

## 5. Community Building

Building a community creates loyal brand advocates who amplify your message organically.

### Community Strategies:
- Respond to every comment and message
- Create exclusive groups (Facebook Groups, Discord)
- Host virtual events and AMAs
- Celebrate your community members

## 6. Data-Driven Optimization

Use analytics to understand what's working and continuously improve your strategy.

### Key Metrics to Track:
- Engagement rate
- Reach and impressions
- Click-through rate
- Conversion rate
- Audience growth rate

## 7. Social Commerce

Social platforms are increasingly becoming shopping destinations. Leverage native shopping features.

### Social Commerce Tips:
- Set up Instagram and Facebook Shops
- Use product tags in posts
- Create shoppable content
- Leverage live shopping events

## 8. Authentic Storytelling

Consumers crave authenticity. Share your brand's story, values, and the people behind the business.

### Storytelling Elements:
- Founder stories
- Employee spotlights
- Customer success stories
- Behind-the-scenes content
- Company values in action

## 9. Paid Social Advertising

Organic reach continues to decline. A strategic paid social budget amplifies your best content.

### Paid Social Best Practices:
- Boost your highest-performing organic posts
- Use lookalike audiences for prospecting
- Retarget website visitors
- Test multiple creative variations
- Focus on video ads for higher engagement

## 10. Consistency and Patience

Social media success doesn't happen overnight. Consistency is key to building lasting brand presence.

### Consistency Framework:
- Create a content calendar
- Batch content creation
- Use scheduling tools
- Maintain brand voice consistency
- Review and adjust quarterly

## Conclusion

Social media marketing success in 2024 requires a blend of creativity, strategy, and data analysis. Focus on providing genuine value to your audience, and the results will follow.

---

*Want to elevate your social media presence? [Contact us](/contact) for a customized social media strategy.*
    `,
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=500&fit=crop',
    category: 'Marketing',
    author: 'Mian Mujahid',
    authorImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
    authorBio: 'Mian is our Social Media Director with expertise in brand building and community management.',
    date: '2024-01-05',
    readTime: '10 min read',
    featured: false,
    tags: ['Social Media', 'Marketing', 'Brand Building', 'Content Strategy'],
  },
  {
    id: 4,
    slug: 'designing-for-conversion',
    title: 'Designing for Conversion: UX Best Practices',
    excerpt: 'Learn how to design user experiences that not only look great but also convert visitors into customers.',
    content: `
## Introduction

Beautiful design alone doesn't guarantee success. The most effective websites combine aesthetic appeal with strategic UX principles that guide users toward conversion.

In this guide, we'll explore the UX best practices that drive real business results.

## The Psychology of Conversion

Understanding how users think and behave is fundamental to designing for conversion.

### Key Psychological Principles:
- **Cognitive Load**: Reduce mental effort required
- **Social Proof**: Show that others trust you
- **Scarcity**: Create urgency with limited offers
- **Loss Aversion**: Frame messages around what users might lose
- **Reciprocity**: Give value before asking for anything

## 1. Clear Value Proposition

Users decide in seconds whether to stay on your site. Your value proposition must be immediately clear.

### Value Proposition Checklist:
- ✓ Headline explains what you offer
- ✓ Subheadline adds context or benefits
- ✓ Supporting visuals reinforce the message
- ✓ CTA is visible above the fold

## 2. Strategic Visual Hierarchy

Guide users' eyes to the most important elements on each page.

### Visual Hierarchy Techniques:
- Size: Larger elements get noticed first
- Color: Contrasting colors draw attention
- Space: White space creates focus
- Position: Top and center get most attention
- Typography: Weight and style create emphasis

## 3. Friction-Free Forms

Forms are often where conversions happen—and where they're lost.

### Form Optimization:
- Reduce fields to the absolute minimum
- Use smart defaults and autofill
- Show progress for multi-step forms
- Provide inline validation
- Make error messages helpful

## 4. Trust Signals

Users need to trust you before they convert. Strategically place trust indicators throughout your site.

### Essential Trust Signals:
- Customer testimonials and reviews
- Client logos and case studies
- Security badges and certifications
- Money-back guarantees
- Clear contact information

## 5. Mobile-First Design

With over 60% of traffic coming from mobile devices, mobile experience is critical.

### Mobile UX Essentials:
- Touch-friendly tap targets (minimum 44px)
- Thumb-zone optimized layouts
- Fast loading times
- Simplified navigation
- Readable typography without zooming

## 6. Page Speed Optimization

A 1-second delay in page load time can reduce conversions by 7%.

### Speed Optimization Tactics:
- Compress and optimize images
- Minimize HTTP requests
- Use browser caching
- Implement lazy loading
- Choose fast hosting

## 7. Clear Call-to-Actions

Your CTAs should be impossible to miss and irresistible to click.

### CTA Best Practices:
- Use action-oriented copy ("Get Started" vs "Submit")
- Make buttons visually prominent
- Create visual contrast
- Limit choices to avoid decision paralysis
- Test placement and copy variations

## 8. Effective Use of White Space

White space isn't wasted space—it's a powerful design tool.

### White Space Benefits:
- Improves readability
- Creates visual hierarchy
- Feels more premium
- Reduces cognitive load
- Directs attention

## Measuring Success

Design decisions should be backed by data. Implement tracking and testing.

### Key Conversion Metrics:
- Conversion rate by page/funnel step
- Bounce rate
- Time on page
- Scroll depth
- Click heatmaps

## Conclusion

Conversion-focused design is the intersection of aesthetics, psychology, and data. By applying these principles and continuously testing, you can create experiences that both delight users and drive business results.

---

*Ready for a website that converts? [Let's talk](/contact) about your next project.*
    `,
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=500&fit=crop',
    category: 'Design',
    author: 'Emily Watson',
    authorImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
    authorBio: 'Emily is our Lead UX Designer with a passion for creating beautiful, user-centered experiences.',
    date: '2024-01-01',
    readTime: '7 min read',
    featured: false,
    tags: ['UX Design', 'Conversion Optimization', 'Web Design', 'User Experience'],
  },
  {
    id: 5,
    slug: 'google-ads-optimization-guide',
    title: 'Google Ads Optimization: A Complete Guide',
    excerpt: 'Maximize your ROI with our comprehensive guide to Google Ads optimization, from keyword research to bid strategies.',
    content: `
## Introduction

Google Ads remains one of the most powerful channels for driving qualified traffic and conversions. However, without proper optimization, it's easy to waste budget on underperforming campaigns.

This comprehensive guide covers everything you need to know to maximize your Google Ads ROI.

## Campaign Structure Foundation

A well-organized account structure is the foundation of successful Google Ads management.

### Best Structure Practices:
- Separate campaigns by goal (brand, non-brand, remarketing)
- Create tight, themed ad groups
- Limit keywords per ad group (10-20 max)
- Match landing pages to ad groups

## Keyword Research and Selection

Keywords are the building blocks of search campaigns.

### Keyword Strategy:
- Start with branded keywords (lowest cost, highest intent)
- Expand to high-intent commercial keywords
- Use keyword match types strategically
- Build comprehensive negative keyword lists

### Match Type Guidelines:
- **Exact Match**: Highest control, lower volume
- **Phrase Match**: Balance of control and reach
- **Broad Match**: Maximum reach, requires careful monitoring

## Quality Score Optimization

Quality Score directly impacts your ad position and cost-per-click.

### Quality Score Factors:
- Expected click-through rate
- Ad relevance
- Landing page experience

### Improvement Tactics:
- Write compelling, keyword-relevant ad copy
- Create dedicated landing pages
- Improve page load speed
- Ensure mobile responsiveness

## Ad Copy Excellence

Your ads have seconds to capture attention and drive clicks.

### Ad Copy Best Practices:
- Include primary keyword in headlines
- Highlight unique value propositions
- Use numbers and specific claims
- Include clear calls-to-action
- Test multiple variations

### Responsive Search Ads Tips:
- Provide 15 unique headlines
- Write 4 distinct descriptions
- Include keyword variations
- Mix emotional and rational appeals

## Bidding Strategy Selection

Choose the right bidding strategy for your goals and account maturity.

### Bidding Strategies:
- **Manual CPC**: Maximum control, time-intensive
- **Enhanced CPC**: Automated adjustments to manual bids
- **Target CPA**: Optimize for conversions at target cost
- **Target ROAS**: Optimize for revenue at target return
- **Maximize Conversions**: Get most conversions in budget

### When to Use Each:
- New accounts: Start with Manual or Enhanced CPC
- Established accounts with data: Target CPA or ROAS
- Limited budget: Maximize Conversions with budget caps

## Landing Page Optimization

Your landing page is where conversions happen. Don't send traffic to underperforming pages.

### Landing Page Essentials:
- Message match with ad copy
- Clear, prominent CTA
- Fast load times (<3 seconds)
- Mobile optimization
- Trust signals and social proof

## Audience Targeting

Layer audience targeting onto your campaigns for better performance.

### Audience Types:
- **Remarketing**: Past website visitors
- **In-market**: Users actively researching
- **Affinity**: Users with specific interests
- **Customer Match**: Upload customer lists
- **Similar Audiences**: Lookalikes of converters

## Performance Monitoring

Regular monitoring and optimization is essential for sustained success.

### Key Metrics to Track:
- Conversion rate
- Cost per conversion
- Return on ad spend (ROAS)
- Quality Score
- Impression share

### Optimization Schedule:
- Daily: Monitor spend and anomalies
- Weekly: Adjust bids, add negative keywords
- Monthly: Review and optimize ad copy
- Quarterly: Strategic review and restructuring

## Common Mistakes to Avoid

Learn from others' mistakes to save time and budget.

### Top Mistakes:
- Sending all traffic to homepage
- Ignoring negative keywords
- Too many keywords per ad group
- Not using ad extensions
- Setting and forgetting campaigns

## Conclusion

Google Ads optimization is an ongoing process, not a one-time setup. By following these best practices and continuously testing and refining, you can achieve exceptional ROI from your advertising investment.

---

*Want expert management of your Google Ads? [Contact us](/contact) for a free account audit.*
    `,
    image: 'https://images.unsplash.com/photo-1553895501-af9e282e7fc1?w=800&h=500&fit=crop',
    category: 'PPC',
    author: 'Mian Mujahid',
    authorImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
    authorBio: 'Mian is our PPC Director with expertise in Google Ads, Meta Ads, and performance marketing.',
    date: '2023-12-28',
    readTime: '15 min read',
    featured: false,
    tags: ['Google Ads', 'PPC', 'Digital Advertising', 'Marketing'],
  },
  {
    id: 6,
    slug: 'ecommerce-trends-2024',
    title: 'E-commerce Trends to Watch in 2024',
    excerpt: 'Stay ahead of the competition with these emerging e-commerce trends that will shape online retail this year.',
    content: `
## Introduction

E-commerce continues to evolve at breakneck speed. To stay competitive, online retailers must anticipate and adapt to emerging trends.

Here are the most significant e-commerce trends shaping 2024.

## 1. AI-Powered Personalization

Artificial intelligence is transforming how e-commerce businesses understand and serve customers.

### AI Applications:
- **Product Recommendations**: Sophisticated algorithms predict what customers want
- **Dynamic Pricing**: Real-time price optimization based on demand
- **Chatbots**: 24/7 customer service with human-like conversations
- **Personalized Content**: Tailored homepage and email experiences

### Implementation Tips:
- Start with product recommendations (highest ROI)
- Use AI for customer segmentation
- Implement conversational AI for support
- Test personalized vs. generic experiences

## 2. Social Commerce Explosion

Social platforms are becoming full-fledged shopping destinations.

### Key Platforms:
- **Instagram Shop**: Native shopping experience
- **TikTok Shop**: Viral product discovery
- **Pinterest Shopping**: High purchase intent
- **YouTube Shopping**: Product links in videos

### Success Strategies:
- Create shoppable content natively
- Partner with creators for product showcases
- Use live shopping for launches and sales
- Integrate social proof into product pages

## 3. Sustainable and Ethical Commerce

Consumers increasingly prefer brands that align with their values.

### Sustainability Initiatives:
- Carbon-neutral shipping options
- Sustainable packaging
- Transparent supply chains
- Circular economy programs (resale, recycling)

### Communication Tips:
- Be specific about your initiatives
- Avoid greenwashing—be authentic
- Make sustainable choices easy for customers
- Share progress and goals publicly

## 4. Augmented Reality Shopping

AR is bridging the gap between online and in-store experiences.

### AR Applications:
- Virtual try-on (fashion, beauty, eyewear)
- 3D product visualization
- Room planners for furniture
- Interactive product demos

### Getting Started:
- Start with your most visual products
- Use AR platforms that integrate with your store
- Promote AR features prominently
- Track engagement and conversion impact

## 5. Subscription and Recurring Revenue

Subscription models create predictable revenue and customer loyalty.

### Subscription Types:
- **Replenishment**: Auto-ship consumables
- **Curation**: Personalized product discovery
- **Access**: Exclusive perks and discounts
- **Membership**: Bundle of benefits

### Success Factors:
- Offer flexibility (pause, skip, cancel)
- Provide genuine value vs. one-time purchase
- Create exclusive subscriber experiences
- Reduce friction in management

## 6. Mobile-First (and Voice) Commerce

Mobile commerce accounts for over 70% of e-commerce traffic.

### Mobile Optimization:
- Native app-like web experiences
- One-click checkout with digital wallets
- Mobile-optimized product imagery
- Thumb-friendly navigation

### Voice Commerce:
- Optimize for voice search queries
- Enable voice reordering
- Integrate with smart home devices
- Focus on simple, repeat purchases

## 7. Headless and Composable Architecture

Technical flexibility is becoming a competitive advantage.

### Benefits:
- Faster site speed
- Greater customization
- Multi-channel publishing
- Easier experimentation

### Considerations:
- Higher initial development cost
- Requires technical expertise
- Best for larger, growing retailers
- Consider hybrid approaches

## 8. Enhanced Fulfillment Expectations

Fast, flexible fulfillment is now table stakes.

### Fulfillment Innovations:
- Same-day and next-day delivery
- Buy online, pick up in store (BOPIS)
- Ship from store for faster delivery
- Real-time tracking and updates

### Customer Expectations:
- Multiple delivery options
- Transparent shipping costs
- Easy returns process
- Sustainable shipping choices

## Conclusion

The e-commerce landscape in 2024 is defined by personalization, sustainability, and seamless omnichannel experiences. Businesses that embrace these trends while maintaining operational excellence will thrive.

---

*Ready to future-proof your e-commerce business? [Get in touch](/contact) for a strategic consultation.*
    `,
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=500&fit=crop',
    category: 'E-commerce',
    author: 'Sarah Ahmed',
    authorImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
    authorBio: 'Sarah is a Senior Full-Stack Developer specializing in e-commerce platforms and Shopify development.',
    date: '2023-12-20',
    readTime: '9 min read',
    featured: false,
    tags: ['E-commerce', 'Trends', 'Online Retail', 'Digital Commerce'],
  },
];

export const categories = ['All', 'SEO', 'Development', 'Marketing', 'Design', 'PPC', 'E-commerce'];
