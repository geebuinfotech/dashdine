import { useState } from 'react';
import {
  LayoutDashboard,
  BookOpen,
  FileText,
  Building2,
  Receipt,
  CreditCard,
  Upload,
  BarChart3,
  Lock,
  Download,
  ChevronDown,
  ChevronRight,
  ArrowLeft,
  TrendingUp
} from 'lucide-react';

// Import screens
import LedgerDashboard from './dashboard/Dashboard';
import LedgerOneDashboard from './dashboard/LedgerOneDashboard';
import JournalVoucherList from './vouchers/JournalVoucherListEnhanced';
import JournalVoucherForm from './vouchers/JournalVoucherFormEnhanced';
import JVTemplates from './vouchers/JVTemplates';
import RecurringJV from './vouchers/RecurringJV';
import ReceiptVoucherList from './vouchers/ReceiptVoucherList';
import ReceiptVoucherForm from './vouchers/ReceiptVoucherForm';
import PaymentVoucherList from './vouchers/PaymentVoucherList';
import PaymentVoucherForm from './vouchers/PaymentVoucherForm';
import ContraVoucherList from './vouchers/ContraVoucherList';
import ContraVoucherForm from './vouchers/ContraVoucherFormEnhanced';
import BankReconciliation from './banking/BankReconciliation';
import ChequeDesigner from './banking/ChequeDesigner';
import ChequeDashboard from './banking/ChequeDashboard';
import ChequeRegister from './banking/ChequeRegister';
import ChequePrintQueue from './banking/ChequePrintQueue';
import ChequeBooks from './banking/ChequeBooks';
import ReceivedPDC from './banking/ReceivedPDC';
import AutoPostingQueue from './posting/AutoPostingQueue';
import FailedPostings from './posting/FailedPostings';
import MappingRules from './posting/MappingRules';
import MastersHome from './masters/MastersHome';
import ChartOfAccounts from './masters/ChartOfAccounts';
import SubLedgerMapping from './masters/SubLedgerMapping';
import Ledgers from './masters/Ledgers';
import BankCashAccounts from './masters/BankCashAccounts';
import BankAccountsList from './masters/BankAccountsList';
import BankAccountForm from './masters/BankAccountForm';
import CostCentersOutlets from './masters/CostCentersOutlets';
import TaxSetup from './tax/TaxSetup';
import TrialBalance from './reports/TrialBalance';
import ProfitAndLoss from './reports/ProfitAndLoss';
import PLMapping from './reports/PLMapping';
import BalanceSheet from './reports/BalanceSheet';
import GeneralLedger from './reports/GeneralLedger';
import CashFlow from './reports/CashFlow';
import DayBook from './reports/DayBook';
import RegistersHub from './reports/RegistersHub';
import ARAPHub from './reports/ARAPHub';
import CustomerAging from './reports/CustomerAging';
import CustomerStatement from './reports/CustomerStatement';
import OutstandingInvoices from './reports/OutstandingInvoices';
import VendorAging from './reports/VendorAging';
import VATSummary from './tax/VATSummary';
import VATRegister from './tax/VATRegister';
import VATReturnPrepPack from './tax/VATReturnPrepPack';
import OperationalFinanceHome from './operational-finance/OperationalFinanceHome';
import OutletPL from './operational-finance/OutletPL';
import CategoryRevenue from './operational-finance/CategoryRevenue';
import FoodCostSummary from './operational-finance/FoodCostSummary';
import WastageReport from './operational-finance/WastageReport';
import BudgetingHome from './budgeting/BudgetingHome';
import ExpenseCategoryMaster from './budgeting/ExpenseCategoryMaster';
import BudgetPlanner from './budgeting/BudgetPlanner';
import VarianceDashboard from './budgeting/VarianceDashboard';
import { AppSidebar } from '@/components/layout/AppSidebar';

interface LedgerOneProps {
  onBack: () => void;
}

interface MenuItem {
  id: string;
  label: string;
  icon?: any;
  screen?: string;
  children?: MenuItem[];
}

