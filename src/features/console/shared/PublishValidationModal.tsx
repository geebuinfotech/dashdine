import { useState } from 'react';
import { X, AlertTriangle, XCircle, CheckCircle2 } from 'lucide-react';

interface PublishValidationModalProps {
  onClose: () => void;
}

export default function PublishValidationModal({ onClose }: PublishValidationModalProps) {
  const [publishWithWarnings, setPublishWithWarnings] = useState(false);

  const blockingIssues = [
    {
      id: 'no-default-receipt',
      title: 'No default receipt printer set',
      link: 'Open Printers tab'
    },
    {
      id: 'no-kitchen-output',
      title: 'No Kitchen station/printer configured',
      link: 'Open Stations tab'
    }
  ];

  const warnings = [
    {
      id: 'category-unrouted',
      title: 'Category "Dessert" has no routing rule',
      link: 'Open Routing Rules'
    },
    {
      id: 'no-failover',
      title: 'Failover printer not set',
      link: 'Open Fallback tab'
    }
  ];

  const hasBlockingIssues = blockingIssues.length > 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Overlay/Modal PublishValidation */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl mx-4 overflow-hidden max-h-[90vh] flex flex-col">
        {/* Modal/Header */}
        <div className="px-4 sm:px-6 py-5 border-b border-dd-border flex-shrink-0">
          <div className="flex items-start justify-between gap-x-4 gap-y-2">
            <div className="min-w-0">
              <h2 className="text-xl text-dd-text font-semibold mb-1">Ready to Publish?</h2>
              <p className="text-sm text-dd-muted">
                We'll validate defaults, routing coverage and failover settings.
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
        <div className="p-4 sm:p-6 space-y-6 overflow-y-auto flex-1">
          {/* Section/BlockingIssues */}
          {hasBlockingIssues && (
            <div>
              <div className="flex items-center gap-2 mb-4">
                <XCircle className="w-5 h-5 text-dd-danger" />
                <h3 className="text-dd-text font-medium">Blocking Issues</h3>
              </div>
              <div className="space-y-3">
                {blockingIssues.map((issue) => (
                  <div
                    key={issue.id}
                    className="p-4 bg-dd-danger/5 border border-dd-danger/20 rounded-xl"
                  >
                    <div className="flex items-start justify-between gap-4 max-sm:flex-wrap gap-y-2">
                      <div className="flex items-start gap-3">
                        <XCircle className="w-5 h-5 text-dd-danger flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-dd-text font-medium">{issue.title}</span>
                      </div>
                      <button className="text-sm text-dd-saffron hover:underline whitespace-nowrap">
                        {issue.link}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Section/Warnings */}
          {warnings.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle className="w-5 h-5 text-dd-warning" />
                <h3 className="text-dd-text font-medium">Warnings</h3>
              </div>
              <div className="space-y-3">
                {warnings.map((warning) => (
                  <div
                    key={warning.id}
                    className="p-4 bg-dd-warning/5 border border-dd-warning/20 rounded-xl"
                  >
                    <div className="flex items-start justify-between gap-4 max-sm:flex-wrap gap-y-2">
                      <div className="flex items-start gap-3">
                        <AlertTriangle className="w-5 h-5 text-dd-warning flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-dd-text font-medium">{warning.title}</span>
                      </div>
                      <button className="text-sm text-dd-saffron hover:underline whitespace-nowrap">
                        {warning.link}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Card/Impact */}
          <div className="bg-dd-info/5 border border-dd-info/20 rounded-xl p-4">
            <h3 className="text-dd-text font-medium mb-3">Impact</h3>
            <ul className="space-y-2">
              <li className="flex items-start gap-2 text-sm text-dd-text">
                <CheckCircle2 className="w-4 h-4 text-dd-info flex-shrink-0 mt-0.5" />
                <span>New KOTs will route using updated rules</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-dd-text">
                <CheckCircle2 className="w-4 h-4 text-dd-info flex-shrink-0 mt-0.5" />
                <span>Receipt printing uses updated default printer</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-dd-text">
                <CheckCircle2 className="w-4 h-4 text-dd-info flex-shrink-0 mt-0.5" />
                <span>Offline queues follow failover policy</span>
              </li>
            </ul>
          </div>

          {/* Success State - No Issues */}
          {!hasBlockingIssues && warnings.length === 0 && (
            <div className="p-4 sm:p-6 bg-dd-success/5 border border-dd-success/20 rounded-xl text-center">
              <CheckCircle2 className="w-12 h-12 text-dd-success mx-auto mb-3" />
              <h3 className="text-lg text-dd-text font-medium mb-1">All Clear!</h3>
              <p className="text-sm text-dd-muted">
                Your printer and routing configuration is ready to publish.
              </p>
            </div>
          )}
        </div>

        {/* Modal/Footer */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 bg-gray-50 border-t border-dd-border flex-shrink-0 max-2xl:flex-wrap gap-y-2">
          {/* Left/ */}
          <div>
            {warnings.length > 0 && !hasBlockingIssues && (
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={publishWithWarnings}
                  onChange={(e) => setPublishWithWarnings(e.target.checked)}
                  className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                />
                <span className="text-sm text-dd-text">Publish with warnings</span>
              </label>
            )}
          </div>

          {/* Right/ */}
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <button
              onClick={onClose}
              className="px-4 py-2 text-dd-muted hover:text-dd-text transition-colors whitespace-nowrap"
            >
              Cancel
            </button>
            <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
              Save Draft
            </button>
            <button
              onClick={onClose}
              disabled={hasBlockingIssues || (warnings.length > 0 && !publishWithWarnings)}
              className={`whitespace-nowrap px-6 py-2 rounded-xl font-medium transition-colors ${
                hasBlockingIssues || (warnings.length > 0 && !publishWithWarnings)
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-dd-saffron text-dd-navy hover:bg-[#e6940a]'
              }`}
            >
              Publish Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
