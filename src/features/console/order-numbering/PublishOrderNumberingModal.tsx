import { useState } from 'react';
import { X, AlertCircle, AlertTriangle, CheckCircle, ExternalLink } from 'lucide-react';

interface PublishOrderNumberingModalProps {
  onClose: () => void;
}

interface ValidationIssue {
  id: string;
  type: 'error' | 'warning';
  title: string;
  hint?: string;
  action?: string;
}

export default function PublishOrderNumberingModal({ onClose }: PublishOrderNumberingModalProps) {
  const [publishWithWarnings, setPublishWithWarnings] = useState(false);

  // Mock validation issues
  const blockingIssues: ValidationIssue[] = [
    {
      id: 'block-1',
      type: 'error',
      title: 'Starting number is lower than last used',
      hint: 'Invoice series must always increase.',
      action: 'Open Invoice Numbering'
    },
    {
      id: 'block-2',
      type: 'error',
      title: 'Two streams share the same scope + format',
      hint: 'This will cause duplicate numbers.',
      action: 'Compare streams'
    }
  ];

  const warnings: ValidationIssue[] = [
    {
      id: 'warn-1',
      type: 'warning',
      title: 'Invoice reset is set to Daily',
      hint: 'Yearly reset is recommended for compliance.',
      action: 'Change to Yearly'
    },
    {
      id: 'warn-2',
      type: 'warning',
      title: 'Offline enabled without reserved ranges',
      hint: 'Terminals may generate conflicting numbers.',
      action: 'Set reserve size'
    }
  ];

  const hasBlockingIssues = blockingIssues.length > 0;

  const handlePublish = () => {
    if (!hasBlockingIssues || publishWithWarnings) {
      console.log('Publishing order numbering...');
      onClose();
    }
  };

  const handleSaveDraft = () => {
    console.log('Saving as draft...');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Overlay/Modal PublishValidation */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl mx-4 overflow-y-auto max-h-[calc(100dvh-2rem)]">
        {/* Modal/Header */}
        <div className="px-4 sm:px-6 py-5 border-b border-dd-border">
          <div className="flex items-start justify-between gap-x-4 gap-y-2">
            <div className="min-w-0">
              <h2 className="text-xl text-dd-text font-semibold mb-1">Ready to Publish?</h2>
              <p className="text-sm text-dd-muted">
                We'll validate collisions and compliance before going live.
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-50 rounded-lg transition-colors flex-shrink-0"
            >
              <X className="w-5 h-5 text-dd-muted" />
            </button>
          </div>
        </div>

        {/* Modal/Body */}
        <div className="p-4 sm:p-6 space-y-6 max-h-[calc(100vh-300px)] overflow-y-auto">
          {/* Section/BlockingIssues */}
          {blockingIssues.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <AlertCircle className="w-5 h-5 text-dd-danger" />
                <h3 className="text-dd-text font-medium">Blocking Issues</h3>
                <span className="px-2 py-0.5 bg-dd-danger/10 text-dd-danger rounded-full text-xs font-medium whitespace-nowrap">
                  {blockingIssues.length}
                </span>
              </div>
              
              {/* List/Blocks */}
              <div className="space-y-3">
                {blockingIssues.map((issue) => (
                  <div
                    key={issue.id}
                    className="bg-dd-danger/5 border-l-4 border-dd-danger rounded-lg p-4"
                  >
                    <div className="flex items-start gap-3 max-sm:flex-wrap">
                      <AlertCircle className="w-5 h-5 text-dd-danger flex-shrink-0 mt-0.5" />
                      <div className="flex-1 min-w-0 max-sm:basis-[calc(100%-3.5rem)]">
                        <h4 className="text-dd-text font-medium mb-1">{issue.title}</h4>
                        {issue.hint && <p className="text-sm text-dd-muted">{issue.hint}</p>}
                      </div>
                      {issue.action && (
                        <button className="px-3 py-1.5 text-sm text-dd-danger hover:bg-dd-danger/10 rounded-lg transition-colors flex items-center gap-1 flex-shrink-0 whitespace-nowrap">
                          {issue.action}
                          <ExternalLink className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Section/Warnings */}
          {warnings.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle className="w-5 h-5 text-dd-warning" />
                <h3 className="text-dd-text font-medium">Warnings</h3>
                <span className="px-2 py-0.5 bg-dd-warning/10 text-dd-warning rounded-full text-xs font-medium whitespace-nowrap">
                  {warnings.length}
                </span>
              </div>
              
              {/* List/Warns */}
              <div className="space-y-3">
                {warnings.map((warning) => (
                  <div
                    key={warning.id}
                    className="bg-dd-warning/5 border-l-4 border-dd-warning rounded-lg p-4"
                  >
                    <div className="flex items-start gap-3 max-sm:flex-wrap">
                      <AlertTriangle className="w-5 h-5 text-dd-warning flex-shrink-0 mt-0.5" />
                      <div className="flex-1 min-w-0 max-sm:basis-[calc(100%-3.5rem)]">
                        <h4 className="text-dd-text font-medium mb-1">{warning.title}</h4>
                        {warning.hint && <p className="text-sm text-dd-muted">{warning.hint}</p>}
                      </div>
                      {warning.action && (
                        <button className="px-3 py-1.5 text-sm text-dd-warning hover:bg-dd-warning/10 rounded-lg transition-colors flex items-center gap-1 flex-shrink-0 whitespace-nowrap">
                          {warning.action}
                          <ExternalLink className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Card/Impact */}
          <div>
            <h3 className="text-dd-text font-medium mb-3">Impact</h3>
            
            <div className="bg-dd-info/5 border border-dd-info/20 rounded-xl p-4">
              <div className="space-y-2">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-dd-info flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-dd-text">
                    New orders will use new tokens immediately
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-dd-info flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-dd-text">
                    Existing open orders keep their current numbers
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-dd-info flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-dd-text">
                    Kitchen tickets will follow KOT rules on next send
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal/Footer */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 bg-gray-50 border-t border-dd-border max-2xl:flex-wrap gap-y-2">
          {/* Left: Toggle for warnings */}
          <div className="flex items-center">
            {!hasBlockingIssues && warnings.length > 0 && (
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={publishWithWarnings}
                  onChange={(e) => setPublishWithWarnings(e.target.checked)}
                  className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron focus:ring-offset-0"
                />
                <span className="text-sm text-dd-text">Publish with warnings</span>
              </label>
            )}
          </div>

          {/* Right: Action buttons */}
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <button
              onClick={onClose}
              className="px-4 py-2 text-dd-muted hover:text-dd-text transition-colors whitespace-nowrap"
            >
              Cancel
            </button>
            <button
              onClick={handleSaveDraft}
              className="px-4 py-2 bg-white border border-dd-border rounded-xl text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
            >
              Save Draft
            </button>
            <button
              onClick={handlePublish}
              disabled={hasBlockingIssues}
              className={`whitespace-nowrap px-6 py-2 rounded-xl font-medium transition-colors ${
                hasBlockingIssues
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-dd-saffron text-dd-navy hover:bg-[#e6940a]'
              }`}
            >
              Publish Now
            </button>
          </div>
        </div>

        {/* Blocking message */}
        {hasBlockingIssues && (
          <div className="flex justify-center px-4 pb-4">
            <div className="bg-dd-danger text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              Fix blocking issues to publish
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
