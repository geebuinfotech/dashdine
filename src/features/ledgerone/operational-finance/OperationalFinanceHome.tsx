import { useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Building2,
  Download,
  Star,
  TrendingUp,
  DollarSign,
  ShoppingCart,
  Package,
  AlertTriangle,
  Award,
  ChevronRight,
  BarChart3,
  Pizza,
  Trash2
} from 'lucide-react';

interface OperationalFinanceHomeProps {
  onNavigate?: (screen: string) => void;
}

interface KPITile {
  id: string;
  label: string;
  value: string;
  subtext?: string;
  icon: any;
  color: string;
  trend?: string;
}

interface NavigationCard {
  id: string;
  title: string;
  description: string;
  icon: any;
  screen: string;
  gradient: string;
  stats?: { label: string; value: string }[];
}

export default function OperationalFinanceHome({ onNavigate }: OperationalFinanceHomeProps) {
  const [period, setPeriod] = useState('2026-01');
  const [outlet, setOutlet] = useState('All Outlets');

  // KPI Tiles
  const kpis: KPITile[] = [
    {
      id: 'net-sales',
      label: 'Net Sales',
      value: '₹45,67,890',
      subtext: '+12.5% vs prev month',
      icon: DollarSign,
      color: 'text-blue-600',
      trend: 'up'
    },
    {
      id: 'gross-profit',
      label: 'Gross Profit',
      value: '₹28,45,670',
      subtext: 'GP%: 62.3%',
      icon: TrendingUp,
      color: 'text-green-600',
      trend: 'up'
    },
    {
      id: 'cogs',
      label: 'COGS',
      value: '₹17,22,220',
      subtext: '37.7% of sales',
      icon: Package,
      color: 'text-orange-600',
      trend: 'stable'
    },
    {
      id: 'wastage',
      label: 'Wastage',
      value: '₹1,23,450',
      subtext: '2.7% of sales',
      icon: Trash2,
      color: 'text-red-600',
      trend: 'down'
    },
    {
      id: 'top-category',
      label: 'Top Category',
      value: 'Main Course',
      subtext: '₹18.2L (39.8%)',
      icon: Award,
      color: 'text-purple-600',
      trend: 'up'
    },
    {
      id: 'lowest-gp',
      label: 'Lowest GP Outlet',
      value: 'Airport Branch',
      subtext: '58.2% GP',
      icon: AlertTriangle,
      color: 'text-yellow-600',
      trend: 'alert'
    }
  ];

  // Navigation Cards
  const navigationCards: NavigationCard[] = [
    {
      id: 'outlet-pl',
      title: 'Outlet-wise P&L',
      description: 'Compare profitability across outlets with detailed operational P&L',
      icon: BarChart3,
      screen: 'outlet-pl',
      gradient: 'from-blue-500 to-blue-600',
      stats: [
        { label: 'Outlets', value: '3' },
        { label: 'Avg GP%', value: '62.3%' },
        { label: 'Best Performer', value: 'Main Kitchen' }
      ]
    },
    {
      id: 'category-revenue',
      title: 'Category-wise Revenue',
      description: 'Menu category performance and revenue contribution from BillPro',
      icon: Pizza,
      screen: 'category-revenue',
      gradient: 'from-purple-500 to-purple-600',
      stats: [
        { label: 'Categories', value: '12' },
        { label: 'Top: Main Course', value: '₹18.2L' },
        { label: 'Avg Discount', value: '4.2%' }
      ]
    },
    {
      id: 'food-cost',
      title: 'Food Cost / COGS',
      description: 'Ingredient consumption and cost analysis from StockIQ',
      icon: Package,
      screen: 'food-cost',
      gradient: 'from-orange-500 to-orange-600',
      stats: [
        { label: 'Food Cost%', value: '35.2%' },
        { label: 'Bev Cost%', value: '28.4%' },
        { label: 'Total COGS', value: '₹17.2L' }
      ]
    },
    {
      id: 'wastage',
      title: 'Wastage Expense',
      description: 'Track and analyze wastage with reasons and approvals',
      icon: Trash2,
      screen: 'wastage-report',
      gradient: 'from-red-500 to-red-600',
      stats: [
        { label: 'Total Wastage', value: '₹1.23L' },
        { label: 'Top Reason', value: 'Expired' },
        { label: 'Events', value: '47' }
      ]
    }
  ];

  const getTrendIcon = (trend?: string) => {
    if (!trend) return null;
    if (trend === 'up') return <TrendingUp className="w-3 h-3 text-green-600" />;
    if (trend === 'down') return <TrendingUp className="w-3 h-3 text-red-600 rotate-180" />;
    if (trend === 'alert') return <AlertTriangle className="w-3 h-3 text-yellow-600" />;
    return null;
  };

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      {/* Sticky Top Bar - Row 0 */}
      <div className="min-h-18 border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between bg-white sticky top-0 z-20 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
        <div className="flex items-center gap-4">
          <button
            onClick={() => onNavigate?.('dashboard')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <div>
            <h1 className="text-lg font-bold text-black">Operational Finance</h1>
            <p className="text-xs text-gray-500">Outlet P&L • Category Revenue • COGS • Wastage</p>
          </div>
        </div>

        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          {/* Period Selector */}
          <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg">
            <Calendar className="w-4 h-4 text-gray-600" />
            <input
              type="month"
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="text-sm text-gray-700 bg-transparent border-none focus:outline-none cursor-pointer"
            />
          </div>

          {/* Outlet Selector */}
          <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg">
            <Building2 className="w-4 h-4 text-gray-600" />
            <select
              value={outlet}
              onChange={(e) => setOutlet(e.target.value)}
              className="text-sm text-gray-700 bg-transparent border-none focus:outline-none cursor-pointer"
            >
              <option value="All Outlets">All Outlets</option>
              <option value="Main Kitchen">Main Kitchen</option>
              <option value="City Center">City Center</option>
              <option value="Airport Branch">Airport Branch</option>
            </select>
          </div>

          {/* Export CTA */}
          <button className="flex items-center gap-2 px-4 py-2 bg-[#F59E0B] text-dd-navy rounded-lg hover:bg-[#D97706] transition-colors whitespace-nowrap">
            <Download className="w-4 h-4" />
            <span className="text-sm font-medium">Export</span>
          </button>

          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Star className="w-5 h-5 text-gray-700" />
          </button>
        </div>
      </div>

      {/* KPI Strip - Row 1 */}
      <div className="grid grid-cols-2 sm:grid-cols-3 2xl:grid-cols-6 gap-4 px-4 sm:px-6 py-4 border-b border-gray-200 bg-white">
        {kpis.map((kpi) => (
          <div
            key={kpi.id}
            className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md hover:border-[#F59E0B] transition-all"
          >
            <div className="flex items-start justify-between mb-2">
              <kpi.icon className={`w-5 h-5 ${kpi.color}`} />
              {getTrendIcon(kpi.trend)}
            </div>
            <div className={`text-xl font-bold mb-1 ${kpi.color}`}>{kpi.value}</div>
            <div className="text-xs text-gray-600 leading-tight mb-1">{kpi.label}</div>
            {kpi.subtext && <div className="text-xs text-gray-500">{kpi.subtext}</div>}
          </div>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          {/* Navigation Cards - Row 2 */}
          <div className="grid grid-cols-2 gap-6 mb-6">
            {navigationCards.map((card) => (
              <button
                key={card.id}
                onClick={() => onNavigate?.(card.screen)}
                className="bg-white border border-gray-200 rounded-xl p-6 hover:border-[#F59E0B] hover:shadow-lg transition-all text-left group"
              >
                {/* Card Header */}
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`w-12 h-12 rounded-lg bg-gradient-to-br ${card.gradient} flex items-center justify-center`}
                  >
                    <card.icon className="w-6 h-6 text-white" />
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-[#F59E0B] transition-colors" />
                </div>

                {/* Card Title */}
                <h3 className="text-base font-bold text-black mb-2">{card.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{card.description}</p>

                {/* Card Stats */}
                {card.stats && (
                  <div className="grid grid-cols-3 gap-3 pt-4 border-t border-gray-200">
                    {card.stats.map((stat, idx) => (
                      <div key={idx}>
                        <div className="text-xs text-gray-500 mb-1">{stat.label}</div>
                        <div className="text-sm font-bold text-gray-900">{stat.value}</div>
                      </div>
                    ))}
                  </div>
                )}
              </button>
            ))}
          </div>

          {/* Quick Insights Section */}
          <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6">
            <h2 className="text-sm font-bold text-black mb-4">Quick Insights • {period}</h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {/* Revenue Trend */}
              <div>
                <h3 className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-3">
                  Revenue Trend
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between py-2 border-b border-gray-200">
                    <span className="text-sm text-gray-600">Total Revenue</span>
                    <span className="text-sm font-bold text-blue-600">₹45.68L</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-gray-200">
                    <span className="text-sm text-gray-600">vs Previous Month</span>
                    <span className="text-sm font-bold text-green-600 flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" />
                      +12.5%
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-sm text-gray-600">vs Same Month Last Year</span>
                    <span className="text-sm font-bold text-green-600 flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" />
                      +18.3%
                    </span>
                  </div>
                </div>
              </div>

              {/* Profitability */}
              <div>
                <h3 className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-3">
                  Profitability
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between py-2 border-b border-gray-200">
                    <span className="text-sm text-gray-600">Gross Profit %</span>
                    <span className="text-sm font-bold text-green-600">62.3%</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-gray-200">
                    <span className="text-sm text-gray-600">Food Cost %</span>
                    <span className="text-sm font-bold text-orange-600">35.2%</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-sm text-gray-600">Wastage %</span>
                    <span className="text-sm font-bold text-red-600">2.7%</span>
                  </div>
                </div>
              </div>

              {/* Alerts & Actions */}
              <div>
                <h3 className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-3">
                  Alerts & Actions
                </h3>
                <div className="space-y-2">
                  <div className="px-3 py-2 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 text-yellow-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-medium text-yellow-900">
                          Airport Branch GP below target
                        </div>
                        <div className="text-xs text-yellow-700 mt-0.5">58.2% vs 60% target</div>
                      </div>
                    </div>
                  </div>
                  <div className="px-3 py-2 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-medium text-red-900">High wastage detected</div>
                        <div className="text-xs text-red-700 mt-0.5">
                          ₹45K wasted due to expiry
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="px-3 py-2 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-start gap-2">
                      <Award className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-medium text-blue-900">Best category: Main Course</div>
                        <div className="text-xs text-blue-700 mt-0.5">39.8% revenue share</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Info */}
          <div className="mt-6 text-xs text-gray-500 text-center">
            <p>
              Operational Finance Dashboard • Period: {period} • {outlet}
            </p>
            <p className="mt-1">
              Data sources: BillPro (Sales) • StockIQ (COGS & Wastage) • LedgerOne (Expenses)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
