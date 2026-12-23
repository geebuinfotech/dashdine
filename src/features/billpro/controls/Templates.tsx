import { useState } from 'react';
import {
  Plus,
  Search,
  Download,
  Upload,
  FileText,
  Printer,
  Eye,
  Edit,
  Copy,
  Check,
  Clock,
  AlertCircle,
  Settings,
  Filter,
  MoreVertical,
  Globe,
  Building2,
  CheckCircle,
  XCircle,
  RefreshCw
} from 'lucide-react';

interface TemplatesProps {
  onNavigate: (screen: string) => void;
}

interface Template {
  id: string;
  name: string;
  docType: string;
  outlet: string;
  status: 'draft' | 'review' | 'published';
  version: string;
  lastPublished: string;
  publishedBy: string;
  pageSize: string;
  language: string;
  isDefault: boolean;
}

interface PrintJob {
  id: string;
  time: string;
  docType: string;
  docNo: string;
  outlet: string;
  printer: string;
  copies: number;
  template: string;
  status: 'queued' | 'sending' | 'printed' | 'failed' | 'cancelled';
  attemptCount: number;
  requestedBy: string;
  isReprint: boolean;
}

export default function Templates({ onNavigate }: TemplatesProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOutlet, setSelectedOutlet] = useState('all');
  const [activeView, setActiveView] = useState<'templates' | 'queue'>('templates');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Mock data
  const mockTemplates: Template[] = [
    {
      id: '1',
      name: 'Tax Invoice - Main Branch',
      docType: 'invoice',
      outlet: 'Main Branch',
      status: 'published',
      version: '2.1',
      lastPublished: '2025-01-05',
      publishedBy: 'Admin',
      pageSize: 'A4',
      language: 'EN/AR',
      isDefault: true
    },
    {
      id: '2',
      name: 'Thermal Receipt - 80mm',
      docType: 'receipt',
      outlet: 'All Outlets',
      status: 'published',
      version: '1.5',
      lastPublished: '2025-01-03',
      publishedBy: 'Admin',
      pageSize: '80mm',
      language: 'EN',
      isDefault: true
    },
    {
      id: '3',
      name: 'Quotation - Corporate',
      docType: 'quotation',
      outlet: 'Main Branch',
      status: 'review',
      version: '1.0',
      lastPublished: '',
      publishedBy: '',
      pageSize: 'A4',
      language: 'EN/AR',
      isDefault: false
    },
    {
      id: '4',
      name: 'Pro-forma - Catering',
      docType: 'proforma',
      outlet: 'All Outlets',
      status: 'draft',
      version: '0.1',
      lastPublished: '',
      publishedBy: '',
      pageSize: 'A4',
      language: 'EN',
      isDefault: false
    }
  ];

  const mockPrintJobs: PrintJob[] = [
    {
      id: 'J001',
      time: '2025-01-07 14:35',
      docType: 'Invoice',
      docNo: 'INV-2025-0542',
      outlet: 'Main Branch',
      printer: 'Office Printer 1',
      copies: 2,
      template: 'Tax Invoice v2.1',
      status: 'printed',
      attemptCount: 1,
      requestedBy: 'Sarah Ahmed',
      isReprint: false
    },
    {
      id: 'J002',
      time: '2025-01-07 14:32',
      docType: 'Receipt',
      docNo: 'RCP-2025-0125',
      outlet: 'Main Branch',
      printer: 'Thermal Printer',
      copies: 1,
      template: 'Thermal Receipt v1.5',
      status: 'printed',
      attemptCount: 1,
      requestedBy: 'POS Terminal 1',
      isReprint: false
    },
    {
      id: 'J003',
      time: '2025-01-07 14:30',
      docType: 'Invoice',
      docNo: 'INV-2025-0540',
      outlet: 'Main Branch',
      printer: 'Office Printer 1',
      copies: 1,
      template: 'Tax Invoice v2.1',
      status: 'failed',
      attemptCount: 2,
      requestedBy: 'Mohammed Ali',
      isReprint: true
    },
    {
      id: 'J004',
      time: '2025-01-07 14:28',
      docType: 'Quote',
      docNo: 'QT-2025-0124',
      outlet: 'Main Branch',
      printer: 'Office Printer 1',
      copies: 1,
      template: 'Quotation v1.0',
      status: 'sending',
      attemptCount: 1,
      requestedBy: 'Sales Rep',
      isReprint: false
    }
  ];

  // KPI calculations
  const publishedTemplates = mockTemplates.filter(t => t.status === 'published').length;
  const draftTemplates = mockTemplates.filter(t => t.status === 'draft').length;
  const templatesReview = mockTemplates.filter(t => t.status === 'review').length;
  const jobsInQueue = mockPrintJobs.filter(j => j.status === 'queued' || j.status === 'sending').length;
  const failedJobs = mockPrintJobs.filter(j => j.status === 'failed').length;
  const reprintsToday = mockPrintJobs.filter(j => j.isReprint).length;

  const getStatusBadge = (status: Template['status']) => {
    const styles = {
      'draft': 'bg-gray-100 text-gray-700',
      'review': 'bg-yellow-100 text-yellow-700',
      'published': 'bg-green-100 text-green-700'
    };

    return (
      <span className={`whitespace-nowrap px-2 py-0.5 rounded-full text-xs font-medium ${styles[status]}`}>
        {status.toUpperCase()}
      </span>
    );
  };

  const getJobStatusBadge = (status: PrintJob['status']) => {
    const styles = {
      'queued': 'bg-blue-100 text-blue-700',
      'sending': 'bg-yellow-100 text-yellow-700',
      'printed': 'bg-green-100 text-green-700',
      'failed': 'bg-red-100 text-red-700',
      'cancelled': 'bg-gray-100 text-gray-600'
    };

    const icons = {
      'queued': Clock,
      'sending': RefreshCw,
      'printed': CheckCircle,
      'failed': XCircle,
      'cancelled': XCircle
    };

    const Icon = icons[status];

    return (
      <span className={`whitespace-nowrap px-2 py-0.5 rounded-full text-xs font-medium inline-flex items-center gap-1 ${styles[status]}`}>
        <Icon className="w-3 h-3" />
        {status.toUpperCase()}
      </span>
    );
  };

  const categories = [
    { id: 'all', label: 'All Templates', count: mockTemplates.length },
    { id: 'invoice', label: 'Tax Invoice', count: mockTemplates.filter(t => t.docType === 'invoice').length },
    { id: 'receipt', label: 'Receipt', count: mockTemplates.filter(t => t.docType === 'receipt').length },
    { id: 'quotation', label: 'Quotation', count: mockTemplates.filter(t => t.docType === 'quotation').length },
    { id: 'sales-order', label: 'Sales Order', count: 0 },
    { id: 'proforma', label: 'Pro-forma', count: mockTemplates.filter(t => t.docType === 'proforma').length },
    { id: 'return', label: 'Sales Return', count: 0 },
    { id: 'credit-note', label: 'Credit Note', count: 0 },
    { id: 'statement', label: 'Statement', count: 0 }
  ];

  const filteredTemplates = mockTemplates.filter(template => {
    if (selectedCategory !== 'all' && template.docType !== selectedCategory) return false;
    if (searchQuery && !template.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    if (selectedOutlet !== 'all' && template.outlet !== selectedOutlet && template.outlet !== 'All Outlets') return false;
    return true;
  });

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      {/* Top Bar */}
      <div className="border-b border-gray-200 px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div>
            <h1 className="text-xl font-bold text-black">Templates & Print Queue</h1>
            <p className="text-sm text-gray-500 mt-1">Document templates, printing & audit trail</p>
          </div>

          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <div className="relative max-sm:w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search templates..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 w-full sm:w-80 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              />
            </div>

            <select
              value={selectedOutlet}
              onChange={(e) => setSelectedOutlet(e.target.value)}
              className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            >
              <option value="all">All Outlets</option>
              <option value="Main Branch">Main Branch</option>
              <option value="Branch 2">Branch 2</option>
            </select>

            <button
              onClick={() => onNavigate('new-template')}
              className="px-4 py-2 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-sm font-medium rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              New Template
            </button>

            <button
              onClick={() => setActiveView('queue')}
              className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:text-black hover:border-gray-300 transition-colors flex items-center gap-2 whitespace-nowrap"
            >
              <Printer className="w-4 h-4" />
              Print Queue
            </button>

            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Settings">
              <Settings className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="border-b border-gray-200 px-4 sm:px-6 py-4 bg-gray-50">
        <div className="grid grid-cols-2 sm:grid-cols-3 2xl:grid-cols-6 gap-4">
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-green-600">{publishedTemplates}</div>
            <div className="text-xs text-gray-500 mt-1">Published Templates</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <Edit className="w-5 h-5 text-gray-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-gray-600">{draftTemplates}</div>
            <div className="text-xs text-gray-500 mt-1">Draft Templates</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <Clock className="w-5 h-5 text-yellow-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-yellow-600">{templatesReview}</div>
            <div className="text-xs text-gray-500 mt-1">Pending Approval</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <Printer className="w-5 h-5 text-blue-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-blue-600">{jobsInQueue}</div>
            <div className="text-xs text-gray-500 mt-1">Jobs in Queue</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <AlertCircle className="w-5 h-5 text-red-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-red-600">{failedJobs}</div>
            <div className="text-xs text-gray-500 mt-1">Failed Jobs</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <RefreshCw className="w-5 h-5 text-purple-600" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-purple-600">{reprintsToday}</div>
            <div className="text-xs text-gray-500 mt-1">Reprints Today</div>
          </div>
        </div>
      </div>

      {/* Main Content - Template Library */}
      <div className="flex-1 flex flex-col xl:flex-row overflow-y-auto xl:overflow-hidden">
        {/* Left Sidebar - Categories */}
        <div className="w-full xl:w-64 border-b xl:border-b-0 xl:border-r border-gray-200 bg-gray-50 flex-shrink-0 overflow-y-auto max-h-[50vh] xl:max-h-none">
          <div className="p-4">
            <h3 className="text-xs font-semibold text-gray-700 uppercase mb-3">Categories</h3>
            <div className="space-y-1">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`w-full px-3 py-2 rounded-lg text-sm transition-colors flex items-center justify-between ${
                    selectedCategory === category.id
                      ? 'bg-[#F59E0B] text-dd-navy'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <span>{category.label}</span>
                  <span className={`whitespace-nowrap px-2 py-0.5 rounded-full text-xs font-medium ${
                    selectedCategory === category.id
                      ? 'bg-white/20 text-inherit'
                      : 'bg-gray-200 text-gray-600'
                  }`}>
                    {category.count}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Content - Template Cards Grid */}
        <div className="flex-none xl:flex-1 xl:overflow-y-auto p-4 sm:p-6 min-w-0">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {filteredTemplates.map((template) => (
              <div key={template.id} className="bg-white border border-gray-200 rounded-lg p-4 hover:border-[#F59E0B]/50 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-sm font-semibold text-black">{template.name}</h3>
                      {template.isDefault && (
                        <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-medium rounded whitespace-nowrap">
                          DEFAULT
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Building2 className="w-3 h-3" />
                      {template.outlet}
                    </div>
                  </div>
                  {getStatusBadge(template.status)}
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-500">Page Size</span>
                    <span className="text-black font-medium">{template.pageSize}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-500">Language</span>
                    <span className="text-black font-medium flex items-center gap-1">
                      <Globe className="w-3 h-3" />
                      {template.language}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-500">Version</span>
                    <span className="text-black font-medium">v{template.version}</span>
                  </div>
                  {template.status === 'published' && (
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-500">Last Published</span>
                      <span className="text-black">{template.lastPublished}</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onNavigate('edit-template')}
                    className="flex-1 px-3 py-2 bg-white border border-gray-200 text-black text-xs font-medium rounded-lg hover:border-gray-300 transition-colors flex items-center justify-center gap-2 min-w-0"
                  >
                    <Edit className="w-3.5 h-3.5" />
                    Edit
                  </button>
                  <button className="flex-1 px-3 py-2 bg-white border border-gray-200 text-black text-xs font-medium rounded-lg hover:border-gray-300 transition-colors flex items-center justify-center gap-2 min-w-0">
                    <Eye className="w-3.5 h-3.5" />
                    Preview
                  </button>
                  <div className="relative group">
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <MoreVertical className="w-4 h-4 text-gray-600" />
                    </button>
                    <div className="absolute right-0 top-full mt-1 w-40 bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                      <button className="w-full px-3 py-2 text-left text-xs text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2">
                        <Copy className="w-3 h-3" />
                        Duplicate
                      </button>
                      {template.status === 'published' && !template.isDefault && (
                        <button className="w-full px-3 py-2 text-left text-xs text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2">
                          <Check className="w-3 h-3" />
                          Set as Default
                        </button>
                      )}
                      <button className="w-full px-3 py-2 text-left text-xs text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2">
                        <Download className="w-3 h-3" />
                        Export
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredTemplates.length === 0 && (
            <div className="text-center py-12">
              <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <div className="text-gray-400 mb-2">No templates found</div>
              <button
                onClick={() => onNavigate('new-template')}
                className="text-sm text-[#F59E0B] hover:text-[#D97706] transition-colors"
              >
                Create your first template
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Print Queue Live Status (Bottom Panel) */}
      <div className="border-t border-gray-200 bg-gray-50 px-4 sm:px-6 py-4 ">
        <div className="flex items-center justify-between mb-3 max-2xl:flex-wrap gap-x-4 gap-y-2">
          <h3 className="text-sm font-semibold text-black">Live Print Queue</h3>
          <button
            onClick={() => setActiveView('queue')}
            className="text-xs text-[#F59E0B] hover:text-[#D97706] transition-colors"
          >
            View All →
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {mockPrintJobs.slice(0, 4).map((job) => (
            <div key={job.id} className="bg-white border border-gray-200 rounded-lg p-3">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <div className="text-xs font-medium text-black mb-0.5">{job.docNo}</div>
                  <div className="text-xs text-gray-500">{job.time}</div>
                </div>
                {getJobStatusBadge(job.status)}
              </div>
              
              <div className="space-y-1 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Printer</span>
                  <span className="text-black">{job.printer}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Copies</span>
                  <span className="text-black">{job.copies}</span>
                </div>
                {job.status === 'failed' && (
                  <button className="w-full mt-2 px-2 py-1 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-xs font-medium rounded transition-colors flex items-center justify-center gap-1">
                    <RefreshCw className="w-3 h-3" />
                    Retry
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
