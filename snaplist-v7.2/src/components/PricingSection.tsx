import React, { useState } from 'react';
import { Check, Sparkles, Zap, Crown, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

const tiers = [
  {
    name: 'Hobbyist',
    price: '$0',
    description: 'Perfect for occasional sellers.',
    features: [
      '5 AI Listings / month',
      'Basic SEO Titles',
      'Standard Descriptions',
      '1-Click Background Removal',
      'Multi-language Support',
      'Community Support'
    ],
    cta: 'Start for Free',
    icon: Sparkles,
    color: 'text-gray-900',
    bg: 'bg-gray-50',
    button: 'bg-white text-gray-900 border border-gray-200 hover:bg-gray-50',
    popular: false
  },
  {
    name: 'Pro Seller',
    price: '$29',
    period: '/mo',
    description: 'For power sellers scaling up.',
    features: [
      'Unlimited AI Listings',
      'Competitor Spy Mode',
      'Market Lens™ Analytics',
      'Viral Social Media Content',
      'AI Image Enhancer',
      'Barcode Scanner',
      'Multi-Platform Formats (eBay, Etsy)',
      'Priority Support'
    ],
    cta: 'Get Started',
    icon: Zap,
    color: 'text-indigo-600',
    bg: 'bg-indigo-50',
    button: 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-200',
    popular: true
  },
  {
    name: 'Enterprise',
    price: '$99',
    period: '/mo',
    description: 'Custom solutions for big brands.',
    features: [
      'API Access',
      'Custom Brand Voice',
      'Dedicated Account Manager',
      'Bulk Competitor Analysis',
      'Team Collaboration',
      'SLA & Uptime Guarantee'
    ],
    cta: 'Contact Sales',
    icon: Crown,
    color: 'text-rose-600',
    bg: 'bg-rose-50',
    button: 'bg-white text-gray-900 border border-gray-200 hover:bg-gray-50',
    popular: false
  }
];

export function PricingSection() {
  const [loadingTier, setLoadingTier] = useState<string | null>(null);

  const handleSubscribe = async (tierName: string) => {
    if (tierName === 'Hobbyist') return; // Free tier
    
    setLoadingTier(tierName);
    try {
      const response = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ plan: tierName }),
      });

      const data = await response.json();

      if (data.url) {
        window.location.href = data.url;
      } else {
        alert(data.error || 'Something went wrong. Please check if Stripe is configured.');
      }
    } catch (error) {
      console.error('Payment error:', error);
      alert('Failed to start payment. Please try again.');
    } finally {
      setLoadingTier(null);
    }
  };

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-lg text-gray-500">
            Choose the plan that fits your selling volume. No hidden fees.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={cn(
                "relative rounded-3xl p-8 xl:p-10 transition-all duration-300",
                tier.popular 
                  ? "bg-white ring-2 ring-indigo-600 shadow-xl scale-105 z-10" 
                  : "bg-white ring-1 ring-gray-200 hover:shadow-lg"
              )}
            >
              {tier.popular && (
                <div className="absolute -top-5 left-0 right-0 flex justify-center">
                  <span className="bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide shadow-sm">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="flex items-center justify-between mb-4">
                <h3 className={cn("text-lg font-semibold", tier.color)}>
                  {tier.name}
                </h3>
                <div className={cn("p-2 rounded-lg", tier.bg)}>
                  <tier.icon className={cn("w-5 h-5", tier.color)} />
                </div>
              </div>

              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-bold tracking-tight text-gray-900">
                  {tier.price}
                </span>
                {tier.period && (
                  <span className="text-sm font-semibold text-gray-500">
                    {tier.period}
                  </span>
                )}
              </div>

              <p className="text-sm text-gray-500 mb-8 h-10">
                {tier.description}
              </p>

              <ul className="space-y-4 mb-8">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-emerald-500 shrink-0" />
                    <span className="text-sm text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>

              <button 
                onClick={() => handleSubscribe(tier.name)}
                disabled={!!loadingTier}
                className={cn(
                "w-full py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2",
                tier.button,
                loadingTier === tier.name && "opacity-75 cursor-not-allowed"
              )}>
                {loadingTier === tier.name ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  tier.cta
                )}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
