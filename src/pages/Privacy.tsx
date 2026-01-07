import { motion } from 'framer-motion';
import SEO from '@/components/SEO';
import AnimatedSection from '@/components/AnimatedSection';

const Privacy = () => {
  return (
    <>
      <SEO
        title="Privacy Policy | Meta Minds"
        description="Learn how Meta Minds collects, uses, and protects your personal information. Our privacy policy outlines our commitment to your data security."
      />
      
      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-28 overflow-hidden">
          <div className="absolute inset-0 bg-radial-gradient opacity-30" />
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
            <AnimatedSection className="text-center max-w-3xl mx-auto">
              <h1 className="font-heading text-4xl lg:text-5xl font-bold mb-6">
                Privacy <span className="text-gradient">Policy</span>
              </h1>
              <p className="text-muted-foreground text-lg">
                Last updated: December 2024
              </p>
            </AnimatedSection>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-12 lg:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="max-w-3xl mx-auto prose prose-invert prose-lg"
            >
              <div className="space-y-10">
                <section>
                  <h2 className="font-heading text-2xl font-semibold text-foreground mb-4">
                    1. Introduction
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    At Meta Minds, we take your privacy seriously. This Privacy Policy explains how we collect, 
                    use, disclose, and safeguard your information when you visit our website or use our services. 
                    Please read this privacy policy carefully. If you do not agree with the terms of this privacy 
                    policy, please do not access the site.
                  </p>
                </section>

                <section>
                  <h2 className="font-heading text-2xl font-semibold text-foreground mb-4">
                    2. Information We Collect
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    We may collect information about you in a variety of ways. The information we may collect 
                    on the Site includes:
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2 pl-4">
                    <li><strong className="text-foreground">Personal Data:</strong> Name, email address, phone number, and business information that you voluntarily provide.</li>
                    <li><strong className="text-foreground">Derivative Data:</strong> Information our servers automatically collect, such as IP address, browser type, and access times.</li>
                    <li><strong className="text-foreground">Financial Data:</strong> Payment information for processing transactions securely through our payment providers.</li>
                  </ul>
                </section>

                <section>
                  <h2 className="font-heading text-2xl font-semibold text-foreground mb-4">
                    3. Use of Your Information
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Having accurate information about you permits us to provide you with a smooth, efficient, 
                    and customized experience. Specifically, we may use information collected about you to:
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2 pl-4">
                    <li>Create and manage your account</li>
                    <li>Process transactions and send related information</li>
                    <li>Send you marketing and promotional communications</li>
                    <li>Respond to your comments, questions, and requests</li>
                    <li>Improve our website and services</li>
                    <li>Monitor and analyze usage and trends</li>
                  </ul>
                </section>

                <section>
                  <h2 className="font-heading text-2xl font-semibold text-foreground mb-4">
                    4. Disclosure of Your Information
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We may share information we have collected about you in certain situations. Your information 
                    may be disclosed as follows: by law or to protect rights, to third-party service providers 
                    who assist us in operating our website, and with your consent for any other purpose disclosed 
                    by us when you provide the information.
                  </p>
                </section>

                <section>
                  <h2 className="font-heading text-2xl font-semibold text-foreground mb-4">
                    5. Security of Your Information
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We use administrative, technical, and physical security measures to help protect your personal 
                    information. While we have taken reasonable steps to secure the personal information you provide 
                    to us, please be aware that despite our efforts, no security measures are perfect or impenetrable.
                  </p>
                </section>

                <section>
                  <h2 className="font-heading text-2xl font-semibold text-foreground mb-4">
                    6. Cookies and Tracking
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We may use cookies, web beacons, tracking pixels, and other tracking technologies on the Site 
                    to help customize the Site and improve your experience. You can choose to have your computer 
                    warn you each time a cookie is being sent, or you can choose to turn off all cookies through 
                    your browser settings.
                  </p>
                </section>

                <section>
                  <h2 className="font-heading text-2xl font-semibold text-foreground mb-4">
                    7. Your Rights
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Depending on your location, you may have certain rights regarding your personal information, 
                    including the right to access, correct, or delete your data. To exercise these rights, please 
                    contact us using the information provided below.
                  </p>
                </section>

                <section>
                  <h2 className="font-heading text-2xl font-semibold text-foreground mb-4">
                    8. Contact Us
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    If you have questions or comments about this Privacy Policy, please contact us at:
                  </p>
                  <div className="mt-4 p-4 rounded-xl bg-muted/30 border border-border">
                    <p className="text-foreground font-medium">Meta Minds</p>
                    <p className="text-muted-foreground">Email: hello@metaminds.online</p>
                  </div>
                </section>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Privacy;