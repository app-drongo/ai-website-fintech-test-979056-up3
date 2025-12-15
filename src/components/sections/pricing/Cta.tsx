'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Shield, Zap, TrendingUp } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { useState } from 'react';

const DEFAULT_CTA = {
  title: 'Ready to Transform Your Financial Operations?',
  subtitle:
    'Join thousands of finance teams who trust our platform to streamline their workflows and drive growth.',
  description:
    'Start your free trial today and experience the power of automated financial management. No credit card required.',
  primaryCtaText: 'Start Free Trial',
  primaryCtaHref: '/signup',
  secondaryCtaText: 'Schedule Demo',
  secondaryCtaHref: '/demo',
  features: [
    'Real-time financial analytics',
    'Automated compliance reporting',
    'Advanced security & encryption',
  ],
  trustBadges: [
    { icon: 'Shield', text: 'SOC 2 Certified' },
    { icon: 'Zap', text: '99.9% Uptime' },
    { icon: 'TrendingUp', text: '500+ Customers' },
  ],
  backgroundPattern: true,
  urgencyText: 'Limited time: Get 3 months free with annual plans',
} as const;

type CtaProps = Partial<typeof DEFAULT_CTA>;

export default function Cta(props: CtaProps) {
  const config = { ...DEFAULT_CTA, ...props };
  const navigate = useSmartNavigation();
  const [isHovered, setIsHovered] = useState(false);

  const handlePrimaryClick = () => {
    navigate(config.primaryCtaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Shield':
        return <Shield className="w-4 h-4" />;
      case 'Zap':
        return <Zap className="w-4 h-4" />;
      case 'TrendingUp':
        return <TrendingUp className="w-4 h-4" />;
      default:
        return <Shield className="w-4 h-4" />;
    }
  };

  return (
    <section
      id="cta"
      className="relative bg-gradient-to-br from-primary/5 via-background to-accent/5 py-24 overflow-hidden"
    >
      {config.backgroundPattern && <div className="absolute inset-0 bg-grid-pattern opacity-5" />}

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Card className="bg-card/80 backdrop-blur-sm border-border/50 shadow-2xl max-w-4xl mx-auto">
          <CardContent className="p-12 text-center">
            {/* Urgency Banner */}
            <div className="mb-8">
              <Badge
                variant="secondary"
                className="bg-primary/10 text-primary border-primary/20 px-4 py-2 text-sm font-medium"
              >
                <span data-editable="urgencyText">{config.urgencyText}</span>
              </Badge>
            </div>

            {/* Main Content */}
            <div className="space-y-6 mb-12">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                <span data-editable="title">{config.title}</span>
              </h2>

              <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                <span data-editable="subtitle">{config.subtitle}</span>
              </p>

              <p className="text-lg text-muted-foreground max-w-xl mx-auto">
                <span data-editable="description">{config.description}</span>
              </p>
            </div>

            {/* Features List */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
              {config.features.map((feature, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-center space-x-2 text-muted-foreground"
                >
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  <span className="text-sm font-medium" data-editable={`features[${idx}]`}>
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                onClick={handlePrimaryClick}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                data-editable-href="primaryCtaHref"
                data-href={config.primaryCtaHref}
              >
                <span data-editable="primaryCtaText">{config.primaryCtaText}</span>
                <ArrowRight
                  className={`ml-2 w-5 h-5 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`}
                />
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="border-border hover:bg-accent hover:text-accent-foreground px-8 py-4 text-lg font-semibold transition-all duration-300"
                onClick={handleSecondaryClick}
                data-editable-href="secondaryCtaHref"
                data-href={config.secondaryCtaHref}
              >
                <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap justify-center items-center gap-8 pt-8 border-t border-border/50">
              {config.trustBadges.map((badge, idx) => (
                <div
                  key={idx}
                  className="flex items-center space-x-2 text-muted-foreground hover:text-foreground transition-colors duration-200"
                >
                  {getIcon(badge.icon)}
                  <span className="text-sm font-medium" data-editable={`trustBadges[${idx}].text`}>
                    {badge.text}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
