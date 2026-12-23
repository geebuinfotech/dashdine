import { useState } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  MoreVertical,
  Store,
  MapPin,
  Clock,
  DollarSign,
  Receipt,
  Settings,
  Sliders,
  Link2,
  FileText,
  CheckCircle,
  AlertTriangle,
  ExternalLink
} from 'lucide-react';
import PublishOutletProfileModal from './PublishOutletProfileModal';
import ReceiptPreviewDrawer from './ReceiptPreviewDrawer';

interface OutletProfileBuilderProps {
  onBack: () => void;
}

export default function OutletProfileBuilder({ onBack }: OutletProfileBuilderProps) {
  const [activeSection, setActiveSection] = useState('basics');
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [showReceiptDrawer, setShowReceiptDrawer] = useState(false);

  const navSections = [
    { id: 'basics', label: 'Basics', icon: Store },
    { id: 'contact-location', label: 'Contact & Location', icon: MapPin },
    { id: 'business-hours', label: 'Business Hours', icon: Clock },
    { id: 'taxes-charges', label: 'Taxes & Charges', icon: DollarSign },
    { id: 'receipt-branding', label: 'Receipt & Invoice Branding', icon: Receipt },
    { id: 'pos-defaults', label: 'POS Defaults', icon: Settings },
    { id: 'service-mode-defaults', label: 'Service Mode Defaults', icon: Sliders },
    { id: 'integrations', label: 'Integrations', icon: Link2 },
    { id: 'compliance-docs', label: 'Compliance & Documents', icon: FileText }
  ];

  const businessHours = [
    { day: 'Mon', open1: '09:00', close1: '22:00', closed: false },
    { day: 'Tue', open1: '09:00', close1: '22:00', closed: false },
    { day: 'Wed', open1: '09:00', close1: '22:00', closed: false },
    { day: 'Thu', open1: '09:00', close1: '22:00', closed: false },
    { day: 'Fri', open1: '09:00', close1: '23:00', closed: false },
    { day: 'Sat', open1: '09:00', close1: '23:00', closed: false },
    { day: 'Sun', open1: '', close1: '', closed: true }
  ];

  const healthChecks = [
    { name: 'Floors & tables published', status: 'success', action: 'Open' },
    { name: 'Service Modes configured', status: 'success', action: 'Open' },
    { name: 'Printers connected', status: 'warning', action: 'Open' },
    { name: 'Tax profile assigned', status: 'success', action: 'Open' },
    { name: 'Receipt footer set', status: 'warning', action: 'Open' }
  ];

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="size-full flex flex-col bg-dd-bg max-lg:block max-lg:overflow-y-auto">
      {/* Header/TopBar - Sticky */}
      <header className="bg-dd-card border-b border-dd-border px-4 sm:px-6 py-4 shadow-sm sticky top-0 z-20">
        <div className="flex items-center justify-between max-2xl:flex-wrap gap-y-2">
          {/* Breadcrumbs/ */}
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <button
              onClick={onBack}
              className="p-2 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-dd-muted" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <button onClick={onBack} className="text-dd-muted hover:text-dd-text transition-colors max-sm:hidden">
                ServePOS
              </button>
              <ChevronRight className="w-4 h-4 text-dd-muted max-sm:hidden" />
              <button onClick={onBack} className="text-dd-muted hover:text-dd-text transition-colors max-sm:hidden">
                Console
              </button>
              <ChevronRight className="w-4 h-4 text-dd-muted max-sm:hidden" />
              <button onClick={onBack} className="text-dd-muted hover:text-dd-text transition-colors max-sm:hidden">
                Outlet Configuration
              </button>
              <ChevronRight className="w-4 h-4 text-dd-muted max-sm:hidden" />
              <span className="text-dd-text font-medium truncate">Outlet Profile</span>
            </div>
          </div>

          {/* Selector/Outlet + Status/Chip + Actions/ */}
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            {/* Selector/Outlet */}
            <select className="px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
              <option>Main Branch</option>
              <option>Downtown Outlet</option>
              <option>Mall Outlet</option>
              <option>Dubai Marina</option>
            </select>

            {/* Status/Chip */}
            <div className="px-3 py-1.5 bg-dd-warning/10 text-dd-warning rounded-full text-xs font-medium">
              Draft
            </div>

            {/* Actions/ */}
            <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
              Save Draft
            </button>
            <button
              onClick={() => setShowPublishModal(true)}
              className="px-4 py-2 bg-dd-saffron text-dd-navy rounded-xl text-sm hover:bg-[#e6940a] transition-colors font-medium whitespace-nowrap"
            >
              Publish
            </button>
            <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors">
              <MoreVertical className="w-5 h-5 text-dd-muted" />
            </button>
          </div>
        </div>
      </header>

      {/* Body/Content */}
      <main className="flex-1 flex flex-col xl:flex-row overflow-y-auto xl:overflow-hidden">
        {/* LeftNav/Sections */}
        <aside className="w-full xl:w-64 bg-dd-card border-b xl:border-b-0 xl:border-r border-dd-border overflow-y-auto max-h-[50vh] xl:max-h-none flex-shrink-0">
          <div className="p-3">
            <div className="bg-white rounded-2xl border border-dd-border p-3">
              <h3 className="text-dd-text font-medium mb-3 text-sm">Sections</h3>
              
              {/* Nav/Items */}
              <div className="space-y-1">
                {navSections.map((section) => {
                  const Icon = section.icon;
                  return (
                    <button
                      key={section.id}
                      onClick={() => scrollToSection(section.id)}
                      className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg transition-all text-sm ${
                        activeSection === section.id
                          ? 'bg-dd-saffron/10 text-dd-saffron'
                          : 'hover:bg-gray-50 text-dd-text'
                      }`}
                    >
                      <Icon className="w-4 h-4 flex-shrink-0" />
                      <span className="flex-1 text-left">{section.label}</span>
                      {activeSection === section.id && (
                        <div className="w-2 h-2 rounded-full bg-dd-saffron" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </aside>

        {/* Center/ProfileForm */}
        <div className="flex-none xl:flex-1 xl:overflow-y-auto p-4 space-y-4 min-w-0">
          {/* Card/Basics */}
          <div id="basics" className="bg-white rounded-2xl border border-dd-border p-4 scroll-mt-4">
            <h3 className="text-dd-text font-medium mb-4">Basics</h3>
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Outlet Name (Legal)</label>
                  <input
                    type="text"
                    defaultValue="DashDine Restaurant LLC"
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Outlet Name (Display)</label>
                  <input
                    type="text"
                    defaultValue="Main Branch"
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Outlet Code</label>
                  <input
                    type="text"
                    defaultValue="DXB-MAR"
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Logo Upload</label>
                  <div className="border-2 border-dashed border-dd-border rounded-xl p-2 text-center hover:border-dd-saffron transition-colors cursor-pointer">
                    <p className="text-xs text-dd-muted">Click to upload</p>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Currency</label>
                  <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>AED (د.إ)</option>
                    <option>SAR (﷼)</option>
                    <option>USD ($)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Timezone</label>
                  <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>Asia/Dubai (GMT+4)</option>
                    <option>Asia/Riyadh (GMT+3)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Default Language</label>
                  <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>English</option>
                    <option>Arabic</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm text-dd-muted mb-2">Cuisine Tags (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g., Italian, Pizza, Pasta"
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
              </div>
            </div>
          </div>

          {/* Card/ContactLocation */}
          <div id="contact-location" className="bg-white rounded-2xl border border-dd-border p-4 scroll-mt-4">
            <h3 className="text-dd-text font-medium mb-4">Contact & Location</h3>
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Phone</label>
                  <input
                    type="tel"
                    defaultValue="+971 4 123 4567"
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Email</label>
                  <input
                    type="email"
                    defaultValue="info@dashdine.ae"
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm text-dd-muted mb-2">Address Line 1</label>
                <input
                  type="text"
                  defaultValue="Building 23, Marina Plaza"
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
              </div>
              <div>
                <label className="block text-sm text-dd-muted mb-2">Address Line 2</label>
                <input
                  type="text"
                  defaultValue="Dubai Marina"
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm text-dd-muted mb-2">City</label>
                  <input
                    type="text"
                    defaultValue="Dubai"
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">State</label>
                  <input
                    type="text"
                    defaultValue="Dubai"
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Country</label>
                  <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>United Arab Emirates</option>
                    <option>Saudi Arabia</option>
                    <option>Qatar</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Postal Code</label>
                  <input
                    type="text"
                    defaultValue="00000"
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm text-dd-muted mb-2">Map Pin Link</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Google Maps / Apple Maps URL"
                    className="flex-1 px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron min-w-0"
                  />
                  <button className="px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
                    Pick on Map
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Card/BusinessHours */}
          <div id="business-hours" className="bg-white rounded-2xl border border-dd-border p-4 scroll-mt-4">
            <h3 className="text-dd-text font-medium mb-4">Business Hours</h3>
            <div className="space-y-2 mb-4">
              {businessHours.map((hours) => (
                <div key={hours.day} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg max-sm:flex-wrap">
                  <span className="w-12 text-sm text-dd-text font-medium">{hours.day}</span>
                  <input
                    type="time"
                    defaultValue={hours.open1 || ''}
                    disabled={hours.closed}
                    className="px-3 py-1.5 bg-white border border-dd-border rounded-lg text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron disabled:opacity-50"
                  />
                  <span className="text-sm text-dd-muted">to</span>
                  <input
                    type="time"
                    defaultValue={hours.close1 || ''}
                    disabled={hours.closed}
                    className="px-3 py-1.5 bg-white border border-dd-border rounded-lg text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron disabled:opacity-50"
                  />
                  <button className="text-sm text-dd-info hover:underline">+ Split</button>
                  <label className="flex items-center gap-2 ml-auto">
                    <input
                      type="checkbox"
                      defaultChecked={hours.closed}
                      className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                    />
                    <span className="text-sm text-dd-muted">Closed</span>
                  </label>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-3 pt-3 border-t border-dd-border max-2xl:flex-wrap">
              <button className="text-sm text-dd-info hover:underline">
                Holiday Calendar
              </button>
              <label className="flex items-center gap-2 ml-auto">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                />
                <span className="text-sm text-dd-text">Allow orders outside hours</span>
              </label>
            </div>
          </div>

          {/* Card/TaxesChargesSummary */}
          <div id="taxes-charges" className="bg-white rounded-2xl border border-dd-border p-4 scroll-mt-4">
            <h3 className="text-dd-text font-medium mb-4">Taxes & Charges</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm text-dd-muted mb-2">Tax profile</label>
                <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                  <option>UAE VAT 5%</option>
                  <option>Zero Rated</option>
                  <option>Exempt</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-dd-muted mb-2">Service charge</label>
                <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                  <option>10% on subtotal</option>
                  <option>15% on subtotal</option>
                  <option>None</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-dd-muted mb-2">Rounding rule</label>
                <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                  <option>Nearest 0.05</option>
                  <option>Nearest 0.25</option>
                  <option>No rounding</option>
                </select>
              </div>
              <label className="flex items-center justify-between pt-2 border-t border-dd-border">
                <span className="text-sm text-dd-text">Prices include tax</span>
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                    before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                    checked:before:translate-x-4"
                />
              </label>
              <button className="w-full px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                <ExternalLink className="w-4 h-4" />
                Open Taxes & Charges setup
              </button>
            </div>
          </div>

          {/* Card/ReceiptBranding */}
          <div id="receipt-branding" className="bg-white rounded-2xl border border-dd-border p-4 scroll-mt-4">
            <h3 className="text-dd-text font-medium mb-4">Receipt & Invoice Branding</h3>
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Receipt Logo Upload</label>
                  <div className="border-2 border-dashed border-dd-border rounded-xl p-4 text-center hover:border-dd-saffron transition-colors cursor-pointer">
                    <p className="text-xs text-dd-muted">Click to upload</p>
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Paper Size</label>
                  <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>80mm</option>
                    <option>58mm</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm text-dd-muted mb-2">Receipt Header Text</label>
                <textarea
                  rows={2}
                  placeholder="Additional header text..."
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron resize-none"
                />
              </div>
              <div>
                <label className="block text-sm text-dd-muted mb-2">Receipt Footer Text</label>
                <textarea
                  rows={2}
                  defaultValue="Thank you for dining with us!"
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron resize-none"
                />
              </div>
              <div>
                <label className="block text-sm text-dd-muted mb-2">VAT / TRN Number</label>
                <input
                  type="text"
                  defaultValue="100123456700003"
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
              </div>
              <div className="space-y-2 pt-2 border-t border-dd-border">
                <label className="flex items-center justify-between">
                  <span className="text-sm text-dd-text">Show VAT on receipt</span>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>
                <label className="flex items-center justify-between">
                  <span className="text-sm text-dd-text">Show QR code on receipt</span>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>
                <label className="flex items-center justify-between">
                  <span className="text-sm text-dd-text">Show return policy line</span>
                  <input
                    type="checkbox"
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>
              </div>
              <button
                onClick={() => setShowReceiptDrawer(true)}
                className="w-full px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors"
              >
                Preview Receipt
              </button>
            </div>
          </div>

          {/* Card/POSDefaults */}
          <div id="pos-defaults" className="bg-white rounded-2xl border border-dd-border p-4 scroll-mt-4">
            <h3 className="text-dd-text font-medium mb-4">POS Defaults</h3>
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Default Order Type</label>
                  <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>Dine-In</option>
                    <option>Takeaway</option>
                    <option>Delivery</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Default Payment Method</label>
                  <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>Cash</option>
                    <option>Card</option>
                    <option>Digital Wallet</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2 pt-2 border-t border-dd-border">
                <label className="flex items-center justify-between">
                  <span className="text-sm text-dd-text">Ask customer mobile</span>
                  <input
                    type="checkbox"
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>
                <label className="flex items-center justify-between">
                  <span className="text-sm text-dd-text">Ask guest count</span>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>
              </div>
              <div className="space-y-2 pt-2 border-t border-dd-border">
                <label className="flex items-center justify-between">
                  <span className="text-sm text-dd-text">Live Orders as home screen</span>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>
                <label className="flex items-center justify-between">
                  <span className="text-sm text-dd-text">Auto print on payment</span>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>
                <label className="flex items-center justify-between">
                  <div>
                    <span className="text-sm text-dd-text block mb-1">Auto lock after inactivity</span>
                    <input
                      type="number"
                      defaultValue="5"
                      className="w-20 px-2 py-1 bg-white border border-dd-border rounded text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                    />
                    <span className="text-xs text-dd-muted ml-2">minutes</span>
                  </div>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>
              </div>
            </div>
          </div>

          {/* Card/ServiceModeDefaults */}
          <div id="service-mode-defaults" className="bg-white rounded-2xl border border-dd-border p-4 scroll-mt-4">
            <h3 className="text-dd-text font-medium mb-4">Service Mode Defaults</h3>
            <div className="space-y-4">
              <div>
                <h4 className="text-sm text-dd-text font-medium mb-2">Dine-In</h4>
                <div className="space-y-2 pl-3 border-l-2 border-dd-border">
                  <label className="flex items-center justify-between">
                    <span className="text-sm text-dd-text">Select table first</span>
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                        before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                        checked:before:translate-x-4"
                    />
                  </label>
                  <label className="flex items-center justify-between">
                    <span className="text-sm text-dd-text">Allow split bill</span>
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                        before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                        checked:before:translate-x-4"
                    />
                  </label>
                </div>
              </div>

              <div>
                <h4 className="text-sm text-dd-text font-medium mb-2">Takeaway</h4>
                <div className="space-y-2 pl-3 border-l-2 border-dd-border">
                  <div>
                    <label className="block text-sm text-dd-muted mb-2">Token numbering stream</label>
                    <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                      <option>TA-{'{'}DD-MM{'}'}-###</option>
                      <option>T###</option>
                    </select>
                  </div>
                  <label className="flex items-center justify-between">
                    <span className="text-sm text-dd-text">Pickup time required</span>
                    <input
                      type="checkbox"
                      className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                        before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                        checked:before:translate-x-4"
                    />
                  </label>
                </div>
              </div>

              <div>
                <h4 className="text-sm text-dd-text font-medium mb-2">Delivery</h4>
                <div className="space-y-2 pl-3 border-l-2 border-dd-border">
                  <label className="flex items-center justify-between">
                    <span className="text-sm text-dd-text">Address required</span>
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                        before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                        checked:before:translate-x-4"
                    />
                  </label>
                  <div>
                    <label className="block text-sm text-dd-muted mb-2">Default delivery fee</label>
                    <input
                      type="number"
                      defaultValue="10"
                      className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                    />
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-sm text-dd-text font-medium mb-2">Online</h4>
                <div className="space-y-2 pl-3 border-l-2 border-dd-border">
                  <label className="flex items-center justify-between">
                    <span className="text-sm text-dd-text">Accept/Reject enabled</span>
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                        before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                        checked:before:translate-x-4"
                    />
                  </label>
                  <div>
                    <label className="block text-sm text-dd-muted mb-2">Default prep time (minutes)</label>
                    <input
                      type="number"
                      defaultValue="30"
                      className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card/Integrations */}
          <div id="integrations" className="bg-white rounded-2xl border border-dd-border p-4 scroll-mt-4">
            <h3 className="text-dd-text font-medium mb-4">Integrations</h3>
            <div className="space-y-2">
              <label className="flex items-center justify-between">
                <span className="text-sm text-dd-text">Enable Talabat</span>
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                    before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                    checked:before:translate-x-4"
                />
              </label>
              <label className="flex items-center justify-between">
                <span className="text-sm text-dd-text">Enable Zomato</span>
                <input
                  type="checkbox"
                  className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                    before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                    checked:before:translate-x-4"
                />
              </label>
              <label className="flex items-center justify-between">
                <span className="text-sm text-dd-text">Payment terminal integration</span>
                <input
                  type="checkbox"
                  className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                    before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                    checked:before:translate-x-4"
                />
              </label>
              <div className="pt-2">
                <label className="block text-sm text-dd-muted mb-2">WhatsApp Sender ID (Optional)</label>
                <input
                  type="text"
                  placeholder="Enter WhatsApp Business API ID"
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
              </div>
            </div>
          </div>

          {/* Card/ComplianceDocs */}
          <div id="compliance-docs" className="bg-white rounded-2xl border border-dd-border p-4 scroll-mt-4">
            <h3 className="text-dd-text font-medium mb-4">Compliance & Documents</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm text-dd-muted mb-2">Trade License</label>
                <div className="border-2 border-dashed border-dd-border rounded-xl p-4 text-center hover:border-dd-saffron transition-colors cursor-pointer">
                  <p className="text-xs text-dd-muted">Click to upload PDF</p>
                </div>
              </div>
              <div>
                <label className="block text-sm text-dd-muted mb-2">VAT Certificate</label>
                <div className="border-2 border-dashed border-dd-border rounded-xl p-4 text-center hover:border-dd-saffron transition-colors cursor-pointer">
                  <p className="text-xs text-dd-muted">Click to upload PDF</p>
                </div>
              </div>
              <div>
                <label className="block text-sm text-dd-muted mb-2">Terms & Conditions Text</label>
                <textarea
                  rows={4}
                  placeholder="Enter terms and conditions for receipts/invoices..."
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron resize-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* RightPanel/PreviewChecks */}
        <aside className="w-full xl:w-96 bg-dd-card border-t xl:border-t-0 xl:border-l border-dd-border overflow-y-auto flex-shrink-0">
          <div className="p-4 space-y-4">
            {/* Card/OutletPreview */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">Outlet Preview</h3>
              <div className="space-y-3">
                <div className="text-center">
                  <div className="w-16 h-16 bg-dd-saffron/10 rounded-full mx-auto mb-2 flex items-center justify-center">
                    <span className="text-xl sm:text-2xl">🍽️</span>
                  </div>
                  <h4 className="text-dd-text font-medium">Main Branch</h4>
                  <p className="text-xs text-dd-muted">DXB-MAR</p>
                </div>
                <div className="text-center text-sm">
                  <p className="text-dd-muted">+971 4 123 4567</p>
                  <p className="text-dd-muted text-xs mt-1">Building 23, Marina Plaza, Dubai</p>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <span className="px-2 py-1 bg-dd-saffron/10 text-dd-saffron rounded-full text-xs font-medium whitespace-nowrap">
                    AED
                  </span>
                  <span className="px-2 py-1 bg-dd-info/10 text-dd-info rounded-full text-xs font-medium whitespace-nowrap">
                    Asia/Dubai
                  </span>
                </div>
              </div>
            </div>

            {/* Card/HealthChecks */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">Operational Checks</h3>
              <div className="space-y-2">
                {healthChecks.map((check, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg max-sm:flex-wrap gap-y-2">
                    <div className="flex items-center gap-2">
                      {check.status === 'success' ? (
                        <CheckCircle className="w-4 h-4 text-dd-success" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-dd-warning" />
                      )}
                      <span className="text-sm text-dd-text">{check.name}</span>
                    </div>
                    <button className="text-xs text-dd-info hover:underline">
                      {check.action}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Card/SaveStatus */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-dd-muted">Last saved: 2 min ago</p>
                <span className="px-2 py-1 bg-dd-warning/10 text-dd-warning rounded-full text-xs font-medium whitespace-nowrap">
                  Draft changes
                </span>
              </div>
            </div>
          </div>
        </aside>
      </main>

      {/* Modals */}
      {showPublishModal && (
        <PublishOutletProfileModal onClose={() => setShowPublishModal(false)} />
      )}
      {showReceiptDrawer && (
        <ReceiptPreviewDrawer onClose={() => setShowReceiptDrawer(false)} />
      )}
    </div>
  );
}