import { useState } from 'react';
import {
  ChevronRight,
  ChevronLeft,
  Heart,
  Users,
  Star,
  Gift,
  Ticket,
  MessageSquare,
  TrendingUp,
  Settings,
  Search,
  Filter,
  Download,
  Upload,
  Plus,
  Edit,
  Eye,
  Mail,
  Phone,
  MapPin,
  Building2,
  CreditCard,
  Calendar,
  Clock,
  Target,
  Send,
  Award,
  Zap,
  TrendingDown,
  AlertCircle,
  CheckCircle,
  XCircle,
  MoreVertical,
  Save,
  X,
  Bell,
  Activity,
  BarChart3,
  Home,
  FileText,
  UserCheck,
  UserX,
  Wallet,
  LayoutGrid,
  ShoppingBag,
  Receipt,
  ThumbsUp,
  ThumbsDown,
  MessageCircle,
  Share2,
  Copy,
  Tag,
  Sparkles,
  Megaphone,
  Bot,
  CalendarDays,
  Percent,
  DollarSign,
  BadgeCheck,
  History,
  Lock,
  ShieldCheck,
  Users2,
  UserPlus,
  UserMinus,
  Fingerprint,
  Link2,
  ExternalLink,
  AlertTriangle,
  Crown,
  Coins,
  CircleDollarSign,
  PartyPopper,
  Cake,
  RefreshCw,
  ArrowRight,
  LineChart
} from 'lucide-react';

import { PointsRulesScreen } from './loyalty/PointsRulesScreen';
import { TiersScreen } from './loyalty/TiersScreen';
import { WalletCreditScreen } from './loyalty/WalletCreditScreen';
import { GiftCardsScreen } from './loyalty/GiftCardsScreen';
import { ReferralsScreen } from './loyalty/ReferralsScreen';
import { OfferBuilderScreen } from './marketing/OfferBuilderScreen';
import { CampaignsScreen } from './marketing/CampaignsScreen';
import { AutomationScreen } from './marketing/AutomationScreen';
import { SurveysScreen } from './feedback/SurveysScreen';
import { ReviewsInboxScreen } from './feedback/ReviewsInboxScreen';
import { TicketsResolutionsScreen } from './feedback/TicketsResolutionsScreen';
import { NPSAnalyticsScreen } from './feedback/NPSAnalyticsScreen';
import { B2BAccountsScreen } from './b2b/B2BAccountsScreen';
import { B2BContactsScreen } from './b2b/B2BContactsScreen';
import { GrowthRetentionScreen } from './reports/GrowthRetentionScreen';
import { LoyaltyLiabilityScreen } from './reports/LoyaltyLiabilityScreen';
import { CampaignROIScreen } from './reports/CampaignROIScreen';
import { FeedbackTrendsScreen } from './reports/FeedbackTrendsScreen';
import { AppSidebar } from '@/components/layout/AppSidebar';

interface DineConnectProps {
  onBack: () => void;
}

type Screen = 
  // Dashboard
  | 'overview' | 'alerts'
  // Customers
  | 'customer-directory' | 'customer-profile' | 'segments' | 'import-merge'
  // Loyalty
  | 'points-rules' | 'tiers' | 'wallet-credit' | 'gift-cards' | 'referrals'
  // Offers & Campaigns
  | 'offer-builder' | 'campaigns' | 'automation' | 'promo-calendar'
  // Feedback & Service Recovery
  | 'surveys' | 'reviews-inbox' | 'tickets-resolutions' | 'nps-analytics'
  // B2B / Catering
  | 'b2b-accounts' | 'b2b-contacts' | 'credit-terms' | 'collections'
  // Reports
  | 'reports-growth' | 'reports-loyalty' | 'reports-campaigns' | 'reports-feedback'
  // Controls
  | 'approvals' | 'audit-log' | 'settings';

interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  loyaltyId?: string;
  tier: 'Standard' | 'Silver' | 'Gold' | 'Platinum';
  points: number;
  visits: number;
  lastVisit: string;
  avgBill: number;
  lifetimeValue: number;
  preferredOutlet: string;
  tags: string[];
  status: 'Active' | 'VIP' | 'Churn Risk' | 'Inactive';
  rfmScore?: string;
  birthday?: string;
}

interface Offer {
  id: string;
  name: string;
  type: 'Percentage' | 'Fixed Amount' | 'BOGO' | 'Bundle' | 'Happy Hour';
  discount: string;
  validFrom: string;
  validTo: string;
  usageCount: number;
  status: 'Active' | 'Scheduled' | 'Expired' | 'Draft';
  minSpend?: number;
}

interface Campaign {
  id: string;
  name: string;
  channel: 'WhatsApp' | 'SMS' | 'Email';
  segment: string;
  status: 'Draft' | 'Scheduled' | 'Running' | 'Completed';
  sent: number;
  delivered: number;
  clicked: number;
  redeemed: number;
  revenue: number;
  scheduledDate?: string;
}

interface FeedbackTicket {
  id: string;
  customerName: string;
  rating: number;
  nps: number;
  outlet: string;
  issue: string;
  category: 'Food Quality' | 'Service' | 'Wait Time' | 'Cleanliness' | 'Other';
  status: 'Open' | 'In Progress' | 'Resolved' | 'Closed';
  createdAt: string;
  assignedTo?: string;
}

interface Segment {
  id: string;
  name: string;
  description: string;
  color: string;
  criteria: {
    type: 'tier' | 'status' | 'visits' | 'spend' | 'lastVisit' | 'tags';
    operator: 'equals' | 'greaterThan' | 'lessThan' | 'contains';
    value: string | number;
  }[];
  customerCount: number;
  createdAt: string;
}

interface ImportHistory {
  id: string;
  fileName: string;
  importedCount: number;
  duplicatesFound: number;
  mergedCount: number;
  timestamp: string;
  status: 'Completed' | 'Failed' | 'Partial';
}

const tierColors = {
  'Standard': 'bg-gray-100 text-gray-700 border-gray-300',
  'Silver': 'bg-slate-100 text-slate-700 border-slate-300',
  'Gold': 'bg-amber-100 text-amber-700 border-amber-300',
  'Platinum': 'bg-purple-100 text-purple-700 border-purple-300'
};

const statusColors = {
  'Active': 'bg-green-100 text-green-700 border-green-300',
  'VIP': 'bg-rose-100 text-rose-700 border-rose-300',
  'Churn Risk': 'bg-red-100 text-red-700 border-red-300',
  'Inactive': 'bg-gray-100 text-gray-700 border-gray-300'
};

