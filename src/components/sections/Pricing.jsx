import React, { useState } from 'react';
import { Button, Card } from '../ui';
import { Check, Sparkles } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    description: 'Perfect for individuals and small projects',
    monthlyPrice: 0,
    yearlyPrice: 0,
    cta: 'Get Started Free',
    variant: 'outline',
    features: [
      'Up to 3 projects',
      'Basic analytics',
      'Community support',
      '1 GB storage',
      'API access',
    ],
    notIncluded: [
      'Custom integrations',
      'Priority support',
      'Team collaboration',
    ],
  },
  {
    name: 'Professional',
    description: 'Best for growing teams and businesses',
    monthlyPrice: 29,
    yearlyPrice: 24,
    cta: 'Start Free Trial',
    variant: 'primary',
    popular: true,
    features: [
      'Unlimited projects',
      'Advanced analytics',
      'Priority support',
      '50 GB storage',
      'API access',
      'Custom integrations',
      'Team collaboration',
      'SSO authentication',
    ],
  },
  {
    name: 'Enterprise',
    description: 'For large organizations with custom needs',
    monthlyPrice: 99,
    yearlyPrice: 79,
    cta: 'Contact Sales',
    variant: 'dark',
    features: [
      'Everything in Professional',
      'Unlimited storage',
      '24/7 dedicated support',
      'Custom SLA',
      'Advanced security',
      'On-premise deployment',
      'Custom contracts',
    ],
  },
];

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(true);

  return (
    <section className="section-padding gradient-subtle" id="pricing" aria-label="Pricing">
      <div className="container-custom">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-50 text-primary-700 text-caption-sm font-semibold mb-4">
            Pricing
          </span>
          <h2 className="text-h2 mb-4">Simple, transparent pricing</h2>
          <p className="text-body text-neutral-500 mb-8">
            Choose the plan that fits your needs. Upgrade or downgrade at any time.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center gap-4 p-1.5 bg-white rounded-lg border border-neutral-200 shadow-soft">
            <button
              className={`px-5 py-2 rounded-md text-caption font-medium transition-all ${
                !isYearly
                  ? 'bg-dark text-white shadow-soft'
                  : 'text-neutral-500 hover:text-dark'
              }`}
              onClick={() => setIsYearly(false)}
            >
              Monthly
            </button>
            <button
              className={`px-5 py-2 rounded-md text-caption font-medium transition-all ${
                isYearly
                  ? 'bg-dark text-white shadow-soft'
                  : 'text-neutral-500 hover:text-dark'
              }`}
              onClick={() => setIsYearly(true)}
            >
              Yearly
              <span className="ml-1.5 text-primary-600 text-caption-sm">Save 20%</span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {plans.map((plan) => {
            const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice;
            return (
              <Card
                key={plan.name}
                variant={plan.popular ? 'elevated' : 'default'}
                padding="xl"
                className={`relative flex flex-col ${
                  plan.popular
                    ? 'border-2 border-primary-500 shadow-medium scale-[1.02] lg:scale-105 z-10'
                    : ''
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full gradient-primary text-white text-caption-sm font-semibold shadow-soft">
                      <Sparkles className="w-3.5 h-3.5" />
                      Most Popular
                    </span>
                  </div>
                )}

                {/* Plan Header */}
                <div className="mb-6">
                  <h3 className="text-h4 mb-2">{plan.name}</h3>
                  <p className="text-caption-sm text-neutral-500">{plan.description}</p>
                </div>

                {/* Price */}
                <div className="mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-h1 text-dark">${price}</span>
                    {price > 0 && (
                      <span className="text-body text-neutral-500">/month</span>
                    )}
                  </div>
                  {isYearly && price > 0 && (
                    <p className="text-caption-sm text-neutral-400 mt-1">
                      Billed annually (${price * 12}/year)
                    </p>
                  )}
                </div>

                {/* CTA */}
                <Button
                  variant={plan.variant}
                  size="md"
                  fullWidth
                  className="mb-8"
                >
                  {plan.cta}
                </Button>

                {/* Features */}
                <div className="space-y-3 mb-6">
                  <p className="text-caption font-semibold text-dark">What's included:</p>
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-green-600" />
                      </div>
                      <span className="text-caption text-neutral-600">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Not Included */}
                {plan.notIncluded && (
                  <div className="space-y-3 pt-4 border-t border-neutral-100">
                    {plan.notIncluded.map((feature) => (
                      <div key={feature} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-neutral-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-neutral-400 text-sm">—</span>
                        </div>
                        <span className="text-caption text-neutral-400">{feature}</span>
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
