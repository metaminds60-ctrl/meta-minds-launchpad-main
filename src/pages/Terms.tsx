import { motion } from 'framer-motion';
import SEO from '@/components/SEO';
import AnimatedSection from '@/components/AnimatedSection';

const Terms = () => {
  return (
    <>
      <SEO
        title="Terms of Service | Meta Minds"
        description="Read the Terms of Service for Meta Minds. Understand your rights and responsibilities when using our digital marketing and web development services."
      />
      
      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-28 overflow-hidden">
          <div className="absolute inset-0 bg-radial-gradient opacity-30" />
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
            <AnimatedSection className="text-center max-w-3xl mx-auto">
              <h1 className="font-heading text-4xl lg:text-5xl font-bold mb-6">
                Terms of <span className="text-gradient">Service</span>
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
                    1. Agreement to Terms
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    By accessing or using the services provided by Meta Minds, you agree to be bound by these 
                    Terms of Service and all applicable laws and regulations. If you do not agree with any of 
                    these terms, you are prohibited from using or accessing our services.
                  </p>
                </section>

                <section>
                  <h2 className="font-heading text-2xl font-semibold text-foreground mb-4">
                    2. Services Description
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Meta Minds provides web development, SEO optimization, digital marketing, and related 
                    services. The specific deliverables, timelines, and terms for each project will be outlined 
                    in a separate service agreement or proposal provided to clients before project commencement.
                  </p>
                </section>

                <section>
                  <h2 className="font-heading text-2xl font-semibold text-foreground mb-4">
                    3. Intellectual Property
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Unless otherwise stated in a specific service agreement:
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2 pl-4">
                    <li>All content, features, and functionality of our website are owned by Meta Minds</li>
                    <li>Client materials provided to us remain the property of the client</li>
                    <li>Upon full payment, clients receive ownership of deliverables created specifically for them</li>
                    <li>We retain the right to showcase completed work in our portfolio unless otherwise agreed</li>
                  </ul>
                </section>

                <section>
                  <h2 className="font-heading text-2xl font-semibold text-foreground mb-4">
                    4. Payment Terms
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Payment terms are specified in individual service agreements. General terms include:
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2 pl-4">
                    <li>A deposit may be required before work commences</li>
                    <li>Invoices are due within the timeframe specified on the invoice</li>
                    <li>Late payments may incur additional fees or project suspension</li>
                    <li>All prices are subject to applicable taxes</li>
                  </ul>
                </section>

                <section>
                  <h2 className="font-heading text-2xl font-semibold text-foreground mb-4">
                    5. Client Responsibilities
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Clients agree to:
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2 pl-4">
                    <li>Provide accurate and complete information necessary for project completion</li>
                    <li>Respond to requests for feedback and approvals in a timely manner</li>
                    <li>Ensure all materials provided do not infringe on third-party rights</li>
                    <li>Make payments according to agreed-upon schedules</li>
                  </ul>
                </section>

                <section>
                  <h2 className="font-heading text-2xl font-semibold text-foreground mb-4">
                    6. Limitation of Liability
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Meta Minds shall not be liable for any indirect, incidental, special, consequential, or 
                    punitive damages resulting from your use of our services. Our total liability shall not 
                    exceed the amount paid by the client for the specific service in question.
                  </p>
                </section>

                <section>
                  <h2 className="font-heading text-2xl font-semibold text-foreground mb-4">
                    7. Confidentiality
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Both parties agree to maintain the confidentiality of any proprietary or sensitive 
                    information shared during the course of our engagement. This obligation survives the 
                    termination of any service agreement.
                  </p>
                </section>

                <section>
                  <h2 className="font-heading text-2xl font-semibold text-foreground mb-4">
                    8. Termination
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Either party may terminate services with written notice as specified in the service 
                    agreement. Upon termination, clients are responsible for payment for all work completed 
                    up to the termination date.
                  </p>
                </section>

                <section>
                  <h2 className="font-heading text-2xl font-semibold text-foreground mb-4">
                    9. Modifications to Terms
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We reserve the right to modify these terms at any time. Changes will be effective 
                    immediately upon posting to our website. Your continued use of our services following 
                    any changes indicates your acceptance of the new terms.
                  </p>
                </section>

                <section>
                  <h2 className="font-heading text-2xl font-semibold text-foreground mb-4">
                    10. Contact Information
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    For questions about these Terms of Service, please contact us:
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

export default Terms;