import React from 'react';
import { Card } from '../ui';
import {
  Zap,
  Shield,
  BarChart3,
  Users,
  Layers,
  Clock,
  ArrowUpRight,
} from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Deploy in seconds with our streamlined onboarding process. No complex setup required.',
    color: 'from-amber-500 to-orange-600',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'Bank-grade encryption and SOC 2 compliance to keep your data safe and secure.',
    color: 'from-green-500 to-emerald-600',
  },
  {
    icon: BarChart3,
    title: 'Advanced Analytics',
    description: 'Real-time dashboards and custom reports to make data-driven decisions confidently.',
    color: 'from-blue-500 to-cyan-600',
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Seamless workflows for teams of any size. Share, comment, and approve in one place.',
    color: 'from-purple-500 to-violet-600',
  },
  {
    icon: Layers,
    title: 'Powerful Integrations',
    description: 'Connect with 200+ tools you already use. Slack, Jira, GitHub, and many more.',
    color: 'from-pink-500 to-rose-600',
  },
  {
    icon: Clock,
    title: '24/7 Support',
    description: 'Dedicated support team available around the clock. Average response time under 2 hours.',
    color: 'from-indigo-500 to-blue-600',
  },
];

export default function Features() {
  return (
    <section className="section-padding bg-white" id="features" aria-label="Features">
      <div className="container-custom">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-50 text-primary-700 text-caption-sm font-semibold mb-4">
            Features
          </span>
          <h2 className="text-h2 mb-4">Everything you need to scale</h2>
          <p className="text-body text-neutral-500">
            A comprehensive suite of tools designed to help your team work smarter,
            move faster, and deliver exceptional results.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <Card
              key={feature.title}
              variant="elevated"
              padding="lg"
              hover
              className="group relative overflow-hidden"
            >
              {/* Icon */}
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.color} flex items-center justify-center mb-5 transition-transform group-hover:scale-110`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-h4 mb-3">{feature.title}</h3>
              <p className="text-body text-neutral-500 mb-4">{feature.description}</p>

              {/* Link */}
              <a
                href="#"
                className="inline-flex items-center gap-1 text-caption font-semibold text-primary-600 hover:text-primary-700 transition-colors"
              >
                Learn more
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {/* Subtle hover gradient */}
              <div className={`absolute -bottom-10 -right-10 w-32 h-32 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 rounded-full blur-2xl transition-opacity`} />
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
