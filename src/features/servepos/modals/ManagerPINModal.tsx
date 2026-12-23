import { useState } from 'react';
import { X, Lock, Smartphone, Fingerprint, CheckCircle2, AlertCircle } from 'lucide-react';

interface ManagerPINModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  actionType: 'cancel' | 'delete' | 'void' | 'override';
}

type AuthMethod = 'pin' | 'nfc' | 'biometric';

export default function ManagerPINModal({ isOpen, onClose, onConfirm, title, description, actionType }: ManagerPINModalProps) {
  const [authMethod, setAuthMethod] = useState<AuthMethod>('pin');
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [nfcScanning, setNfcScanning] = useState(false);
  const [biometricScanning, setBiometricScanning] = useState(false);

  if (!isOpen) return null;

  const handlePINSubmit = () => {
    // Mock validation - in production, validate against backend
    if (pin === '1234') {
      onConfirm();
      handleClose();
    } else {
      setError('Invalid PIN. Please try again.');
      setPin('');
    }
  };

  const handleNFCScan = () => {
    setNfcScanning(true);
    setError('');
    // Mock NFC scan - in production, integrate with NFC reader
    setTimeout(() => {
      setNfcScanning(false);
      onConfirm();
      handleClose();
    }, 2000);
  };

  const handleBiometricScan = () => {
    setBiometricScanning(true);
    setError('');
    // Mock biometric scan - in production, integrate with biometric reader
    setTimeout(() => {
      setBiometricScanning(false);
      onConfirm();
      handleClose();
    }, 1500);
  };

  const handleClose = () => {
    setPin('');
    setError('');
    setNfcScanning(false);
    setBiometricScanning(false);
    onClose();
  };

  const handlePINInput = (digit: string) => {
    if (pin.length < 6) {
      setPin(pin + digit);
      setError('');
    }
  };

  const handleBackspace = () => {
    setPin(pin.slice(0, -1));
    setError('');
  };

  const getActionColor = () => {
    switch (actionType) {
      case 'cancel':
      case 'delete':
      case 'void':
        return 'text-dd-danger';
      case 'override':
        return 'text-dd-warning';
      default:
        return 'text-dd-saffron';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[calc(100dvh-2rem)] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-dd-border gap-x-4 gap-y-2">
          <div className="min-w-0">
            <h2 className="text-xl text-dd-text">{title}</h2>
            <p className="text-sm text-dd-muted mt-1">{description}</p>
          </div>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-gray-50 rounded-lg transition-colors flex-shrink-0"
          >
            <X className="w-5 h-5 text-dd-muted" />
          </button>
        </div>

        {/* Auth Method Selector */}
        <div className="p-4 sm:p-6 border-b border-dd-border">
          <label className="text-sm text-dd-muted block mb-3">Authentication Method</label>
          <div className="grid grid-cols-3 gap-3">
            <button
              onClick={() => setAuthMethod('pin')}
              className={`p-4 rounded-xl border-2 transition-all ${
                authMethod === 'pin'
                  ? 'border-dd-saffron bg-dd-saffron/5'
                  : 'border-dd-border hover:border-dd-saffron/50'
              }`}
            >
              <Lock className={`w-6 h-6 mx-auto mb-2 ${authMethod === 'pin' ? 'text-dd-saffron' : 'text-dd-muted'}`} />
              <p className={`text-xs ${authMethod === 'pin' ? 'text-dd-saffron' : 'text-dd-muted'}`}>PIN</p>
            </button>
            <button
              onClick={() => setAuthMethod('nfc')}
              className={`p-4 rounded-xl border-2 transition-all ${
                authMethod === 'nfc'
                  ? 'border-dd-saffron bg-dd-saffron/5'
                  : 'border-dd-border hover:border-dd-saffron/50'
              }`}
            >
              <Smartphone className={`w-6 h-6 mx-auto mb-2 ${authMethod === 'nfc' ? 'text-dd-saffron' : 'text-dd-muted'}`} />
              <p className={`text-xs ${authMethod === 'nfc' ? 'text-dd-saffron' : 'text-dd-muted'}`}>NFC</p>
            </button>
            <button
              onClick={() => setAuthMethod('biometric')}
              className={`p-4 rounded-xl border-2 transition-all ${
                authMethod === 'biometric'
                  ? 'border-dd-saffron bg-dd-saffron/5'
                  : 'border-dd-border hover:border-dd-saffron/50'
              }`}
            >
              <Fingerprint className={`w-6 h-6 mx-auto mb-2 ${authMethod === 'biometric' ? 'text-dd-saffron' : 'text-dd-muted'}`} />
              <p className={`text-xs ${authMethod === 'biometric' ? 'text-dd-saffron' : 'text-dd-muted'}`}>Biometric</p>
            </button>
          </div>
        </div>

        {/* Auth Content */}
        <div className="p-4 sm:p-6">
          {authMethod === 'pin' && (
            <div>
              {/* PIN Display */}
              <div className="mb-6">
                <div className="flex items-center justify-center gap-2 mb-2">
                  {[0, 1, 2, 3, 4, 5].map((index) => (
                    <div
                      key={index}
                      className={`w-10 h-10 rounded-lg border-2 flex items-center justify-center ${
                        pin.length > index
                          ? 'border-dd-saffron bg-dd-saffron/10'
                          : 'border-dd-border bg-gray-50'
                      }`}
                    >
                      {pin.length > index && (
                        <div className="w-2 h-2 rounded-full bg-dd-saffron" />
                      )}
                    </div>
                  ))}
                </div>
                {error && (
                  <div className="flex items-center justify-center gap-2 text-dd-danger text-sm">
                    <AlertCircle className="w-4 h-4" />
                    <span>{error}</span>
                  </div>
                )}
              </div>

              {/* PIN Pad */}
              <div className="grid grid-cols-3 gap-3 mb-4">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((digit) => (
                  <button
                    key={digit}
                    onClick={() => handlePINInput(digit.toString())}
                    className="h-14 bg-gray-50 hover:bg-gray-100 rounded-xl text-lg text-dd-text font-medium transition-colors"
                  >
                    {digit}
                  </button>
                ))}
                <button
                  onClick={handleBackspace}
                  className="h-14 bg-gray-50 hover:bg-gray-100 rounded-xl text-sm text-dd-muted transition-colors"
                >
                  Clear
                </button>
                <button
                  onClick={() => handlePINInput('0')}
                  className="h-14 bg-gray-50 hover:bg-gray-100 rounded-xl text-lg text-dd-text font-medium transition-colors"
                >
                  0
                </button>
                <button
                  onClick={handlePINSubmit}
                  disabled={pin.length < 4}
                  className="h-14 bg-dd-saffron hover:bg-[#e6940a] text-dd-navy rounded-xl text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Enter
                </button>
              </div>
            </div>
          )}

          {authMethod === 'nfc' && (
            <div className="text-center py-8">
              {nfcScanning ? (
                <div className="animate-pulse">
                  <div className="w-24 h-24 bg-dd-saffron/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Smartphone className="w-12 h-12 text-dd-saffron" />
                  </div>
                  <p className="text-lg text-dd-text mb-2">Scanning NFC Card...</p>
                  <p className="text-sm text-dd-muted">Hold your card near the reader</p>
                </div>
              ) : (
                <div>
                  <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Smartphone className="w-12 h-12 text-dd-muted" />
                  </div>
                  <p className="text-lg text-dd-text mb-2">Tap NFC Card</p>
                  <p className="text-sm text-dd-muted mb-6">Place your manager NFC card on the reader</p>
                  <button
                    onClick={handleNFCScan}
                    className="px-6 py-3 bg-dd-saffron text-dd-navy rounded-xl hover:bg-[#e6940a] transition-colors whitespace-nowrap"
                  >
                    Start Scan
                  </button>
                </div>
              )}
            </div>
          )}

          {authMethod === 'biometric' && (
            <div className="text-center py-8">
              {biometricScanning ? (
                <div className="animate-pulse">
                  <div className="w-24 h-24 bg-dd-saffron/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Fingerprint className="w-12 h-12 text-dd-saffron" />
                  </div>
                  <p className="text-lg text-dd-text mb-2">Scanning Fingerprint...</p>
                  <p className="text-sm text-dd-muted">Keep your finger on the sensor</p>
                </div>
              ) : (
                <div>
                  <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Fingerprint className="w-12 h-12 text-dd-muted" />
                  </div>
                  <p className="text-lg text-dd-text mb-2">Biometric Authentication</p>
                  <p className="text-sm text-dd-muted mb-6">Place your finger on the biometric sensor</p>
                  <button
                    onClick={handleBiometricScan}
                    className="px-6 py-3 bg-dd-saffron text-dd-navy rounded-xl hover:bg-[#e6940a] transition-colors whitespace-nowrap"
                  >
                    Start Scan
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 sm:px-6 py-4 bg-gray-50 rounded-b-2xl flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-dd-muted">
            <Lock className="w-4 h-4" />
            <span>Manager authorization required</span>
          </div>
          <button
            onClick={handleClose}
            className="px-4 py-2 text-sm text-dd-muted hover:text-dd-text transition-colors whitespace-nowrap"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