export default function LedgerOne({ onBack }: LedgerOneProps) {
  const [activeScreen, setActiveScreen] = useState('dashboard');
  const [expandedMenus, setExpandedMenus] = useState<string[]>(['vouchers', 'banking', 'operational-financing', 'reports']);

  const menuStructure: MenuItem[] = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
      screen: 'dashboard'
    },
    {
      id: 'masters',
      label: 'Masters',
      icon: BookOpen,
      children: [
        { id: 'coa', label: 'Chart of Accounts', screen: 'coa' },
        { id: 'ledgers', label: 'Ledgers (Customers / Vendors / Staff)', screen: 'ledgers' },
        { id: 'bank-accounts', label: 'Bank & Cash Accounts', screen: 'bank-accounts' },
        { id: 'cost-centers', label: 'Cost Centers / Outlets', screen: 'cost-centers' },
        { id: 'tax-codes', label: 'Tax Codes / VAT Setup', screen: 'tax-codes' },
        { id: 'opening-balances', label: 'Opening Balances', screen: 'opening-balances' }
      ]
    },
    {
      id: 'vouchers',
      label: 'Vouchers',
      icon: FileText,
      children: [
        { id: 'jv', label: 'Journal Voucher (JV)', screen: 'jv' },
        { id: 'receipt', label: 'Receipt Voucher', screen: 'receipt' },
        { id: 'payment', label: 'Payment Voucher', screen: 'payment' },
        { id: 'contra', label: 'Contra Voucher', screen: 'contra' }
      ]
    },
    {
      id: 'banking',
      label: 'Banking',
      icon: Building2,
      children: [
        { id: 'brs', label: 'Bank Reconciliation (BRS)', screen: 'brs' },
        {
          id: 'cheques',
          label: 'Cheques',
          children: [
            { id: 'cheque-books', label: 'Cheque Books', screen: 'cheque-books' },
            { id: 'issued-cheques', label: 'Issued Cheques', screen: 'issued-cheques' },
            { id: 'received-pdc', label: 'Received / PDC', screen: 'received-pdc' },
            { id: 'cheque-designer', label: 'Cheque Designer & Print', screen: 'cheque-designer' }
          ]
        }
      ]
    },
    {
      id: 'posting',
      label: 'Posting Console',
      icon: Upload,
      children: [
        { id: 'auto-posting', label: 'Auto-Posting Queue (BillPro/POS)', screen: 'auto-posting' },
        { id: 'failed-postings', label: 'Failed Postings', screen: 'failed-postings' },
        { id: 'mapping', label: 'Mapping & Rules', screen: 'mapping' }
      ]
    },
    {
      id: 'operational-financing',
      label: 'Operational Financing',
      icon: CreditCard,
      children: [
        { id: 'outlet-pl', label: 'Outlet P&L', screen: 'outlet-pl' },
        { id: 'category-revenue', label: 'Category Revenue', screen: 'category-revenue' },
        { id: 'food-cost', label: 'Food Cost Summary', screen: 'food-cost' },
        { id: 'wastage-report', label: 'Wastage Report', screen: 'wastage-report' },
        { id: 'budgeting', label: 'Budgeting', screen: 'budgeting' }
      ]
    },
    {
      id: 'reports',
      label: 'Reports',
      icon: BarChart3,
      children: [
        { id: 'trial-balance', label: 'Trial Balance', screen: 'trial-balance' },
        { id: 'pl', label: 'P&L', screen: 'pl' },
        { id: 'balance-sheet', label: 'Balance Sheet', screen: 'balance-sheet' },
        { id: 'cash-flow', label: 'Cash Flow', screen: 'cash-flow' },
        { id: 'general-ledger', label: 'General Ledger', screen: 'general-ledger' },
        { id: 'day-book', label: 'Day Book / Registers', screen: 'day-book' },
        { id: 'arap', label: 'AR / AP Reports', screen: 'arap-hub' },
        { id: 'vat-reports', label: 'VAT Reports', screen: 'vat-reports' },
        { id: 'operational-finance', label: 'Operational Finance', screen: 'operational-finance' }
      ]
    },
    {
      id: 'controls',
      label: 'Controls',
      icon: Lock,
      children: [
        { id: 'approvals', label: 'Approvals', screen: 'approvals' },
        { id: 'audit-log', label: 'Audit Log', screen: 'audit-log' },
        { id: 'period-close', label: 'Period Close', screen: 'period-close' },
        { id: 'numbering', label: 'Numbering Series', screen: 'numbering' }
      ]
    },
    {
      id: 'exports',
      label: 'Exports',
      icon: Download,
      children: [
        { id: 'finance-pack', label: 'Finance Pack', screen: 'finance-pack' },
        { id: 'journals-export', label: 'Journals Export', screen: 'journals-export' }
      ]
    }
  ];

  const toggleMenu = (menuId: string) => {
    setExpandedMenus(prev =>
      prev.includes(menuId)
        ? prev.filter(id => id !== menuId)
        : [...prev, menuId]
    );
  };

  const renderMenuItem = (item: MenuItem, level: number = 0) => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedMenus.includes(item.id);
    const Icon = item.icon;

    if (hasChildren) {
      return (
        <div key={item.id}>
          <button
            onClick={() => toggleMenu(item.id)}
            className="w-full flex items-center justify-between px-4 py-2.5 text-sm text-gray-700 hover:text-black hover:bg-gray-50 transition-colors rounded-lg"
            style={{ paddingLeft: `${16 + level * 16}px` }}
          >
            <div className="flex items-center gap-3">
              {Icon && <Icon className="w-4 h-4" />}
              <span>{item.label}</span>
            </div>
            {isExpanded ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronRight className="w-4 h-4" />
            )}
          </button>

          {isExpanded && (
            <div className="ml-2">
              {item.children?.map(child => renderMenuItem(child, level + 1))}
            </div>
          )}
        </div>
      );
    }

    return (
      <button
        key={item.id}
        onClick={() => item.screen && setActiveScreen(item.screen)}
        className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm rounded-lg transition-colors ${
          activeScreen === item.screen
            ? 'bg-[#F59E0B] text-dd-navy font-medium'
            : 'text-gray-700 hover:text-black hover:bg-gray-50'
        }`}
        style={{ paddingLeft: `${16 + level * 16}px` }}
      >
        {Icon && <Icon className="w-4 h-4" />}
        <span>{item.label}</span>
      </button>
    );
  };

  const renderScreen = () => {
    switch (activeScreen) {
      case 'dashboard':
        return <LedgerOneDashboard />;
      case 'coa':
        return <ChartOfAccounts onNavigate={setActiveScreen} />;
      case 'ledgers':
        return <Ledgers onNavigate={setActiveScreen} />;
      case 'bank-accounts':
        return <BankAccountsList onNavigate={setActiveScreen} />;
      case 'bank-account-create':
        return <BankAccountForm onBack={() => setActiveScreen('bank-accounts')} />;
      case 'cost-centers':
        return <CostCentersOutlets onNavigate={setActiveScreen} />;
      case 'tax-codes':
        return <TaxSetup onNavigate={setActiveScreen} />;
      case 'jv':
        return <JournalVoucherList onNavigate={setActiveScreen} />;
      case 'jv-create':
        return <JournalVoucherForm onBack={() => setActiveScreen('jv')} />;
      case 'jv-templates':
        return <JVTemplates onBack={() => setActiveScreen('jv')} />;
      case 'recurring-jv':
        return <RecurringJV onBack={() => setActiveScreen('jv')} />;
      case 'receipt':
        return <ReceiptVoucherList onNavigate={setActiveScreen} />;
      case 'receipt-create':
        return <ReceiptVoucherForm onBack={() => setActiveScreen('receipt')} />;
      case 'payment':
        return <PaymentVoucherList onNavigate={setActiveScreen} />;
      case 'payment-create':
        return <PaymentVoucherForm onBack={() => setActiveScreen('payment')} />;
      case 'contra':
        return <ContraVoucherList onNavigate={setActiveScreen} />;
      case 'contra-create':
        return <ContraVoucherForm onBack={() => setActiveScreen('contra')} />;
      case 'brs':
        return <BankReconciliation />;
      case 'cheque-dashboard':
        return <ChequeDashboard onNavigate={setActiveScreen} />;
      case 'cheque-register':
        return <ChequeRegister onNavigate={setActiveScreen} />;
      case 'issued-cheques':
        return <ChequeRegister onNavigate={setActiveScreen} />;
      case 'received-pdc':
        return <ReceivedPDC />;
      case 'cheque-designer':
        return <ChequeDesigner onNavigate={setActiveScreen} />;
      case 'cheque-books':
        return <ChequeBooks />;
      case 'auto-posting':
        return <AutoPostingQueue />;
      case 'failed-postings':
        return <FailedPostings />;
      case 'mapping':
        return <MappingRules />;
      case 'trial-balance':
        return <TrialBalance />;
      case 'pl':
        return <ProfitAndLoss onNavigate={setActiveScreen} />;
      case 'pl-mapping':
        return <PLMapping onBack={() => setActiveScreen('pl')} />;
      case 'balance-sheet':
        return <BalanceSheet onNavigate={setActiveScreen} />;
      case 'general-ledger':
        return <GeneralLedger onNavigate={setActiveScreen} />;
      case 'cash-flow':
        return <CashFlow onNavigate={setActiveScreen} />;
      case 'day-book':
        return <DayBook onNavigate={setActiveScreen} />;
      case 'registers-hub':
        return <RegistersHub onNavigate={setActiveScreen} />;
      case 'arap-hub':
        return <ARAPHub onNavigate={setActiveScreen} />;
      case 'customer-aging':
        return <CustomerAging onNavigate={setActiveScreen} />;
      case 'customer-statement':
        return <CustomerStatement onNavigate={setActiveScreen} />;
      case 'outstanding-invoices':
        return <OutstandingInvoices onNavigate={setActiveScreen} />;
      case 'vendor-aging':
        return <VendorAging onNavigate={setActiveScreen} />;
      case 'vat-reports':
        return <VATSummary onNavigate={setActiveScreen} />;
      case 'vat-summary':
        return <VATSummary onNavigate={setActiveScreen} />;
      case 'vat-register':
        return <VATRegister onNavigate={setActiveScreen} />;
      case 'vat-return-pack':
        return <VATReturnPrepPack onNavigate={setActiveScreen} />;
      case 'operational-finance':
        return <OperationalFinanceHome onNavigate={setActiveScreen} />;
      case 'outlet-pl':
        return <OutletPL onNavigate={setActiveScreen} />;
      case 'category-revenue':
        return <CategoryRevenue onNavigate={setActiveScreen} />;
      case 'food-cost':
        return <FoodCostSummary onNavigate={setActiveScreen} />;
      case 'wastage-report':
        return <WastageReport onNavigate={setActiveScreen} />;
      case 'budgeting':
        return <BudgetingHome onNavigate={setActiveScreen} />;
      case 'expense-category-master':
        return <ExpenseCategoryMaster onNavigate={setActiveScreen} />;
      case 'expense-categories':
        return <ExpenseCategoryMaster onNavigate={setActiveScreen} />;
      case 'budget-planner':
        return <BudgetPlanner onNavigate={setActiveScreen} />;
      case 'variance-dashboard':
        return <VarianceDashboard onNavigate={setActiveScreen} />;
      default:
        return (
          <div className="h-full flex items-center justify-center bg-gray-50">
            <div className="text-center">
              <div className="text-sm font-medium text-gray-700 mb-2">Screen: {activeScreen}</div>
              <div className="text-sm text-gray-500">Coming soon...</div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="h-full flex flex-col lg:flex-row bg-white">
      {/* Left Menu */}
      <AppSidebar title="LedgerOne" activeKey={activeScreen} className="lg:w-72">
        {/* Header */}
        <div className="min-h-18 border-b border-gray-200 px-4 py-4 flex items-center justify-between gap-x-4 gap-y-2 py-2 flex-shrink-0">
          <div className="min-w-0">
            <h1 className="text-lg font-bold text-black">LedgerOne</h1>
            <p className="text-xs text-gray-500 mt-0.5">Finance & Accounting</p>
          </div>
          <button
            onClick={onBack}
            className="text-gray-500 hover:text-gray-700 flex-shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        {/* Menu Items */}
        <div className="flex-1 overflow-y-auto p-3 space-y-1">
          {menuStructure.map(item => renderMenuItem(item))}
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 p-4 space-y-3">
          <div className="text-xs text-gray-500">
            FY: 2024-25 | Period: Jan 2025
          </div>
          
          {/* Back to DashDine Button */}
          <button
            onClick={onBack}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to DashDine</span>
          </button>
        </div>
      </AppSidebar>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden min-h-0 min-w-0">
        {renderScreen()}
      </div>
    </div>
  );
}