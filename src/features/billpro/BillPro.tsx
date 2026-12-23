import { useState } from 'react';
import {
  ArrowLeft,
  FileText,
  FilePlus,
  FileCheck,
  FileX,
  RotateCcw,
  DollarSign,
  Users,
  Shield,
  FileSpreadsheet,
  Settings,
  BarChart3,
  FileEdit,
  FileOutput
} from 'lucide-react';

import BillProHome from './dashboard/BillProHome';
import DocumentsList from './sales/DocumentsList';
import SalesInvoice from './sales/SalesInvoice';
import SalesReturn from './returns/SalesReturn';
import CreditNoteForm from './returns/CreditNoteForm';
import ReceiptForm from './receipts/ReceiptForm';
import QuotationForm from './sales/QuotationForm';
import SalesOrderForm from './sales/SalesOrderForm';
import ProformaForm from './sales/ProformaForm';
import CustomerForm from './customers/CustomerForm';
import PriceLists from './pricing/PriceLists';
import Quotations from './sales/Quotations';
import SalesOrders from './sales/SalesOrders';
import ProformaInvoices from './sales/ProformaInvoices';
import BulkInvoicing from './sales/BulkInvoicing';
import Returns from './returns/Returns';
import CreditNotes from './returns/CreditNotes';
import Receipts from './receipts/Receipts';
import Customers from './customers/Customers';
import CustomerStatements from './customers/CustomerStatements';
import Approvals from './controls/Approvals';
import AuditLog from './controls/AuditLog';
import Templates from './controls/Templates';
import TemplateEditor from './controls/TemplateEditor';
import PrintQueue from './controls/PrintQueue';
import Exports from './controls/Exports';
import ExportBuilder from './controls/ExportBuilder';
import ExportHistory from './controls/ExportHistory';
import { AppSidebar } from '@/components/layout/AppSidebar';

interface BillProProps {
  onBack: () => void;
}

