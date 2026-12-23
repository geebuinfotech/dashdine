import React, { useState } from 'react';
import {
  BarChart3,
  TrendingUp,
  DollarSign,
  ShoppingCart,
  Users,
  Clock,
  AlertTriangle,
  Target,
  FileText,
  Search,
  Filter,
  Download,
  Calendar,
  ChevronDown,
  RefreshCw,
  ArrowLeft
} from 'lucide-react';
import ExecutiveDashboard from './dashboards/ExecutiveDashboard';
import SalesDashboard from './dashboards/SalesDashboard';
import PaymentsDashboard from './dashboards/PaymentsDashboard';
import MenuPerformanceDashboard from './dashboards/MenuPerformanceDashboard';
import StaffPerformanceDashboard from './dashboards/StaffPerformanceDashboard';
import KitchenServiceDashboard from './dashboards/KitchenServiceDashboard';
import ExploreDashboard from './dashboards/ExploreDashboard';
import ReportsCenter from './reports/ReportsCenter';
import AlertsGoals from './alerts/AlertsGoals';

interface InsightXProps {
  onBack?: () => void;
}

export default function InsightX({ onBack }: InsightXProps) {
  const [activeView, setActiveView] = useState('home');
  const [selectedOutlets, setSelectedOutlets] = useState<string[]>(['all']);
  const [dateRange, setDateRange] = useState('today');
  const [compareTo, setCompareTo] = useState('previous');
  const [selectedOrderTypes, setSelectedOrderTypes] = useState<string[]>(['all']);
  const [selectedPayments, setSelectedPayments] = useState<string[]>(['all']);
  const [showFilters, setShowFilters] = useState(false);

  const dashboards = [
    { id: 'home', label: 'Home', icon: BarChart3 },
    { id: 'sales', label: 'Sales & Revenue', icon: TrendingUp },
    { id: 'payments', label: 'Payments & Settlement', icon: DollarSign },
    { id: 'menu', label: 'Menu Performance', icon: ShoppingCart },
    { id: 'staff', label: 'Staff Performance', icon: Users },
    { id: 'kitchen', label: 'Kitchen & Service', icon: Clock },
    { id: 'explore', label: 'Explore', icon: Search },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'alerts', label: 'Alerts & Goals', icon: Target },
  ];

  const renderContent = () => {
    switch (activeView) {
      case 'home':
        return <ExecutiveDashboard />;
      case 'sales':
        return <SalesDashboard />;
      case 'payments':
        return <PaymentsDashboard />;
      case 'menu':
        return <MenuPerformanceDashboard />;
      case 'staff':
        return <StaffPerformanceDashboard />;
      case 'kitchen':
        return <KitchenServiceDashboard />;
      case 'explore':
        return <ExploreDashboard />;
      case 'reports':
        return <ReportsCenter />;
      case 'alerts':
        return <AlertsGoals />;
      default:
        return <ExecutiveDashboard />;
    }
  };

  return (
    <div className="min-h-dvh bg-[#F7F8FB]">
      {/* Top Header */}
      <header className="bg-white border-b border-[#E2E8F0] lg:sticky top-0 z-40">
        <div className="px-4 sm:px-6 py-4">
          {/* Breadcrumb & Title */}
          <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
            <div className="flex items-center gap-3">
              <button
                onClick={onBack}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-[#64748B]" />
              </button>
              <div>
                <h1 className="text-2xl text-[#0F172A]">
                  DashDine <span className="text-[#F59E0B]">InsightX</span>
                </h1>
                <p className="text-sm text-[#64748B]">Analytics & Business Intelligence</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 px-3 py-2 bg-green-50 border border-green-200 rounded-lg">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-xs text-green-700">Last sync: 2 min ago</span>
              </div>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <RefreshCw className="w-5 h-5 text-[#64748B]" />
              </button>
              <button className="px-4 py-2 bg-[#F59E0B] text-dd-navy font-medium rounded-lg text-sm hover:bg-[#DC8A0A] transition-colors flex items-center gap-2 whitespace-nowrap">
                <Download className="w-4 h-4" />
                Export
              </button>
            </div>
          </div>

          {/* Global Filters */}
          <div className="flex items-center gap-3 overflow-x-auto pb-1 lg:flex-wrap [&>*]:flex-shrink-0">
            {/* Outlet Selector */}
            <select className="px-4 py-2 bg-white border border-[#E2E8F0] rounded-lg text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
              <option>All Outlets</option>
              <option>Dubai Marina</option>
              <option>Downtown</option>
              <option>JBR</option>
              <option>Mall of Emirates</option>
            </select>

            {/* Date Range */}
            <select 
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-4 py-2 bg-white border border-[#E2E8F0] rounded-lg text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            >
              <option value="today">Today</option>
              <option value="yesterday">Yesterday</option>
              <option value="thisweek">This Week</option>
              <option value="lastweek">Last Week</option>
              <option value="thismonth">This Month</option>
              <option value="custom">Custom Range</option>
            </select>

            {/* Compare To */}
            <select 
              value={compareTo}
              onChange={(e) => setCompareTo(e.target.value)}
              className="px-4 py-2 bg-white border border-[#E2E8F0] rounded-lg text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            >
              <option value="previous">vs Previous Period</option>
              <option value="lastweek">vs Same Day Last Week</option>
              <option value="lastyear">vs Same Day Last Year</option>
              <option value="none">No Comparison</option>
            </select>

            {/* Order Type Chips */}
            <div className="flex items-center gap-2 max-2xl:flex-wrap">
              {['Dine-in', 'Takeaway', 'Delivery', 'Online'].map((type) => (
                <button
                  key={type}
                  className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    selectedOrderTypes.includes('all') || selectedOrderTypes.includes(type.toLowerCase())
                      ? 'bg-dd-navy text-white'
                      : 'bg-white border border-[#E2E8F0] text-[#64748B] hover:border-dd-navy'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            {/* Payment Chips */}
            <div className="flex items-center gap-2 max-2xl:flex-wrap">
              {['Cash', 'Card', 'Credit', 'Wallet'].map((payment) => (
                <button
                  key={payment}
                  className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    selectedPayments.includes('all') || selectedPayments.includes(payment.toLowerCase())
                      ? 'bg-dd-navy text-white'
                      : 'bg-white border border-[#E2E8F0] text-[#64748B] hover:border-dd-navy'
                  }`}
                >
                  {payment}
                </button>
              ))}
            </div>

            {/* More Filters */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="px-4 py-2 bg-white border border-[#E2E8F0] rounded-lg text-sm text-[#0F172A] hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap"
            >
              <Filter className="w-4 h-4" />
              More Filters
            </button>
          </div>
        </div>

        {/* Dashboard Navigation Tabs */}
        <div className="px-4 sm:px-6 border-t border-[#E2E8F0]">
          <div className="flex items-center gap-1 overflow-x-auto">
            {dashboards.map((dashboard) => {
              const Icon = dashboard.icon;
              return (
                <button
                  key={dashboard.id}
                  onClick={() => setActiveView(dashboard.id)}
                  className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap flex items-center gap-2 ${
                    activeView === dashboard.id
                      ? 'border-[#F59E0B] text-[#F59E0B]'
                      : 'border-transparent text-[#64748B] hover:text-[#0F172A] hover:border-[#E2E8F0]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {dashboard.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Content Area */}
      <main className="p-4 sm:p-6">
        {renderContent()}
      </main>
    </div>
  );
}