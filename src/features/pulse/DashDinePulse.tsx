import React, { useState } from 'react';
import {
  ArrowLeft,
  LayoutDashboard,
  FileText,
  Inbox,
  TrendingUp,
  Radio,
  Settings,
  Plus,
  Search,
  Filter,
  Download,
  MoreVertical,
  Star,
  MessageSquare,
  AlertTriangle,
  CheckCircle,
  Clock,
  User,
  Phone,
  Mail,
  Gift,
  ThumbsUp,
  ThumbsDown,
  Heart,
  Frown,
  Meh,
  Smile,
  TrendingDown,
  Users,
  Calendar,
  QrCode,
  Bell,
  ChevronRight,
  ChevronDown,
  Target,
  Award,
  Zap,
  Send,
  Eye,
  BarChart3,
  PieChart,
  Activity,
  Smartphone
} from 'lucide-react';
import PulseCustomerDemo from './customer/PulseCustomerDemo';
import { AppSidebar } from '@/components/layout/AppSidebar';

interface DashDinePulseProps {
  onBack: () => void;
}

type LeftMenuItem = 
  | 'dashboard'
  | 'overview'
  | 'alerts'
  | 'surveys'
  | 'builder'
  | 'templates'
  | 'qr-codes'
  | 'distribution'
  | 'inbox'
  | 'responses'
  | 'low-scores'
  | 'tickets'
  | 'insights'
  | 'trends'
  | 'staff-metrics'
  | 'item-feedback'
  | 'sentiment'
  | 'channels'
  | 'dine-in-qr'
  | 'receipt-delivery'
  | 'orderbridge'
  | 'controls'
  | 'approvals'
  | 'audit'
  | 'settings';

