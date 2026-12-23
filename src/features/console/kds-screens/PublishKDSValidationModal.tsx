import { X, AlertCircle, AlertTriangle } from 'lucide-react';

interface PublishKDSValidationModalProps {
  onClose: () => void;
}

export default function PublishKDSValidationModal({ onClose }: PublishKDSValidationModalProps) {
  const hasBlockingIssues = false;

  const blockingIssues = [
    {
      id: '1',
      title: 'Screen \'Kitchen Main\' has no station binding',
      action: 'Open Station Binding',
      link: 'station-binding'
    },
    {
      id: '2',
      title: 'No service modes selected',
      action: 'Open View Rules',
      link: 'view-rules'
    }
  ];

  const warnings = [
    {
      id: '1',
      title: 'No devices paired to \'Bar\' screen yet',
      action: 'Pair Device',
      link: 'pair-device'
    },
    {
      id: '2',
      title: 'Overlapping rules across screens may duplicate tickets',
      action: 'Review rules',
      link: 'review-rules'
    },
    {
      id: '3',
      title: 'SLA for Online not set',
      action: 'Open Alerts & SLA',
      link: 'alerts-sla'
    }
  ];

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
                We'll validate station binding, view rules, and SLA targets.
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
          {hasBlockingIssues && blockingIssues.length > 0 && (
            <div>
              <h3 className="text-dd-text font-medium mb-3 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-dd-danger" />
                Blocking Issues
              </h3>
              <div className="space-y-3">
                {blockingIssues.map((issue) => (
                  <div
                    key={issue.id}
                    className="flex items-start gap-3 p-4 bg-dd-danger/5 border border-dd-danger/20 rounded-xl"
                  >
                    <AlertCircle className="w-5 h-5 text-dd-danger flex-shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-dd-text font-medium mb-2">{issue.title}</p>
                      <button className="text-sm text-dd-danger hover:underline">
                        {issue.action} →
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
              <h3 className="text-dd-text font-medium mb-3 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-dd-warning" />
                Warnings
              </h3>
              <div className="space-y-3">
                {warnings.map((warning) => (
                  <div
                    key={warning.id}
                    className="flex items-start gap-3 p-4 bg-dd-warning/5 border border-dd-warning/20 rounded-xl"
                  >
                    <AlertTriangle className="w-5 h-5 text-dd-warning flex-shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-dd-text font-medium mb-2">{warning.title}</p>
                      <button className="text-sm text-dd-warning hover:underline">
                        {warning.action} →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* No Issues */}
          {!hasBlockingIssues && blockingIssues.length === 0 && warnings.length === 0 && (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-dd-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 bg-dd-success rounded-full" />
              </div>
              <h3 className="text-lg text-dd-text font-medium mb-2">All Checks Passed!</h3>
              <p className="text-sm text-dd-muted">
                Your KDS screens are ready to publish.
              </p>
            </div>
          )}

          {/* Card/Impact */}
          <div className="bg-dd-info/5 border border-dd-info/20 rounded-xl p-4">
            <h3 className="text-dd-text font-medium mb-3">Impact</h3>
            <ul className="space-y-2">
              <li className="flex items-start gap-2 text-sm text-dd-text">
                <span className="w-1.5 h-1.5 bg-dd-info rounded-full mt-1.5 flex-shrink-0" />
                <span>KDS devices will refresh to new rules</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-dd-text">
                <span className="w-1.5 h-1.5 bg-dd-info rounded-full mt-1.5 flex-shrink-0" />
                <span>Ticket sorting and aging colors update immediately</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-dd-text">
                <span className="w-1.5 h-1.5 bg-dd-info rounded-full mt-1.5 flex-shrink-0" />
                <span>Alerts apply to new tickets</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Modal/Footer */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 bg-gray-50 border-t border-dd-border flex-shrink-0 max-2xl:flex-wrap gap-y-2">
          {/* Left - Publish with warnings toggle */}
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              disabled={hasBlockingIssues}
              className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron disabled:opacity-50"
            />
            <span className={`text-sm ${hasBlockingIssues ? 'text-dd-muted' : 'text-dd-text'}`}>
              Publish with warnings
            </span>
          </label>

          {/* Right - Action buttons */}
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <button
              onClick={onClose}
              className="px-4 py-2 text-dd-muted hover:text-dd-text transition-colors whitespace-nowrap"
            >
              Cancel
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-white border border-dd-border rounded-xl text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
            >
              Save Draft
            </button>
            <button
              onClick={onClose}
              disabled={hasBlockingIssues}
              className={`whitespace-nowrap px-6 py-2 rounded-xl font-medium transition-colors ${
                hasBlockingIssues
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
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
