import { ArrowLeft } from 'lucide-react';
import type { Module } from './modules';

interface ModuleComingSoonProps {
  module: Module;
  onBack: () => void;
}

/** Shown for modules that are listed on the dashboard but have no screens yet. */
export default function ModuleComingSoon({ module, onBack }: ModuleComingSoonProps) {
  const Icon = module.icon;

  return (
    <div className="flex min-h-full items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-lg rounded-2xl border border-dd-border bg-white p-6 text-center shadow-sm sm:p-10">
        <div className={`mx-auto mb-6 flex size-16 items-center justify-center rounded-2xl ${module.iconColor}`}>
          <Icon className="size-8 text-white" />
        </div>
        <h2 className="text-2xl font-semibold text-dd-text">{module.name}</h2>
        <p className="mt-1 text-sm font-medium text-dd-saffron-hover">DashDine {module.subBrand}</p>
        <p className="mt-4 text-dd-muted">{module.description}</p>
        <p className="mt-2 text-sm text-dd-muted">This module isn't available yet.</p>
        <button
          onClick={onBack}
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-dd-saffron px-5 py-2.5 font-semibold text-dd-navy hover:bg-dd-saffron-hover"
        >
          <ArrowLeft className="size-4" />
          Back to dashboard
        </button>
      </div>
    </div>
  );
}
