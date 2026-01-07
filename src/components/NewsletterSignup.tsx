import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, CheckCircle, Loader2, Send, Gift, Zap, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { z } from 'zod';
import { supabase } from '@/integrations/supabase/client';

const emailSchema = z.string().trim().email({ message: "Please enter a valid email address" }).max(255);

interface NewsletterSignupProps {
  className?: string;
  variant?: 'default' | 'compact';
}

const benefits = [
  { icon: Zap, text: 'Weekly growth tips' },
  { icon: BookOpen, text: 'Exclusive guides' },
  { icon: Gift, text: 'Early access to resources' },
];

const NewsletterSignup = ({ className, variant = 'default' }: NewsletterSignupProps) => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Validate email
    const result = emailSchema.safeParse(email);
    if (!result.success) {
      setErrorMessage(result.error.errors[0].message);
      return;
    }

    setStatus('loading');

    try {
      const { data, error } = await supabase.functions.invoke('newsletter-subscribe', {
        body: { email: result.data },
      });

      if (error) {
        throw new Error(error.message || 'Failed to subscribe');
      }

      // Success state
      setStatus('success');
      toast.success('Welcome aboard! Check your email for confirmation.');
      setEmail('');

      // Reset after 3 seconds
      setTimeout(() => setStatus('idle'), 3000);
    } catch (error: any) {
      console.error('Newsletter subscription error:', error);
      setStatus('error');
      setErrorMessage(error.message || 'Something went wrong. Please try again.');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  if (variant === 'compact') {
    return (
      <div className={cn('w-full', className)}>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={status === 'loading' || status === 'success'}
              className="pl-12 h-12 bg-muted/50 border-border rounded-full"
            />
          </div>
          <Button
            type="submit"
            disabled={status === 'loading' || status === 'success'}
            className="h-12 px-8 bg-gradient-primary text-primary-foreground font-semibold rounded-full"
          >
            {status === 'loading' ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : status === 'success' ? (
              <>
                <CheckCircle className="w-5 h-5 mr-2" />
                Subscribed!
              </>
            ) : (
              <>
                Subscribe
                <Send className="w-4 h-4 ml-2" />
              </>
            )}
          </Button>
        </form>
        {errorMessage && (
          <p className="text-destructive text-sm mt-2 text-center">{errorMessage}</p>
        )}
      </div>
    );
  }

  return (
    <div className={cn('w-full', className)}>
      <motion.div 
        whileHover={{ scale: 1.01 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="group relative rounded-3xl overflow-hidden p-8 lg:p-12 glass-card border-gradient newsletter-hover"
      >
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 transition-opacity duration-300 group-hover:opacity-0" />
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-secondary/10 rounded-full blur-3xl" />

        <div className="relative z-10">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary text-sm font-medium mb-4">
                  <Mail className="w-4 h-4" />
                  Newsletter
                </span>
                <h3 className="font-heading text-2xl lg:text-3xl font-bold mb-4 text-foreground transition-colors duration-300">
                  Get <span className="text-gradient">Growth Insights</span> Weekly
                </h3>
                <p className="text-muted-foreground mb-6 transition-colors duration-300">
                  Join 5,000+ marketers and founders getting actionable tips to grow their business.
                </p>

                {/* Benefits */}
                <div className="flex flex-wrap gap-4">
                  {benefits.map((benefit, index) => (
                    <motion.div
                      key={benefit.text}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="flex items-center gap-2 text-sm"
                    >
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <benefit.icon className="w-4 h-4 text-primary" />
                      </div>
                      <span className="benefit-text text-muted-foreground transition-colors duration-300">{benefit.text}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setErrorMessage('');
                    }}
                    disabled={status === 'loading' || status === 'success'}
                    className={cn(
                      "pl-12 h-14 bg-background/50 border-border rounded-xl text-base",
                      errorMessage && "border-destructive focus-visible:ring-destructive"
                    )}
                  />
                </div>
                
                {errorMessage && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-destructive text-sm"
                  >
                    {errorMessage}
                  </motion.p>
                )}

                <Button
                  type="submit"
                  disabled={status === 'loading' || status === 'success'}
                  size="lg"
                  className="w-full h-14 bg-gradient-primary text-primary-foreground font-semibold text-base rounded-xl"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin mr-2" />
                      Subscribing...
                    </>
                  ) : status === 'success' ? (
                    <>
                      <CheckCircle className="w-5 h-5 mr-2" />
                      You're In!
                    </>
                  ) : (
                    <>
                      Subscribe Now
                      <Send className="w-5 h-5 ml-2" />
                    </>
                  )}
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  No spam, unsubscribe anytime. By subscribing you agree to our privacy policy.
                </p>
              </form>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default NewsletterSignup;
