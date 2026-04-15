import React from 'react';
import { Button } from '../ui';
import { ArrowRight, Puzzle, Code, Webhook, Database, Cloud, Workflow } from 'lucide-react';

const integrations = [
  { icon: Code, name: 'GitHub', category: 'Development' },
  { icon: Webhook, name: 'Slack', category: 'Communication' },
  { icon: Database, name: 'PostgreSQL', category: 'Database' },
  { icon: Cloud, name: 'AWS', category: 'Infrastructure' },
  { icon: Workflow, name: 'Jira', category: 'Project Management' },
  { icon: Puzzle, name: 'Zapier', category: 'Automation' },
];

export default function Integrations() {
  return (
    <section className="section-padding gradient-subtle" aria-label="Integrations">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-50 text-primary-700 text-caption-sm font-semibold mb-4">
            Integrations
          </span>
          <h2 className="text-h2 mb-4">Connects with tools you love</h2>
          <p className="text-body text-neutral-500 mb-12">
            Seamlessly integrate with 200+ tools across development, communication,
            and project management workflows.
          </p>

          {/* Integration Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-12">
            {integrations.map((integration) => (
              <div
                key={integration.name}
                className="group flex flex-col items-center p-6 bg-white rounded-lg border border-neutral-200 hover:border-primary-300 hover:shadow-medium transition-all cursor-pointer"
              >
                <div className="w-14 h-14 rounded-xl bg-neutral-50 group-hover:bg-primary-50 flex items-center justify-center mb-3 transition-colors">
                  <integration.icon className="w-7 h-7 text-neutral-500 group-hover:text-primary-600 transition-colors" />
                </div>
                <p className="text-caption font-semibold text-dark">{integration.name}</p>
                <p className="text-caption-sm text-neutral-400">{integration.category}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="primary" size="md" icon={<ArrowRight className="w-4 h-4" />} iconPosition="right">
              Browse All Integrations
            </Button>
            <Button variant="outline" size="md">
              View Integration Docs
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
