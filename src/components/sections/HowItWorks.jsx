import React from 'react';
import { Button, Card, Input, Textarea } from '../ui';
import { ArrowRight, Send, CheckCircle2 } from 'lucide-react';

const steps = [
  {
    number: '01',
    title: 'Create your account',
    description: 'Sign up in under 2 minutes. No credit card required to get started.',
    icon: CheckCircle2,
  },
  {
    number: '02',
    title: 'Configure your workspace',
    description: 'Import your data or start fresh. Our setup wizard guides you through every step.',
    icon: ArrowRight,
  },
  {
    number: '03',
    title: 'Invite your team',
    description: 'Add members with granular permissions. Integrations work out of the box.',
    icon: Send,
  },
];

export default function HowItWorks() {
  return (
    <section className="section-padding bg-dark text-white" aria-label="How it works">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: Steps */}
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-white/90 text-caption-sm font-semibold mb-6">
              How it works
            </span>
            <h2 className="text-h2 text-white mb-4">Up and running in minutes</h2>
            <p className="text-body text-white/60 mb-12">
              Getting started with Orbit is simple. Follow three easy steps and you'll
              be on your way to better team productivity.
            </p>

            <div className="space-y-8">
              {steps.map((step, index) => (
                <div key={step.number} className="flex gap-6 group">
                  {/* Step Number */}
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-primary-600 group-hover:border-primary-600 transition-colors">
                      {step.icon ? (
                        <step.icon className="w-5 h-5 text-white/40 group-hover:text-white transition-colors" />
                      ) : (
                        <span className="text-caption font-bold text-white/40 group-hover:text-white transition-colors">
                          {step.number}
                        </span>
                      )}
                    </div>
                    {index < steps.length - 1 && (
                      <div className="w-px h-8 bg-white/10 ml-7 my-2" />
                    )}
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="text-h4 text-white mb-2">{step.title}</h3>
                    <p className="text-body text-white/50">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="relative">
            <Card variant="dark" padding="xl" className="relative z-10">
              <h3 className="text-h4 text-white mb-2">Get in touch</h3>
              <p className="text-caption text-white/50 mb-8">
                Have questions? Our team typically responds within 2 hours.
              </p>

              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-5">
                  <Input
                    label="First Name"
                    placeholder="John"
                    className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-primary-500 focus:shadow-[0_0_0_3px_rgba(234,88,12,0.15)]"
                  />
                  <Input
                    label="Last Name"
                    placeholder="Doe"
                    className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-primary-500 focus:shadow-[0_0_0_3px_rgba(234,88,12,0.15)]"
                  />
                </div>
                <Input
                  label="Work Email"
                  type="email"
                  placeholder="john@company.com"
                  className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-primary-500 focus:shadow-[0_0_0_3px_rgba(234,88,12,0.15)]"
                />
                <Input
                  label="Company"
                  placeholder="Your company name"
                  className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-primary-500 focus:shadow-[0_0_0_3px_rgba(234,88,12,0.15)]"
                />
                <Textarea
                  label="Message"
                  placeholder="Tell us about your needs..."
                  rows={4}
                  className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-primary-500 focus:shadow-[0_0_0_3px_rgba(234,88,12,0.15)]"
                />
                <Button variant="primary" size="lg" fullWidth icon={<Send className="w-5 h-5" />} iconPosition="right">
                  Send Message
                </Button>
              </form>
            </Card>

            {/* Background decoration */}
            <div className="absolute -inset-4 bg-gradient-to-br from-primary-600/20 to-accent-500/10 blur-3xl -z-0" />
          </div>
        </div>
      </div>
    </section>
  );
}