export default function DashDinePulse({ onBack }: DashDinePulseProps) {
  const [activeSection, setActiveSection] = useState<string>('dashboard');
  const [activeSubItem, setActiveSubItem] = useState<LeftMenuItem>('overview');
  const [expandedSections, setExpandedSections] = useState<string[]>(['dashboard', 'surveys', 'inbox', 'insights']);
  const [showCustomerDemo, setShowCustomerDemo] = useState(false);

  const toggleSection = (section: string) => {
    setExpandedSections(prev =>
      prev.includes(section)
        ? prev.filter(s => s !== section)
        : [...prev, section]
    );
  };

  const handleMenuClick = (section: string, subItem: LeftMenuItem) => {
    setActiveSection(section);
    setActiveSubItem(subItem);
    if (!expandedSections.includes(section)) {
      setExpandedSections(prev => [...prev, section]);
    }
  };

  const renderContent = () => {
    switch (activeSubItem) {
      case 'overview':
        return <DashboardOverview onLaunchCustomerDemo={() => setShowCustomerDemo(true)} />;
      case 'alerts':
        return <DashboardAlerts />;
      case 'builder':
        return <SurveyBuilder />;
      case 'templates':
        return <SurveyTemplates />;
      case 'qr-codes':
        return <QRCodesLinks />;
      case 'distribution':
        return <DistributionRules />;
      case 'responses':
        return <ResponsesInbox />;
      case 'low-scores':
        return <LowScoreAlerts />;
      case 'tickets':
        return <TicketsResolutions />;
      case 'trends':
        return <TrendsInsights />;
      case 'staff-metrics':
        return <StaffServiceMetrics />;
      case 'item-feedback':
        return <ItemFeedback />;
      case 'sentiment':
        return <SentimentKeywords />;
      default:
        return <DashboardOverview />;
    }
  };

  // Show customer demo if requested
  if (showCustomerDemo) {
    return <PulseCustomerDemo onBack={() => setShowCustomerDemo(false)} />;
  }

  return (
    <div className="flex flex-col lg:flex-row h-dvh bg-white">
      {/* Left Navigation */}
      <AppSidebar title="Pulse" activeKey={activeSubItem} className="lg:w-64">
        {/* Header */}
        <div className="p-4 border-b border-gray-200">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-[#FB7185] transition-colors mb-3"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm font-medium">Back to Console</span>
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#FB7185] rounded-lg flex items-center justify-center">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-bold text-black">Pulse</h2>
              <p className="text-xs text-gray-500">Feedback & Surveys</p>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 overflow-y-auto p-3">
          {/* Dashboard Section */}
          <div className="mb-1">
            <button
              onClick={() => toggleSection('dashboard')}
              className="w-full flex items-center justify-between px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <div className="flex items-center gap-2">
                <LayoutDashboard className="w-4 h-4" />
                <span>Dashboard</span>
              </div>
              {expandedSections.includes('dashboard') ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </button>
            {expandedSections.includes('dashboard') && (
              <div className="ml-6 mt-1 space-y-1">
                <button
                  onClick={() => handleMenuClick('dashboard', 'overview')}
                  className={`w-full text-left px-3 py-1.5 text-sm rounded-lg transition-colors ${
                    activeSubItem === 'overview'
                      ? 'bg-[#FB7185]/10 text-[#FB7185] font-medium'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  Overview
                </button>
                <button
                  onClick={() => handleMenuClick('dashboard', 'alerts')}
                  className={`w-full text-left px-3 py-1.5 text-sm rounded-lg transition-colors ${
                    activeSubItem === 'alerts'
                      ? 'bg-[#FB7185]/10 text-[#FB7185] font-medium'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  Alerts
                </button>
              </div>
            )}
          </div>

          {/* Surveys Section */}
          <div className="mb-1">
            <button
              onClick={() => toggleSection('surveys')}
              className="w-full flex items-center justify-between px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4" />
                <span>Surveys</span>
              </div>
              {expandedSections.includes('surveys') ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </button>
            {expandedSections.includes('surveys') && (
              <div className="ml-6 mt-1 space-y-1">
                <button
                  onClick={() => handleMenuClick('surveys', 'builder')}
                  className={`w-full text-left px-3 py-1.5 text-sm rounded-lg transition-colors ${
                    activeSubItem === 'builder'
                      ? 'bg-[#FB7185]/10 text-[#FB7185] font-medium'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  Survey Builder
                </button>
                <button
                  onClick={() => handleMenuClick('surveys', 'templates')}
                  className={`w-full text-left px-3 py-1.5 text-sm rounded-lg transition-colors ${
                    activeSubItem === 'templates'
                      ? 'bg-[#FB7185]/10 text-[#FB7185] font-medium'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  Templates
                </button>
                <button
                  onClick={() => handleMenuClick('surveys', 'qr-codes')}
                  className={`w-full text-left px-3 py-1.5 text-sm rounded-lg transition-colors ${
                    activeSubItem === 'qr-codes'
                      ? 'bg-[#FB7185]/10 text-[#FB7185] font-medium'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  QR Codes & Links
                </button>
                <button
                  onClick={() => handleMenuClick('surveys', 'distribution')}
                  className={`w-full text-left px-3 py-1.5 text-sm rounded-lg transition-colors ${
                    activeSubItem === 'distribution'
                      ? 'bg-[#FB7185]/10 text-[#FB7185] font-medium'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  Distribution Rules
                </button>
              </div>
            )}
          </div>

          {/* Inbox Section */}
          <div className="mb-1">
            <button
              onClick={() => toggleSection('inbox')}
              className="w-full flex items-center justify-between px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <div className="flex items-center gap-2">
                <Inbox className="w-4 h-4" />
                <span>Inbox</span>
                <span className="ml-auto mr-2 px-1.5 py-0.5 bg-[#FB7185] text-white text-xs font-medium rounded whitespace-nowrap">
                  12
                </span>
              </div>
              {expandedSections.includes('inbox') ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </button>
            {expandedSections.includes('inbox') && (
              <div className="ml-6 mt-1 space-y-1">
                <button
                  onClick={() => handleMenuClick('inbox', 'responses')}
                  className={`w-full text-left px-3 py-1.5 text-sm rounded-lg transition-colors ${
                    activeSubItem === 'responses'
                      ? 'bg-[#FB7185]/10 text-[#FB7185] font-medium'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  All Responses
                </button>
                <button
                  onClick={() => handleMenuClick('inbox', 'low-scores')}
                  className={`w-full text-left px-3 py-1.5 text-sm rounded-lg transition-colors ${
                    activeSubItem === 'low-scores'
                      ? 'bg-[#FB7185]/10 text-[#FB7185] font-medium'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>Low-score Alerts</span>
                    <span className="px-1.5 py-0.5 bg-red-100 text-red-600 text-xs font-medium rounded whitespace-nowrap">
                      8
                    </span>
                  </div>
                </button>
                <button
                  onClick={() => handleMenuClick('inbox', 'tickets')}
                  className={`w-full text-left px-3 py-1.5 text-sm rounded-lg transition-colors ${
                    activeSubItem === 'tickets'
                      ? 'bg-[#FB7185]/10 text-[#FB7185] font-medium'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>Tickets & Resolutions</span>
                    <span className="px-1.5 py-0.5 bg-amber-100 text-amber-600 text-xs font-medium rounded whitespace-nowrap">
                      4
                    </span>
                  </div>
                </button>
              </div>
            )}
          </div>

          {/* Insights Section */}
          <div className="mb-1">
            <button
              onClick={() => toggleSection('insights')}
              className="w-full flex items-center justify-between px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                <span>Insights</span>
              </div>
              {expandedSections.includes('insights') ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </button>
            {expandedSections.includes('insights') && (
              <div className="ml-6 mt-1 space-y-1">
                <button
                  onClick={() => handleMenuClick('insights', 'trends')}
                  className={`w-full text-left px-3 py-1.5 text-sm rounded-lg transition-colors ${
                    activeSubItem === 'trends'
                      ? 'bg-[#FB7185]/10 text-[#FB7185] font-medium'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  Trends
                </button>
                <button
                  onClick={() => handleMenuClick('insights', 'staff-metrics')}
                  className={`w-full text-left px-3 py-1.5 text-sm rounded-lg transition-colors ${
                    activeSubItem === 'staff-metrics'
                      ? 'bg-[#FB7185]/10 text-[#FB7185] font-medium'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  Staff & Service
                </button>
                <button
                  onClick={() => handleMenuClick('insights', 'item-feedback')}
                  className={`w-full text-left px-3 py-1.5 text-sm rounded-lg transition-colors ${
                    activeSubItem === 'item-feedback'
                      ? 'bg-[#FB7185]/10 text-[#FB7185] font-medium'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  Item Feedback
                </button>
                <button
                  onClick={() => handleMenuClick('insights', 'sentiment')}
                  className={`w-full text-left px-3 py-1.5 text-sm rounded-lg transition-colors ${
                    activeSubItem === 'sentiment'
                      ? 'bg-[#FB7185]/10 text-[#FB7185] font-medium'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  Sentiment & Keywords
                </button>
              </div>
            )}
          </div>

          {/* Channels Section */}
          <div className="mb-1">
            <button
              onClick={() => toggleSection('channels')}
              className="w-full flex items-center justify-between px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <div className="flex items-center gap-2">
                <Radio className="w-4 h-4" />
                <span>Channels</span>
              </div>
              {expandedSections.includes('channels') ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </button>
            {expandedSections.includes('channels') && (
              <div className="ml-6 mt-1 space-y-1">
                <button
                  onClick={() => handleMenuClick('channels', 'dine-in-qr')}
                  className={`w-full text-left px-3 py-1.5 text-sm rounded-lg transition-colors ${
                    activeSubItem === 'dine-in-qr'
                      ? 'bg-[#FB7185]/10 text-[#FB7185] font-medium'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  Dine-in QR
                </button>
                <button
                  onClick={() => handleMenuClick('channels', 'receipt-delivery')}
                  className={`w-full text-left px-3 py-1.5 text-sm rounded-lg transition-colors ${
                    activeSubItem === 'receipt-delivery'
                      ? 'bg-[#FB7185]/10 text-[#FB7185] font-medium'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  Receipt / SMS / WhatsApp
                </button>
                <button
                  onClick={() => handleMenuClick('channels', 'orderbridge')}
                  className={`w-full text-left px-3 py-1.5 text-sm rounded-lg transition-colors ${
                    activeSubItem === 'orderbridge'
                      ? 'bg-[#FB7185]/10 text-[#FB7185] font-medium'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  OrderBridge Delivery
                </button>
              </div>
            )}
          </div>

          {/* Controls Section */}
          <div className="mb-1">
            <button
              onClick={() => toggleSection('controls')}
              className="w-full flex items-center justify-between px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <div className="flex items-center gap-2">
                <Settings className="w-4 h-4" />
                <span>Controls</span>
              </div>
              {expandedSections.includes('controls') ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </button>
            {expandedSections.includes('controls') && (
              <div className="ml-6 mt-1 space-y-1">
                <button
                  onClick={() => handleMenuClick('controls', 'approvals')}
                  className={`w-full text-left px-3 py-1.5 text-sm rounded-lg transition-colors ${
                    activeSubItem === 'approvals'
                      ? 'bg-[#FB7185]/10 text-[#FB7185] font-medium'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  Approvals
                </button>
                <button
                  onClick={() => handleMenuClick('controls', 'audit')}
                  className={`w-full text-left px-3 py-1.5 text-sm rounded-lg transition-colors ${
                    activeSubItem === 'audit'
                      ? 'bg-[#FB7185]/10 text-[#FB7185] font-medium'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  Audit Log
                </button>
                <button
                  onClick={() => handleMenuClick('controls', 'settings')}
                  className={`w-full text-left px-3 py-1.5 text-sm rounded-lg transition-colors ${
                    activeSubItem === 'settings'
                      ? 'bg-[#FB7185]/10 text-[#FB7185] font-medium'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  Settings
                </button>
              </div>
            )}
          </div>
        </nav>
      </AppSidebar>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto min-h-0 min-w-0">
        {renderContent()}
      </div>
    </div>
  );
}

// Dashboard Overview Component
function DashboardOverview({ onLaunchCustomerDemo }: { onLaunchCustomerDemo?: () => void }) {
  return (
    <div className="p-4 sm:p-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
        <div>
          <h1 className="text-2xl font-bold text-black mb-2">Pulse Dashboard</h1>
          <p className="text-gray-600">Real-time feedback metrics and service recovery</p>
        </div>
        {onLaunchCustomerDemo && (
          <button
            onClick={onLaunchCustomerDemo}
            className="px-4 py-2 bg-[#FB7185] text-white rounded-xl hover:bg-[#F43F5E] transition-colors flex items-center gap-2 font-medium whitespace-nowrap"
          >
            <Smartphone className="w-4 h-4" />
            Test Customer Experience
          </button>
        )}
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {/* NPS Score */}
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Target className="w-5 h-5 text-green-600" />
              </div>
              <span className="text-sm font-medium text-gray-600">NPS Score</span>
            </div>
            <TrendingUp className="w-4 h-4 text-green-600" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-bold text-black">68</span>
            <span className="text-sm text-green-600 font-medium">+5 vs last week</span>
          </div>
          <div className="mt-3 text-xs text-gray-500">
            45 promoters, 12 detractors
          </div>
        </div>

        {/* CSAT Score */}
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Smile className="w-5 h-5 text-blue-600" />
              </div>
              <span className="text-sm font-medium text-gray-600">CSAT</span>
            </div>
            <TrendingUp className="w-4 h-4 text-blue-600" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-bold text-black">4.6</span>
            <span className="text-sm text-blue-600 font-medium">+0.2</span>
          </div>
          <div className="mt-3 flex gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`w-4 h-4 ${
                  star <= 4 ? 'fill-amber-400 text-amber-400' : 'text-gray-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Response Rate */}
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-purple-600" />
              </div>
              <span className="text-sm font-medium text-gray-600">Response Rate</span>
            </div>
            <TrendingDown className="w-4 h-4 text-red-600" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-bold text-black">34%</span>
            <span className="text-sm text-red-600 font-medium">-2%</span>
          </div>
          <div className="mt-3 text-xs text-gray-500">
            148 of 435 sent
          </div>
        </div>

        {/* Open Tickets */}
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-[#FB7185]/10 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-[#FB7185]" />
              </div>
              <span className="text-sm font-medium text-gray-600">Open Tickets</span>
            </div>
            <Bell className="w-4 h-4 text-[#FB7185]" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-bold text-black">8</span>
            <span className="text-sm text-[#FB7185] font-medium">4 breached SLA</span>
          </div>
          <div className="mt-3 text-xs text-gray-500">
            Avg resolution: 2.3h
          </div>
        </div>
      </div>

      {/* Today's Low Ratings & Top Reasons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        {/* Today's Low Ratings */}
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
            <h3 className="text-lg font-bold text-black">Today's Low Ratings</h3>
            <button className="text-sm text-[#FB7185] font-medium hover:underline">
              View All
            </button>
          </div>
          <div className="space-y-3">
            {[
              {
                customer: 'Sarah M.',
                outlet: 'Dubai Marina',
                rating: 2,
                reason: 'Slow service, food cold',
                time: '12 mins ago',
                status: 'unresolved'
              },
              {
                customer: 'Ahmed K.',
                outlet: 'Downtown',
                rating: 1,
                reason: 'Wrong order delivered',
                time: '34 mins ago',
                status: 'assigned'
              },
              {
                customer: 'Lisa T.',
                outlet: 'JBR',
                rating: 2,
                reason: 'Rude staff behavior',
                time: '1h ago',
                status: 'contacted'
              }
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3 bg-red-50 border border-red-100 rounded-lg">
                <div className="flex-shrink-0">
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-3.5 h-3.5 ${
                          star <= item.rating
                            ? 'fill-red-500 text-red-500'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-black text-sm">{item.customer}</span>
                    <span className="text-xs text-gray-500">{item.time}</span>
                  </div>
                  <p className="text-xs text-gray-600 mb-2">{item.reason}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500">{item.outlet}</span>
                    <span
                      className={`whitespace-nowrap px-2 py-0.5 text-xs font-medium rounded ${
                        item.status === 'unresolved'
                          ? 'bg-red-100 text-red-700'
                          : item.status === 'assigned'
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-blue-100 text-blue-700'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                </div>
                <button className="flex-shrink-0 px-3 py-1.5 bg-[#FB7185] text-white text-xs font-medium rounded-lg hover:bg-[#FB7185]/90 transition-colors whitespace-nowrap">
                  Resolve
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Top Complaint Reasons */}
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
            <h3 className="text-lg font-bold text-black">Top Complaint Reasons</h3>
            <select className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 text-gray-600">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>This month</option>
            </select>
          </div>
          <div className="space-y-3">
            {[
              { reason: 'Slow service', count: 28, percentage: 42 },
              { reason: 'Food quality', count: 18, percentage: 27 },
              { reason: 'Staff behavior', count: 12, percentage: 18 },
              { reason: 'Incorrect order', count: 8, percentage: 12 },
              { reason: 'Cleanliness', count: 5, percentage: 8 }
            ].map((item, idx) => (
              <div key={idx}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium text-black">{item.reason}</span>
                  <span className="text-sm text-gray-600">{item.count} mentions</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-[#FB7185] h-full rounded-full transition-all"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Outlet Ranking */}
      <div className="bg-white border border-gray-200 rounded-xl p-5 mb-6">
        <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
          <h3 className="text-lg font-bold text-black">Outlet Ranking by Rating</h3>
          <div className="flex items-center gap-2">
            <button className="text-sm text-gray-600 border border-gray-200 rounded-lg px-3 py-1.5 hover:bg-gray-50 transition-colors whitespace-nowrap">
              <Download className="w-4 h-4 inline mr-1" />
              Export
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[805px]">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-600 uppercase">Rank</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-600 uppercase">Outlet</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-600 uppercase">NPS</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-600 uppercase">CSAT</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-600 uppercase">Responses</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-600 uppercase">Open Tickets</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-600 uppercase">Trend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {[
                { rank: 1, outlet: 'Dubai Marina', nps: 72, csat: 4.8, responses: 145, tickets: 1, trend: 'up' },
                { rank: 2, outlet: 'Downtown', nps: 68, csat: 4.6, responses: 132, tickets: 2, trend: 'up' },
                { rank: 3, outlet: 'JBR', nps: 65, csat: 4.5, responses: 118, tickets: 3, trend: 'down' },
                { rank: 4, outlet: 'Business Bay', nps: 58, csat: 4.2, responses: 98, tickets: 5, trend: 'down' }
              ].map((outlet) => (
                <tr key={outlet.rank} className="hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      {outlet.rank === 1 && <Award className="w-4 h-4 text-amber-500" />}
                      <span className="font-semibold text-black">#{outlet.rank}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 font-medium text-black">{outlet.outlet}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`font-semibold ${
                        outlet.nps >= 70 ? 'text-green-600' : outlet.nps >= 60 ? 'text-blue-600' : 'text-amber-600'
                      }`}
                    >
                      {outlet.nps}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                      <span className="font-semibold text-black">{outlet.csat}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-gray-600">{outlet.responses}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`whitespace-nowrap px-2 py-1 text-xs font-medium rounded ${
                        outlet.tickets === 0
                          ? 'bg-green-100 text-green-700'
                          : outlet.tickets <= 2
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {outlet.tickets}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    {outlet.trend === 'up' ? (
                      <TrendingUp className="w-4 h-4 text-green-600" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-red-600" />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <button className="flex items-center gap-3 p-4 bg-white border border-gray-200 rounded-xl hover:border-[#FB7185] hover:bg-[#FB7185]/5 transition-all group">
          <div className="w-12 h-12 bg-[#FB7185]/10 rounded-lg flex items-center justify-center group-hover:bg-[#FB7185] transition-colors">
            <Plus className="w-6 h-6 text-[#FB7185] group-hover:text-white" />
          </div>
          <div className="text-left">
            <div className="font-semibold text-black">Create Survey</div>
            <div className="text-xs text-gray-500">Start from template</div>
          </div>
        </button>

        <button className="flex items-center gap-3 p-4 bg-white border border-gray-200 rounded-xl hover:border-[#FB7185] hover:bg-[#FB7185]/5 transition-all group">
          <div className="w-12 h-12 bg-[#FB7185]/10 rounded-lg flex items-center justify-center group-hover:bg-[#FB7185] transition-colors">
            <QrCode className="w-6 h-6 text-[#FB7185] group-hover:text-white" />
          </div>
          <div className="text-left">
            <div className="font-semibold text-black">Generate QR</div>
            <div className="text-xs text-gray-500">Table or receipt code</div>
          </div>
        </button>

        <button className="flex items-center gap-3 p-4 bg-white border border-gray-200 rounded-xl hover:border-[#FB7185] hover:bg-[#FB7185]/5 transition-all group">
          <div className="w-12 h-12 bg-[#FB7185]/10 rounded-lg flex items-center justify-center group-hover:bg-[#FB7185] transition-colors">
            <Inbox className="w-6 h-6 text-[#FB7185] group-hover:text-white" />
          </div>
          <div className="text-left">
            <div className="font-semibold text-black">Open Inbox</div>
            <div className="text-xs text-gray-500">Review responses</div>
          </div>
        </button>

        <button className="flex items-center gap-3 p-4 bg-white border border-gray-200 rounded-xl hover:border-[#FB7185] hover:bg-[#FB7185]/5 transition-all group">
          <div className="w-12 h-12 bg-[#FB7185]/10 rounded-lg flex items-center justify-center group-hover:bg-[#FB7185] transition-colors">
            <BarChart3 className="w-6 h-6 text-[#FB7185] group-hover:text-white" />
          </div>
          <div className="text-left">
            <div className="font-semibold text-black">View Insights</div>
            <div className="text-xs text-gray-500">Trends & analytics</div>
          </div>
        </button>
      </div>
    </div>
  );
}

// Dashboard Alerts Component
function DashboardAlerts() {
  return (
    <div className="p-4 sm:p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-black mb-2">Active Alerts</h1>
        <p className="text-gray-600">Critical issues requiring immediate attention</p>
      </div>

      {/* Alert Categories */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 mb-6">
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            <span className="text-xl sm:text-2xl font-bold text-red-600">8</span>
          </div>
          <div className="font-semibold text-red-900">SLA Breached</div>
          <div className="text-xs text-red-600">Tickets over 4h unresolved</div>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <Frown className="w-5 h-5 text-amber-600" />
            <span className="text-xl sm:text-2xl font-bold text-amber-600">12</span>
          </div>
          <div className="font-semibold text-amber-900">Low Ratings Today</div>
          <div className="text-xs text-amber-600">Ratings ≤ 2 stars</div>
        </div>

        <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <TrendingDown className="w-5 h-5 text-purple-600" />
            <span className="text-xl sm:text-2xl font-bold text-purple-600">3</span>
          </div>
          <div className="font-semibold text-purple-900">Outlets Below Target</div>
          <div className="text-xs text-purple-600">NPS &lt; 60 threshold</div>
        </div>
      </div>

      {/* Alert List */}
      <div className="bg-white border border-gray-200 rounded-xl p-5">
        <h3 className="text-lg font-bold text-black mb-4">Alert Details</h3>
        <div className="space-y-3">
          {[
            {
              type: 'sla-breach',
              severity: 'critical',
              title: 'Ticket #1247 - SLA Breach (6h)',
              description: 'Customer complaint about cold food - no response from Dubai Marina manager',
              time: '6h ago',
              outlet: 'Dubai Marina'
            },
            {
              type: 'low-rating',
              severity: 'high',
              title: 'Repeated Low Ratings - Table 12',
              description: '3 consecutive 1-star ratings from Table 12 (Downtown) in last 2 hours',
              time: '45 mins ago',
              outlet: 'Downtown'
            },
            {
              type: 'trend',
              severity: 'medium',
              title: 'NPS Declining - JBR Outlet',
              description: 'NPS dropped from 68 to 58 in the last 7 days',
              time: '2h ago',
              outlet: 'JBR'
            }
          ].map((alert, idx) => (
            <div
              key={idx}
              className={`p-4 border-l-4 rounded-lg ${
                alert.severity === 'critical'
                  ? 'bg-red-50 border-red-500'
                  : alert.severity === 'high'
                  ? 'bg-amber-50 border-amber-500'
                  : 'bg-blue-50 border-blue-500'
              }`}
            >
              <div className="flex items-start justify-between mb-2 max-sm:flex-wrap">
                <div className="flex-1 min-w-0 max-sm:basis-full">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-black">{alert.title}</span>
                    <span
                      className={`whitespace-nowrap px-2 py-0.5 text-xs font-medium rounded ${
                        alert.severity === 'critical'
                          ? 'bg-red-100 text-red-700'
                          : alert.severity === 'high'
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-blue-100 text-blue-700'
                      }`}
                    >
                      {alert.severity}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{alert.description}</p>
                  <div className="flex items-center gap-3 text-xs text-gray-500 max-sm:flex-wrap">
                    <span>{alert.outlet}</span>
                    <span>•</span>
                    <span>{alert.time}</span>
                  </div>
                </div>
                <button className="ml-4 px-4 py-2 bg-[#FB7185] text-white text-sm font-medium rounded-lg hover:bg-[#FB7185]/90 transition-colors whitespace-nowrap">
                  Take Action
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Survey Builder Component
function SurveyBuilder() {
  const [surveyName, setSurveyName] = useState('');
  const [questions, setQuestions] = useState<any[]>([]);

  return (
    <div className="p-4 sm:p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-black mb-2">Survey Builder</h1>
        <p className="text-gray-600">Create custom feedback surveys with conditional logic</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {/* Left - Survey Canvas */}
        <div className="sm:col-span-2 space-y-4">
          {/* Survey Info */}
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <h3 className="text-lg font-bold text-black mb-4">Survey Information</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-black mb-2">Survey Name</label>
                <input
                  type="text"
                  value={surveyName}
                  onChange={(e) => setSurveyName(e.target.value)}
                  placeholder="e.g., Post-Dining Experience Survey"
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#FB7185]"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-black mb-2">Survey Type</label>
                  <select className="w-full px-4 py-2 border border-gray-200 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-[#FB7185]">
                    <option>NPS Survey</option>
                    <option>CSAT Survey</option>
                    <option>Post-Bill Feedback</option>
                    <option>Delivery Feedback</option>
                    <option>Custom</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-black mb-2">Language</label>
                  <select className="w-full px-4 py-2 border border-gray-200 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-[#FB7185]">
                    <option>English</option>
                    <option>Arabic</option>
                    <option>Multi-language</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Questions */}
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
              <h3 className="text-lg font-bold text-black">Questions</h3>
              <button className="px-4 py-2 bg-[#FB7185] text-white text-sm font-medium rounded-lg hover:bg-[#FB7185]/90 transition-colors flex items-center gap-2 whitespace-nowrap">
                <Plus className="w-4 h-4" />
                Add Question
              </button>
            </div>

            {questions.length === 0 ? (
              <div className="text-center py-12 border-2 border-dashed border-gray-200 rounded-xl">
                <FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-600 mb-4">No questions added yet</p>
                <button className="px-4 py-2 bg-[#FB7185] text-white text-sm font-medium rounded-lg hover:bg-[#FB7185]/90 transition-colors whitespace-nowrap">
                  Add Your First Question
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {/* Question preview items would go here */}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between max-2xl:flex-wrap gap-y-2">
            <button className="px-4 py-2 border border-gray-200 text-black text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
              Save as Draft
            </button>
            <div className="flex gap-2 max-2xl:flex-wrap">
              <button className="px-4 py-2 border border-gray-200 text-black text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
                Preview
              </button>
              <button className="px-4 py-2 bg-[#FB7185] text-white text-sm font-medium rounded-lg hover:bg-[#FB7185]/90 transition-colors whitespace-nowrap">
                Publish Survey
              </button>
            </div>
          </div>
        </div>

        {/* Right - Question Types Palette */}
        <div className="space-y-4">
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <h3 className="text-lg font-bold text-black mb-4">Question Types</h3>
            <div className="space-y-2">
              {[
                { icon: Target, label: 'NPS (0-10)', desc: 'Net Promoter Score' },
                { icon: Star, label: 'Star Rating', desc: '1-5 stars' },
                { icon: Smile, label: 'CSAT', desc: 'Satisfaction scale' },
                { icon: CheckCircle, label: 'Multi-select', desc: 'Select reasons' },
                { icon: MessageSquare, label: 'Free Text', desc: 'Open comment' },
                { icon: Eye, label: 'Photo Upload', desc: 'Optional image' }
              ].map((type, idx) => (
                <button
                  key={idx}
                  className="w-full flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:border-[#FB7185] hover:bg-[#FB7185]/5 transition-all group"
                >
                  <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center group-hover:bg-[#FB7185] transition-colors">
                    <type.icon className="w-5 h-5 text-gray-600 group-hover:text-white" />
                  </div>
                  <div className="text-left flex-1">
                    <div className="font-semibold text-black text-sm">{type.label}</div>
                    <div className="text-xs text-gray-500">{type.desc}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <div className="flex items-start gap-2">
              <Zap className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-blue-900 mb-1 text-sm">Conditional Logic</div>
                <p className="text-xs text-blue-700">
                  Auto-trigger follow-up questions based on ratings. E.g., if rating ≤ 3, ask "What went wrong?"
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Survey Templates Component
function SurveyTemplates() {
  return (
    <div className="p-4 sm:p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-black mb-2">Survey Templates</h1>
        <p className="text-gray-600">Pre-built templates for common feedback scenarios</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            name: 'NPS Survey',
            description: 'Standard Net Promoter Score survey with follow-up questions',
            questions: 3,
            used: 145,
            avgResponse: '34%'
          },
          {
            name: 'CSAT - Dine-in',
            description: 'Post-dining satisfaction survey for table service',
            questions: 5,
            used: 98,
            avgResponse: '42%'
          },
          {
            name: 'Delivery Feedback',
            description: 'Food quality, packaging, and delivery time feedback',
            questions: 4,
            used: 76,
            avgResponse: '28%'
          },
          {
            name: 'Quick Checkout',
            description: '2-question quick feedback after bill payment',
            questions: 2,
            used: 210,
            avgResponse: '56%'
          },
          {
            name: 'Service Recovery',
            description: 'Follow-up after complaint resolution',
            questions: 3,
            used: 34,
            avgResponse: '68%'
          },
          {
            name: 'Staff Performance',
            description: 'Waiter/server-specific feedback collection',
            questions: 4,
            used: 52,
            avgResponse: '38%'
          }
        ].map((template, idx) => (
          <div key={idx} className="bg-white border border-gray-200 rounded-xl p-5 hover:border-[#FB7185] hover:shadow-lg transition-all group">
            <div className="mb-4">
              <h3 className="font-bold text-black mb-2">{template.name}</h3>
              <p className="text-sm text-gray-600 mb-3">{template.description}</p>
              <div className="flex items-center gap-3 text-xs text-gray-500 max-sm:flex-wrap">
                <span className="flex items-center gap-1">
                  <FileText className="w-3.5 h-3.5" />
                  {template.questions} questions
                </span>
                <span>•</span>
                <span>{template.used} uses</span>
              </div>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <div className="text-xs text-gray-600">
                Avg response: <span className="font-semibold text-black">{template.avgResponse}</span>
              </div>
              <button className="px-3 py-1.5 bg-[#FB7185] text-white text-sm font-medium rounded-lg opacity-0 group-hover:opacity-100 hover:bg-[#FB7185]/90 transition-all whitespace-nowrap">
                Use Template
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// QR Codes & Links Component
function QRCodesLinks() {
  return (
    <div className="p-4 sm:p-6">
      <div className="mb-6 flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
        <div>
          <h1 className="text-2xl font-bold text-black mb-2">QR Codes & Links</h1>
          <p className="text-gray-600">Generate and manage survey distribution codes</p>
        </div>
        <button className="px-4 py-2 bg-[#FB7185] text-white text-sm font-medium rounded-lg hover:bg-[#FB7185]/90 transition-colors flex items-center gap-2 whitespace-nowrap">
          <Plus className="w-4 h-4" />
          Generate New QR
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Table QR Codes */}
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <h3 className="text-lg font-bold text-black mb-4">Table QR Codes</h3>
          <div className="space-y-3">
            {[
              { table: 'Table 1', outlet: 'Dubai Marina', scans: 45, responses: 18 },
              { table: 'Table 5', outlet: 'Dubai Marina', scans: 38, responses: 15 },
              { table: 'Table 12', outlet: 'Downtown', scans: 52, responses: 22 }
            ].map((qr, idx) => (
              <div key={idx} className="flex items-center gap-4 p-3 border border-gray-200 rounded-lg">
                <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <QrCode className="w-10 h-10 text-gray-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-black">{qr.table}</div>
                  <div className="text-sm text-gray-600">{qr.outlet}</div>
                  <div className="flex gap-3 mt-1 text-xs text-gray-500 max-sm:flex-wrap">
                    <span>{qr.scans} scans</span>
                    <span>•</span>
                    <span>{qr.responses} responses</span>
                  </div>
                </div>
                <button className="px-3 py-1.5 border border-gray-200 text-black text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
                  Download
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Receipt QR Codes */}
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <h3 className="text-lg font-bold text-black mb-4">Receipt QR Codes</h3>
          <div className="space-y-3">
            {[
              { name: 'Post-Bill Survey', outlet: 'All Outlets', scans: 234, responses: 89 },
              { name: 'Delivery Feedback', outlet: 'All Outlets', scans: 156, responses: 52 }
            ].map((qr, idx) => (
              <div key={idx} className="flex items-center gap-4 p-3 border border-gray-200 rounded-lg">
                <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <QrCode className="w-10 h-10 text-gray-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-black">{qr.name}</div>
                  <div className="text-sm text-gray-600">{qr.outlet}</div>
                  <div className="flex gap-3 mt-1 text-xs text-gray-500 max-sm:flex-wrap">
                    <span>{qr.scans} scans</span>
                    <span>•</span>
                    <span>{qr.responses} responses</span>
                  </div>
                </div>
                <button className="px-3 py-1.5 border border-gray-200 text-black text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
                  Download
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Distribution Rules Component
function DistributionRules() {
  return (
    <div className="p-4 sm:p-6">
      <div className="mb-6 flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
        <div>
          <h1 className="text-2xl font-bold text-black mb-2">Distribution Rules</h1>
          <p className="text-gray-600">Control when and how surveys are triggered</p>
        </div>
        <button className="px-4 py-2 bg-[#FB7185] text-white text-sm font-medium rounded-lg hover:bg-[#FB7185]/90 transition-colors flex items-center gap-2 whitespace-nowrap">
          <Plus className="w-4 h-4" />
          Add Rule
        </button>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-5 overflow-x-auto">
        <table className="w-full min-w-[690px]">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 text-xs font-medium text-gray-600 uppercase">Trigger</th>
              <th className="text-left py-3 px-4 text-xs font-medium text-gray-600 uppercase">Survey</th>
              <th className="text-left py-3 px-4 text-xs font-medium text-gray-600 uppercase">Channel</th>
              <th className="text-left py-3 px-4 text-xs font-medium text-gray-600 uppercase">Frequency Limit</th>
              <th className="text-left py-3 px-4 text-xs font-medium text-gray-600 uppercase">Status</th>
              <th className="text-right py-3 px-4 text-xs font-medium text-gray-600 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {[
              { trigger: 'After bill printed', survey: 'Post-Dining CSAT', channel: 'Receipt QR', limit: 'Max 1 per 7 days', status: 'active' },
              { trigger: 'After payment completed', survey: 'NPS Survey', channel: 'SMS', limit: 'Max 1 per 30 days', status: 'active' },
              { trigger: 'Delivery completed', survey: 'Delivery Feedback', channel: 'WhatsApp', limit: 'Max 1 per 14 days', status: 'active' }
            ].map((rule, idx) => (
              <tr key={idx} className="hover:bg-gray-50">
                <td className="py-3 px-4 font-medium text-black">{rule.trigger}</td>
                <td className="py-3 px-4 text-gray-600">{rule.survey}</td>
                <td className="py-3 px-4 text-gray-600">{rule.channel}</td>
                <td className="py-3 px-4 text-gray-600">{rule.limit}</td>
                <td className="py-3 px-4">
                  <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded whitespace-nowrap">
                    {rule.status}
                  </span>
                </td>
                <td className="py-3 px-4 text-right">
                  <button className="text-gray-400 hover:text-black">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Responses Inbox Component
function ResponsesInbox() {
  return (
    <div className="p-4 sm:p-6">
      <div className="mb-6 flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
        <div>
          <h1 className="text-2xl font-bold text-black mb-2">All Responses</h1>
          <p className="text-gray-600">Unified inbox for all feedback submissions</p>
        </div>
        <div className="flex gap-2 max-2xl:flex-wrap">
          <button className="px-4 py-2 border border-gray-200 text-black text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
            <Filter className="w-4 h-4" />
            Filter
          </button>
          <button className="px-4 py-2 border border-gray-200 text-black text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 mb-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 xl:grid-cols-5 gap-3">
          <select className="px-3 py-2 border border-gray-200 rounded-lg text-sm text-black">
            <option>All Outlets</option>
            <option>Dubai Marina</option>
            <option>Downtown</option>
            <option>JBR</option>
          </select>
          <select className="px-3 py-2 border border-gray-200 rounded-lg text-sm text-black">
            <option>All Channels</option>
            <option>Dine-in QR</option>
            <option>Receipt QR</option>
            <option>SMS</option>
            <option>WhatsApp</option>
          </select>
          <select className="px-3 py-2 border border-gray-200 rounded-lg text-sm text-black">
            <option>All Ratings</option>
            <option>5 stars</option>
            <option>4 stars</option>
            <option>3 stars</option>
            <option>≤ 2 stars</option>
          </select>
          <select className="px-3 py-2 border border-gray-200 rounded-lg text-sm text-black">
            <option>All Status</option>
            <option>Unresolved</option>
            <option>Assigned</option>
            <option>Resolved</option>
          </select>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search..."
              className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400"
            />
          </div>
        </div>
      </div>

      {/* Response List */}
      <div className="space-y-3">
        {[
          {
            customer: 'Sarah Mitchell',
            outlet: 'Dubai Marina',
            rating: 5,
            nps: 9,
            comment: 'Excellent service! The waiter was very attentive and food was perfect.',
            time: '15 mins ago',
            channel: 'Table QR',
            status: null
          },
          {
            customer: 'Ahmed Khan',
            outlet: 'Downtown',
            rating: 1,
            nps: 3,
            comment: 'Wrong order delivered. Had to wait 45 minutes. Very disappointed.',
            time: '34 mins ago',
            channel: 'Receipt QR',
            status: 'assigned'
          },
          {
            customer: 'Lisa Thompson',
            outlet: 'JBR',
            rating: 2,
            nps: 4,
            comment: 'Staff was rude and the table was not clean.',
            time: '1h ago',
            channel: 'SMS',
            status: 'contacted'
          }
        ].map((response, idx) => (
          <div
            key={idx}
            className={`bg-white border rounded-xl p-5 ${
              response.rating <= 2 ? 'border-red-200 bg-red-50' : 'border-gray-200'
            }`}
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                <User className="w-6 h-6 text-gray-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-2 max-sm:flex-wrap gap-y-2">
                  <div>
                    <div className="font-semibold text-black mb-1">{response.customer}</div>
                    <div className="flex items-center gap-3 text-sm text-gray-600 max-sm:flex-wrap">
                      <span>{response.outlet}</span>
                      <span>•</span>
                      <span>{response.channel}</span>
                      <span>•</span>
                      <span>{response.time}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-4 h-4 ${
                            star <= response.rating
                              ? response.rating <= 2
                                ? 'fill-red-500 text-red-500'
                                : 'fill-amber-400 text-amber-400'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded whitespace-nowrap">
                      NPS: {response.nps}
                    </span>
                  </div>
                </div>
                <p className="text-gray-700 mb-3">{response.comment}</p>
                <div className="flex items-center justify-between max-2xl:flex-wrap gap-y-2">
                  <div className="flex gap-2">
                    {response.status && (
                      <span
                        className={`whitespace-nowrap px-2 py-1 text-xs font-medium rounded ${
                          response.status === 'assigned'
                            ? 'bg-amber-100 text-amber-700'
                            : 'bg-blue-100 text-blue-700'
                        }`}
                      >
                        {response.status}
                      </span>
                    )}
                  </div>
                  <div className="flex gap-2 max-2xl:flex-wrap">
                    <button className="px-3 py-1.5 border border-gray-200 text-black text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-1 whitespace-nowrap">
                      <Phone className="w-3.5 h-3.5" />
                      Call
                    </button>
                    <button className="px-3 py-1.5 border border-gray-200 text-black text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-1 whitespace-nowrap">
                      <Mail className="w-3.5 h-3.5" />
                      Email
                    </button>
                    {response.rating <= 2 && (
                      <button className="px-3 py-1.5 bg-[#FB7185] text-white text-sm font-medium rounded-lg hover:bg-[#FB7185]/90 transition-colors flex items-center gap-1 whitespace-nowrap">
                        <Gift className="w-3.5 h-3.5" />
                        Compensate
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Low Score Alerts Component  
function LowScoreAlerts() {
  return (
    <div className="p-4 sm:p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-black mb-2">Low-Score Alerts</h1>
        <p className="text-gray-600">Ratings ≤ 2 stars or NPS ≤ 6 requiring immediate action</p>
      </div>

      <div className="space-y-3">
        {[
          {
            customer: 'Ahmed Khan',
            outlet: 'Downtown',
            rating: 1,
            reason: 'Wrong order, long wait time',
            comment: 'Ordered chicken burger, got veggie. Waited 45 mins. Manager did not apologize.',
            time: '12 mins ago',
            assignedTo: null,
            sla: 'Normal'
          },
          {
            customer: 'Lisa Thompson',
            outlet: 'JBR',
            rating: 2,
            reason: 'Rude staff, dirty table',
            comment: 'Staff was very rude when I asked for water. Table was sticky.',
            time: '34 mins ago',
            assignedTo: 'Manager - JBR',
            sla: 'Normal'
          },
          {
            customer: 'Mike Johnson',
            outlet: 'Dubai Marina',
            rating: 1,
            reason: 'Food quality, cold food',
            comment: 'Pizza arrived cold and soggy. Not edible at all.',
            time: '5h ago',
            assignedTo: null,
            sla: 'Breached'
          }
        ].map((alert, idx) => (
          <div key={idx} className="bg-red-50 border border-red-200 rounded-xl p-5">
            <div className="flex items-start gap-4">
              <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="flex items-center gap-2 mb-1 max-sm:flex-wrap">
                      <span className="font-bold text-black">{alert.customer}</span>
                      <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs font-medium rounded whitespace-nowrap">
                        {alert.rating} ★
                      </span>
                      {alert.sla === 'Breached' && (
                        <span className="px-2 py-0.5 bg-red-600 text-white text-xs font-medium rounded whitespace-nowrap">
                          SLA Breach
                        </span>
                      )}
                    </div>
                    <div className="text-sm text-gray-600 mb-2">
                      {alert.outlet} • {alert.time}
                    </div>
                    <div className="text-sm font-medium text-red-900 mb-1">
                      Issues: {alert.reason}
                    </div>
                    <p className="text-sm text-gray-700 mb-3">"{alert.comment}"</p>
                    {alert.assignedTo && (
                      <div className="flex items-center gap-2 text-sm">
                        <User className="w-4 h-4 text-gray-500" />
                        <span className="text-gray-600">Assigned to: {alert.assignedTo}</span>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex gap-2 mt-3 max-2xl:flex-wrap">
                  <button className="px-4 py-2 bg-[#FB7185] text-white text-sm font-medium rounded-lg hover:bg-[#FB7185]/90 transition-colors whitespace-nowrap">
                    Assign to Manager
                  </button>
                  <button className="px-4 py-2 border border-gray-200 text-black text-sm font-medium rounded-lg hover:bg-white transition-colors flex items-center gap-1 whitespace-nowrap">
                    <Phone className="w-4 h-4" />
                    Call Customer
                  </button>
                  <button className="px-4 py-2 border border-gray-200 text-black text-sm font-medium rounded-lg hover:bg-white transition-colors flex items-center gap-1 whitespace-nowrap">
                    <Send className="w-4 h-4" />
                    Send Apology
                  </button>
                  <button className="px-4 py-2 border border-gray-200 text-black text-sm font-medium rounded-lg hover:bg-white transition-colors flex items-center gap-1 whitespace-nowrap">
                    <Gift className="w-4 h-4" />
                    Issue Voucher
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Tickets & Resolutions Component
function TicketsResolutions() {
  return (
    <div className="p-4 sm:p-6">
      <div className="mb-6 flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
        <div>
          <h1 className="text-2xl font-bold text-black mb-2">Service Recovery Tickets</h1>
          <p className="text-gray-600">Closed-loop resolution tracking and customer follow-up</p>
        </div>
        <div className="flex gap-2">
          <select className="px-4 py-2 border border-gray-200 rounded-lg text-sm text-black">
            <option>All Tickets</option>
            <option>Open</option>
            <option>In Progress</option>
            <option>Resolved</option>
          </select>
        </div>
      </div>

      <div className="space-y-3">
        {[
          {
            id: 'TKT-1247',
            customer: 'Ahmed Khan',
            outlet: 'Downtown',
            issue: 'Wrong order delivered',
            severity: 'High',
            status: 'In Progress',
            assignedTo: 'Manager - Downtown',
            created: '2h ago',
            sla: '2h remaining',
            actions: ['Called customer', 'Refund initiated']
          },
          {
            id: 'TKT-1246',
            customer: 'Lisa Thompson',
            outlet: 'JBR',
            issue: 'Rude staff behavior',
            severity: 'Medium',
            status: 'Resolved',
            assignedTo: 'Manager - JBR',
            created: '5h ago',
            sla: 'Met SLA',
            actions: ['Called customer', 'Apology sent', 'Staff coaching done', 'Voucher issued']
          }
        ].map((ticket, idx) => (
          <div key={idx} className="bg-white border border-gray-200 rounded-xl p-5">
            <div className="flex items-start justify-between mb-4 max-2xl:flex-wrap gap-y-2">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2 max-sm:flex-wrap">
                  <span className="font-bold text-black">{ticket.id}</span>
                  <span
                    className={`whitespace-nowrap px-2 py-1 text-xs font-medium rounded ${
                      ticket.severity === 'High'
                        ? 'bg-red-100 text-red-700'
                        : ticket.severity === 'Medium'
                        ? 'bg-amber-100 text-amber-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}
                  >
                    {ticket.severity}
                  </span>
                  <span
                    className={`whitespace-nowrap px-2 py-1 text-xs font-medium rounded ${
                      ticket.status === 'Resolved'
                        ? 'bg-green-100 text-green-700'
                        : ticket.status === 'In Progress'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {ticket.status}
                  </span>
                </div>
                <div className="font-semibold text-black mb-1">{ticket.issue}</div>
                <div className="text-sm text-gray-600 mb-3">
                  {ticket.customer} • {ticket.outlet} • Created {ticket.created}
                </div>
                <div className="flex items-center gap-4 text-sm mb-3">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-600">{ticket.assignedTo}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-600">{ticket.sla}</span>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <div className="text-xs font-medium text-gray-600 mb-1">Resolution Actions:</div>
                  {ticket.actions.map((action, actionIdx) => (
                    <div key={actionIdx} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-gray-700">{action}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-2">
                {ticket.status !== 'Resolved' && (
                  <button className="px-4 py-2 bg-[#FB7185] text-white text-sm font-medium rounded-lg hover:bg-[#FB7185]/90 transition-colors whitespace-nowrap">
                    Mark Resolved
                  </button>
                )}
                <button className="px-4 py-2 border border-gray-200 text-black text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Trends Insights Component
function TrendsInsights() {
  return (
    <div className="p-4 sm:p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-black mb-2">Trends & Analytics</h1>
        <p className="text-gray-600">Performance trends across outlets, dayparts, and time periods</p>
      </div>

      {/* Date Range Selector */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 mb-4 flex items-center justify-between">
        <div className="flex gap-2 max-2xl:flex-wrap">
          {['Last 7 days', 'Last 30 days', 'This Month', 'Custom'].map((period) => (
            <button
              key={period}
              className={`whitespace-nowrap px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                period === 'Last 7 days'
                  ? 'bg-[#FB7185] text-white'
                  : 'border border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              {period}
            </button>
          ))}
        </div>
        <button className="px-4 py-2 border border-gray-200 text-black text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
          <Download className="w-4 h-4" />
          Export Report
        </button>
      </div>

      {/* Trend Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        {/* NPS Trend */}
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <h3 className="text-lg font-bold text-black mb-4">NPS Trend</h3>
          <div className="h-64 flex items-center justify-center border border-dashed border-gray-200 rounded-lg">
            <div className="text-center">
              <BarChart3 className="w-12 h-12 text-gray-300 mx-auto mb-2" />
              <p className="text-sm text-gray-500">Chart visualization would render here</p>
            </div>
          </div>
        </div>

        {/* CSAT Trend */}
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <h3 className="text-lg font-bold text-black mb-4">CSAT Trend</h3>
          <div className="h-64 flex items-center justify-center border border-dashed border-gray-200 rounded-lg">
            <div className="text-center">
              <Activity className="w-12 h-12 text-gray-300 mx-auto mb-2" />
              <p className="text-sm text-gray-500">Chart visualization would render here</p>
            </div>
          </div>
        </div>

        {/* Response Rate by Daypart */}
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <h3 className="text-lg font-bold text-black mb-4">Response Rate by Daypart</h3>
          <div className="space-y-3">
            {[
              { daypart: 'Breakfast (7AM - 11AM)', rate: 42, count: 56 },
              { daypart: 'Lunch (11AM - 3PM)', rate: 38, count: 145 },
              { daypart: 'Dinner (6PM - 11PM)', rate: 29, count: 98 }
            ].map((item, idx) => (
              <div key={idx}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium text-black">{item.daypart}</span>
                  <span className="text-sm text-gray-600">{item.rate}% ({item.count} responses)</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-[#FB7185] h-full rounded-full transition-all"
                    style={{ width: `${item.rate}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Low Score Rate Trend */}
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <h3 className="text-lg font-bold text-black mb-4">Low Score Rate %</h3>
          <div className="h-64 flex items-center justify-center border border-dashed border-gray-200 rounded-lg">
            <div className="text-center">
              <TrendingDown className="w-12 h-12 text-gray-300 mx-auto mb-2" />
              <p className="text-sm text-gray-500">Chart visualization would render here</p>
            </div>
          </div>
        </div>
      </div>

      {/* Outlet Comparison */}
      <div className="bg-white border border-gray-200 rounded-xl p-5">
        <h3 className="text-lg font-bold text-black mb-4">Outlet Performance Comparison</h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[690px]">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-600 uppercase">Outlet</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-600 uppercase">NPS</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-600 uppercase">CSAT</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-600 uppercase">Response Rate</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-600 uppercase">Low Score %</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-600 uppercase">Avg Resolution Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {[
                { outlet: 'Dubai Marina', nps: 72, csat: 4.8, responseRate: 38, lowScore: 8, resolutionTime: '1.5h' },
                { outlet: 'Downtown', nps: 68, csat: 4.6, responseRate: 34, lowScore: 12, resolutionTime: '2.1h' },
                { outlet: 'JBR', nps: 65, csat: 4.5, responseRate: 31, lowScore: 15, resolutionTime: '2.8h' },
                { outlet: 'Business Bay', nps: 58, csat: 4.2, responseRate: 28, lowScore: 22, resolutionTime: '3.5h' }
              ].map((row, idx) => (
                <tr key={idx} className="hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium text-black">{row.outlet}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`font-semibold ${
                        row.nps >= 70 ? 'text-green-600' : row.nps >= 60 ? 'text-blue-600' : 'text-red-600'
                      }`}
                    >
                      {row.nps}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-semibold text-black">{row.csat}</td>
                  <td className="py-3 px-4 text-gray-600">{row.responseRate}%</td>
                  <td className="py-3 px-4">
                    <span
                      className={`font-semibold ${
                        row.lowScore <= 10 ? 'text-green-600' : row.lowScore <= 15 ? 'text-amber-600' : 'text-red-600'
                      }`}
                    >
                      {row.lowScore}%
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-600">{row.resolutionTime}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Staff & Service Metrics Component
function StaffServiceMetrics() {
  return (
    <div className="p-4 sm:p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-black mb-2">Staff & Service Metrics</h1>
        <p className="text-gray-600">Individual staff performance and service quality tracking</p>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-5">
        <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
          <h3 className="text-lg font-bold text-black">Staff Ratings Leaderboard</h3>
          <select className="px-4 py-2 border border-gray-200 rounded-lg text-sm text-black">
            <option>All Outlets</option>
            <option>Dubai Marina</option>
            <option>Downtown</option>
            <option>JBR</option>
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[920px]">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-600 uppercase">Rank</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-600 uppercase">Staff Name</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-600 uppercase">Role</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-600 uppercase">Outlet</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-600 uppercase">Avg Rating</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-600 uppercase">Reviews</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-600 uppercase">Mentions</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-600 uppercase">Trend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {[
                { rank: 1, name: 'Mohammed Ali', role: 'Waiter', outlet: 'Dubai Marina', rating: 4.9, reviews: 87, mentions: 'Excellent, Friendly, Fast', trend: 'up' },
                { rank: 2, name: 'Sarah Johnson', role: 'Waitress', outlet: 'Downtown', rating: 4.8, reviews: 76, mentions: 'Attentive, Professional', trend: 'up' },
                { rank: 3, name: 'Ahmed Hassan', role: 'Waiter', outlet: 'JBR', rating: 4.7, reviews: 65, mentions: 'Helpful, Polite', trend: 'same' },
                { rank: 12, name: 'Lisa Chen', role: 'Waitress', outlet: 'Business Bay', rating: 3.8, reviews: 42, mentions: 'Slow, Forgetful', trend: 'down' }
              ].map((staff) => (
                <tr key={staff.rank} className="hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      {staff.rank === 1 && <Award className="w-4 h-4 text-amber-500" />}
                      <span className="font-semibold text-black">#{staff.rank}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 font-medium text-black">{staff.name}</td>
                  <td className="py-3 px-4 text-gray-600">{staff.role}</td>
                  <td className="py-3 px-4 text-gray-600">{staff.outlet}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-1">
                      <Star
                        className={`w-4 h-4 ${
                          staff.rating >= 4.5 ? 'fill-green-500 text-green-500' : 'fill-amber-400 text-amber-400'
                        }`}
                      />
                      <span
                        className={`font-semibold ${
                          staff.rating >= 4.5 ? 'text-green-600' : staff.rating >= 4.0 ? 'text-blue-600' : 'text-red-600'
                        }`}
                      >
                        {staff.rating}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-gray-600">{staff.reviews}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">{staff.mentions}</td>
                  <td className="py-3 px-4">
                    {staff.trend === 'up' ? (
                      <TrendingUp className="w-4 h-4 text-green-600" />
                    ) : staff.trend === 'down' ? (
                      <TrendingDown className="w-4 h-4 text-red-600" />
                    ) : (
                      <div className="w-4 h-0.5 bg-gray-400" />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Item Feedback Component
function ItemFeedback() {
  return (
    <div className="p-4 sm:p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-black mb-2">Item Feedback</h1>
        <p className="text-gray-600">Menu item ratings, complaints, and praise tracking</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        {/* Top Praised Items */}
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <ThumbsUp className="w-5 h-5 text-green-600" />
            <h3 className="text-lg font-bold text-black">Top Praised Items</h3>
          </div>
          <div className="space-y-3">
            {[
              { item: 'Margherita Pizza', mentions: 45, rating: 4.9 },
              { item: 'Chicken Burger', mentions: 38, rating: 4.8 },
              { item: 'Caesar Salad', mentions: 32, rating: 4.7 }
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-green-50 border border-green-100 rounded-lg max-sm:flex-wrap gap-y-2">
                <div>
                  <div className="font-semibold text-black">{item.item}</div>
                  <div className="text-sm text-gray-600">{item.mentions} positive mentions</div>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-green-500 text-green-500" />
                  <span className="font-semibold text-green-600">{item.rating}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Complained Items */}
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <ThumbsDown className="w-5 h-5 text-red-600" />
            <h3 className="text-lg font-bold text-black">Top Complained Items</h3>
          </div>
          <div className="space-y-3">
            {[
              { item: 'Pasta Carbonara', mentions: 12, issues: 'Bland, undercooked' },
              { item: 'Iced Coffee', mentions: 8, issues: 'Too sweet, wrong temperature' },
              { item: 'Grilled Salmon', mentions: 5, issues: 'Overcooked, dry' }
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-red-50 border border-red-100 rounded-lg">
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-black">{item.item}</div>
                  <div className="text-sm text-red-600">{item.mentions} complaints</div>
                  <div className="text-xs text-gray-600 mt-1">{item.issues}</div>
                </div>
                <button className="ml-3 px-3 py-1.5 bg-[#FB7185] text-white text-sm font-medium rounded-lg hover:bg-[#FB7185]/90 transition-colors whitespace-nowrap">
                  Review
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Sentiment & Keywords Component
function SentimentKeywords() {
  return (
    <div className="p-4 sm:p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-black mb-2">Sentiment & Keywords</h1>
        <p className="text-gray-600">Automated sentiment analysis and keyword extraction</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 mb-6">
        <div className="bg-green-50 border border-green-200 rounded-xl p-3 sm:p-5">
          <div className="flex items-center gap-2 mb-2">
            <Smile className="w-6 h-6 text-green-600" />
            <span className="text-xl sm:text-2xl font-bold text-green-600">68%</span>
          </div>
          <div className="font-semibold text-green-900">Positive Sentiment</div>
          <div className="text-sm text-green-600">234 responses</div>
        </div>

        <div className="bg-gray-50 border border-gray-200 rounded-xl p-3 sm:p-5">
          <div className="flex items-center gap-2 mb-2">
            <Meh className="w-6 h-6 text-gray-600" />
            <span className="text-xl sm:text-2xl font-bold text-gray-600">20%</span>
          </div>
          <div className="font-semibold text-gray-900">Neutral Sentiment</div>
          <div className="text-sm text-gray-600">69 responses</div>
        </div>

        <div className="bg-red-50 border border-red-200 rounded-xl p-3 sm:p-5">
          <div className="flex items-center gap-2 mb-2">
            <Frown className="w-6 h-6 text-red-600" />
            <span className="text-xl sm:text-2xl font-bold text-red-600">12%</span>
          </div>
          <div className="font-semibold text-red-900">Negative Sentiment</div>
          <div className="text-sm text-red-600">41 responses</div>
        </div>
      </div>

      {/* Keyword Cloud */}
      <div className="bg-white border border-gray-200 rounded-xl p-5">
        <h3 className="text-lg font-bold text-black mb-4">Most Mentioned Keywords</h3>
        <div className="flex flex-wrap gap-2">
          {[
            { word: 'delicious', count: 87, sentiment: 'positive' },
            { word: 'friendly', count: 76, sentiment: 'positive' },
            { word: 'fast', count: 65, sentiment: 'positive' },
            { word: 'slow', count: 42, sentiment: 'negative' },
            { word: 'cold', count: 38, sentiment: 'negative' },
            { word: 'clean', count: 56, sentiment: 'positive' },
            { word: 'expensive', count: 29, sentiment: 'negative' },
            { word: 'fresh', count: 71, sentiment: 'positive' },
            { word: 'rude', count: 18, sentiment: 'negative' },
            { word: 'amazing', count: 94, sentiment: 'positive' }
          ].map((keyword, idx) => (
            <span
              key={idx}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                keyword.sentiment === 'positive'
                  ? 'bg-green-100 text-green-700'
                  : keyword.sentiment === 'negative'
                  ? 'bg-red-100 text-red-700'
                  : 'bg-gray-100 text-gray-700'
              }`}
              style={{ fontSize: `${Math.min(14 + keyword.count / 10, 24)}px` }}
            >
              {keyword.word} ({keyword.count})
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
