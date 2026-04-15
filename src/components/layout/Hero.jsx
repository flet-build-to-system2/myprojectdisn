import React from 'react';
import { Button } from '../ui';
import { ArrowRight, Play, Star, Zap, Shield, BarChart3 } from 'lucide-react';

const stats = [
  { value: '10K+', label: 'Active Users' },
  { value: '99.9%', label: 'Uptime' },
  { value: '4.9/5', label: 'Rating', icon: Star },
];

const heroFeatures = [
  { icon: Zap, text: 'Lightning fast setup' },
  { icon: Shield, text: 'Enterprise security' },
  { icon: BarChart3, text: 'Real-time analytics' },
];

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 lg:pt-20"
      aria-label="Hero"
    >
      {/* Background */}
      <div className="absolute inset-0 gradient-dark" />
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary-500/30 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-accent-500/20 via-transparent to-transparent" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="container-custom relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 mb-8 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse-slow" />
            <span className="text-caption text-white/90 font-medium">
              Now in Public Beta — Try it free
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-h1 md:text-[56px] lg:text-h1 text-white mb-6 text-balance animate-fade-in-up">
            Build smarter with{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600">
              intelligent
            </span>{' '}
            workflows
          </h1>

          {/* Subtitle */}
          <p className="text-body lg:text-lg text-white/70 mb-10 max-w-2xl mx-auto text-balance animate-fade-in-up animation-delay-100">
            Streamline your operations, unlock actionable insights, and scale your business
            with our all-in-one platform designed for modern teams.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 animate-fade-in-up animation-delay-200">
            <Button
              variant="primary"
              size="lg"
              icon={<ArrowRight className="w-5 h-5" />}
              iconPosition="right"
            >
              Start Free Trial
            </Button>
            <Button
              variant="light"
              size="lg"
              icon={<Play className="w-5 h-5" />}
              className="text-white border-white/20 hover:bg-white/20"
            >
              Watch Demo
            </Button>
          </div>

          {/* Feature Pills */}
          <div className="flex flex-wrap items-center justify-center gap-6 mb-16 animate-fade-in-up animation-delay-300">
            {heroFeatures.map((feature) => (
              <div key={feature.text} className="flex items-center gap-2 text-white/60">
                <feature.icon className="w-4 h-4 text-primary-400" />
                <span className="text-caption-sm">{feature.text}</span>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-lg mx-auto animate-fade-in-up animation-delay-400">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <span className="text-h3 text-white font-bold">{stat.value}</span>
                  {stat.icon && <stat.icon className="w-4 h-4 text-primary-400" />}
                </div>
                <span className="text-caption-sm text-white/50">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Dashboard Preview */}
        <div className="mt-16 lg:mt-24 max-w-5xl mx-auto animate-fade-in-up animation-delay-500">
          <div className="relative rounded-xl overflow-hidden shadow-large border border-white/10">
            <div className="bg-dark-700 px-4 py-3 flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="flex-1 text-center">
                <div className="inline-block px-4 py-1 rounded-md bg-white/5 text-caption-sm text-white/40">
                  app.orbit.io/dashboard
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-dark-800 to-dark p-6 lg:p-10">
              {/* Mock Dashboard UI */}
              <div className="grid grid-cols-4 gap-4 mb-6">
                {[
                  { label: 'Revenue', value: '$48.2K', change: '+12.5%' },
                  { label: 'Users', value: '2,430', change: '+8.2%' },
                  { label: 'Conversion', value: '3.24%', change: '+2.1%' },
                  { label: 'Avg. Session', value: '4m 32s', change: '+5.7%' },
                ].map((metric) => (
                  <div
                    key={metric.label}
                    className="bg-white/5 rounded-lg p-4 border border-white/10"
                  >
                    <p className="text-caption-sm text-white/50 mb-1">{metric.label}</p>
                    <p className="text-h4 text-white">{metric.value}</p>
                    <p className="text-caption-sm text-green-400 mt-1">{metric.change}</p>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2 bg-white/5 rounded-lg p-4 border border-white/10 h-40 flex items-center justify-center">
                  <div className="w-full px-4">
                    <div className="flex items-end justify-between gap-2 h-24">
                      {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map((h, i) => (
                        <div
                          key={i}
                          className="flex-1 bg-gradient-to-t from-primary-600 to-primary-400 rounded-t-sm opacity-80"
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="bg-white/5 rounded-lg p-4 border border-white/10 h-40 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 rounded-full border-4 border-primary-500 border-t-accent-400 mx-auto mb-2" />
                    <p className="text-caption-sm text-white/50">Traffic</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Glow effect behind dashboard */}
          <div className="absolute -inset-4 bg-gradient-to-r from-primary-600/20 via-accent-500/10 to-primary-600/20 blur-3xl -z-10" />
        </div>
      </div>
    </section>
  );
}
