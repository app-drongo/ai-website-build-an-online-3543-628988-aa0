'use client';

import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Gem, Heart, Sparkles, Crown, Star, Gift, Palette, Shield, Award } from 'lucide-react';

export default function Features() {
  const router = useRouter();

  // ACTION_PLACEHOLDER_START
  const handlePrimaryAction = () => {
    router.push('/products');
  };
  const handleSecondaryAction = () => {
    router.push('/about');
  };
  // ACTION_PLACEHOLDER_END

  const features = [
    {
      icon: Gem,
      title: 'Premium Gemstones',
      description:
        'Hand-selected natural gemstones sourced ethically from trusted suppliers worldwide.',
      badge: 'Quality',
    },
    {
      icon: Heart,
      title: 'Handcrafted with Love',
      description:
        'Each piece is meticulously crafted by skilled artisans with decades of experience.',
      badge: 'Artisan Made',
    },
    {
      icon: Sparkles,
      title: 'Unique Designs',
      description: 'One-of-a-kind pieces that reflect your individual style and personality.',
      badge: 'Exclusive',
    },
    {
      icon: Crown,
      title: 'Heirloom Quality',
      description: 'Built to last generations with premium materials and expert craftsmanship.',
      badge: 'Durability',
    },
    {
      icon: Star,
      title: 'Custom Creations',
      description: 'Personalized jewelry designed specifically for your vision and preferences.',
      badge: 'Bespoke',
    },
    {
      icon: Gift,
      title: 'Perfect Gifting',
      description: 'Elegant packaging and personalized touches make every piece gift-ready.',
      badge: 'Gift Ready',
    },
    {
      icon: Palette,
      title: 'Artistic Vision',
      description: 'Contemporary designs that blend traditional techniques with modern aesthetics.',
      badge: 'Design',
    },
    {
      icon: Shield,
      title: 'Lifetime Warranty',
      description: 'Comprehensive warranty covering craftsmanship and material defects.',
      badge: 'Guarantee',
    },
    {
      icon: Award,
      title: 'Award Winning',
      description: 'Recognized by jewelry associations for excellence in artisan craftsmanship.',
      badge: 'Certified',
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Artisan Excellence
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Why Choose
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Artisan Bloom Jewelry
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Discover the difference that comes with authentic handcrafted jewelry, where every piece
            tells a story of passion, skill, and timeless beauty.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="group relative overflow-hidden border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <CardHeader className="relative">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="size-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {feature.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="relative">
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-primary/20 transition-colors duration-300" />
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">Ready to discover your perfect piece?</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={handlePrimaryAction}
              className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              Shop Now
            </Button>
            <Button
              onClick={handleSecondaryAction}
              variant="outline"
              className="px-6 py-3 border border-border rounded-lg font-medium hover:bg-accent transition-colors"
            >
              Meet Our Artisans
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
