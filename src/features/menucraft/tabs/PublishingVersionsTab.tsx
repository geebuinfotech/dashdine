import React, { useState } from 'react';
import { Plus, GitBranch, CheckCircle, Clock, AlertCircle, FileText, Users } from 'lucide-react';

interface Version {
  id: string;
  version: string;
  status: 'draft' | 'published' | 'scheduled' | 'archived';
  createdBy: string;
  createdAt: string;
  publishedAt?: string;
  scheduledFor?: string;
  changes: number;
  outlets: string[];
  description: string;
}

export default function PublishingVersionsTab() {
  const [versions] = useState<Version[]>([
    {
      id: '1',
      version: 'v2.4.0',
      status: 'published',
      createdBy: 'Sarah M.',
      createdAt: '2026-01-03 14:30',
      publishedAt: '2026-01-04 08:00',
      changes: 12,
      outlets: ['Downtown Branch', 'Mall Branch', 'Airport Branch'],
      description: 'Added new lunch menu items and updated pricing for beverages'
    },
    {
      id: '2',
      version: 'v2.5.0-beta',
      status: 'draft',
      createdBy: 'Mike R.',
      createdAt: '2026-01-04 16:45',
      changes: 8,
      outlets: [],
      description: 'Winter special menu with seasonal items and festive combos'
    },
    {
      id: '3',
      version: 'v2.6.0',
      status: 'scheduled',
      createdBy: 'Lisa K.',
      createdAt: '2026-01-02 10:00',
      scheduledFor: '2026-01-06 06:00',
      changes: 15,
      outlets: ['All Outlets'],
      description: 'Complete menu overhaul with new categories and pricing structure'
    },
    {
      id: '4',
      version: 'v2.3.0',
      status: 'archived',
      createdBy: 'John D.',
      createdAt: '2025-12-28 09:15',
      publishedAt: '2025-12-30 08:00',
      changes: 6,
      outlets: ['Downtown Branch'],
      description: 'Holiday menu updates'
    },
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published': return 'bg-green-100 text-green-700';
      case 'draft': return 'bg-gray-100 text-gray-600';
      case 'scheduled': return 'bg-blue-100 text-blue-700';
      case 'archived': return 'bg-orange-100 text-orange-700';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'published': return <CheckCircle className="w-5 h-5" />;
      case 'draft': return <FileText className="w-5 h-5" />;
      case 'scheduled': return <Clock className="w-5 h-5" />;
      case 'archived': return <AlertCircle className="w-5 h-5" />;
      default: return <FileText className="w-5 h-5" />;
    }
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 sm:p-6">
      <div className="mb-6 flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
        <div>
          <h2 className="text-xl text-dd-text">Publishing & Versions</h2>
          <p className="text-sm text-dd-muted mt-1">Manage menu versions and publishing schedules</p>
        </div>
        <div className="flex items-center gap-2 max-2xl:flex-wrap">
          <button className="px-4 py-2 bg-white border border-dd-border text-dd-text rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
            <GitBranch className="w-4 h-4" />
            Create Branch
          </button>
          <button className="px-4 py-2 bg-dd-saffron text-dd-navy rounded-lg hover:bg-dd-saffron/90 transition-colors flex items-center gap-2 whitespace-nowrap">
            <Plus className="w-4 h-4" />
            New Version
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-xl border border-green-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Published</span>
            <CheckCircle className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-xl sm:text-2xl text-green-700 font-bold">
            {versions.filter(v => v.status === 'published').length}
          </p>
        </div>
        <div className="bg-gradient-to-br from-gray-50 to-slate-50 p-4 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Drafts</span>
            <FileText className="w-5 h-5 text-gray-600" />
          </div>
          <p className="text-xl sm:text-2xl text-gray-700 font-bold">
            {versions.filter(v => v.status === 'draft').length}
          </p>
        </div>
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-xl border border-blue-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Scheduled</span>
            <Clock className="w-5 h-5 text-blue-600" />
          </div>
          <p className="text-xl sm:text-2xl text-blue-700 font-bold">
            {versions.filter(v => v.status === 'scheduled').length}
          </p>
        </div>
        <div className="bg-gradient-to-br from-purple-50 to-violet-50 p-4 rounded-xl border border-purple-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Total Versions</span>
            <GitBranch className="w-5 h-5 text-purple-600" />
          </div>
          <p className="text-xl sm:text-2xl text-purple-700 font-bold">{versions.length}</p>
        </div>
      </div>

      <div className="space-y-4">
        {versions.map((version) => (
          <div key={version.id} className={`bg-white rounded-xl border-2 overflow-hidden transition-all hover:shadow-lg ${
            version.status === 'published' ? 'border-green-200' :
            version.status === 'scheduled' ? 'border-blue-200' :
            'border-dd-border'
          }`}>
            <div className="p-5">
              <div className="flex items-start justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${
                    version.status === 'published' ? 'bg-green-100 text-green-700' :
                    version.status === 'scheduled' ? 'bg-blue-100 text-blue-700' :
                    version.status === 'draft' ? 'bg-gray-100 text-gray-600' :
                    'bg-orange-100 text-orange-700'
                  }`}>
                    {getStatusIcon(version.status)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-lg text-dd-text font-semibold">{version.version}</h3>
                      <span className={`whitespace-nowrap px-2 py-1 rounded text-xs font-medium ${getStatusColor(version.status)}`}>
                        {version.status.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-sm text-dd-muted">{version.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 max-2xl:flex-wrap">
                  {version.status === 'draft' && (
                    <button className="px-4 py-2 bg-dd-saffron text-dd-navy rounded-lg hover:bg-dd-saffron/90 transition-colors text-sm whitespace-nowrap">
                      Publish
                    </button>
                  )}
                  {version.status === 'published' && (
                    <button className="px-4 py-2 bg-white border border-dd-border text-dd-text rounded-lg hover:bg-gray-50 transition-colors text-sm whitespace-nowrap">
                      View Details
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-xs text-dd-muted mb-1">Created By</p>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-dd-muted" />
                    <p className="text-sm text-dd-text">{version.createdBy}</p>
                  </div>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-xs text-dd-muted mb-1">Created At</p>
                  <p className="text-sm text-dd-text font-mono">{version.createdAt}</p>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-xs text-dd-muted mb-1">
                    {version.status === 'published' && 'Published At'}
                    {version.status === 'scheduled' && 'Scheduled For'}
                    {(version.status === 'draft' || version.status === 'archived') && 'Last Updated'}
                  </p>
                  <p className="text-sm text-dd-text font-mono">
                    {version.publishedAt || version.scheduledFor || version.createdAt}
                  </p>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-xs text-dd-muted mb-1">Changes</p>
                  <p className="text-sm text-dd-text font-bold">{version.changes} items</p>
                </div>
              </div>

              <div className="border-t border-dd-border pt-4">
                <div className="flex items-center justify-between max-2xl:flex-wrap gap-y-2">
                  <div>
                    <p className="text-xs text-dd-muted mb-2">Applied to Outlets:</p>
                    <div className="flex flex-wrap gap-2">
                      {version.outlets.length > 0 ? (
                        version.outlets.map((outlet, idx) => (
                          <span key={idx} className="px-3 py-1 bg-dd-saffron/10 text-dd-saffron text-xs rounded-lg whitespace-nowrap">
                            {outlet}
                          </span>
                        ))
                      ) : (
                        <span className="text-xs text-dd-muted italic">Not published yet</span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 max-2xl:flex-wrap">
                    <button className="px-3 py-1.5 text-xs text-dd-text hover:bg-gray-50 border border-dd-border rounded-lg transition-colors whitespace-nowrap">
                      Compare
                    </button>
                    <button className="px-3 py-1.5 text-xs text-dd-text hover:bg-gray-50 border border-dd-border rounded-lg transition-colors whitespace-nowrap">
                      Duplicate
                    </button>
                    {version.status !== 'published' && (
                      <button className="px-3 py-1.5 text-xs text-dd-danger hover:bg-red-50 border border-red-200 rounded-lg transition-colors whitespace-nowrap">
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {versions.length === 0 && (
        <div className="text-center py-16 bg-white rounded-xl border-2 border-dashed border-dd-border">
          <GitBranch className="w-16 h-16 text-dd-muted mx-auto mb-4 opacity-30" />
          <h3 className="text-lg text-dd-text mb-2">No Versions</h3>
          <p className="text-sm text-dd-muted mb-6">Create and manage menu versions for controlled publishing</p>
          <button className="px-6 py-2 bg-dd-saffron text-dd-navy rounded-lg hover:bg-dd-saffron/90 transition-colors whitespace-nowrap">
            Create First Version
          </button>
        </div>
      )}
    </div>
  );
}