export default function BillPro({ onBack }: BillProProps) {
  const [currentScreen, setCurrentScreen] = useState<string>('home');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const menuSections = [
    {
      title: 'Dashboard',
      items: [
        { id: 'home', label: 'Dashboard', icon: BarChart3 }
      ]
    },
    {
      title: 'Documents',
      items: [
        { id: 'invoices', label: 'Invoices', icon: FileText },
        { id: 'returns', label: 'Returns', icon: RotateCcw },
        { id: 'credit-notes', label: 'Credit Notes', icon: FileX },
        { id: 'receipts', label: 'Receipts', icon: FileCheck }
      ]
    },
    {
      title: 'Sales Pipeline',
      items: [
        { id: 'quotations', label: 'Quotations', icon: FileEdit },
        { id: 'sales-orders', label: 'Sales Orders', icon: FilePlus },
        { id: 'proforma', label: 'Pro-forma', icon: FileOutput },
        { id: 'bulk-invoicing', label: 'Bulk Invoicing', icon: FileSpreadsheet }
      ]
    },
    {
      title: 'Pricing',
      items: [
        { id: 'price-lists', label: 'Price Lists', icon: DollarSign },
        { id: 'price-rules', label: 'Price Rules', icon: Settings }
      ]
    },
    {
      title: 'Customers',
      items: [
        { id: 'customers', label: 'Customers', icon: Users },
        { id: 'statements', label: 'Statements / Aging', icon: FileSpreadsheet }
      ]
    },
    {
      title: 'Controls',
      items: [
        { id: 'approvals', label: 'Approvals', icon: Shield },
        { id: 'audit-log', label: 'Audit Log', icon: FileCheck },
        { id: 'templates', label: 'Templates & Print Queue', icon: Settings },
        { id: 'exports', label: 'Exports', icon: FileOutput }
      ]
    }
  ];

  const renderContent = () => {
    switch (currentScreen) {
      case 'home':
        return <BillProHome onNavigate={setCurrentScreen} />;
      case 'invoices':
        return <DocumentsList type="invoice" onNavigate={setCurrentScreen} />;
      case 'returns':
        return <Returns onNavigate={setCurrentScreen} />;
      case 'credit-notes':
        return <CreditNotes onNavigate={setCurrentScreen} />;
      case 'receipts':
        return <Receipts onNavigate={setCurrentScreen} />;
      case 'quotations':
        return <Quotations onNavigate={setCurrentScreen} />;
      case 'sales-orders':
        return <SalesOrders onNavigate={setCurrentScreen} />;
      case 'proforma':
        return <ProformaInvoices onNavigate={setCurrentScreen} />;
      case 'bulk-invoicing':
        return <BulkInvoicing onNavigate={setCurrentScreen} />;
      case 'price-lists':
        return <PriceLists onNavigate={setCurrentScreen} />;
      case 'customers':
        return <Customers onNavigate={setCurrentScreen} />;
      case 'statements':
        return <CustomerStatements onNavigate={setCurrentScreen} />;
      case 'approvals':
        return <Approvals onNavigate={setCurrentScreen} />;
      case 'audit-log':
        return <AuditLog onNavigate={setCurrentScreen} />;
      case 'templates':
        return <Templates onNavigate={setCurrentScreen} />;
      case 'new-template':
      case 'edit-template':
        return <TemplateEditor onBack={() => setCurrentScreen('templates')} />;
      case 'queue':
        return <PrintQueue onNavigate={setCurrentScreen} />;
      case 'exports':
        return <Exports onNavigate={setCurrentScreen} />;
      case 'export-builder':
        return <ExportBuilder onBack={() => setCurrentScreen('exports')} />;
      case 'export-history':
        return <ExportHistory onBack={() => setCurrentScreen('exports')} />;
      case 'new-invoice':
        return <SalesInvoice onBack={() => setCurrentScreen('invoices')} />;
      case 'new-return':
        return <SalesReturn onBack={() => setCurrentScreen('returns')} />;
      case 'new-credit-note':
        return <CreditNoteForm onBack={() => setCurrentScreen('credit-notes')} />;
      case 'new-receipt':
        return <ReceiptForm onBack={() => setCurrentScreen('receipts')} />;
      case 'new-quotation':
        return <QuotationForm onBack={() => setCurrentScreen('quotations')} />;
      case 'new-sales-order':
        return <SalesOrderForm onBack={() => setCurrentScreen('sales-orders')} />;
      case 'new-proforma':
        return <ProformaForm onBack={() => setCurrentScreen('proforma')} />;
      case 'new-customer':
        return <CustomerForm onBack={() => setCurrentScreen('customers')} />;
      default:
        return <BillProHome onNavigate={setCurrentScreen} />;
    }
  };

  return (
    <div className="h-dvh bg-white flex flex-col overflow-hidden">
      {/* Top Bar */}
      <div className="hidden lg:flex min-h-14 bg-white border-b border-gray-200 items-center justify-between px-4 flex-shrink-0 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2">
        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          <button
            onClick={onBack}
            className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div className="h-8 w-px bg-gray-200" />
          <div>
            <div className="text-sm font-semibold text-black">DashDine</div>
            <div className="text-xs text-[#F59E0B] -mt-0.5">BillPro</div>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="text-xs text-gray-600">
            Main Branch • {new Date().toLocaleDateString('en-US', { 
              weekday: 'short', 
              month: 'short', 
              day: 'numeric' 
            })}
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Sidebar */}
        <AppSidebar title="BillPro" activeKey={currentScreen} className={sidebarCollapsed ? 'lg:w-16 overflow-y-auto' : 'lg:w-56 overflow-y-auto'}>
          <div className="p-3">
            <button
              onClick={onBack}
              className="mb-3 flex items-center gap-2 rounded-lg px-2.5 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 lg:hidden whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to dashboard
            </button>
            {menuSections.map((section, idx) => (
              <div key={idx} className="mb-4">
                {!sidebarCollapsed && (
                  <div className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider mb-2 px-2">
                    {section.title}
                  </div>
                )}
                <div className="space-y-0.5">
                  {section.items.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setCurrentScreen(item.id)}
                      className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg transition-colors group ${
                        currentScreen === item.id
                          ? 'bg-[#F59E0B]/10 text-[#F59E0B]'
                          : 'text-gray-600 hover:bg-gray-100 hover:text-black'
                      }`}
                      title={sidebarCollapsed ? item.label : undefined}
                    >
                      <item.icon className={`w-4 h-4 flex-shrink-0 ${
                        currentScreen === item.id
                          ? 'text-[#F59E0B]'
                          : 'text-gray-500 group-hover:text-gray-700'
                      }`} />
                      {!sidebarCollapsed && (
                        <span className="text-xs font-medium truncate">{item.label}</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </AppSidebar>

        {/* Main Content Area */}
        <div className="flex-1 overflow-hidden min-h-0 min-w-0">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}