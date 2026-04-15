import React from 'react';
import { Card } from '../ui';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'VP of Engineering',
    company: 'TechFlow',
    avatar: 'SC',
    rating: 5,
    quote:
      'Orbit has completely transformed how our engineering team collaborates. We\'ve cut our deployment time by 60% and the analytics give us insights we never had before.',
  },
  {
    name: 'Marcus Johnson',
    role: 'Product Manager',
    company: 'ScaleUp Inc.',
    avatar: 'MJ',
    rating: 5,
    quote:
      'The intuitive interface and powerful integrations made onboarding seamless. Our team adopted it within days, not weeks. Best tool investment we\'ve made.',
  },
  {
    name: 'Emily Rodriguez',
    role: 'CTO',
    company: 'DataPrime',
    avatar: 'ER',
    rating: 5,
    quote:
      'Security was our top concern and Orbit delivered. SOC 2 compliant, excellent access controls, and the support team is incredibly responsive.',
  },
  {
    name: 'David Park',
    role: 'Head of Operations',
    company: 'CloudSync',
    avatar: 'DP',
    rating: 5,
    quote:
      'We evaluated dozens of platforms before choosing Orbit. The combination of features, pricing, and ease of use is unmatched in the market.',
  },
  {
    name: 'Lisa Thompson',
    role: 'Engineering Lead',
    company: 'BuildFast',
    avatar: 'LT',
    rating: 5,
    quote:
      'From setup to daily use, everything just works. The real-time dashboards help me keep stakeholders informed without manual reporting.',
  },
  {
    name: 'James Wilson',
    role: 'Director of IT',
    company: 'Enterprise Co.',
    avatar: 'JW',
    rating: 5,
    quote:
      'The enterprise plan with custom SLA has been perfect for our organization. Dedicated support and on-premise deployment options sealed the deal.',
  },
];

const companies = ['TechFlow', 'ScaleUp Inc.', 'DataPrime', 'CloudSync', 'BuildFast', 'Enterprise Co.'];

export default function Testimonials() {
  return (
    <section className="section-padding bg-white" id="testimonials" aria-label="Testimonials">
      <div className="container-custom">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-50 text-primary-700 text-caption-sm font-semibold mb-4">
            Testimonials
          </span>
          <h2 className="text-h2 mb-4">Loved by teams worldwide</h2>
          <p className="text-body text-neutral-500">
            See what industry leaders are saying about their experience with Orbit.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.name}
              variant="elevated"
              padding="lg"
              hover
              className="flex flex-col"
            >
              {/* Quote Icon */}
              <Quote className="w-8 h-8 text-primary-200 mb-4" />

              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary-500 text-primary-500" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-body text-neutral-600 mb-6 flex-grow italic">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-neutral-100">
                <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-white font-semibold text-caption">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="text-caption font-semibold text-dark">{testimonial.name}</p>
                  <p className="text-caption-sm text-neutral-500">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Company Logos Bar */}
        <div className="text-center">
          <p className="text-caption-sm text-neutral-400 mb-8">Trusted by teams at</p>
          <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-12">
            {companies.map((company) => (
              <div
                key={company}
                className="text-h4 font-bold text-neutral-300 hover:text-neutral-400 transition-colors cursor-default"
              >
                {company}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
