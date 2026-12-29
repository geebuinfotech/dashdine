import React, { useMemo, useState, useEffect } from "react";
import { Eye, EyeOff, Lock, Mail, ChefHat, Hash, Nfc, Fingerprint, ScanFace, X } from "lucide-react";
import { useAuth } from "./AuthContext";
import { DEMO_ADMIN, DEMO_POS } from "./demoAccounts";
import { useNavigate } from "@/hooks/useNavigate";

// If you already use shadcn, replace these with your Button/Input/Card components.
function cn(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

export default function DashDineLogin() {
  const { signIn, sessionNotice } = useAuth();
  const navigate = useNavigate();
  
  const [email, setEmail] = useState(DEMO_ADMIN.email);
  const [password, setPassword] = useState(DEMO_ADMIN.password);
  const [showPw, setShowPw] = useState(false);
  const [mode, setMode] = useState<"console" | "pos">("console");
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // POS Terminal states
  const [posLoginMethod, setPosLoginMethod] = useState<"pin" | "nfc" | "biometric" | null>(null);
  const [pin, setPin] = useState("");
  const [showPinKeypad, setShowPinKeypad] = useState(false);

  const helper = useMemo(() => {
    return mode === "console"
      ? "DashDine Console: outlets, tables, users, roles, taxes, printers & settings."
      : "POS Terminal: jump straight into billing / order taking terminal mode.";
  }, [mode]);

  // Reset form when mode changes
  useEffect(() => {
    if (mode === "console") {
      setEmail(DEMO_ADMIN.email);
      setPassword(DEMO_ADMIN.password);
      setPosLoginMethod(null);
      setPin("");
    } else {
      setPosLoginMethod(null);
      setPin("");
    }
    setError(null);
  }, [mode]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { error } = await signIn(email, password, mode, remember);
      
      if (error) {
        setError(error.message || "Invalid email or password");
        setLoading(false);
        return;
      }

      // Route based on toggle
      const target = mode === "pos" ? "/pos" : "/";
      navigate(target);
    } catch (err: any) {
      setError(err?.message || "An error occurred during sign in");
      setLoading(false);
    }
  }

  // Handle PIN login
  const handlePinLogin = async () => {
    if (pin.length < 4) {
      setError("Please enter a valid PIN");
      return;
    }
    
    setLoading(true);
    setError(null);
    
    try {
      // Demo: PIN "1234" maps to pos@dashdine.app
      const { error } = await signIn(DEMO_POS.email, DEMO_POS.password, mode, remember);
      
      if (error) {
        setError(error.message || "Invalid PIN");
        setLoading(false);
        return;
      }

      navigate("/pos");
    } catch (err: any) {
      setError(err?.message || "PIN authentication failed");
      setLoading(false);
    }
  };

  // Handle NFC login
  const handleNfcLogin = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Demo: Simulate NFC scan
      await new Promise(resolve => setTimeout(resolve, 1500));
      const { error } = await signIn(DEMO_POS.email, DEMO_POS.password, mode, remember);
      
      if (error) {
        setError(error.message || "NFC authentication failed");
        setLoading(false);
        return;
      }

      navigate("/pos");
    } catch (err: any) {
      setError(err?.message || "NFC authentication failed");
      setLoading(false);
    }
  };

  // Handle Biometric login
  const handleBiometricLogin = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Demo: Simulate biometric scan
      await new Promise(resolve => setTimeout(resolve, 1500));
      const { error } = await signIn(DEMO_POS.email, DEMO_POS.password, mode, remember);
      
      if (error) {
        setError(error.message || "Biometric authentication failed");
        setLoading(false);
        return;
      }

      navigate("/pos");
    } catch (err: any) {
      setError(err?.message || "Biometric authentication failed");
      setLoading(false);
    }
  };

  // PIN Keypad Component
  const PinKeypad = () => {
    const handleKeypadPress = (value: string) => {
      if (value === "clear") {
        setPin("");
      } else if (value === "backspace") {
        setPin(prev => prev.slice(0, -1));
      } else if (pin.length < 4) {
        setPin(prev => prev + value);
      }
    };

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
        <div className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-6 lg:p-8 w-full max-w-sm mx-4 shadow-2xl max-h-[calc(100dvh-2rem)] overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-6 gap-x-4 gap-y-2">
            <h3 className="text-xl font-bold text-dd-navy min-w-0">Enter PIN</h3>
            <button
              onClick={() => setShowPinKeypad(false)}
              className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors flex-shrink-0"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          {/* PIN Display - 4 digits */}
          <div className="mb-8 flex items-center justify-center gap-4 min-h-[70px] flex-shrink-0">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className={cn(
                  "w-16 h-16 rounded-2xl border-2 flex items-center justify-center text-3xl font-bold transition-all",
                  i < pin.length
                    ? "border-dd-saffron bg-dd-saffron shadow-lg shadow-dd-saffron/20 text-dd-navy"
                    : "border-gray-200 bg-gray-50 text-gray-300"
                )}
              >
                {i < pin.length ? "•" : ""}
              </div>
            ))}
          </div>

          {/* Keypad */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {["1", "2", "3", "4", "5", "6", "7", "8", "9", "clear", "0", "backspace"].map((key) => (
              <button
                key={key}
                onClick={() => handleKeypadPress(key)}
                className={cn(
                  "h-16 rounded-xl font-semibold text-lg transition-all",
                  key === "clear" || key === "backspace"
                    ? "bg-gray-100 border-2 border-gray-200 text-gray-600 hover:bg-gray-200 hover:text-gray-700"
                    : "bg-white border-2 border-gray-200 text-dd-navy hover:bg-dd-saffron hover:border-dd-saffron hover:text-white shadow-sm"
                )}
              >
                {key === "clear" ? "Clear" : key === "backspace" ? "⌫" : key}
              </button>
            ))}
          </div>

          {/* Submit */}
          <button
            onClick={() => {
              setShowPinKeypad(false);
              handlePinLogin();
            }}
            disabled={pin.length < 4}
            className={cn(
              "w-full h-14 rounded-xl font-semibold transition-all shadow-lg",
              pin.length >= 4
                ? "bg-dd-saffron text-dd-navy hover:bg-dd-saffron/90 shadow-dd-saffron/20"
                : "bg-gray-100 border-2 border-gray-200 text-gray-400 cursor-not-allowed"
            )}
          >
            Confirm PIN
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-dvh w-full flex">
      {/* Left Panel - Brand / Illustration */}
      <div className="hidden lg:flex lg:w-1/2 bg-white relative overflow-hidden">
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-gray-50" />
        
        {/* Decorative Elements */}
        <div className="absolute top-20 left-20 w-72 h-72 bg-dd-saffron/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-dd-saffron/10 rounded-full blur-3xl max-w-[calc(100vw-2rem)]" />
        
        {/* Content */}
        <div className="relative z-10 flex flex-col items-start justify-center px-20 w-full">
          {/* Logo */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-dd-saffron rounded-xl flex items-center justify-center shadow-lg shadow-dd-saffron/20">
                <ChefHat className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-medium text-dd-saffron">DashDine</h1>
                <p className="text-sm text-gray-500">F&B Enterprise OS</p>
              </div>
            </div>
          </div>

          {/* Feature List */}
          <div className="space-y-6 max-w-md">
            <p className="text-xs text-gray-500">
              Run every outlet on one system — POS, Kitchen, Inventory, People, Finance.
            </p>
            
            <div className="space-y-4 mt-8">
              {[
                "Multi-outlet control with centralized menus, pricing & approvals",
                "Real-time KDS flow with KOT rounds, status & prep timing",
                "Inventory + recipe costing with variance, wastage & expiry alerts",
                "Cloud-first, offline-ready sync when internet returns",
                "Role-based access with audit logs & manager PIN controls",
                "Designed for high-volume operations with enterprise-grade control"
              ].map((feature, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-dd-saffron/10 flex items-center justify-center flex-shrink-0 mt-0.5 border border-dd-saffron/20">
                    <div className="w-2 h-2 rounded-full bg-dd-saffron" />
                  </div>
                  <span className="text-xs text-gray-500">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-white px-4 sm:px-6 py-10">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-dd-saffron rounded-xl flex items-center justify-center">
              <ChefHat className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-dd-navy">DashDine</h1>
              <p className="text-dd-saffron text-xs font-medium">Enterprise F&B Platform</p>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-6 lg:p-8 shadow-xl">
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-dd-navy">Welcome back</h2>
              <p className="mt-1 text-sm text-gray-600">
                Sign in to access your dashboard
              </p>
            </div>

            {/* Signed out automatically (expired or idle) */}
            {sessionNotice && !error && (
              <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-sm text-amber-700 mb-4">
                {sessionNotice}
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-600 mb-4">
                {error}
              </div>
            )}

            {/* Mode Toggle - Always at Top */}
            <div className="mb-6">
              <div className="mb-2 text-xs font-medium text-gray-600">Sign in as</div>
              <div className="grid grid-cols-2 gap-2 rounded-xl border border-gray-200 bg-gray-50 p-1.5">
                <button
                  type="button"
                  onClick={() => setMode("console")}
                  className={cn(
                    "rounded-lg px-4 py-2.5 text-sm font-medium transition-all",
                    mode === "console"
                      ? "bg-dd-saffron text-dd-navy shadow-md"
                      : "text-gray-600 hover:text-dd-navy hover:bg-white"
                  )}
                >
                  DashDine Console
                </button>
                <button
                  type="button"
                  onClick={() => setMode("pos")}
                  className={cn(
                    "rounded-lg px-4 py-2.5 text-sm font-medium transition-all",
                    mode === "pos"
                      ? "bg-dd-saffron text-dd-navy shadow-md"
                      : "text-gray-600 hover:text-dd-navy hover:bg-white"
                  )}
                >
                  POS Terminal
                </button>
              </div>
              <p className="mt-2 text-xs text-gray-500">{helper}</p>
            </div>

            {/* Conditional Forms based on Mode */}
            {mode === "console" ? (
              // Admin Console Login Form (Email + Password)
              <form onSubmit={onSubmit} className="space-y-4">
                {/* Email */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-dd-navy">Email Address</label>
                  <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 transition-colors focus-within:border-dd-saffron">
                    <Mail className="h-5 w-5 text-gray-400 flex-shrink-0" />
                    <input
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-transparent text-dd-navy placeholder:text-gray-400 outline-none"
                      placeholder="name@company.com"
                      autoComplete="username"
                      type="email"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-dd-navy">Password</label>
                  <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 transition-colors focus-within:border-dd-saffron">
                    <Lock className="h-5 w-5 text-gray-400 flex-shrink-0" />
                    <input
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-transparent text-dd-navy placeholder:text-gray-400 outline-none"
                      placeholder="Enter your password"
                      type={showPw ? "text" : "password"}
                      autoComplete="current-password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPw((s) => !s)}
                      className="rounded-lg p-1.5 text-gray-400 hover:text-dd-navy hover:bg-gray-100 transition-colors"
                      aria-label={showPw ? "Hide password" : "Show password"}
                    >
                      {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                {/* Remember / Forgot */}
                <div className="flex items-center justify-between pt-1">
                  <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-600 hover:text-dd-navy transition-colors">
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                      className="h-4 w-4 rounded border-gray-300 bg-white text-dd-saffron focus:ring-dd-saffron focus:ring-offset-0"
                    />
                    Remember this device
                  </label>
                  <button type="button" className="text-sm text-dd-saffron hover:text-dd-saffron/80 transition-colors font-medium">
                    Forgot password?
                  </button>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className={cn(
                    "w-full rounded-xl px-4 py-3.5 text-sm font-semibold transition-all mt-6",
                    "bg-dd-saffron text-dd-navy hover:bg-dd-saffron/90 shadow-lg hover:shadow-dd-saffron/20",
                    loading && "opacity-60 cursor-not-allowed"
                  )}
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Signing in...
                    </span>
                  ) : (
                    "Sign In"
                  )}
                </button>

                <div className="pt-4 text-center text-xs text-gray-500">
                  Having trouble? <span className="text-dd-saffron hover:text-dd-saffron/80 cursor-pointer font-medium">Contact support</span>
                </div>

                {/* Dev Note */}
                <div className="rounded-xl border border-blue-200 bg-blue-50 p-3 text-xs text-blue-700">
                  <span className="font-medium">Dev Mode:</span> Credentials are pre-filled for testing. Remove in production.
                </div>
              </form>
            ) : (
              // POS Terminal Login Options (PIN / NFC / Biometric)
              <div className="space-y-4">
                <div className="text-sm text-gray-600 mb-4">Choose your preferred login method:</div>

                {/* Login Method Cards - 3 in a row */}
                <div className="grid grid-cols-3 gap-4">
                  {/* PIN Card */}
                  <button
                    type="button"
                    onClick={() => setShowPinKeypad(true)}
                    disabled={loading}
                    className="flex flex-col items-center gap-4 rounded-xl border border-gray-200 bg-white px-4 py-6 transition-all hover:border-dd-saffron hover:bg-dd-saffron/5 hover:shadow-lg group"
                  >
                    <div className="w-16 h-16 rounded-xl bg-dd-saffron/10 flex items-center justify-center group-hover:bg-dd-saffron group-hover:shadow-lg group-hover:shadow-dd-saffron/20 transition-all">
                      <Hash className="w-8 h-8 text-dd-saffron group-hover:text-white transition-colors" />
                    </div>
                    <div className="text-center">
                      <div className="font-semibold text-dd-navy mb-1">PIN</div>
                      <div className="text-xs text-gray-500">4-digit PIN</div>
                    </div>
                  </button>

                  {/* NFC Card */}
                  <button
                    type="button"
                    onClick={handleNfcLogin}
                    disabled={loading}
                    className="flex flex-col items-center gap-4 rounded-xl border border-gray-200 bg-white px-4 py-6 transition-all hover:border-dd-saffron hover:bg-dd-saffron/5 hover:shadow-lg group relative"
                  >
                    <div className="w-16 h-16 rounded-xl bg-dd-saffron/10 flex items-center justify-center group-hover:bg-dd-saffron group-hover:shadow-lg group-hover:shadow-dd-saffron/20 transition-all">
                      <Nfc className="w-8 h-8 text-dd-saffron group-hover:text-white transition-colors" />
                    </div>
                    <div className="text-center">
                      <div className="font-semibold text-dd-navy mb-1">NFC</div>
                      <div className="text-xs text-gray-500">Tap to login</div>
                    </div>
                    {loading && posLoginMethod === null && (
                      <div className="absolute top-3 right-3 w-5 h-5 border-2 border-dd-saffron/30 border-t-dd-saffron rounded-full animate-spin" />
                    )}
                  </button>

                  {/* Biometric Card */}
                  <button
                    type="button"
                    onClick={handleBiometricLogin}
                    disabled={loading}
                    className="flex flex-col items-center gap-4 rounded-xl border border-gray-200 bg-white px-4 py-6 transition-all hover:border-dd-saffron hover:bg-dd-saffron/5 hover:shadow-lg group relative"
                  >
                    <div className="w-16 h-16 rounded-xl bg-dd-saffron/10 flex items-center justify-center group-hover:bg-dd-saffron group-hover:shadow-lg group-hover:shadow-dd-saffron/20 transition-all">
                      <Fingerprint className="w-8 h-8 text-dd-saffron group-hover:text-white transition-colors" />
                    </div>
                    <div className="text-center">
                      <div className="font-semibold text-dd-navy mb-1">BAC</div>
                      <div className="text-xs text-gray-500">Fingerprint</div>
                    </div>
                    {loading && posLoginMethod === null && (
                      <div className="absolute top-3 right-3 w-5 h-5 border-2 border-dd-saffron/30 border-t-dd-saffron rounded-full animate-spin" />
                    )}
                  </button>
                </div>

                <div className="pt-4 text-center text-xs text-gray-500">
                  Need help? <span className="text-dd-saffron hover:text-dd-saffron/80 cursor-pointer font-medium">Contact supervisor</span>
                </div>

                {/* Dev Note */}
                <div className="rounded-xl border border-blue-200 bg-blue-50 p-3 text-xs text-blue-700">
                  <span className="font-medium">Dev Mode:</span> All authentication methods simulate login for testing.
                </div>
              </div>
            )}
          </div>

          {/* PIN Keypad Modal */}
          {showPinKeypad && <PinKeypad />}
        </div>
      </div>
    </div>
  );
}