'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ChevronDown, ChevronUp, HelpCircle, Shield, CreditCard, Users } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FAQ = {
  title: 'Frequently Asked Questions',
  subtitle: 'Everything you need to know about our financial platform',
  description: "Can't find the answer you're looking for? Reach out to our customer support team.",
  ctaText: 'Contact Support',
  ctaHref: '/contact',
  faqs: [
    {
      id: '1',
      category: 'Security',
      icon: 'Shield',
      question: 'How secure is my financial data?',
      answer:
        'We use bank-level encryption (AES-256) and are SOC 2 Type II certified. Your data is protected with multi-factor authentication, real-time fraud monitoring, and we never store sensitive payment information on our servers.',
    },
    {
      id: '2',
      category: 'Billing',
      icon: 'CreditCard',
      question: 'What payment methods do you accept?',
      answer:
        'We accept all major credit cards (Visa, MasterCard, American Express), bank transfers (ACH), and wire transfers. For enterprise clients, we also offer custom billing arrangements and net payment terms.',
    },
    {
      id: '3',
      category: 'Account',
      icon: 'Users',
      question: 'Can I add team members to my account?',
      answer:
        'Yes! Our Professional and Enterprise plans support multiple team members with role-based permissions. You can invite unlimited users and control their access to different features and financial data.',
    },
    {
      id: '4',
      category: 'Security',
      icon: 'Shield',
      question: 'Do you offer API access for integrations?',
      answer:
        'Absolutely. We provide RESTful APIs with comprehensive documentation, webhooks for real-time updates, and SDKs for popular programming languages. All API calls are secured with OAuth 2.0 authentication.',
    },
    {
      id: '5',
      category: 'Billing',
      icon: 'CreditCard',
      question: 'Can I change or cancel my plan anytime?',
      answer:
        'Yes, you can upgrade, downgrade, or cancel your subscription at any time. Changes take effect at your next billing cycle, and we provide prorated refunds for downgrades within the first 30 days.',
    },
    {
      id: '6',
      category: 'Account',
      icon: 'Users',
      question: 'What kind of customer support do you provide?',
      answer:
        'We offer 24/7 email support for all plans, live chat for Professional plans, and dedicated phone support for Enterprise clients. Our average response time is under 2 hours during business days.',
    },
  ],
} as const;

type FaqProps = Partial<typeof DEFAULT_FAQ>;

export default function Faq(props: FaqProps) {
  const config = { ...DEFAULT_FAQ, ...props };
  const navigate = useSmartNavigation();
  const [openItems, setOpenItems] = useState<string[]>([]);

  const toggleItem = (id: string) => {
    setOpenItems(prev => (prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]));
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Shield':
        return <Shield className="w-5 h-5" />;
      case 'CreditCard':
        return <CreditCard className="w-5 h-5" />;
      case 'Users':
        return <Users className="w-5 h-5" />;
      default:
        return <HelpCircle className="w-5 h-5" />;
    }
  };

  const categories = Array.from(new Set(config.faqs.map(faq => faq.category)));

  return (
    <section id="faq" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-6 max-w-2xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <p className="text-muted-foreground">
            <span data-editable="description">{config.description}</span>
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category, idx) => (
            <div
              key={category}
              className="bg-secondary text-secondary-foreground px-4 py-2 rounded-full text-sm font-medium"
            >
              <span data-editable={`categories[${idx}]`}>{category}</span>
            </div>
          ))}
        </div>

        {/* FAQ Items */}
        <div className="space-y-4 mb-16">
          {config.faqs.map((faq, idx) => {
            const isOpen = openItems.includes(faq.id);

            return (
              <Card key={faq.id} className="bg-card text-card-foreground border-border">
                <CardContent className="p-0">
                  <button
                    onClick={() => toggleItem(faq.id)}
                    className="w-full p-6 text-left hover:bg-accent hover:text-accent-foreground transition-colors duration-200 flex items-center justify-between group"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${faq.id}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="text-primary group-hover:text-accent-foreground transition-colors">
                        {getIcon(faq.icon)}
                      </div>
                      <h3 className="text-lg font-semibold">
                        <span data-editable={`faqs[${idx}].question`}>{faq.question}</span>
                      </h3>
                    </div>
                    <div className="text-muted-foreground group-hover:text-accent-foreground transition-colors">
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5" />
                      ) : (
                        <ChevronDown className="w-5 h-5" />
                      )}
                    </div>
                  </button>

                  {isOpen && (
                    <div
                      id={`faq-answer-${faq.id}`}
                      className="px-6 pb-6 animate-in slide-in-from-top-2 duration-200"
                    >
                      <div className="pl-9 text-muted-foreground leading-relaxed">
                        <span data-editable={`faqs[${idx}].answer`}>{faq.answer}</span>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center bg-muted text-muted-foreground p-8 rounded-lg">
          <h3 className="text-xl font-semibold mb-4 text-foreground">Still have questions?</h3>
          <p className="mb-6">
            Our support team is here to help you get the most out of our platform.
          </p>
          <Button
            onClick={() => navigate(config.ctaHref)}
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <span data-editable="ctaText">{config.ctaText}</span>
          </Button>
        </div>
      </div>
    </section>
  );
}
