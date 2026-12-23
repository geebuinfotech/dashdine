import { useState } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';

interface AddTokensModalProps {
  onClose: () => void;
}

interface CustomToken {
  id: string;
  key: string;
  label: string;
  example: string;
  source: string;
}

export default function AddTokensModal({ onClose }: AddTokensModalProps) {
  const [customTokens, setCustomTokens] = useState<CustomToken[]>([
    {
      id: '1',
      key: '{OUT}',
      label: 'Outlet code',
      example: 'DXB01',
      source: 'Outlet'
    }
  ]);

  const [newTokenKey, setNewTokenKey] = useState('');
  const [newTokenLabel, setNewTokenLabel] = useState('');
  const [newTokenExample, setNewTokenExample] = useState('');
  const [newTokenSource, setNewTokenSource] = useState('Outlet');

  const builtInTokens = [
    { token: '{BR}', desc: 'Branch code' },
    { token: '{TER}', desc: 'Terminal code' },
    { token: '{YYYY}', desc: 'Year (4 digits)' },
    { token: '{YY}', desc: 'Year (2 digits)' },
    { token: '{MM}', desc: 'Month' },
    { token: '{DD}', desc: 'Day' },
    { token: '{MODE}', desc: 'Service mode (DIN/TA/DEL/ONL)' },
    { token: '{SEQ}', desc: 'Sequence number' }
  ];

  const handleAddToken = () => {
    if (newTokenKey && newTokenLabel) {
      setCustomTokens([
        ...customTokens,
        {
          id: Date.now().toString(),
          key: newTokenKey,
          label: newTokenLabel,
          example: newTokenExample,
          source: newTokenSource
        }
      ]);
      setNewTokenKey('');
      setNewTokenLabel('');
      setNewTokenExample('');
      setNewTokenSource('Outlet');
    }
  };

  const handleDeleteToken = (id: string) => {
    setCustomTokens(customTokens.filter(t => t.id !== id));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Overlay/Modal AddTokens */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl mx-4 overflow-y-auto max-h-[calc(100dvh-2rem)]">
        {/* Modal/Header */}
        <div className="px-4 sm:px-6 py-5 border-b border-dd-border">
          <div className="flex items-start justify-between gap-x-4 gap-y-2">
            <div className="min-w-0">
              <h2 className="text-xl text-dd-text font-semibold mb-1">Add Tokens</h2>
              <p className="text-sm text-dd-muted">
                Use tokens to auto-generate numbering formats.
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
          {/* Section/BuiltInTokens */}
          <div>
            <h3 className="text-dd-text font-medium mb-3">Built-in Tokens</h3>
            
            {/* Grid/Tokens */}
            <div className="grid grid-cols-2 gap-3">
              {builtInTokens.map((token, idx) => (
                <button
                  key={idx}
                  className="p-3 bg-gray-50 hover:bg-dd-info/5 border border-dd-border hover:border-dd-info rounded-lg transition-all text-left"
                >
                  <div className="flex items-center justify-between">
                    <code className="text-sm text-dd-info font-mono font-semibold">
                      {token.token}
                    </code>
                    <Plus className="w-4 h-4 text-dd-muted" />
                  </div>
                  <p className="text-xs text-dd-muted mt-1">{token.desc}</p>
                </button>
              ))}
            </div>

            <p className="text-xs text-dd-muted mt-3">
              Tap a chip to insert into the format.
            </p>
          </div>

          {/* Section/CustomTokens */}
          <div>
            <h3 className="text-dd-text font-medium mb-3">Custom Tokens</h3>
            
            {/* Card/CreateCustomToken */}
            <div className="bg-gray-50 rounded-xl p-4 border border-dd-border mb-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                <div>
                  <label className="block text-xs text-dd-muted mb-1.5">Token Key</label>
                  <input
                    type="text"
                    value={newTokenKey}
                    onChange={(e) => setNewTokenKey(e.target.value)}
                    placeholder="e.g., {OUT}"
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
                <div>
                  <label className="block text-xs text-dd-muted mb-1.5">Label</label>
                  <input
                    type="text"
                    value={newTokenLabel}
                    onChange={(e) => setNewTokenLabel(e.target.value)}
                    placeholder="e.g., Outlet code"
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                <div>
                  <label className="block text-xs text-dd-muted mb-1.5">Example</label>
                  <input
                    type="text"
                    value={newTokenExample}
                    onChange={(e) => setNewTokenExample(e.target.value)}
                    placeholder="e.g., DXB01"
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
                <div>
                  <label className="block text-xs text-dd-muted mb-1.5">Source</label>
                  <select
                    value={newTokenSource}
                    onChange={(e) => setNewTokenSource(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  >
                    <option>Outlet</option>
                    <option>Terminal</option>
                    <option>Shift</option>
                    <option>User</option>
                    <option>Fixed</option>
                  </select>
                </div>
              </div>
              <button
                onClick={handleAddToken}
                className="w-full px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors"
              >
                Add Token
              </button>
            </div>

            {/* List/CustomTokenItems */}
            {customTokens.length > 0 && (
              <div className="space-y-2">
                {customTokens.map((token) => (
                  <div
                    key={token.id}
                    className="flex items-center justify-between p-3 bg-white border border-dd-border rounded-xl gap-y-2"
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <code className="text-sm text-dd-info font-mono font-semibold">
                        {token.key}
                      </code>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-dd-text">{token.label}</p>
                        <p className="text-xs text-dd-muted">Example: {token.example}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteToken(token.id)}
                      className="p-2 hover:bg-dd-danger/10 rounded-lg transition-colors flex-shrink-0"
                    >
                      <Trash2 className="w-4 h-4 text-dd-danger" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Modal/Footer */}
        <div className="flex items-center justify-end gap-3 px-4 sm:px-6 py-4 bg-gray-50 border-t border-dd-border max-2xl:flex-wrap">
          <button
            onClick={onClose}
            className="px-4 py-2 text-dd-muted hover:text-dd-text transition-colors whitespace-nowrap"
          >
            Close
          </button>
          <button
            onClick={onClose}
            className="px-6 py-2 bg-dd-saffron text-dd-navy rounded-xl hover:bg-[#e6940a] transition-colors font-medium whitespace-nowrap"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
