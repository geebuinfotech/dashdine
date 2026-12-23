import type { ComponentType } from 'react';
import {
  BarChart3,
  Beaker,
  BookOpen,
  Building2,
  ChefHat,
  Cloud,
  Globe,
  Heart,
  Landmark,
  Link2,
  Menu as MenuIcon,
  MessageSquare,
  Package,
  Receipt,
  ShoppingCart,
  Smartphone,
  Store,
  Target,
  Users
} from 'lucide-react';

// Module interface for type safety
export interface Module {
  id: string;
  name: string;
  subBrand: string;
  description: string;
  icon: ComponentType<{ className?: string }>;
  iconColor: string; // Module-specific color for icons/badges
  category: 'core' | 'addon';
}

export const modules: Module[] = [
  // Core Modules
  {
    id: 'pos',
    name: 'POS System',
    subBrand: 'ServePOS',
    description: 'Fast, modern point-of-sale terminal',
    icon: Store,
    iconColor: 'bg-[#F59E0B]', // Saffron - speed + money
    category: 'core'
  },
  {
    id: 'kitchen',
    name: 'Kitchen Display',
    subBrand: 'KitchView',
    description: 'Smart KDS for real-time kitchen flow',
    icon: ChefHat,
    iconColor: 'bg-[#FB7185]', // Pink - hot/urgency
    category: 'core'
  },
  {
    id: 'inventory',
    name: 'Inventory',
    subBrand: 'StockIQ',
    description: 'Real-time inventory, expiry, GRNs, recipes',
    icon: Package,
    iconColor: 'bg-[#14B8A6]', // Teal - fresh/inventory
    category: 'core'
  },
  {
    id: 'menu',
    name: 'Menu Manager',
    subBrand: 'MenuCraft',
    description: 'Menu planning, pricing, combos, variants',
    icon: MenuIcon,
    iconColor: 'bg-[#84CC16]', // Lime - creativity
    category: 'core'
  },
  {
    id: 'online',
    name: 'DashDine',
    subBrand: 'DashDine',
    description: 'Customer ordering & loyalty mobile app',
    icon: Smartphone,
    iconColor: 'bg-[#3B82F6]', // Blue
    category: 'addon'
  },
  {
    id: 'purchasing',
    name: 'Purchasing',
    subBrand: 'VendorLoop',
    description: 'Vendor management, LPOs, order tracking',
    icon: ShoppingCart,
    iconColor: 'bg-[#6366F1]', // Indigo - workflows
    category: 'core'
  },
  {
    id: 'billing',
    name: 'Billing & Invoicing',
    subBrand: 'BillPro',
    description: 'Invoice, split bills, credit notes',
    icon: Receipt,
    iconColor: 'bg-[#3B82F6]', // Blue - clarity
    category: 'core'
  },
  {
    id: 'hr',
    name: 'HR & Payroll',
    subBrand: 'StaffSuite',
    description: 'Attendance, shifts, payrolls, tips mgmt',
    icon: Users,
    iconColor: 'bg-[#A78BFA]', // Purple - people ops
    category: 'core'
  },
  {
    id: 'crm',
    name: 'CRM + Loyalty',
    subBrand: 'DineConnect',
    description: 'CRM, feedback, loyalty points, offers',
    icon: Heart,
    iconColor: 'bg-[#F43F5E]', // Rose - engagement
    category: 'core'
  },
  {
    id: 'analytics',
    name: 'Analytics & BI',
    subBrand: 'InsightX',
    description: 'Sales trends, food cost %, staff reports',
    icon: BarChart3,
    iconColor: 'bg-[#06B6D4]', // Cyan - analytics
    category: 'core'
  },
  {
    id: 'accounting',
    name: 'Accounting',
    subBrand: 'LedgerOne',
    description: 'Basic accounting, journal vouchers',
    icon: BookOpen,
    iconColor: 'bg-[#78716C]', // Stone - neutrality
    category: 'core'
  },
  {
    id: 'multibranch',
    name: 'Multi-Branch Ops',
    subBrand: 'CommandHub',
    description: 'Franchise/branch-level overview & control',
    icon: Building2,
    iconColor: 'bg-[#F97316]', // Orange - control
    category: 'core'
  },
  {
    id: 'production',
    name: 'Kitchen Production',
    subBrand: 'PrepLab',
    description: 'Recipe costing, production batches',
    icon: Beaker,
    iconColor: 'bg-[#10B981]', // Emerald - production
    category: 'core'
  },
  {
    id: 'assets',
    name: 'Asset Management',
    subBrand: 'CapexOne',
    description: 'Asset tracking, depreciation, lifecycle',
    icon: Landmark,
    iconColor: 'bg-[#8B5CF6]', // Violet - capital assets
    category: 'core'
  },
  {
    id: 'budgeting',
    name: 'Budgeting & Forecasting',
    subBrand: 'PlanForge',
    description: 'Budget planning, forecasting, variance analysis',
    icon: Target,
    iconColor: 'bg-[#0EA5E9]', // Sky blue - planning & vision
    category: 'core'
  },
  {
    id: 'feedback',
    name: 'Feedback & Surveys',
    subBrand: 'Pulse',
    description: 'In-dining + post-bill surveys, NPS, service recovery',
    icon: MessageSquare,
    iconColor: 'bg-[#FB7185]', // Pink - engagement
    category: 'addon'
  },
  // Add-on Modules
  {
    id: 'cloudkitchen',
    name: 'Cloud Kitchen Mode',
    subBrand: 'CloudServe',
    description: 'Multi-brand shared kitchen & delivery ops',
    icon: Cloud,
    iconColor: 'bg-[#14B8A6]', // Teal
    category: 'addon'
  },
  {
    id: 'aggregator',
    name: 'Delivery Aggregator',
    subBrand: 'OrderBridge',
    description: 'Integrates with Talabat, Zomato, etc.',
    icon: Link2,
    iconColor: 'bg-[#F59E0B]', // Saffron
    category: 'addon'
  },
  {
    id: 'waiter',
    name: 'Mobile Waiter App',
    subBrand: 'WaiterGo',
    description: 'Tablets for wait staff, order-to-kitchen',
    icon: Smartphone,
    iconColor: 'bg-[#10B981]', // Mint/Green - waiter service
    category: 'addon'
  },
  {
    id: 'qr-ordering',
    name: 'QR Ordering',
    subBrand: 'ScanDine',
    description: 'QR code-based table ordering platform',
    icon: Globe,
    iconColor: 'bg-[#8B5CF6]', // Purple
    category: 'addon'
  }
];
