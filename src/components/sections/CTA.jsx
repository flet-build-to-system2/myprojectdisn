import React from 'react';
import { Button } from '../ui';
import { ArrowRight, Rocket } from 'lucide-react';

export default function CTA() {
  return (
    <section className="section-padding relative overflow-hidden" aria-label="Call to action">
      {/* Background */}
      <div className="absolute inset-0 gradient-dark" />
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl" />
        {/* Grid */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)`,
            backgroundSize: '80px 80px',
          }}
        />
      </div>

      <div className="container-custom relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Icon */}
          <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 flex items-center justify-center mx-auto mb-8">
            <Rocket className="w-8 h-8 text-primary-400" />
          </div>

          {/* Heading */}
          <h2 className="text-h1 md:text-[56px] text-white mb-6 text-balance">
            Start building{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400">
              today
            </span>
          </h2>

          {/* Subtitle */}
          <p className="text-body lg:text-lg text-white/60 mb-10 max-w-xl mx-auto text-balance">
            Join 10,000+ teams already using Orbit. Free to start, no credit card required.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              variant="primary"
              size="lg"
              icon={<ArrowRight className="w-5 h-5" />}
              iconPosition="right"
            >
              Get Started Free
            </Button>
            <Button
              variant="light"
              size="lg"
              className="text-white border-white/20 hover:bg-white/20"
            >
              Schedule a Demo
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center justify-center gap-6 mt-12">
            {[
              'No credit card required',
              '14-day free trial',
              'Cancel anytime',
            ].map((indicator) => (
              <div key={indicator} className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary-500" />
                <span className="text-caption-sm text-white/50">{indicator}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
