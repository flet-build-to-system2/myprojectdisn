import React from 'react';
import { Link } from '../ui';
import { Rocket, Github, Twitter, Linkedin, Mail } from 'lucide-react';

const footerLinks = {
  product: {
    title: 'Product',
    links: ['Features', 'Pricing', 'Integrations', 'Changelog', 'Docs'],
  },
  company: {
    title: 'Company',
    links: ['About', 'Blog', 'Careers', 'Press', 'Partners'],
  },
  resources: {
    title: 'Resources',
    links: ['Community', 'Help Center', 'Templates', 'Guides', 'Webinars'],
  },
  legal: {
    title: 'Legal',
    links: ['Privacy', 'Terms', 'Security', 'Cookies', 'Licenses'],
  },
};

export default function Footer() {
  return (
    <footer className="bg-dark text-white" role="contentinfo">
      {/* CTA Banner */}
      <div className="border-b border-white/10">
        <div className="container-custom py-16 lg:py-20">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-h2 text-white mb-4">
              Ready to transform your workflow?
            </h2>
            <p className="text-body text-white/60 mb-8">
              Join thousands of teams already using Orbit to build better products, faster.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#"
                className="inline-flex items-center justify-center px-8 py-4 rounded-lg bg-primary-600 text-white font-semibold text-body hover:bg-primary-700 transition-colors"
              >
                Get Started Free
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center px-8 py-4 rounded-lg border border-white/20 text-white font-semibold text-body hover:bg-white/10 transition-colors"
              >
                Contact Sales
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <a href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center">
                <Rocket className="w-5 h-5 text-white" />
              </div>
              <span className="text-h4 font-bold">Orbit</span>
            </a>
            <p className="text-caption-sm text-white/50 mb-6">
              Building the future of team productivity, one workflow at a time.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: Twitter, label: 'Twitter', href: '#' },
                { icon: Github, label: 'GitHub', href: '#' },
                { icon: Linkedin, label: 'LinkedIn', href: '#' },
                { icon: Mail, label: 'Email', href: '#' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.values(footerLinks).map((section) => (
            <div key={section.title}>
              <h3 className="text-caption font-semibold text-white mb-4">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      variant="light"
                      className="text-caption-sm text-white/50 hover:text-white/80 no-underline transition-colors"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-custom py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-caption-sm text-white/40">
            © {new Date().getFullYear()} Orbit. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="#" variant="light" className="text-caption-sm text-white/40 no-underline">
              Privacy Policy
            </Link>
            <Link href="#" variant="light" className="text-caption-sm text-white/40 no-underline">
              Terms of Service
            </Link>
            <Link href="#" variant="light" className="text-caption-sm text-white/40 no-underline">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