export default function DineConnect({ onBack }: DineConnectProps) {
  const [currentScreen, setCurrentScreen] = useState<Screen>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [showLeftNav, setShowLeftNav] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'feedback' | 'offers' | 'wallet' | 'notes' | 'consent'>('overview');
  const [activeAlertTab, setActiveAlertTab] = useState<'all' | 'churn-risk' | 'birthday' | 'win-back' | 'vip' | 'negative-feedback'>('all');
  const [showAddCustomerModal, setShowAddCustomerModal] = useState(false);
  const [showAddSegmentModal, setShowAddSegmentModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const [selectedSegment, setSelectedSegment] = useState<Segment | null>(null);

  // Segments state
  const [segments, setSegments] = useState<Segment[]>([
    {
      id: '1',
      name: 'VIP Customers',
      description: 'High-value customers with VIP status',
      color: 'rose',
      criteria: [{ type: 'status', operator: 'equals', value: 'VIP' }],
      customerCount: 1,
      createdAt: '2026-01-10'
    },
    {
      id: '2',
      name: 'High Spenders',
      description: 'Customers with lifetime value > AED 5000',
      color: 'amber',
      criteria: [{ type: 'spend', operator: 'greaterThan', value: 5000 }],
      customerCount: 2,
      createdAt: '2026-01-12'
    },
    {
      id: '3',
      name: 'At Risk',
      description: 'Customers at risk of churning',
      color: 'red',
      criteria: [{ type: 'status', operator: 'equals', value: 'Churn Risk' }],
      customerCount: 1,
      createdAt: '2026-01-15'
    },
    {
      id: '4',
      name: 'Frequent Visitors',
      description: 'Customers with 20+ visits',
      color: 'green',
      criteria: [{ type: 'visits', operator: 'greaterThan', value: 20 }],
      customerCount: 2,
      createdAt: '2026-01-18'
    }
  ]);

  // Import history state
  const [importHistory, setImportHistory] = useState<ImportHistory[]>([
    {
      id: '1',
      fileName: 'customers_jan_2026.csv',
      importedCount: 145,
      duplicatesFound: 12,
      mergedCount: 8,
      timestamp: '2026-01-20 14:30',
      status: 'Completed'
    },
    {
      id: '2',
      fileName: 'new_signups_week3.csv',
      importedCount: 67,
      duplicatesFound: 3,
      mergedCount: 3,
      timestamp: '2026-01-18 09:15',
      status: 'Completed'
    }
  ]);

  // Mock data - now as state so it can be updated
  const [customers, setCustomers] = useState<Customer[]>([
    {
      id: '1',
      name: 'Sarah Al Mansoori',
      phone: '+971-50-123-4567',
      email: 'sarah.mansoori@email.com',
      loyaltyId: 'DC-10234',
      tier: 'Platinum',
      points: 2850,
      visits: 47,
      lastVisit: '2026-01-15',
      avgBill: 285,
      lifetimeValue: 13395,
      preferredOutlet: 'Downtown Branch',
      tags: ['VIP', 'High Spender', 'Wine Lover'],
      status: 'VIP',
      rfmScore: 'A1',
      birthday: '1988-03-15'
    },
    {
      id: '2',
      name: 'Ahmed Hassan',
      phone: '+971-50-234-5678',
      email: 'ahmed.hassan@email.com',
      loyaltyId: 'DC-10567',
      tier: 'Gold',
      points: 1250,
      visits: 28,
      lastVisit: '2026-01-16',
      avgBill: 180,
      lifetimeValue: 5040,
      preferredOutlet: 'Mall Branch',
      tags: ['Regular', 'Lunch Visitor'],
      status: 'Active',
      rfmScore: 'B2',
      birthday: '1992-07-22'
    },
    {
      id: '3',
      name: 'Fatima Ahmed',
      phone: '+971-50-345-6789',
      email: 'fatima.ahmed@email.com',
      loyaltyId: 'DC-10892',
      tier: 'Silver',
      points: 450,
      visits: 12,
      lastVisit: '2025-12-10',
      avgBill: 145,
      lifetimeValue: 1740,
      preferredOutlet: 'Downtown Branch',
      tags: ['Delivery-only', 'Vegetarian'],
      status: 'Churn Risk',
      rfmScore: 'C3',
      birthday: '1995-11-08'
    },
    {
      id: '4',
      name: 'Mohammed Al Zaabi',
      phone: '+971-50-456-7890',
      email: 'mohammed.zaabi@email.com',
      loyaltyId: 'DC-11023',
      tier: 'Standard',
      points: 120,
      visits: 5,
      lastVisit: '2026-01-14',
      avgBill: 95,
      lifetimeValue: 475,
      preferredOutlet: 'Airport Branch',
      tags: ['New Customer', 'Breakfast'],
      status: 'Active',
      rfmScore: 'D4'
    }
  ]);

  const offers: Offer[] = [
    {
      id: '1',
      name: 'Welcome 20% Off',
      type: 'Percentage',
      discount: '20%',
      validFrom: '2026-01-01',
      validTo: '2026-12-31',
      usageCount: 145,
      status: 'Active',
      minSpend: 100
    },
    {
      id: '2',
      name: 'Happy Hour BOGO',
      type: 'BOGO',
      discount: 'Buy 1 Get 1',
      validFrom: '2026-01-01',
      validTo: '2026-03-31',
      usageCount: 89,
      status: 'Active'
    },
    {
      id: '3',
      name: 'Birthday Special',
      type: 'Fixed Amount',
      discount: 'AED 50',
      validFrom: '2026-01-01',
      validTo: '2026-12-31',
      usageCount: 23,
      status: 'Active'
    }
  ];

  const campaigns: Campaign[] = [
    {
      id: '1',
      name: 'Weekend Brunch Promo',
      channel: 'WhatsApp',
      segment: 'Gold & Platinum Members',
      status: 'Running',
      sent: 1250,
      delivered: 1198,
      clicked: 342,
      redeemed: 89,
      revenue: 15680
    },
    {
      id: '2',
      name: 'Win-back Inactive',
      channel: 'SMS',
      segment: 'No Visit 30+ Days',
      status: 'Completed',
      sent: 850,
      delivered: 832,
      clicked: 156,
      redeemed: 34,
      revenue: 4250
    },
    {
      id: '3',
      name: 'Valentine\'s Special',
      channel: 'Email',
      segment: 'All Active',
      status: 'Scheduled',
      sent: 0,
      delivered: 0,
      clicked: 0,
      redeemed: 0,
      revenue: 0,
      scheduledDate: '2026-02-10'
    }
  ];

  const feedbackTickets: FeedbackTicket[] = [
    {
      id: '1',
      customerName: 'Sarah Al Mansoori',
      rating: 2,
      nps: 3,
      outlet: 'Downtown Branch',
      issue: 'Food arrived cold, service was slow',
      category: 'Food Quality',
      status: 'Open',
      createdAt: '2026-01-17 14:30',
      assignedTo: 'Manager - Downtown'
    },
    {
      id: '2',
      customerName: 'Ahmed Hassan',
      rating: 5,
      nps: 10,
      outlet: 'Mall Branch',
      issue: 'Excellent experience, loved the new menu!',
      category: 'Service',
      status: 'Closed',
      createdAt: '2026-01-16 12:15'
    }
  ];

  const navigateToScreen = (screen: Screen) => {
    setCurrentScreen(screen);
    setSelectedCustomer(null);
  };

  const handleViewCustomer = (customer: Customer) => {
    setSelectedCustomer(customer);
    setCurrentScreen('customer-profile');
  };

  const handleAddCustomer = (newCustomer: Omit<Customer, 'id'>) => {
    // Generate new ID
    const newId = (Math.max(...customers.map(c => parseInt(c.id))) + 1).toString();
    
    // Generate loyalty ID if not provided
    const loyaltyId = `DC-${Math.floor(10000 + Math.random() * 90000)}`;
    
    const customerToAdd: Customer = {
      ...newCustomer,
      id: newId,
      loyaltyId: loyaltyId,
      points: 0,
      visits: 0,
      lastVisit: new Date().toISOString().split('T')[0],
      avgBill: 0,
      lifetimeValue: 0,
      rfmScore: 'D4'
    };
    
    setCustomers([...customers, customerToAdd]);
    setShowAddCustomerModal(false);
  };

  const handleAddSegment = (newSegment: Omit<Segment, 'id' | 'customerCount' | 'createdAt'>) => {
    const newId = (Math.max(...segments.map(s => parseInt(s.id))) + 1).toString();
    const segmentToAdd: Segment = {
      ...newSegment,
      id: newId,
      customerCount: getSegmentCustomers(newSegment.criteria).length,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setSegments([...segments, segmentToAdd]);
    setShowAddSegmentModal(false);
  };

  const getSegmentCustomers = (criteria: Segment['criteria']) => {
    return customers.filter(customer => {
      return criteria.every(criterion => {
        switch (criterion.type) {
          case 'tier':
            return criterion.operator === 'equals' && customer.tier === criterion.value;
          case 'status':
            return criterion.operator === 'equals' && customer.status === criterion.value;
          case 'visits':
            if (criterion.operator === 'greaterThan') return customer.visits > Number(criterion.value);
            if (criterion.operator === 'lessThan') return customer.visits < Number(criterion.value);
            return customer.visits === Number(criterion.value);
          case 'spend':
            if (criterion.operator === 'greaterThan') return customer.lifetimeValue > Number(criterion.value);
            if (criterion.operator === 'lessThan') return customer.lifetimeValue < Number(criterion.value);
            return customer.lifetimeValue === Number(criterion.value);
          case 'tags':
            return criterion.operator === 'contains' && customer.tags.some(tag => 
              tag.toLowerCase().includes(String(criterion.value).toLowerCase())
            );
          default:
            return true;
        }
      });
    });
  };

  const handleImportCustomers = (file: File) => {
    // Simulate CSV import
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      const lines = text.split('\n');
      const headers = lines[0].split(',');
      
      let importedCount = 0;
      let duplicatesFound = 0;
      let mergedCount = 0;
      
      for (let i = 1; i < lines.length; i++) {
        if (!lines[i].trim()) continue;
        
        const values = lines[i].split(',');
        const phone = values[headers.indexOf('phone')]?.trim();
        const email = values[headers.indexOf('email')]?.trim();
        
        // Check for duplicates
        const existingCustomer = customers.find(c => 
          c.phone === phone || c.email === email
        );
        
        if (existingCustomer) {
          duplicatesFound++;
          mergedCount++;
        } else {
          importedCount++;
          // Add logic to actually import
        }
      }
      
      const newHistory: ImportHistory = {
        id: (importHistory.length + 1).toString(),
        fileName: file.name,
        importedCount,
        duplicatesFound,
        mergedCount,
        timestamp: new Date().toLocaleString('en-GB', { 
          year: 'numeric', 
          month: '2-digit', 
          day: '2-digit', 
          hour: '2-digit', 
          minute: '2-digit' 
        }).replace(',', ''),
        status: 'Completed'
      };
      
      setImportHistory([newHistory, ...importHistory]);
      setShowImportModal(false);
    };
    reader.readAsText(file);
  };

  // LEFT NAVIGATION MENU
  const renderLeftNav = () => (
    <AppSidebar title="DineConnect" activeKey={currentScreen} className={showLeftNav ? 'lg:w-64' : 'lg:w-0'}>
      {/* DineConnect Header */}
      <div className="p-5 border-b border-gray-200 bg-gradient-to-r from-rose-50 to-white">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-[#F43F5E] rounded-xl">
            <Heart className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-black">DineConnect</h2>
            <p className="text-xs text-gray-600">CRM & Loyalty</p>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Dashboard Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">Dashboard</div>
          <button
            onClick={() => navigateToScreen('overview')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'overview' ? 'bg-[#F43F5E] text-white shadow-md' : 'text-gray-700 hover:bg-rose-50'
            }`}
          >
            <Home className="w-4 h-4" />
            <span className="text-sm font-medium">Overview</span>
          </button>
          <button
            onClick={() => navigateToScreen('alerts')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'alerts' ? 'bg-[#F43F5E] text-white shadow-md' : 'text-gray-700 hover:bg-rose-50'
            }`}
          >
            <Bell className="w-4 h-4" />
            <span className="text-sm font-medium">Alerts</span>
            <span className="ml-auto px-2 py-0.5 text-xs font-bold bg-red-100 text-red-700 rounded-full whitespace-nowrap">8</span>
          </button>
        </div>

        {/* Customers Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">Customers</div>
          <button
            onClick={() => navigateToScreen('customer-directory')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'customer-directory' || currentScreen === 'customer-profile' ? 'bg-[#F43F5E] text-white shadow-md' : 'text-gray-700 hover:bg-rose-50'
            }`}
          >
            <Users className="w-4 h-4" />
            <span className="text-sm font-medium">Customer Directory</span>
          </button>
          <button
            onClick={() => navigateToScreen('segments')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'segments' ? 'bg-[#F43F5E] text-white shadow-md' : 'text-gray-700 hover:bg-rose-50'
            }`}
          >
            <Target className="w-4 h-4" />
            <span className="text-sm font-medium">Segments</span>
          </button>
          <button
            onClick={() => navigateToScreen('import-merge')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'import-merge' ? 'bg-[#F43F5E] text-white shadow-md' : 'text-gray-700 hover:bg-rose-50'
            }`}
          >
            <RefreshCw className="w-4 h-4" />
            <span className="text-sm font-medium">Import / Merge</span>
          </button>
        </div>

        {/* Loyalty Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">Loyalty</div>
          <button
            onClick={() => navigateToScreen('points-rules')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'points-rules' ? 'bg-[#F43F5E] text-white shadow-md' : 'text-gray-700 hover:bg-rose-50'
            }`}
          >
            <Coins className="w-4 h-4" />
            <span className="text-sm font-medium">Points Rules</span>
          </button>
          <button
            onClick={() => navigateToScreen('tiers')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'tiers' ? 'bg-[#F43F5E] text-white shadow-md' : 'text-gray-700 hover:bg-rose-50'
            }`}
          >
            <Crown className="w-4 h-4" />
            <span className="text-sm font-medium">Tiers</span>
          </button>
          <button
            onClick={() => navigateToScreen('wallet-credit')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'wallet-credit' ? 'bg-[#F43F5E] text-white shadow-md' : 'text-gray-700 hover:bg-rose-50'
            }`}
          >
            <Wallet className="w-4 h-4" />
            <span className="text-sm font-medium">Wallet / Store Credit</span>
          </button>
          <button
            onClick={() => navigateToScreen('gift-cards')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'gift-cards' ? 'bg-[#F43F5E] text-white shadow-md' : 'text-gray-700 hover:bg-rose-50'
            }`}
          >
            <Gift className="w-4 h-4" />
            <span className="text-sm font-medium">Gift Cards</span>
          </button>
          <button
            onClick={() => navigateToScreen('referrals')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'referrals' ? 'bg-[#F43F5E] text-white shadow-md' : 'text-gray-700 hover:bg-rose-50'
            }`}
          >
            <Share2 className="w-4 h-4" />
            <span className="text-sm font-medium">Referrals</span>
          </button>
        </div>

        {/* Offers & Campaigns Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">Offers & Campaigns</div>
          <button
            onClick={() => navigateToScreen('offer-builder')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'offer-builder' ? 'bg-[#F43F5E] text-white shadow-md' : 'text-gray-700 hover:bg-rose-50'
            }`}
          >
            <Ticket className="w-4 h-4" />
            <span className="text-sm font-medium">Offer Builder</span>
          </button>
          <button
            onClick={() => navigateToScreen('campaigns')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'campaigns' ? 'bg-[#F43F5E] text-white shadow-md' : 'text-gray-700 hover:bg-rose-50'
            }`}
          >
            <Megaphone className="w-4 h-4" />
            <span className="text-sm font-medium">Campaigns</span>
          </button>
          <button
            onClick={() => navigateToScreen('automation')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'automation' ? 'bg-[#F43F5E] text-white shadow-md' : 'text-gray-700 hover:bg-rose-50'
            }`}
          >
            <Bot className="w-4 h-4" />
            <span className="text-sm font-medium">Automation</span>
          </button>
          <button
            onClick={() => navigateToScreen('promo-calendar')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'promo-calendar' ? 'bg-[#F43F5E] text-white shadow-md' : 'text-gray-700 hover:bg-rose-50'
            }`}
          >
            <CalendarDays className="w-4 h-4" />
            <span className="text-sm font-medium">Promo Calendar</span>
          </button>
        </div>

        {/* Feedback & Service Recovery Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">Feedback & Recovery</div>
          <button
            onClick={() => navigateToScreen('surveys')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'surveys' ? 'bg-[#F43F5E] text-white shadow-md' : 'text-gray-700 hover:bg-rose-50'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span className="text-sm font-medium">Surveys</span>
          </button>
          <button
            onClick={() => navigateToScreen('reviews-inbox')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'reviews-inbox' ? 'bg-[#F43F5E] text-white shadow-md' : 'text-gray-700 hover:bg-rose-50'
            }`}
          >
            <Star className="w-4 h-4" />
            <span className="text-sm font-medium">Reviews Inbox</span>
          </button>
          <button
            onClick={() => navigateToScreen('tickets-resolutions')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'tickets-resolutions' ? 'bg-[#F43F5E] text-white shadow-md' : 'text-gray-700 hover:bg-rose-50'
            }`}
          >
            <AlertCircle className="w-4 h-4" />
            <span className="text-sm font-medium">Tickets & Resolutions</span>
            <span className="ml-auto px-2 py-0.5 text-xs font-bold bg-amber-100 text-amber-700 rounded-full whitespace-nowrap">3</span>
          </button>
          <button
            onClick={() => navigateToScreen('nps-analytics')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'nps-analytics' ? 'bg-[#F43F5E] text-white shadow-md' : 'text-gray-700 hover:bg-rose-50'
            }`}
          >
            <LineChart className="w-4 h-4" />
            <span className="text-sm font-medium">NPS & Analytics</span>
          </button>
        </div>

        {/* B2B / Catering Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">B2B / Catering</div>
          <button
            onClick={() => navigateToScreen('b2b-accounts')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'b2b-accounts' ? 'bg-[#F43F5E] text-white shadow-md' : 'text-gray-700 hover:bg-rose-50'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span className="text-sm font-medium">Accounts</span>
          </button>
          <button
            onClick={() => navigateToScreen('b2b-contacts')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'b2b-contacts' ? 'bg-[#F43F5E] text-white shadow-md' : 'text-gray-700 hover:bg-rose-50'
            }`}
          >
            <Users2 className="w-4 h-4" />
            <span className="text-sm font-medium">Contacts</span>
          </button>
          <button
            onClick={() => navigateToScreen('credit-terms')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'credit-terms' ? 'bg-[#F43F5E] text-white shadow-md' : 'text-gray-700 hover:bg-rose-50'
            }`}
          >
            <CreditCard className="w-4 h-4" />
            <span className="text-sm font-medium">Credit Terms</span>
          </button>
          <button
            onClick={() => navigateToScreen('collections')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'collections' ? 'bg-[#F43F5E] text-white shadow-md' : 'text-gray-700 hover:bg-rose-50'
            }`}
          >
            <CircleDollarSign className="w-4 h-4" />
            <span className="text-sm font-medium">Collections</span>
          </button>
        </div>

        {/* Reports Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">Reports</div>
          <button
            onClick={() => navigateToScreen('reports-growth')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'reports-growth' ? 'bg-[#F43F5E] text-white shadow-md' : 'text-gray-700 hover:bg-rose-50'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm font-medium">Growth & Retention</span>
          </button>
          <button
            onClick={() => navigateToScreen('reports-loyalty')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'reports-loyalty' ? 'bg-[#F43F5E] text-white shadow-md' : 'text-gray-700 hover:bg-rose-50'
            }`}
          >
            <Award className="w-4 h-4" />
            <span className="text-sm font-medium">Loyalty Liability</span>
          </button>
          <button
            onClick={() => navigateToScreen('reports-campaigns')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'reports-campaigns' ? 'bg-[#F43F5E] text-white shadow-md' : 'text-gray-700 hover:bg-rose-50'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span className="text-sm font-medium">Campaign ROI</span>
          </button>
          <button
            onClick={() => navigateToScreen('reports-feedback')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'reports-feedback' ? 'bg-[#F43F5E] text-white shadow-md' : 'text-gray-700 hover:bg-rose-50'
            }`}
          >
            <Activity className="w-4 h-4" />
            <span className="text-sm font-medium">Feedback Trends</span>
          </button>
        </div>

        {/* Controls Section */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-3">Controls</div>
          <button
            onClick={() => navigateToScreen('approvals')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'approvals' ? 'bg-[#F43F5E] text-white shadow-md' : 'text-gray-700 hover:bg-rose-50'
            }`}
          >
            <BadgeCheck className="w-4 h-4" />
            <span className="text-sm font-medium">Approvals</span>
            <span className="ml-auto px-2 py-0.5 text-xs font-bold bg-blue-100 text-blue-700 rounded-full whitespace-nowrap">2</span>
          </button>
          <button
            onClick={() => navigateToScreen('audit-log')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'audit-log' ? 'bg-[#F43F5E] text-white shadow-md' : 'text-gray-700 hover:bg-rose-50'
            }`}
          >
            <History className="w-4 h-4" />
            <span className="text-sm font-medium">Audit Log</span>
          </button>
          <button
            onClick={() => navigateToScreen('settings')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
              currentScreen === 'settings' ? 'bg-[#F43F5E] text-white shadow-md' : 'text-gray-700 hover:bg-rose-50'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span className="text-sm font-medium">Settings</span>
          </button>
        </div>
      </nav>
    </AppSidebar>
  );

  const AddCustomerModal = () => {
    const [formData, setFormData] = useState({
      name: '',
      phone: '',
      email: '',
      tier: 'Standard' as Customer['tier'],
      preferredOutlet: 'Downtown Branch',
      tags: [] as string[],
      status: 'Active' as Customer['status'],
      birthday: ''
    });

    const [tagInput, setTagInput] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      
      if (!formData.name || !formData.phone || !formData.email) {
        alert('Please fill in all required fields');
        return;
      }

      handleAddCustomer(formData);
      setFormData({
        name: '',
        phone: '',
        email: '',
        tier: 'Standard',
        preferredOutlet: 'Downtown Branch',
        tags: [],
        status: 'Active',
        birthday: ''
      });
    };

    const addTag = () => {
      if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
        setFormData({ ...formData, tags: [...formData.tags, tagInput.trim()] });
        setTagInput('');
      }
    };

    const removeTag = (tagToRemove: string) => {
      setFormData({ ...formData, tags: formData.tags.filter(tag => tag !== tagToRemove) });
    };

    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
          {/* Modal Header */}
          <div className="px-4 sm:px-6 py-5 border-b border-gray-200 bg-gradient-to-r from-rose-50 to-white">
            <div className="flex items-center justify-between gap-x-4 gap-y-2">
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-2 bg-[#F43F5E] rounded-xl">
                  <UserPlus className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-black">Add New Customer</h2>
                  <p className="text-xs text-gray-600">Create a new customer profile</p>
                </div>
              </div>
              <button
                onClick={() => setShowAddCustomerModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>

          {/* Modal Body */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            <form id="add-customer-form" onSubmit={handleSubmit} className="space-y-6">
              {/* Basic Information */}
              <div>
                <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-4">Basic Information</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Enter full name"
                      className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+971-50-XXX-XXXX"
                      className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="email@example.com"
                      className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Birthday (Optional)
                    </label>
                    <input
                      type="date"
                      value={formData.birthday}
                      onChange={(e) => setFormData({ ...formData, birthday: e.target.value })}
                      className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                    />
                  </div>
                </div>
              </div>

              {/* Loyalty & Status */}
              <div>
                <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-4">Loyalty & Status</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Tier</label>
                    <select
                      value={formData.tier}
                      onChange={(e) => setFormData({ ...formData, tier: e.target.value as Customer['tier'] })}
                      className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] bg-white"
                    >
                      <option value="Standard">Standard</option>
                      <option value="Silver">Silver</option>
                      <option value="Gold">Gold</option>
                      <option value="Platinum">Platinum</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Status</label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value as Customer['status'] })}
                      className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] bg-white"
                    >
                      <option value="Active">Active</option>
                      <option value="VIP">VIP</option>
                      <option value="Churn Risk">Churn Risk</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Preferred Outlet</label>
                    <select
                      value={formData.preferredOutlet}
                      onChange={(e) => setFormData({ ...formData, preferredOutlet: e.target.value })}
                      className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] bg-white"
                    >
                      <option value="Downtown Branch">Downtown Branch</option>
                      <option value="Mall Branch">Mall Branch</option>
                      <option value="Airport Branch">Airport Branch</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div>
                <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-4">Tags</h3>
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addTag();
                      }
                    }}
                    placeholder="Add a tag (e.g., VIP, Vegetarian)"
                    className="flex-1 px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] min-w-0"
                  />
                  <button
                    type="button"
                    onClick={addTag}
                    className="px-5 py-2.5 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg transition-colors whitespace-nowrap"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 bg-rose-50 text-rose-700 border-2 border-rose-200 rounded-lg text-xs font-semibold flex items-center gap-2 whitespace-nowrap"
                    >
                      {tag}
                      <button
                        type="button"
                        onClick={() => removeTag(tag)}
                        className="hover:bg-rose-200 rounded-full p-0.5"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            </form>
          </div>

          {/* Modal Footer */}
          <div className="px-4 sm:px-6 py-4 border-t border-gray-200 bg-gray-50 flex items-center justify-end gap-3 max-2xl:flex-wrap">
            <button
              type="button"
              onClick={() => setShowAddCustomerModal(false)}
              className="px-6 py-2.5 text-sm font-bold border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors whitespace-nowrap"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="add-customer-form"
              className="px-6 py-2.5 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg transition-colors shadow-sm flex items-center gap-2 whitespace-nowrap"
            >
              <UserPlus className="w-4 h-4" />
              Add Customer
            </button>
          </div>
        </div>
      </div>
    );
  };

  // MODAL COMPONENTS (defined before screens to avoid initialization errors)
  const AddSegmentModal = () => {
    const [formData, setFormData] = useState({
      name: '',
      description: '',
      color: 'blue',
      criteria: [{ type: 'tier' as const, operator: 'equals' as const, value: '' }]
    });

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (!formData.name || !formData.description) {
        alert('Please fill in all required fields');
        return;
      }
      handleAddSegment(formData);
    };

    const addCriterion = () => {
      setFormData({
        ...formData,
        criteria: [...formData.criteria, { type: 'tier', operator: 'equals', value: '' }]
      });
    };

    const removeCriterion = (index: number) => {
      setFormData({
        ...formData,
        criteria: formData.criteria.filter((_, i) => i !== index)
      });
    };

    const updateCriterion = (index: number, field: string, value: any) => {
      const newCriteria = [...formData.criteria];
      newCriteria[index] = { ...newCriteria[index], [field]: value };
      setFormData({ ...formData, criteria: newCriteria });
    };

    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
          <div className="px-4 sm:px-6 py-5 border-b border-gray-200 bg-gradient-to-r from-rose-50 to-white">
            <div className="flex items-center justify-between gap-x-4 gap-y-2">
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-2 bg-[#F43F5E] rounded-xl">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-black">Create New Segment</h2>
                  <p className="text-xs text-gray-600">Define criteria to group customers</p>
                </div>
              </div>
              <button onClick={() => setShowAddSegmentModal(false)} className="p-2 hover:bg-gray-100 rounded-lg flex-shrink-0">
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            <form id="add-segment-form" onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Segment Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Gold Tier Regulars"
                    className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Color</label>
                  <select
                    value={formData.color}
                    onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] bg-white"
                  >
                    <option value="blue">Blue</option>
                    <option value="green">Green</option>
                    <option value="amber">Amber</option>
                    <option value="rose">Rose</option>
                    <option value="purple">Purple</option>
                    <option value="red">Red</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Brief description of this segment"
                  rows={2}
                  className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                  required
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="block text-sm font-semibold text-gray-700">Criteria</label>
                  <button type="button" onClick={addCriterion} className="px-3 py-1.5 text-xs font-bold text-[#F43F5E] border-2 border-[#F43F5E] rounded-lg hover:bg-rose-50 whitespace-nowrap">
                    <Plus className="w-3 h-3 inline mr-1" />
                    Add Criterion
                  </button>
                </div>
                <div className="space-y-3">
                  {formData.criteria.map((criterion, index) => (
                    <div key={index} className="flex items-center gap-2 p-3 bg-gray-50 border border-gray-200 rounded-lg max-2xl:flex-wrap">
                      <select
                        value={criterion.type}
                        onChange={(e) => updateCriterion(index, 'type', e.target.value)}
                        className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] bg-white min-w-0"
                      >
                        <option value="tier">Tier</option>
                        <option value="status">Status</option>
                        <option value="visits">Visits</option>
                        <option value="spend">Lifetime Value</option>
                        <option value="tags">Tags</option>
                      </select>
                      <select
                        value={criterion.operator}
                        onChange={(e) => updateCriterion(index, 'operator', e.target.value)}
                        className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] bg-white min-w-0"
                      >
                        <option value="equals">Equals</option>
                        <option value="greaterThan">Greater Than</option>
                        <option value="lessThan">Less Than</option>
                        <option value="contains">Contains</option>
                      </select>
                      <input
                        type="text"
                        value={criterion.value}
                        onChange={(e) => updateCriterion(index, 'value', e.target.value)}
                        placeholder="Value"
                        className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] max-sm:basis-full min-w-0"
                      />
                      {formData.criteria.length > 1 && (
                        <button type="button" onClick={() => removeCriterion(index)} className="p-2 hover:bg-red-50 rounded-lg">
                          <X className="w-4 h-4 text-red-500" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <Users className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div>
                    <div className="text-sm font-bold text-blue-900 mb-1">Matching Customers</div>
                    <div className="text-xs text-blue-700">
                      {getSegmentCustomers(formData.criteria).length} customers match these criteria
                    </div>
                  </div>
                </div>
              </div>
            </form>
          </div>

          <div className="px-4 sm:px-6 py-4 border-t border-gray-200 bg-gray-50 flex items-center justify-end gap-3 max-2xl:flex-wrap">
            <button type="button" onClick={() => setShowAddSegmentModal(false)} className="px-6 py-2.5 text-sm font-bold border border-gray-200 rounded-lg hover:bg-gray-100 whitespace-nowrap">
              Cancel
            </button>
            <button type="submit" form="add-segment-form" className="px-6 py-2.5 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg shadow-sm whitespace-nowrap">
              <Target className="w-4 h-4 inline mr-1" />
              Create Segment
            </button>
          </div>
        </div>
      </div>
    );
  };

  const ImportModal = () => {
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [dragActive, setDragActive] = useState(false);

    const handleDrag = (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (e.type === "dragenter" || e.type === "dragover") {
        setDragActive(true);
      } else if (e.type === "dragleave") {
        setDragActive(false);
      }
    };

    const handleDrop = (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setDragActive(false);
      
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        setSelectedFile(e.dataTransfer.files[0]);
      }
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files[0]) {
        setSelectedFile(e.target.files[0]);
      }
    };

    const handleImport = () => {
      if (selectedFile) {
        handleImportCustomers(selectedFile);
      }
    };

    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[calc(100dvh-2rem)] overflow-y-auto">
          <div className="px-4 sm:px-6 py-5 border-b border-gray-200 bg-gradient-to-r from-rose-50 to-white">
            <div className="flex items-center justify-between gap-x-4 gap-y-2">
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-2 bg-[#F43F5E] rounded-xl">
                  <Upload className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-black">Import Customers</h2>
                  <p className="text-xs text-gray-600">Upload a CSV file to import customers</p>
                </div>
              </div>
              <button onClick={() => setShowImportModal(false)} className="p-2 hover:bg-gray-100 rounded-lg flex-shrink-0">
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>

          <div className="p-4 sm:p-6 space-y-6">
            {/* File Upload Area */}
            <div
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-xl p-12 text-center transition-colors ${
                dragActive ? 'border-[#F43F5E] bg-rose-50' : 'border-gray-300 bg-gray-50'
              }`}
            >
              <Upload className={`w-16 h-16 mx-auto mb-4 ${dragActive ? 'text-[#F43F5E]' : 'text-gray-400'}`} />
              {selectedFile ? (
                <div className="space-y-2">
                  <FileText className="w-8 h-8 text-[#F43F5E] mx-auto" />
                  <p className="text-sm font-bold text-black">{selectedFile.name}</p>
                  <p className="text-xs text-gray-500">{(selectedFile.size / 1024).toFixed(2)} KB</p>
                  <button
                    onClick={() => setSelectedFile(null)}
                    className="text-xs text-red-600 hover:text-red-700 font-semibold"
                  >
                    Remove file
                  </button>
                </div>
              ) : (
                <div>
                  <p className="text-sm font-bold text-gray-700 mb-2">
                    Drag and drop your CSV file here
                  </p>
                  <p className="text-xs text-gray-500 mb-4">or</p>
                  <label className="px-4 sm:px-6 py-2.5 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg cursor-pointer inline-block">
                    Browse Files
                    <input
                      type="file"
                      accept=".csv"
                      onChange={handleFileSelect}
                      className="hidden"
                    />
                  </label>
                  <p className="text-xs text-gray-500 mt-4">Supported format: CSV (Max 5MB)</p>
                </div>
              )}
            </div>

            {/* Import Options */}
            <div className="space-y-3">
              <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]" />
                <div className="flex-1">
                  <div className="text-sm font-semibold text-black">Auto-merge duplicates</div>
                  <div className="text-xs text-gray-600">Automatically merge customers with matching phone or email</div>
                </div>
              </label>
              <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]" />
                <div className="flex-1">
                  <div className="text-sm font-semibold text-black">Send welcome emails</div>
                  <div className="text-xs text-gray-600">Send a welcome email to newly imported customers</div>
                </div>
              </label>
            </div>
          </div>

          <div className="px-4 sm:px-6 py-4 border-t border-gray-200 bg-gray-50 flex items-center justify-end gap-3 max-2xl:flex-wrap">
            <button
              type="button"
              onClick={() => setShowImportModal(false)}
              className="px-6 py-2.5 text-sm font-bold border border-gray-200 rounded-lg hover:bg-gray-100 whitespace-nowrap"
            >
              Cancel
            </button>
            <button
              onClick={handleImport}
              disabled={!selectedFile}
              className="px-6 py-2.5 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg shadow-sm disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
            >
              <Upload className="w-4 h-4 inline mr-1" />
              Import Customers
            </button>
          </div>
        </div>
      </div>
    );
  };

  // OVERVIEW DASHBOARD SCREEN
  if (currentScreen === 'overview') {
    return (
      <div className="flex flex-col lg:flex-row h-dvh bg-white">
        {renderLeftNav()}
        
        <div className="flex-1 flex flex-col overflow-hidden min-h-0 min-w-0 max-lg:block max-lg:overflow-y-auto">
          {/* Top Bar */}
          <div className="min-h-16 bg-white border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between shadow-sm max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
            <div className="flex items-center gap-4">
              <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg">
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              <div>
                <h1 className="text-xl font-bold text-black">DineConnect Overview</h1>
                <p className="text-xs text-gray-600">Customer engagement dashboard</p>
              </div>
            </div>
            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <button 
                onClick={() => navigateToScreen('offer-builder')}
                className="px-5 py-2 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg transition-colors shadow-sm whitespace-nowrap"
              >
                <Ticket className="w-4 h-4 inline mr-1" />
                Create Offer
              </button>
              <button 
                onClick={() => navigateToScreen('campaigns')}
                className="px-5 py-2 text-sm font-bold border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
              >
                <Send className="w-4 h-4 inline mr-1" />
                Run Campaign
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            {/* KPI Tiles */}
            <div className="grid grid-cols-2 sm:grid-cols-3 2xl:grid-cols-6 gap-4 mb-6">
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <UserPlus className="w-5 h-5 text-green-600" />
                  </div>
                  <span className="text-xs font-bold text-green-600">+18%</span>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black mb-1">342</div>
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">New Customers</div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <RefreshCw className="w-5 h-5 text-blue-600" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black mb-1">68%</div>
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Returning Rate</div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 bg-red-100 rounded-lg">
                    <TrendingDown className="w-5 h-5 text-red-600" />
                  </div>
                  <span className="px-2 py-0.5 text-xs font-bold text-red-700 bg-red-100 rounded whitespace-nowrap">Alert</span>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black mb-1">45</div>
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Churn Risk</div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <Coins className="w-5 h-5 text-purple-600" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black mb-1">28.5K</div>
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Points Issued</div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 bg-amber-100 rounded-lg">
                    <Gift className="w-5 h-5 text-amber-600" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black mb-1">12.3K</div>
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Points Redeemed</div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <ThumbsUp className="w-5 h-5 text-green-600" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black mb-1">8.4</div>
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Avg NPS</div>
              </div>
            </div>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 mb-6">
              {/* VIP Arrivals Today */}
              <div className="xl:col-span-5 bg-gray-50 border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                <div className="min-h-14 px-5 flex items-center justify-between border-b border-gray-200 bg-gradient-to-r from-white to-gray-50 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
                  <h3 className="text-base font-bold text-black flex items-center gap-2">
                    <Crown className="w-5 h-5 text-amber-600" />
                    VIP Arrivals Today
                  </h3>
                  <span className="px-2.5 py-1 text-xs font-bold bg-rose-100 text-rose-700 rounded-full whitespace-nowrap">
                    3 expected
                  </span>
                </div>
                <div className="p-5 space-y-3" style={{ height: '300px', overflowY: 'auto' }}>
                  <div className="bg-white border-2 border-rose-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="text-sm font-bold text-black flex items-center gap-2">
                          Sarah Al Mansoori
                          <Crown className="w-3 h-3 text-amber-600" />
                        </div>
                        <div className="text-xs text-gray-600">Platinum • 47 visits • LTV: AED 13,395</div>
                      </div>
                      <span className="px-2 py-0.5 text-xs font-bold bg-rose-100 text-rose-700 rounded whitespace-nowrap">VIP</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-600">
                      <Clock className="w-3 h-3" />
                      Reservation at 19:30 • Table 12 • 4 guests
                    </div>
                    <div className="mt-3 flex gap-2 max-sm:flex-wrap">
                      <button className="flex-1 px-3 py-1.5 text-xs font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg whitespace-nowrap">
                        View Profile
                      </button>
                      <button className="px-3 py-1.5 text-xs font-bold border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                        Add Note
                      </button>
                    </div>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="text-sm font-bold text-black flex items-center gap-2">
                          Ahmed Hassan
                        </div>
                        <div className="text-xs text-gray-600">Gold • 28 visits • LTV: AED 5,040</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-600">
                      <Clock className="w-3 h-3" />
                      Walk-in expected • Usually arrives 12:30-13:00
                    </div>
                  </div>
                </div>
              </div>

              {/* Unresolved Feedback Tickets */}
              <div className="xl:col-span-7 bg-gray-50 border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                <div className="min-h-14 px-5 flex items-center justify-between border-b border-gray-200 bg-gradient-to-r from-white to-gray-50 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
                  <h3 className="text-base font-bold text-black flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-amber-600" />
                    Unresolved Feedback
                  </h3>
                  <button 
                    onClick={() => navigateToScreen('tickets-resolutions')}
                    className="text-sm font-bold text-[#F43F5E] hover:text-[#E11D48]"
                  >
                    View All →
                  </button>
                </div>
                <div className="overflow-auto" style={{ height: '300px' }}>
                  <table className="w-full min-w-[575px]">
                    <thead className="bg-gray-100 sticky top-0">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Customer</th>
                        <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Issue</th>
                        <th className="px-4 py-3 text-center text-xs font-bold text-gray-700 uppercase">Rating</th>
                        <th className="px-4 py-3 text-center text-xs font-bold text-gray-700 uppercase">Status</th>
                        <th className="px-4 py-3 text-center text-xs font-bold text-gray-700 uppercase w-[100px]">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 bg-white">
                      {feedbackTickets.filter(t => t.status === 'Open').map((ticket) => (
                        <tr key={ticket.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-4 py-3">
                            <div className="text-sm font-semibold text-black">{ticket.customerName}</div>
                            <div className="text-xs text-gray-600">{ticket.outlet}</div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="text-sm text-gray-700">{ticket.issue}</div>
                            <div className="text-xs text-gray-500">{ticket.category}</div>
                          </td>
                          <td className="px-4 py-3 text-center">
                            <div className="flex items-center justify-center gap-1">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-3 h-3 ${
                                    i < ticket.rating ? 'text-amber-500 fill-amber-500' : 'text-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                          </td>
                          <td className="px-4 py-3 text-center">
                            <span className={`whitespace-nowrap px-2.5 py-1 text-xs font-bold rounded-full ${
                              ticket.status === 'Open' ? 'bg-red-100 text-red-700' :
                              ticket.status === 'In Progress' ? 'bg-blue-100 text-blue-700' :
                              ticket.status === 'Resolved' ? 'bg-green-100 text-green-700' :
                              'bg-gray-100 text-gray-700'
                            }`}>
                              {ticket.status}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center justify-center gap-1">
                              <button className="p-1.5 hover:bg-rose-50 rounded-lg transition-colors group">
                                <CheckCircle className="w-4 h-4 text-gray-400 group-hover:text-[#F43F5E]" />
                              </button>
                              <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors group">
                                <Eye className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Campaign ROI + Retention Chart */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-gray-50 border border-gray-200 rounded-xl shadow-sm p-5">
                <h3 className="text-base font-bold text-black flex items-center gap-2 mb-4">
                  <BarChart3 className="w-5 h-5 text-[#F43F5E]" />
                  Top Campaigns by ROI
                </h3>
                <div className="space-y-3">
                  {campaigns.slice(0, 3).map((campaign, idx) => (
                    <div key={campaign.id} className="bg-white border border-gray-200 rounded-lg p-3">
                      <div className="flex items-center justify-between mb-2">
                        <div className="text-sm font-bold text-black">{campaign.name}</div>
                        <span className="px-2 py-0.5 text-xs font-bold bg-green-100 text-green-700 rounded whitespace-nowrap">
                          ROI: {((campaign.revenue / (campaign.sent * 0.5)) * 100).toFixed(0)}%
                        </span>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                        <div>
                          <div className="text-gray-600">Sent</div>
                          <div className="font-semibold text-black">{campaign.sent}</div>
                        </div>
                        <div>
                          <div className="text-gray-600">Clicked</div>
                          <div className="font-semibold text-black">{campaign.clicked}</div>
                        </div>
                        <div>
                          <div className="text-gray-600">Redeemed</div>
                          <div className="font-semibold text-black">{campaign.redeemed}</div>
                        </div>
                        <div>
                          <div className="text-gray-600">Revenue</div>
                          <div className="font-semibold text-green-600">AED {(campaign.revenue / 1000).toFixed(1)}K</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-xl shadow-sm p-5">
                <h3 className="text-base font-bold text-black flex items-center gap-2 mb-4">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                  Customer Retention (Monthly Cohort)
                </h3>
                <div className="h-48 bg-white border border-gray-200 rounded-xl flex items-end justify-around p-4">
                  <div className="flex flex-col items-center">
                    <div className="w-12 bg-[#F43F5E] rounded-t" style={{ height: '85%' }}></div>
                    <span className="text-xs text-gray-600 mt-2">Jan</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-12 bg-rose-400 rounded-t" style={{ height: '78%' }}></div>
                    <span className="text-xs text-gray-600 mt-2">Feb</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-12 bg-rose-300 rounded-t" style={{ height: '71%' }}></div>
                    <span className="text-xs text-gray-600 mt-2">Mar</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-12 bg-rose-200 rounded-t" style={{ height: '68%' }}></div>
                    <span className="text-xs text-gray-600 mt-2">Apr</span>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-xl sm:text-2xl font-bold text-black">68%</div>
                    <div className="text-xs text-gray-600">Avg Retention</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl sm:text-2xl font-bold text-green-600">+5.2%</div>
                    <div className="text-xs text-gray-600">vs Last Quarter</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // CUSTOMER DIRECTORY SCREEN
  if (currentScreen === 'customer-directory') {
    const filteredCustomers = customers.filter(cust => 
      cust.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cust.phone.includes(searchQuery) ||
      cust.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cust.loyaltyId?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
      <div className="flex flex-col lg:flex-row h-dvh bg-white">
        {renderLeftNav()}
        
        <div className="flex-1 flex flex-col overflow-hidden min-h-0 min-w-0 max-lg:block max-lg:overflow-y-auto">
          {/* Top Bar */}
          <div className="min-h-16 bg-white border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between shadow-sm max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
            <div className="flex items-center gap-4">
              <div>
                <h1 className="text-xl font-bold text-black">Customer Directory</h1>
                <p className="text-xs text-gray-600">{customers.length} total customers</p>
              </div>
            </div>
            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <div className="relative max-sm:w-full">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by name, phone, email, loyalty ID..."
                  className="pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] w-full sm:w-96"
                />
              </div>
              <button 
                onClick={() => setShowAddCustomerModal(true)}
                className="px-5 py-2 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg transition-colors shadow-sm whitespace-nowrap"
              >
                <Plus className="w-4 h-4 inline mr-1" />
                Add Customer
              </button>
              <button className="px-5 py-2 text-sm font-bold border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                <Upload className="w-4 h-4 inline mr-1" />
                Import
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3 mb-6">
              <div className="px-4 py-3 bg-rose-50 border-2 border-rose-200 rounded-xl text-center">
                <div className="text-xl sm:text-2xl font-bold text-rose-700">{customers.filter(c => c.status === 'VIP').length}</div>
                <div className="text-xs font-semibold text-rose-600 uppercase">VIP</div>
              </div>
              <div className="px-4 py-3 bg-amber-50 border-2 border-amber-200 rounded-xl text-center">
                <div className="text-xl sm:text-2xl font-bold text-amber-700">{customers.filter(c => c.tier === 'Platinum').length}</div>
                <div className="text-xs font-semibold text-amber-600 uppercase">Platinum</div>
              </div>
              <div className="px-4 py-3 bg-yellow-50 border-2 border-yellow-200 rounded-xl text-center">
                <div className="text-xl sm:text-2xl font-bold text-yellow-700">{customers.filter(c => c.tier === 'Gold').length}</div>
                <div className="text-xs font-semibold text-yellow-600 uppercase">Gold</div>
              </div>
              <div className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-center">
                <div className="text-xl sm:text-2xl font-bold text-gray-700">{customers.filter(c => c.tier === 'Silver').length}</div>
                <div className="text-xs font-semibold text-gray-600 uppercase">Silver</div>
              </div>
              <div className="px-4 py-3 bg-red-50 border-2 border-red-200 rounded-xl text-center">
                <div className="text-xl sm:text-2xl font-bold text-red-700">{customers.filter(c => c.status === 'Churn Risk').length}</div>
                <div className="text-xs font-semibold text-red-600 uppercase">Churn Risk</div>
              </div>
            </div>

            {/* Filters */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-6">
              <div className="flex items-center gap-3 max-2xl:flex-wrap">
                <Filter className="w-4 h-4 text-gray-500" />
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] bg-white">
                  <option>All Tiers</option>
                  <option>Platinum</option>
                  <option>Gold</option>
                  <option>Silver</option>
                  <option>Standard</option>
                </select>
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] bg-white">
                  <option>All Status</option>
                  <option>Active</option>
                  <option>VIP</option>
                  <option>Churn Risk</option>
                  <option>Inactive</option>
                </select>
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] bg-white">
                  <option>All Outlets</option>
                  <option>Downtown Branch</option>
                  <option>Mall Branch</option>
                  <option>Airport Branch</option>
                </select>
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] bg-white">
                  <option>All Tags</option>
                  <option>VIP</option>
                  <option>High Spender</option>
                  <option>Delivery-only</option>
                  <option>New Customer</option>
                </select>
              </div>
            </div>

            {/* Customer Table */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[900px]">
                  <thead className="bg-gray-100 sticky top-0">
                    <tr>
                      <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase">Customer</th>
                      <th className="px-4 py-3.5 text-left text-xs font-bold text-gray-700 uppercase">Loyalty ID</th>
                      <th className="px-4 py-3.5 text-center text-xs font-bold text-gray-700 uppercase">Tier</th>
                      <th className="px-4 py-3.5 text-right text-xs font-bold text-gray-700 uppercase">Points</th>
                      <th className="px-4 py-3.5 text-center text-xs font-bold text-gray-700 uppercase">Visits</th>
                      <th className="px-4 py-3.5 text-right text-xs font-bold text-gray-700 uppercase">Avg Bill</th>
                      <th className="px-4 py-3.5 text-right text-xs font-bold text-gray-700 uppercase">Lifetime Value</th>
                      <th className="px-4 py-3.5 text-center text-xs font-bold text-gray-700 uppercase">Status</th>
                      <th className="px-4 py-3.5 text-center text-xs font-bold text-gray-700 uppercase w-[100px]">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {filteredCustomers.map((customer) => (
                      <tr key={customer.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-rose-100 rounded-full flex items-center justify-center">
                              <span className="text-sm font-bold text-[#F43F5E]">
                                {customer.name.split(' ').map(n => n[0]).join('')}
                              </span>
                            </div>
                            <div>
                              <div className="text-sm font-bold text-black flex items-center gap-2">
                                {customer.name}
                                {customer.status === 'VIP' && <Crown className="w-3 h-3 text-amber-600" />}
                              </div>
                              <div className="text-xs text-gray-600">{customer.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-sm font-semibold text-gray-700">{customer.loyaltyId}</td>
                        <td className="px-4 py-4 text-center">
                          <span className={`whitespace-nowrap px-2.5 py-1 text-xs font-bold rounded border ${tierColors[customer.tier]}`}>
                            {customer.tier}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-right text-sm font-bold text-black">{customer.points.toLocaleString()}</td>
                        <td className="px-4 py-4 text-center text-sm font-semibold text-black">{customer.visits}</td>
                        <td className="px-4 py-4 text-right text-sm text-gray-700">AED {customer.avgBill}</td>
                        <td className="px-4 py-4 text-right text-sm font-bold text-green-600">
                          AED {customer.lifetimeValue.toLocaleString()}
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span className={`whitespace-nowrap px-2.5 py-1 text-xs font-bold rounded border ${statusColors[customer.status]}`}>
                            {customer.status}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center justify-center gap-1">
                            <button 
                              onClick={() => handleViewCustomer(customer)}
                              className="p-1.5 hover:bg-rose-50 rounded-lg transition-colors group"
                              title="View Profile"
                            >
                              <Eye className="w-4 h-4 text-gray-400 group-hover:text-[#F43F5E]" />
                            </button>
                            <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors group" title="Edit">
                              <Edit className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Add Customer Modal */}
        {showAddCustomerModal && <AddCustomerModal />}
      </div>
    );
  }

  // Add Customer Modal Component

  // CUSTOMER PROFILE SCREEN (360° View)
  if (currentScreen === 'customer-profile' && selectedCustomer) {
    return (
      <div className="flex flex-col lg:flex-row h-dvh bg-white">
        {renderLeftNav()}
        
        <div className="flex-1 flex flex-col overflow-hidden min-h-0 min-w-0 max-lg:block max-lg:overflow-y-auto">
          {/* Top Bar */}
          <div className="min-h-16 bg-white border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between shadow-sm max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => navigateToScreen('customer-directory')}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              <div className="flex items-center gap-3 max-2xl:flex-wrap">
                <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center">
                  <span className="text-lg font-bold text-[#F43F5E]">
                    {selectedCustomer.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <h1 className="text-xl font-bold text-black flex items-center gap-2">
                    {selectedCustomer.name}
                    {selectedCustomer.status === 'VIP' && <Crown className="w-4 h-4 text-amber-600" />}
                  </h1>
                  <p className="text-xs text-gray-600">{selectedCustomer.loyaltyId} • {selectedCustomer.tier} Tier</p>
                </div>
                <span className={`whitespace-nowrap px-3 py-1 text-xs font-bold rounded-full border ${statusColors[selectedCustomer.status]}`}>
                  {selectedCustomer.status}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2 max-2xl:flex-wrap">
              <button className="px-4 py-2 text-sm font-bold border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                <Mail className="w-4 h-4 inline mr-1" />
                Send Email
              </button>
              <button className="px-4 py-2 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg whitespace-nowrap">
                <Gift className="w-4 h-4 inline mr-1" />
                Create Offer
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            {/* Profile Header Cards */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 mb-6">
              {/* RFM & Loyalty Card */}
              <div className="xl:col-span-8 bg-gray-50 border border-gray-200 rounded-xl p-4 sm:p-6 shadow-sm">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                  <div>
                    <div className="text-xs font-semibold text-gray-500 uppercase mb-1">RFM Score</div>
                    <div className="text-xl sm:text-2xl font-bold text-[#F43F5E]">{selectedCustomer.rfmScore}</div>
                    <div className="text-xs text-gray-600 mt-1">Best segment</div>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-500 uppercase mb-1">Loyalty Points</div>
                    <div className="text-xl sm:text-2xl font-bold text-black">{selectedCustomer.points.toLocaleString()}</div>
                    <div className="text-xs text-gray-600 mt-1">~AED {(selectedCustomer.points * 0.1).toFixed(0)} value</div>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-500 uppercase mb-1">Total Visits</div>
                    <div className="text-xl sm:text-2xl font-bold text-black">{selectedCustomer.visits}</div>
                    <div className="text-xs text-gray-600 mt-1">Last: {selectedCustomer.lastVisit}</div>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-500 uppercase mb-1">Lifetime Value</div>
                    <div className="text-xl sm:text-2xl font-bold text-green-600">AED {selectedCustomer.lifetimeValue.toLocaleString()}</div>
                    <div className="text-xs text-gray-600 mt-1">Avg: AED {selectedCustomer.avgBill}</div>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-semibold text-gray-600">Tags:</span>
                    {selectedCustomer.tags.map((tag, i) => (
                      <span key={i} className="px-2 py-1 text-xs bg-rose-100 text-rose-700 font-semibold rounded whitespace-nowrap">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quick Actions & Next Best Action */}
              <div className="xl:col-span-4 bg-gradient-to-br from-rose-50 to-white border-2 border-rose-200 rounded-xl p-4 sm:p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-5 h-5 text-[#F43F5E]" />
                  <h3 className="text-sm font-bold text-black">Next Best Action</h3>
                </div>
                {selectedCustomer.birthday && (
                  <div className="bg-white border-2 border-rose-300 rounded-lg p-3 mb-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Cake className="w-4 h-4 text-rose-600" />
                      <span className="text-xs font-bold text-rose-600">Birthday Coming Up!</span>
                    </div>
                    <p className="text-xs text-gray-700 mb-2">Send birthday reward on {selectedCustomer.birthday}</p>
                    <button className="w-full px-3 py-1.5 text-xs font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg">
                      Send Birthday Offer
                    </button>
                  </div>
                )}
                <div className="space-y-2">
                  <button className="w-full px-3 py-2 text-xs font-bold text-left border border-gray-200 rounded-lg hover:bg-white hover:border-rose-300 transition-all">
                    Add Visit Note
                  </button>
                  <button className="w-full px-3 py-2 text-xs font-bold text-left border border-gray-200 rounded-lg hover:bg-white hover:border-rose-300 transition-all">
                    Adjust Points
                  </button>
                </div>
              </div>
            </div>

            {/* Tabs Section */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl shadow-sm overflow-hidden">
              {/* Tab Headers */}
              <div className="flex items-center gap-2 px-5 py-4 border-b border-gray-200 bg-white overflow-x-auto">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors whitespace-nowrap ${
                    activeTab === 'overview' ? 'bg-[#F43F5E] text-white' : 'text-gray-600 hover:bg-rose-50'
                  }`}
                >
                  Overview
                </button>
                <button
                  onClick={() => setActiveTab('orders')}
                  className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors whitespace-nowrap ${
                    activeTab === 'orders' ? 'bg-[#F43F5E] text-white' : 'text-gray-600 hover:bg-rose-50'
                  }`}
                >
                  Orders
                </button>
                <button
                  onClick={() => setActiveTab('feedback')}
                  className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors whitespace-nowrap ${
                    activeTab === 'feedback' ? 'bg-[#F43F5E] text-white' : 'text-gray-600 hover:bg-rose-50'
                  }`}
                >
                  Feedback & Tickets
                </button>
                <button
                  onClick={() => setActiveTab('offers')}
                  className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors whitespace-nowrap ${
                    activeTab === 'offers' ? 'bg-[#F43F5E] text-white' : 'text-gray-600 hover:bg-rose-50'
                  }`}
                >
                  Offers & Redemptions
                </button>
                <button
                  onClick={() => setActiveTab('wallet')}
                  className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors whitespace-nowrap ${
                    activeTab === 'wallet' ? 'bg-[#F43F5E] text-white' : 'text-gray-600 hover:bg-rose-50'
                  }`}
                >
                  Wallet / Credits
                </button>
                <button
                  onClick={() => setActiveTab('notes')}
                  className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors whitespace-nowrap ${
                    activeTab === 'notes' ? 'bg-[#F43F5E] text-white' : 'text-gray-600 hover:bg-rose-50'
                  }`}
                >
                  Notes & Call Log
                </button>
                <button
                  onClick={() => setActiveTab('consent')}
                  className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors whitespace-nowrap ${
                    activeTab === 'consent' ? 'bg-[#F43F5E] text-white' : 'text-gray-600 hover:bg-rose-50'
                  }`}
                >
                  Consent & Preferences
                </button>
              </div>

              {/* Tab Content */}
              <div className="p-4 sm:p-6 bg-white min-h-[500px]">
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-base font-bold text-black mb-4">Customer Information</h3>
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <label className="text-xs font-semibold text-gray-500 uppercase">Phone</label>
                          <div className="text-sm text-black mt-1">{selectedCustomer.phone}</div>
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-gray-500 uppercase">Email</label>
                          <div className="text-sm text-black mt-1">{selectedCustomer.email}</div>
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-gray-500 uppercase">Preferred Outlet</label>
                          <div className="text-sm text-black mt-1">{selectedCustomer.preferredOutlet}</div>
                        </div>
                      </div>
                    </div>

                    <div className="pt-6 border-t-2 border-gray-100">
                      <h3 className="text-base font-bold text-black mb-4">Visit Pattern</h3>
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <label className="text-xs font-semibold text-gray-500 uppercase">Preferred Time</label>
                          <div className="text-sm text-black mt-1">Lunch (12:00-14:00)</div>
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-gray-500 uppercase">Favorite Items</label>
                          <div className="text-sm text-black mt-1">Grilled Salmon, Caesar Salad</div>
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-gray-500 uppercase">Order Type</label>
                          <div className="text-sm text-black mt-1">Dine-in (85%), Takeaway (15%)</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'orders' && (
                  <div>
                    <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
                      <h3 className="text-base font-bold text-black">Order History</h3>
                      <div className="flex gap-2 max-2xl:flex-wrap">
                        <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                          <option>All Outlets</option>
                          <option>Downtown Branch</option>
                          <option>Mall Branch</option>
                        </select>
                        <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                          <option>Last 30 Days</option>
                          <option>Last 90 Days</option>
                          <option>All Time</option>
                        </select>
                      </div>
                    </div>
                    <div className="border border-gray-200 rounded-xl overflow-x-auto">
                      <table className="w-full min-w-[690px]">
                        <thead className="bg-gray-100">
                          <tr>
                            <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Date</th>
                            <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Order #</th>
                            <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Outlet</th>
                            <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Type</th>
                            <th className="px-4 py-3 text-right text-xs font-bold text-gray-700 uppercase">Amount</th>
                            <th className="px-4 py-3 text-center text-xs font-bold text-gray-700 uppercase">Points</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 bg-white">
                          <tr>
                            <td className="px-4 py-3 text-sm text-gray-700">Jan 15, 2026</td>
                            <td className="px-4 py-3 text-sm font-semibold text-black">#ORD-5678</td>
                            <td className="px-4 py-3 text-sm text-gray-700">Downtown Branch</td>
                            <td className="px-4 py-3 text-sm text-gray-700">Dine-in</td>
                            <td className="px-4 py-3 text-sm font-bold text-black text-right">AED 325.00</td>
                            <td className="px-4 py-3 text-center">
                              <span className="px-2 py-1 text-xs font-bold bg-green-100 text-green-700 rounded whitespace-nowrap">+32</span>
                            </td>
                          </tr>
                          <tr>
                            <td className="px-4 py-3 text-sm text-gray-700">Jan 8, 2026</td>
                            <td className="px-4 py-3 text-sm font-semibold text-black">#ORD-5234</td>
                            <td className="px-4 py-3 text-sm text-gray-700">Downtown Branch</td>
                            <td className="px-4 py-3 text-sm text-gray-700">Dine-in</td>
                            <td className="px-4 py-3 text-sm font-bold text-black text-right">AED 280.00</td>
                            <td className="px-4 py-3 text-center">
                              <span className="px-2 py-1 text-xs font-bold bg-green-100 text-green-700 rounded whitespace-nowrap">+28</span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {(activeTab === 'feedback' || activeTab === 'offers' || activeTab === 'wallet' || activeTab === 'notes' || activeTab === 'consent') && (
                  <div className="text-center py-12">
                    <LayoutGrid className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-bold text-gray-700 mb-2">{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Tab</h3>
                    <p className="text-gray-500">Content for this tab will be implemented</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ALERTS SCREEN
  if (currentScreen === 'alerts') {
    // Mock alert data
    const alerts = [
      {
        id: '1',
        type: 'churn-risk',
        priority: 'high',
        customer: 'Fatima Ahmed',
        loyaltyId: 'DC-10892',
        tier: 'Silver' as const,
        message: 'No visits in 45 days. Last visit: Dec 10, 2025',
        action: 'Send Win-Back Offer',
        lastVisit: '2025-12-10',
        avgBill: 145,
        lifetimeValue: 1740,
        visits: 12
      },
      {
        id: '2',
        type: 'birthday',
        priority: 'medium',
        customer: 'Ahmed Hassan',
        loyaltyId: 'DC-10567',
        tier: 'Gold' as const,
        message: 'Birthday coming up on Feb 28, 2026',
        action: 'Send Birthday Offer',
        birthday: '1992-07-22',
        avgBill: 180,
        lifetimeValue: 5040,
        visits: 28
      },
      {
        id: '3',
        type: 'negative-feedback',
        priority: 'high',
        customer: 'Omar Al Rashid',
        loyaltyId: 'DC-10445',
        tier: 'Gold' as const,
        message: 'Rated 2 stars - Food Quality Issue',
        action: 'Contact & Resolve',
        rating: 2,
        nps: 3,
        issue: 'Food was cold and undercooked',
        outlet: 'Downtown Branch'
      },
      {
        id: '4',
        type: 'vip',
        priority: 'high',
        customer: 'Sarah Al Mansoori',
        loyaltyId: 'DC-10234',
        tier: 'Platinum' as const,
        message: 'VIP reservation today at 19:30',
        action: 'Notify Team',
        reservationTime: '19:30',
        guestCount: 4,
        tableNumber: 12,
        preferences: 'Wine pairings, window seat'
      },
      {
        id: '5',
        type: 'churn-risk',
        priority: 'medium',
        customer: 'Hassan Mohammed',
        loyaltyId: 'DC-10678',
        tier: 'Gold' as const,
        message: 'Visit frequency dropped 60% this month',
        action: 'Personalized Follow-up',
        lastVisit: '2026-01-05',
        avgBill: 220,
        lifetimeValue: 6820,
        visits: 31
      },
      {
        id: '6',
        type: 'win-back',
        priority: 'medium',
        customer: 'Layla Ahmed',
        loyaltyId: 'DC-10289',
        tier: 'Silver' as const,
        message: 'Inactive for 90 days - High-value customer',
        action: 'Send Exclusive Offer',
        lastVisit: '2025-11-28',
        avgBill: 195,
        lifetimeValue: 4875,
        visits: 25
      },
      {
        id: '7',
        type: 'birthday',
        priority: 'medium',
        customer: 'Khalid Saeed',
        loyaltyId: 'DC-11134',
        tier: 'Platinum' as const,
        message: 'Birthday today! Feb 24, 2026',
        action: 'Send Gift Voucher',
        birthday: '1985-02-24',
        avgBill: 320,
        lifetimeValue: 15680,
        visits: 49
      },
      {
        id: '8',
        type: 'negative-feedback',
        priority: 'high',
        customer: 'Mariam Ali',
        loyaltyId: 'DC-10892',
        tier: 'Standard' as const,
        message: 'NPS Score: 2 - Service Issue',
        action: 'Service Recovery',
        rating: 3,
        nps: 2,
        issue: 'Long wait time, inattentive staff',
        outlet: 'Mall Branch'
      }
    ];

    const filteredAlerts = activeAlertTab === 'all' 
      ? alerts 
      : alerts.filter(a => a.type === activeAlertTab);

    const alertTypeConfig = {
      'churn-risk': { color: 'red', icon: TrendingDown, label: 'Churn Risk' },
      'birthday': { color: 'purple', icon: Cake, label: 'Birthday' },
      'win-back': { color: 'amber', icon: RefreshCw, label: 'Win Back' },
      'vip': { color: 'rose', icon: Crown, label: 'VIP Alert' },
      'negative-feedback': { color: 'orange', icon: AlertTriangle, label: 'Negative Feedback' }
    };

    const priorityColors = {
      'high': 'bg-red-100 text-red-700 border-red-300',
      'medium': 'bg-amber-100 text-amber-700 border-amber-300',
      'low': 'bg-blue-100 text-blue-700 border-blue-300'
    };

    return (
      <div className="flex flex-col lg:flex-row h-dvh bg-white">
        {renderLeftNav()}
        
        <div className="flex-1 flex flex-col overflow-hidden min-h-0 min-w-0 max-lg:block max-lg:overflow-y-auto">
          {/* Top Bar */}
          <div className="min-h-16 bg-white border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between shadow-sm max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
            <div className="flex items-center gap-4">
              <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg">
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              <div>
                <h1 className="text-xl font-bold text-black">Alerts & Actions</h1>
                <p className="text-xs text-gray-600">{filteredAlerts.length} alerts requiring attention</p>
              </div>
            </div>
            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <button className="px-5 py-2 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg transition-colors shadow-sm whitespace-nowrap">
                <CheckCircle className="w-4 h-4 inline mr-1" />
                Mark All Read
              </button>
              <button className="px-5 py-2 text-sm font-bold border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
                <Settings className="w-4 h-4 inline mr-1" />
                Configure Alerts
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            {/* Alert Type Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-4 mb-6">
              <div className="bg-gradient-to-br from-red-50 to-red-100 border-2 border-red-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-2">
                  <div className="p-2 bg-red-200 rounded-lg">
                    <TrendingDown className="w-5 h-5 text-red-700" />
                  </div>
                  <span className="text-xs font-bold text-red-700 bg-red-200 px-2 py-1 rounded-full whitespace-nowrap">Urgent</span>
                </div>
                <div className="text-xl sm:text-2xl font-bold text-red-900 mb-1">
                  {alerts.filter(a => a.type === 'churn-risk').length}
                </div>
                <div className="text-xs font-semibold text-red-700 uppercase">Churn Risk</div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-purple-100 border-2 border-purple-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-2">
                  <div className="p-2 bg-purple-200 rounded-lg">
                    <Cake className="w-5 h-5 text-purple-700" />
                  </div>
                </div>
                <div className="text-xl sm:text-2xl font-bold text-purple-900 mb-1">
                  {alerts.filter(a => a.type === 'birthday').length}
                </div>
                <div className="text-xs font-semibold text-purple-700 uppercase">Birthdays</div>
              </div>

              <div className="bg-gradient-to-br from-amber-50 to-amber-100 border-2 border-amber-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-2">
                  <div className="p-2 bg-amber-200 rounded-lg">
                    <RefreshCw className="w-5 h-5 text-amber-700" />
                  </div>
                </div>
                <div className="text-xl sm:text-2xl font-bold text-amber-900 mb-1">
                  {alerts.filter(a => a.type === 'win-back').length}
                </div>
                <div className="text-xs font-semibold text-amber-700 uppercase">Win Back</div>
              </div>

              <div className="bg-gradient-to-br from-rose-50 to-rose-100 border-2 border-rose-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-2">
                  <div className="p-2 bg-rose-200 rounded-lg">
                    <Crown className="w-5 h-5 text-rose-700" />
                  </div>
                </div>
                <div className="text-xl sm:text-2xl font-bold text-rose-900 mb-1">
                  {alerts.filter(a => a.type === 'vip').length}
                </div>
                <div className="text-xs font-semibold text-rose-700 uppercase">VIP Alerts</div>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-orange-100 border-2 border-orange-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-2">
                  <div className="p-2 bg-orange-200 rounded-lg">
                    <AlertTriangle className="w-5 h-5 text-orange-700" />
                  </div>
                  <span className="text-xs font-bold text-orange-700 bg-orange-200 px-2 py-1 rounded-full whitespace-nowrap">Action</span>
                </div>
                <div className="text-xl sm:text-2xl font-bold text-orange-900 mb-1">
                  {alerts.filter(a => a.type === 'negative-feedback').length}
                </div>
                <div className="text-xs font-semibold text-orange-700 uppercase">Negative Feedback</div>
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-2 mb-6 flex gap-2 max-sm:flex-wrap">
              <button
                onClick={() => setActiveAlertTab('all')}
                className={`whitespace-nowrap flex-1 px-4 py-2.5 text-sm font-bold rounded-lg transition-all ${
                  activeAlertTab === 'all' 
                    ? 'bg-white text-[#F43F5E] shadow-sm' 
                    : 'text-gray-600 hover:bg-white/50'
                }`}
              >
                All Alerts ({alerts.length})
              </button>
              <button
                onClick={() => setActiveAlertTab('churn-risk')}
                className={`whitespace-nowrap flex-1 px-4 py-2.5 text-sm font-bold rounded-lg transition-all ${
                  activeAlertTab === 'churn-risk' 
                    ? 'bg-white text-[#F43F5E] shadow-sm' 
                    : 'text-gray-600 hover:bg-white/50'
                }`}
              >
                Churn Risk ({alerts.filter(a => a.type === 'churn-risk').length})
              </button>
              <button
                onClick={() => setActiveAlertTab('birthday')}
                className={`whitespace-nowrap flex-1 px-4 py-2.5 text-sm font-bold rounded-lg transition-all ${
                  activeAlertTab === 'birthday' 
                    ? 'bg-white text-[#F43F5E] shadow-sm' 
                    : 'text-gray-600 hover:bg-white/50'
                }`}
              >
                Birthdays ({alerts.filter(a => a.type === 'birthday').length})
              </button>
              <button
                onClick={() => setActiveAlertTab('negative-feedback')}
                className={`whitespace-nowrap flex-1 px-4 py-2.5 text-sm font-bold rounded-lg transition-all ${
                  activeAlertTab === 'negative-feedback' 
                    ? 'bg-white text-[#F43F5E] shadow-sm' 
                    : 'text-gray-600 hover:bg-white/50'
                }`}
              >
                Feedback Issues ({alerts.filter(a => a.type === 'negative-feedback').length})
              </button>
              <button
                onClick={() => setActiveAlertTab('vip')}
                className={`whitespace-nowrap flex-1 px-4 py-2.5 text-sm font-bold rounded-lg transition-all ${
                  activeAlertTab === 'vip' 
                    ? 'bg-white text-[#F43F5E] shadow-sm' 
                    : 'text-gray-600 hover:bg-white/50'
                }`}
              >
                VIP ({alerts.filter(a => a.type === 'vip').length})
              </button>
            </div>

            {/* Alerts List */}
            <div className="space-y-4">
              {filteredAlerts.map((alert) => {
                const config = alertTypeConfig[alert.type as keyof typeof alertTypeConfig];
                const IconComponent = config.icon;
                
                return (
                  <div key={alert.id} className="bg-white border border-gray-200 rounded-xl hover:shadow-lg transition-all">
                    <div className="p-5">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-start gap-4 flex-1 min-w-0">
                          <div className={`p-3 bg-${config.color}-100 rounded-xl`}>
                            <IconComponent className={`w-6 h-6 text-${config.color}-600`} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-3 mb-2 max-sm:flex-wrap">
                              <h3 className="text-lg font-bold text-black">{alert.customer}</h3>
                              <span className={`whitespace-nowrap px-2.5 py-1 text-xs font-bold rounded-full border ${tierColors[alert.tier]}`}>
                                {alert.tier}
                              </span>
                              <span className={`whitespace-nowrap px-2.5 py-1 text-xs font-bold rounded-full border ${priorityColors[alert.priority]}`}>
                                {alert.priority.toUpperCase()}
                              </span>
                              <span className={`whitespace-nowrap px-2.5 py-1 text-xs font-bold rounded-full bg-${config.color}-100 text-${config.color}-700`}>
                                {config.label}
                              </span>
                            </div>
                            <p className="text-sm text-gray-600 mb-1">ID: {alert.loyaltyId}</p>
                            <p className="text-sm font-semibold text-gray-900 mb-3">{alert.message}</p>

                            {/* Alert-specific details */}
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-3 bg-gray-50 rounded-lg">
                              {(alert.type === 'churn-risk' || alert.type === 'win-back') && (
                                <>
                                  <div>
                                    <div className="text-xs text-gray-500 mb-1">Last Visit</div>
                                    <div className="text-sm font-semibold text-black">{alert.lastVisit}</div>
                                  </div>
                                  <div>
                                    <div className="text-xs text-gray-500 mb-1">Total Visits</div>
                                    <div className="text-sm font-semibold text-black">{alert.visits}</div>
                                  </div>
                                  <div>
                                    <div className="text-xs text-gray-500 mb-1">Avg Bill</div>
                                    <div className="text-sm font-semibold text-black">AED {alert.avgBill}</div>
                                  </div>
                                  <div>
                                    <div className="text-xs text-gray-500 mb-1">Lifetime Value</div>
                                    <div className="text-sm font-semibold text-green-600">AED {alert.lifetimeValue}</div>
                                  </div>
                                </>
                              )}
                              {alert.type === 'birthday' && (
                                <>
                                  <div>
                                    <div className="text-xs text-gray-500 mb-1">Birthday</div>
                                    <div className="text-sm font-semibold text-black">{alert.birthday}</div>
                                  </div>
                                  <div>
                                    <div className="text-xs text-gray-500 mb-1">Total Visits</div>
                                    <div className="text-sm font-semibold text-black">{alert.visits}</div>
                                  </div>
                                  <div>
                                    <div className="text-xs text-gray-500 mb-1">Avg Bill</div>
                                    <div className="text-sm font-semibold text-black">AED {alert.avgBill}</div>
                                  </div>
                                  <div>
                                    <div className="text-xs text-gray-500 mb-1">LTV</div>
                                    <div className="text-sm font-semibold text-green-600">AED {alert.lifetimeValue}</div>
                                  </div>
                                </>
                              )}
                              {alert.type === 'negative-feedback' && (
                                <>
                                  <div>
                                    <div className="text-xs text-gray-500 mb-1">Rating</div>
                                    <div className="flex items-center gap-1">
                                      {[...Array(5)].map((_, i) => (
                                        <Star key={i} className={`w-3 h-3 ${i < alert.rating! ? 'text-amber-500 fill-amber-500' : 'text-gray-300'}`} />
                                      ))}
                                    </div>
                                  </div>
                                  <div>
                                    <div className="text-xs text-gray-500 mb-1">NPS Score</div>
                                    <div className="text-sm font-semibold text-red-600">{alert.nps}/10</div>
                                  </div>
                                  <div>
                                    <div className="text-xs text-gray-500 mb-1">Outlet</div>
                                    <div className="text-sm font-semibold text-black">{alert.outlet}</div>
                                  </div>
                                  <div>
                                    <div className="text-xs text-gray-500 mb-1">Issue</div>
                                    <div className="text-sm font-semibold text-black truncate">{alert.issue}</div>
                                  </div>
                                </>
                              )}
                              {alert.type === 'vip' && (
                                <>
                                  <div>
                                    <div className="text-xs text-gray-500 mb-1">Time</div>
                                    <div className="text-sm font-semibold text-black">{alert.reservationTime}</div>
                                  </div>
                                  <div>
                                    <div className="text-xs text-gray-500 mb-1">Guests</div>
                                    <div className="text-sm font-semibold text-black">{alert.guestCount} people</div>
                                  </div>
                                  <div>
                                    <div className="text-xs text-gray-500 mb-1">Table</div>
                                    <div className="text-sm font-semibold text-black">Table {alert.tableNumber}</div>
                                  </div>
                                  <div>
                                    <div className="text-xs text-gray-500 mb-1">Preferences</div>
                                    <div className="text-sm font-semibold text-black truncate">{alert.preferences}</div>
                                  </div>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center gap-3 pt-4 border-t border-gray-200 max-sm:flex-wrap">
                        <button className="flex-1 px-4 py-2.5 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg transition-colors whitespace-nowrap">
                          <ArrowRight className="w-4 h-4 inline mr-1" />
                          {alert.action}
                        </button>
                        <button className="px-4 py-2.5 text-sm font-bold border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
                          <Eye className="w-4 h-4 inline mr-1" />
                          View Profile
                        </button>
                        <button className="px-4 py-2.5 text-sm font-bold border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
                          <MessageCircle className="w-4 h-4 inline mr-1" />
                          Add Note
                        </button>
                        <button className="px-4 py-2.5 text-sm font-bold border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
                          <XCircle className="w-4 h-4 inline mr-1" />
                          Dismiss
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              {filteredAlerts.length === 0 && (
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-12 text-center">
                  <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-700 mb-2">All Clear!</h3>
                  <p className="text-gray-500">No alerts in this category</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // SEGMENTS SCREEN
  if (currentScreen === 'segments') {
    return (
      <div className="flex flex-col lg:flex-row h-dvh bg-white">
        {renderLeftNav()}
        
        <div className="flex-1 flex flex-col overflow-hidden min-h-0 min-w-0 max-lg:block max-lg:overflow-y-auto">
          {/* Top Bar */}
          <div className="min-h-16 bg-white border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between shadow-sm max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
            <div className="flex items-center gap-4">
              <div>
                <h1 className="text-xl font-bold text-black">Customer Segments</h1>
                <p className="text-xs text-gray-600">{segments.length} segments created</p>
              </div>
            </div>
            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <div className="relative max-sm:w-full">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search segments..."
                  className="pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] w-full sm:w-80"
                />
              </div>
              <button 
                onClick={() => setShowAddSegmentModal(true)}
                className="px-5 py-2 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg transition-colors shadow-sm whitespace-nowrap"
              >
                <Plus className="w-4 h-4 inline mr-1" />
                Create Segment
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            {/* Segment Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              {segments.filter(seg => 
                seg.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                seg.description.toLowerCase().includes(searchQuery.toLowerCase())
              ).map((segment) => {
                const segmentCustomers = getSegmentCustomers(segment.criteria);
                const colorClasses = {
                  rose: 'bg-rose-50 border-rose-300 text-rose-700',
                  amber: 'bg-amber-50 border-amber-300 text-amber-700',
                  red: 'bg-red-50 border-red-300 text-red-700',
                  green: 'bg-green-50 border-green-300 text-green-700',
                  blue: 'bg-blue-50 border-blue-300 text-blue-700',
                  purple: 'bg-purple-50 border-purple-300 text-purple-700'
                };

                return (
                  <div 
                    key={segment.id} 
                    className={`border-2 rounded-xl p-5 hover:shadow-lg transition-shadow cursor-pointer ${colorClasses[segment.color as keyof typeof colorClasses]}`}
                    onClick={() => setSelectedSegment(segment)}
                  >
                    <div className="flex items-start justify-between mb-3 gap-x-4 gap-y-2">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-lg mb-1">{segment.name}</h3>
                        <p className="text-xs opacity-80 mb-3">{segment.description}</p>
                      </div>
                      <button className="p-1.5 hover:bg-white/50 rounded-lg transition-colors flex-shrink-0">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <div className="flex items-end justify-between">
                      <div>
                        <div className="text-2xl sm:text-3xl font-bold mb-1">{segmentCustomers.length}</div>
                        <div className="text-xs font-semibold uppercase opacity-80">Customers</div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs opacity-80 mb-1">Created</div>
                        <div className="text-xs font-semibold">{new Date(segment.createdAt).toLocaleDateString()}</div>
                      </div>
                    </div>

                    {/* Criteria Pills */}
                    <div className="mt-4 pt-4 border-t border-current/20">
                      <div className="flex flex-wrap gap-1.5">
                        {segment.criteria.map((criterion, idx) => (
                          <span key={idx} className="px-2 py-1 bg-white/50 rounded text-xs font-semibold whitespace-nowrap">
                            {criterion.type}: {criterion.operator} {criterion.value}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Selected Segment Details */}
            {selectedSegment && (
              <div className="bg-gray-50 border border-gray-200 rounded-xl shadow-sm p-4 sm:p-6">
                <div className="flex items-center justify-between mb-6 max-2xl:flex-wrap gap-x-4 gap-y-2">
                  <div>
                    <h2 className="text-xl font-bold text-black mb-1">{selectedSegment.name}</h2>
                    <p className="text-sm text-gray-600">{selectedSegment.description}</p>
                  </div>
                  <div className="flex items-center gap-2 max-2xl:flex-wrap">
                    <button className="px-4 py-2 text-sm font-bold border border-gray-200 rounded-lg hover:bg-gray-100 whitespace-nowrap">
                      <Send className="w-4 h-4 inline mr-1" />
                      Send Campaign
                    </button>
                    <button 
                      onClick={() => setSelectedSegment(null)}
                      className="p-2 hover:bg-gray-200 rounded-lg"
                    >
                      <X className="w-5 h-5 text-gray-600" />
                    </button>
                  </div>
                </div>

                {/* Customers in Segment */}
                <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
                  <div className="px-4 py-3 bg-gray-100 border-b border-gray-200">
                    <h3 className="text-sm font-bold text-gray-700 uppercase">Customers in this Segment</h3>
                  </div>
                  <div className="divide-y divide-gray-200 max-h-96 overflow-y-auto">
                    {getSegmentCustomers(selectedSegment.criteria).map((customer) => (
                      <div key={customer.id} className="px-4 py-3 hover:bg-gray-50 flex items-center justify-between max-sm:flex-wrap gap-y-2">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-rose-100 rounded-full flex items-center justify-center">
                            <span className="text-sm font-bold text-[#F43F5E]">
                              {customer.name.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                          <div>
                            <div className="text-sm font-bold text-black">{customer.name}</div>
                            <div className="text-xs text-gray-600">{customer.email}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 text-right max-sm:flex-wrap">
                          <div>
                            <div className="text-xs text-gray-500">Tier</div>
                            <div className="text-sm font-semibold text-black">{customer.tier}</div>
                          </div>
                          <div>
                            <div className="text-xs text-gray-500">Visits</div>
                            <div className="text-sm font-semibold text-black">{customer.visits}</div>
                          </div>
                          <div>
                            <div className="text-xs text-gray-500">LTV</div>
                            <div className="text-sm font-bold text-green-600">AED {customer.lifetimeValue.toLocaleString()}</div>
                          </div>
                          <button 
                            onClick={() => handleViewCustomer(customer)}
                            className="p-1.5 hover:bg-rose-50 rounded-lg"
                          >
                            <Eye className="w-4 h-4 text-gray-400 hover:text-[#F43F5E]" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Add Segment Modal */}
        {showAddSegmentModal && <AddSegmentModal />}
      </div>
    );
  }

  // IMPORT/MERGE SCREEN
  if (currentScreen === 'import-merge') {
    return (
      <div className="flex flex-col lg:flex-row h-dvh bg-white">
        {renderLeftNav()}
        
        <div className="flex-1 flex flex-col overflow-hidden min-h-0 min-w-0 max-lg:block max-lg:overflow-y-auto">
          {/* Top Bar */}
          <div className="min-h-16 bg-white border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between shadow-sm max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
            <div className="flex items-center gap-4">
              <div>
                <h1 className="text-xl font-bold text-black">Import / Merge Customers</h1>
                <p className="text-xs text-gray-600">Upload customer data and manage duplicates</p>
              </div>
            </div>
            <button 
              onClick={() => setShowImportModal(true)}
              className="px-5 py-2 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg transition-colors shadow-sm whitespace-nowrap"
            >
              <Upload className="w-4 h-4 inline mr-1" />
              Import CSV
            </button>
          </div>

          {/* Main Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {/* Stats Cards */}
              <div className="bg-gradient-to-br from-rose-50 to-white border-2 border-rose-200 rounded-xl p-5 shadow-sm">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-[#F43F5E] rounded-lg">
                    <Upload className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-sm font-bold text-gray-600">Total Imports</h3>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black">{importHistory.length}</div>
                <div className="text-xs text-gray-500 mt-1">All time</div>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-white border-2 border-green-200 rounded-xl p-5 shadow-sm">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-green-500 rounded-lg">
                    <UserPlus className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-sm font-bold text-gray-600">Customers Imported</h3>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black">
                  {importHistory.reduce((sum, h) => sum + h.importedCount, 0)}
                </div>
                <div className="text-xs text-gray-500 mt-1">Total records</div>
              </div>

              <div className="bg-gradient-to-br from-amber-50 to-white border-2 border-amber-200 rounded-xl p-5 shadow-sm">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-amber-500 rounded-lg">
                    <AlertTriangle className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-sm font-bold text-gray-600">Duplicates Found</h3>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black">
                  {importHistory.reduce((sum, h) => sum + h.duplicatesFound, 0)}
                </div>
                <div className="text-xs text-gray-500 mt-1">Across all imports</div>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-white border-2 border-blue-200 rounded-xl p-5 shadow-sm">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-blue-500 rounded-lg">
                    <RefreshCw className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-sm font-bold text-gray-600">Auto-Merged</h3>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-black">
                  {importHistory.reduce((sum, h) => sum + h.mergedCount, 0)}
                </div>
                <div className="text-xs text-gray-500 mt-1">Successfully merged</div>
              </div>
            </div>

            {/* Import Instructions */}
            <div className="bg-gradient-to-r from-rose-50 to-white border-2 border-rose-200 rounded-xl p-4 sm:p-6 mb-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#F43F5E] rounded-xl">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-bold text-black mb-2">CSV Format Requirements</h3>
                  <p className="text-sm text-gray-600 mb-3">
                    Upload a CSV file with customer data. The system will automatically detect duplicates and offer merge options.
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h4 className="text-xs font-bold text-gray-700 mb-2">Required Fields:</h4>
                      <div className="space-y-1">
                        <div className="text-xs text-gray-600 flex items-center gap-2">
                          <CheckCircle className="w-3 h-3 text-green-600" />
                          Name (full name)
                        </div>
                        <div className="text-xs text-gray-600 flex items-center gap-2">
                          <CheckCircle className="w-3 h-3 text-green-600" />
                          Phone (with country code)
                        </div>
                        <div className="text-xs text-gray-600 flex items-center gap-2">
                          <CheckCircle className="w-3 h-3 text-green-600" />
                          Email (valid email address)
                        </div>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-gray-700 mb-2">Optional Fields:</h4>
                      <div className="space-y-1">
                        <div className="text-xs text-gray-600">• Birthday (YYYY-MM-DD)</div>
                        <div className="text-xs text-gray-600">• Tags (comma-separated)</div>
                        <div className="text-xs text-gray-600">• Preferred Outlet</div>
                      </div>
                    </div>
                  </div>
                  <button className="mt-4 px-4 py-2 text-xs font-bold text-[#F43F5E] bg-white border-2 border-rose-200 hover:bg-rose-50 rounded-lg transition-colors whitespace-nowrap">
                    <Download className="w-3 h-3 inline mr-1" />
                    Download Sample CSV Template
                  </button>
                </div>
              </div>
            </div>

            {/* Import History */}
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm">
              <div className="px-4 sm:px-6 py-4 border-b border-gray-200 bg-gray-50">
                <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
                  <div>
                    <h2 className="text-lg font-bold text-black">Import History</h2>
                    <p className="text-xs text-gray-600">Track all customer imports and merge operations</p>
                  </div>
                  <div className="flex items-center gap-2 max-2xl:flex-wrap">
                    <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                      <Filter className="w-4 h-4 text-gray-600" />
                    </button>
                    <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                      <Download className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[805px]">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-4 sm:px-6 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        File Name
                      </th>
                      <th className="px-4 sm:px-6 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Import Date
                      </th>
                      <th className="px-4 sm:px-6 py-3 text-center text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Imported
                      </th>
                      <th className="px-4 sm:px-6 py-3 text-center text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Duplicates
                      </th>
                      <th className="px-4 sm:px-6 py-3 text-center text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Merged
                      </th>
                      <th className="px-4 sm:px-6 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-4 sm:px-6 py-3 text-right text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y-2 divide-gray-200">
                    {importHistory.map((history) => (
                      <tr key={history.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 sm:px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-rose-50 rounded-lg">
                              <FileText className="w-4 h-4 text-[#F43F5E]" />
                            </div>
                            <div>
                              <div className="text-sm font-bold text-black">{history.fileName}</div>
                              <div className="text-xs text-gray-500">CSV File</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 sm:px-6 py-4">
                          <div className="text-sm text-gray-700">{history.timestamp}</div>
                        </td>
                        <td className="px-4 sm:px-6 py-4 text-center">
                          <div className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded-full">
                            <UserPlus className="w-3 h-3" />
                            <span className="text-sm font-bold">{history.importedCount}</span>
                          </div>
                        </td>
                        <td className="px-4 sm:px-6 py-4 text-center">
                          <div className="inline-flex items-center gap-1 px-3 py-1 bg-amber-100 text-amber-700 rounded-full">
                            <AlertTriangle className="w-3 h-3" />
                            <span className="text-sm font-bold">{history.duplicatesFound}</span>
                          </div>
                        </td>
                        <td className="px-4 sm:px-6 py-4 text-center">
                          <div className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
                            <RefreshCw className="w-3 h-3" />
                            <span className="text-sm font-bold">{history.mergedCount}</span>
                          </div>
                        </td>
                        <td className="px-4 sm:px-6 py-4">
                          <span className={`whitespace-nowrap inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${
                            history.status === 'Completed' ? 'bg-green-100 text-green-700' :
                            history.status === 'Failed' ? 'bg-red-100 text-red-700' :
                            'bg-amber-100 text-amber-700'
                          }`}>
                            {history.status === 'Completed' && <CheckCircle className="w-3 h-3" />}
                            {history.status === 'Failed' && <XCircle className="w-3 h-3" />}
                            {history.status === 'Partial' && <AlertCircle className="w-3 h-3" />}
                            {history.status}
                          </span>
                        </td>
                        <td className="px-4 sm:px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button className="p-1.5 hover:bg-gray-200 rounded-lg transition-colors" title="View Details">
                              <Eye className="w-4 h-4 text-gray-600" />
                            </button>
                            <button className="p-1.5 hover:bg-gray-200 rounded-lg transition-colors" title="Download Report">
                              <Download className="w-4 h-4 text-gray-600" />
                            </button>
                            <button className="p-1.5 hover:bg-gray-200 rounded-lg transition-colors" title="More Actions">
                              <MoreVertical className="w-4 h-4 text-gray-600" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {importHistory.length === 0 && (
                <div className="p-12 text-center">
                  <Upload className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-bold text-gray-700 mb-2">No Import History</h3>
                  <p className="text-sm text-gray-500 mb-4">Start by importing your first customer CSV file</p>
                  <button 
                    onClick={() => setShowImportModal(true)}
                    className="px-5 py-2 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg transition-colors shadow-sm whitespace-nowrap"
                  >
                    <Upload className="w-4 h-4 inline mr-1" />
                    Import CSV
                  </button>
                </div>
              )}
            </div>

            {/* Merge Suggestions Section */}
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm mt-6">
              <div className="px-4 sm:px-6 py-4 border-b border-gray-200 bg-gray-50">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-black">Potential Duplicates</h2>
                    <p className="text-xs text-gray-600">Review and merge duplicate customer records</p>
                  </div>
                  <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-bold whitespace-nowrap">
                    0 duplicates found
                  </span>
                </div>
              </div>

              <div className="p-12 text-center">
                <UserCheck className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-gray-700 mb-2">No Duplicates Found</h3>
                <p className="text-sm text-gray-500">The system automatically detects potential duplicates based on phone and email</p>
              </div>
            </div>
          </div>
        </div>

        {/* Import Modal */}
        {showImportModal && <ImportModal />}
      </div>
    );
  }

  // POINTS RULES SCREEN
  if (currentScreen === 'points-rules') {
    return <PointsRulesScreen onBack={() => setCurrentScreen('overview')} />;
  }

  // TIERS SCREEN
  if (currentScreen === 'tiers') {
    return <TiersScreen onBack={() => setCurrentScreen('overview')} />;
  }

  // WALLET CREDIT SCREEN
  if (currentScreen === 'wallet-credit') {
    return <WalletCreditScreen onBack={() => setCurrentScreen('overview')} />;
  }

  // GIFT CARDS SCREEN
  if (currentScreen === 'gift-cards') {
    return <GiftCardsScreen onBack={() => setCurrentScreen('overview')} />;
  }

  // REFERRALS SCREEN
  if (currentScreen === 'referrals') {
    return <ReferralsScreen onBack={() => setCurrentScreen('overview')} />;
  }

  // OFFER BUILDER SCREEN
  if (currentScreen === 'offer-builder') {
    return <OfferBuilderScreen onBack={() => setCurrentScreen('overview')} />;
  }

  // CAMPAIGNS SCREEN
  if (currentScreen === 'campaigns') {
    return <CampaignsScreen onBack={() => setCurrentScreen('overview')} />;
  }

  // AUTOMATION SCREEN
  if (currentScreen === 'automation') {
    return <AutomationScreen onBack={() => setCurrentScreen('overview')} />;
  }

  // SURVEYS SCREEN
  if (currentScreen === 'surveys') {
    return <SurveysScreen onBack={() => setCurrentScreen('overview')} />;
  }

  // REVIEWS INBOX SCREEN
  if (currentScreen === 'reviews-inbox') {
    return <ReviewsInboxScreen onBack={() => setCurrentScreen('overview')} />;
  }

  // TICKETS & RESOLUTIONS SCREEN
  if (currentScreen === 'tickets-resolutions') {
    return <TicketsResolutionsScreen onBack={() => setCurrentScreen('overview')} />;
  }

  // NPS ANALYTICS SCREEN
  if (currentScreen === 'nps-analytics') {
    return <NPSAnalyticsScreen onBack={() => setCurrentScreen('overview')} />;
  }

  // B2B ACCOUNTS SCREEN
  if (currentScreen === 'b2b-accounts') {
    return <B2BAccountsScreen onBack={() => setCurrentScreen('overview')} />;
  }

  // B2B CONTACTS SCREEN
  if (currentScreen === 'b2b-contacts') {
    return <B2BContactsScreen onBack={() => setCurrentScreen('overview')} />;
  }

  // GROWTH & RETENTION SCREEN
  if (currentScreen === 'reports-growth') {
    return <GrowthRetentionScreen onBack={() => setCurrentScreen('overview')} />;
  }

  // LOYALTY LIABILITY SCREEN
  if (currentScreen === 'reports-loyalty') {
    return <LoyaltyLiabilityScreen onBack={() => setCurrentScreen('overview')} />;
  }

  // CAMPAIGN ROI SCREEN
  if (currentScreen === 'reports-campaigns') {
    return <CampaignROIScreen onBack={() => setCurrentScreen('overview')} />;
  }

  // FEEDBACK TRENDS SCREEN
  if (currentScreen === 'reports-feedback') {
    return <FeedbackTrendsScreen onBack={() => setCurrentScreen('overview')} />;
  }

  // PLACEHOLDER FOR OTHER SCREENS
  return (
    <div className="flex flex-col lg:flex-row h-dvh bg-white">
      {renderLeftNav()}
      
      <div className="flex-1 flex flex-col overflow-hidden min-h-0 min-w-0 max-lg:block max-lg:overflow-y-auto">
        <div className="min-h-16 bg-white border-b border-gray-200 px-4 sm:px-6 flex items-center shadow-sm py-2 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-rose-100 rounded-lg">
              <LayoutGrid className="w-6 h-6 text-[#F43F5E]" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-black">
                {currentScreen.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
              </h1>
              <p className="text-xs text-gray-600">Module under development</p>
            </div>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="bg-gray-50 border border-gray-200 rounded-xl shadow-sm p-12 text-center">
            <LayoutGrid className="w-20 h-20 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-700 mb-2">Screen Under Development</h3>
            <p className="text-gray-500">This screen will be implemented next</p>
          </div>
        </div>
      </div>
    </div>
  );
}
