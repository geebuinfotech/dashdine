import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Store,
  User,
  Wifi,
  Circle,
  DollarSign,
  Users,
  TrendingDown,
  TrendingUp,
  Printer,
  CheckCircle2,
  AlertCircle,
  Lock,
  Search,
  Plus,
  Download,
  CreditCard,
  Banknote,
  Receipt,
  Shield,
  PlayCircle,
  XCircle,
  FileBarChart,
  ChevronRight,
  Settings,
  Sliders,
  Home,
  UserCog,
  LayoutGrid,
  LogOut,
  X,
  Calendar,
  Clock,
  UserPlus,
  Phone,
  Award,
  FileText,
  Wallet,
  Edit,
  History,
  MapPin,
  Percent,
  Trash2,
  Save,
  ArrowDownToLine,
  ArrowUpFromLine,
  Building2,
  Tag
} from 'lucide-react';
import PosMain from './orders/PosMain';
import LiveOrdersBoard from './orders/LiveOrdersBoard';
import LiveOrdersManager from './orders/LiveOrdersManager';
import ConsoleDashboard from '@/features/console/ConsoleDashboard';
import ZReportMain from './reports/ZReportMain';
import { useAuth } from '@/features/auth/AuthContext';
import { ApiError } from '@/lib/api/client';
import {
  customerApi,
  hasServerLogin,
  posApi,
  type CashMovement,
  type CashMovementType,
  type CustomerForm,
  type LedgerRow,
  type PosCustomer,
  type PosSession,
  type ReceiptMethod,
} from './lib/posApi';

interface ServePosProps {
  onBack: () => void;
}

type View = 'cards' | 'start' | 'xreport' | 'zreport' | 'customers' | 'cashdrop' | 'pos' | 'live-orders' | 'console';

interface Denomination {
  value: number;
  label: string;
  qty: number;
}

const initialDenominations: Denomination[] = [
  { value: 100, label: 'AED 100', qty: 0 },
  { value: 50, label: 'AED 50', qty: 0 },
  { value: 20, label: 'AED 20', qty: 0 },
  { value: 10, label: 'AED 10', qty: 0 },
  { value: 5, label: 'AED 5', qty: 0 },
  { value: 1, label: 'AED 1', qty: 0 },
  { value: 0.5, label: 'AED 0.50', qty: 0 },
  { value: 0.25, label: 'AED 0.25', qty: 0 }
];

// A fresh copy each time, so counts typed for one session never leak into the next.
const freshDenominations = (): Denomination[] => initialDenominations.map((d) => ({ ...d }));

const errorText = (e: unknown) => (e instanceof Error ? e.message : 'Something went wrong. Please try again.');

// Sample customers for the demo accounts, which do not use the backend.
const demoCustomers: PosCustomer[] = [
  { id: 1, name: 'Ahmed Al Maktoum', phone: '+971 50 123 4567', balance: 450.0, status: 'Active' },
  { id: 2, name: 'Sara Mohammed', phone: '+971 55 987 6543', balance: -120.5, status: 'Credit Hold' },
  { id: 3, name: 'Omar Hassan', phone: '+971 56 456 7890', balance: 0, status: 'Active' },
  { id: 4, name: 'Fatima Ali', phone: '+971 52 321 9876', balance: 280.0, status: 'VIP' },
].map((c) => ({
  customerCode: `CUST${String(c.id).padStart(4, '0')}`,
  phone2: '',
  phone3: '',
  address: '',
  addressLabel: 'Home',
  creditLimitType: 'amount',
  creditLimitAmount: '',
  creditLimitBills: '',
  discountPercentage: '',
  deliveryAddresses: [],
  ...c,
}));

const emptyCustomerForm = (): CustomerForm => ({
  customerCode: '',
  name: '',
  phone: '',
  phone2: '',
  phone3: '',
  status: 'Active',
  address: '',
  addressLabel: 'Home',
  creditLimitType: 'amount',
  creditLimitAmount: '',
  creditLimitBills: '',
  discountPercentage: '',
  openingBalance: '',
  deliveryAddresses: [],
});

/** Shape the cash drop list expects, built from a saved movement. */
const toCashDropRecord = (m: CashMovement) => {
  const when = new Date(m.createdAt);
  return {
    id: m.movementNo,
    date: when.toLocaleDateString('en-CA'), // yyyy-mm-dd in local time
    time: when.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
    type: m.type,
    amount: m.amount,
    reason: m.reason,
    reference: m.reference ?? 'N/A',
    receivedBy: m.receivedBy,
    notes: m.notes ?? '',
    performedBy: m.performedBy,
  };
};

export default function ServePos({ onBack }: ServePosProps) {
  const [currentView, setCurrentView] = useState<View>('cards');
  const [sessionActive, setSessionActive] = useState(false);
  const [startDenominations, setStartDenominations] = useState<Denomination[]>(freshDenominations);
  const [closeDenominations, setCloseDenominations] = useState<Denomination[]>(freshDenominations);

  // Saved on the backend when signed in with a real account; demo accounts stay on sample data.
  const useServer = hasServerLogin();
  const [session, setSession] = useState<PosSession | null>(null);
  const [startNotes, setStartNotes] = useState('');
  const [posBusy, setPosBusy] = useState(false);
  const [posError, setPosError] = useState<string | null>(null);
  const [searchCustomer, setSearchCustomer] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<number | null>(null);
  const [showXReport, setShowXReport] = useState(false);
  
  // Customer Management Modals
  const [showStatementModal, setShowStatementModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showAdvanceModal, setShowAdvanceModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [activeCustomer, setActiveCustomer] = useState<any>(null);
  const [paymentAmount, setPaymentAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [advanceAmount, setAdvanceAmount] = useState('');
  const [advanceMethod, setAdvanceMethod] = useState('cash');
  const [editForm, setEditForm] = useState({ name: '', phone: '', status: '' });
  const [selectedBills, setSelectedBills] = useState<string[]>([]);
  const [showAddCustomerModal, setShowAddCustomerModal] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingCustomerId, setEditingCustomerId] = useState<number | null>(null);
  const [newCustomerForm, setNewCustomerForm] = useState({ 
    customerCode: '',
    name: '', 
    phone: '', 
    phone2: '',
    phone3: '',
    status: 'Active',
    address: '',
    addressLabel: 'Home',
    creditLimitType: 'amount', // 'amount' or 'bills'
    creditLimitAmount: '',
    creditLimitBills: '',
    discountPercentage: '',
    openingBalance: '',
    deliveryAddresses: [] as Array<{id: string, label: string, address: string, isDefault: boolean}>
  });
  const [newDeliveryAddress, setNewDeliveryAddress] = useState({ label: '', address: '' });

  // Cash Drop/Out States
  const [showCashDropModal, setShowCashDropModal] = useState(false);
  const [cashDropForm, setCashDropForm] = useState({
    type: 'drop', // 'drop' | 'cashout' | 'cardout'
    amount: '',
    reason: '',
    reference: '',
    receivedBy: '',
    notes: ''
  });
  const [cashDropRecords, setCashDropRecords] = useState<Array<{
    id: string;
    date: string;
    time: string;
    type: 'drop' | 'cashout' | 'cardout';
    amount: number;
    reason: string;
    reference: string;
    receivedBy: string;
    notes: string;
    performedBy: string;
  }>>(useServer ? [] : [
    {
      id: 'CD001',
      date: '2025-12-27',
      time: '14:30',
      type: 'drop',
      amount: 5000.00,
      reason: 'Safe Deposit',
      reference: 'SD-2025-001',
      receivedBy: 'Manager Sarah',
      notes: 'Large notes removed from drawer',
      performedBy: 'John Cashier'
    },
    {
      id: 'CO001',
      date: '2025-12-27',
      time: '11:15',
      type: 'cashout',
      amount: 150.50,
      reason: 'Supplier Payment',
      reference: 'SUP-INV-445',
      receivedBy: 'ABC Supplies',
      notes: 'Urgent delivery payment',
      performedBy: 'John Cashier'
    }
  ]);

  // Auto-generate customer code
  const generateCustomerCode = () => {
    const nextId = Math.max(...customers.map(c => c.id), 0) + 1;
    const paddedId = nextId.toString().padStart(4, '0');
    return `CUST${paddedId}`;
  };

  const calculateTotal = (denominations: Denomination[]) => {
    return denominations.reduce((sum, d) => sum + (d.value * d.qty), 0).toFixed(2);
  };

  const updateDenomination = (index: number, qty: number, isClose = false) => {
    const setList = isClose ? setCloseDenominations : setStartDenominations;
    setList((list) => list.map((d, i) => (i === index ? { ...d, qty: Math.max(0, qty) } : d)));
  };

  /** Pull the open session from the server, so the screen matches what is saved. */
  const syncSession = async () => {
    const current = await posApi.currentSession();
    setSession(current);
    setSessionActive(current !== null);
    return current;
  };

  const startSession = async () => {
    if (!useServer) {
      setSessionActive(true);
      setCurrentView('live-orders');
      return;
    }
    setPosBusy(true);
    setPosError(null);
    try {
      setSession(await posApi.openSession(startDenominations, startNotes));
      setSessionActive(true);
      setStartDenominations(freshDenominations());
      setStartNotes('');
      setCurrentView('live-orders');
    } catch (e) {
      setPosError(errorText(e));
      // Someone else already opened it: show the real state instead of a stale screen.
      if (e instanceof ApiError && e.status === 409) await syncSession().catch(() => {});
    } finally {
      setPosBusy(false);
    }
  };

  const closeSession = async () => {
    if (useServer) {
      if (!session) return;
      setPosBusy(true);
      setPosError(null);
      try {
        await posApi.closeSession(session.id, closeDenominations, '');
      } catch (e) {
        setPosError(errorText(e));
        if (e instanceof ApiError && e.status === 409) await syncSession().catch(() => {});
        setPosBusy(false);
        return;
      }
      setSession(null);
      setPosBusy(false);
    }
    setSessionActive(false);
    setCurrentView('cards');
    setCloseDenominations(freshDenominations());
  };

  const closeCustomerForm = () => {
    setShowAddCustomerModal(false);
    setIsEditMode(false);
    setEditingCustomerId(null);
    setNewCustomerForm(emptyCustomerForm());
    setNewDeliveryAddress({ label: '', address: '' });
  };

  const saveCustomer = async () => {
    const form = newCustomerForm;
    if (!(form.name && form.phone)) {
      alert('Please fill all required fields (Name and Phone)');
      return;
    }
    const discount = parseFloat(form.discountPercentage);
    if (form.discountPercentage !== '' && !(discount >= 0 && discount <= 100)) {
      alert('Discount must be between 0 and 100.');
      return;
    }
    const limit = parseFloat(form.creditLimitType === 'amount' ? form.creditLimitAmount : form.creditLimitBills);
    if (limit < 0) {
      alert('The credit limit cannot be negative.');
      return;
    }

    const editing = isEditMode && editingCustomerId !== null;
    if (useServer) {
      setPosBusy(true);
      try {
        const saved = editing ? await customerApi.update(editingCustomerId, form) : await customerApi.create(form);
        setCustomers((list) => (editing ? list.map((c) => (c.id === saved.id ? saved : c)) : [...list, saved]));
        alert(`Customer "${saved.name}" (${saved.customerCode}) ${editing ? 'updated' : 'added'} successfully!`);
      } catch (e) {
        alert(errorText(e)); // the form stays open so nothing typed is lost
        return;
      } finally {
        setPosBusy(false);
      }
    } else if (editing) {
      setCustomers((list) =>
        list.map((c) =>
          c.id === editingCustomerId
            ? {
                ...c,
                ...form,
                customerCode: form.customerCode || c.customerCode,
                balance: parseFloat(form.openingBalance || c.balance.toString() || '0'),
              }
            : c,
        ),
      );
      alert(`Customer "${form.name}" (${form.customerCode}) updated successfully!`);
    } else {
      const newId = Math.max(...customers.map((c) => c.id), 0) + 1;
      const finalCustomerCode = form.customerCode || generateCustomerCode();
      setCustomers((list) => [
        ...list,
        { ...form, id: newId, customerCode: finalCustomerCode, balance: parseFloat(form.openingBalance || '0') },
      ]);
      alert(`Customer "${form.name}" (${finalCustomerCode}) added successfully with ${form.deliveryAddresses.length} delivery address(es)!`);
    }
    closeCustomerForm();
  };

  /** The customer's list row and the open window both show the new balance. */
  const applyUpdatedCustomer = (updated: PosCustomer) => {
    setCustomers((list) => list.map((c) => (c.id === updated.id ? updated : c)));
    setActiveCustomer(updated);
    customerApi.recentTransactions().then(setRecentTxns).catch(() => {});
  };

  const submitPayment = async () => {
    const billsTotal = (mockOutstandingBills[activeCustomer.id] || [])
      .filter((bill) => selectedBills.includes(bill.id))
      .reduce((sum, bill) => sum + bill.dueAmount, 0);
    const amount = parseFloat(paymentAmount || '') || billsTotal;
    if (!(amount > 0)) {
      alert('Please select bills or enter a valid amount');
      return;
    }

    if (useServer) {
      setPosBusy(true);
      try {
        applyUpdatedCustomer(await customerApi.receivePayment(activeCustomer.id, amount, paymentMethod as ReceiptMethod));
      } catch (e) {
        alert(errorText(e)); // e.g. no open session; the window stays open
        return;
      } finally {
        setPosBusy(false);
      }
      alert(`Payment of AED ${amount.toFixed(2)} received via ${paymentMethod}!`);
    } else {
      const billsSettled =
        selectedBills.length > 0
          ? `\nBills settled: ${selectedBills
              .map((id) => mockOutstandingBills[activeCustomer.id].find((b) => b.id === id)?.invoiceNo)
              .join(', ')}`
          : '';
      alert(`Payment of AED ${amount} received via ${paymentMethod}!${billsSettled}`);
    }
    setShowPaymentModal(false);
    setPaymentAmount('');
    setSelectedBills([]);
  };

  const submitAdvance = async () => {
    const amount = parseFloat(advanceAmount);
    if (!(amount > 0)) {
      alert('Please enter a valid amount');
      return;
    }

    if (useServer) {
      setPosBusy(true);
      try {
        applyUpdatedCustomer(await customerApi.giveAdvance(activeCustomer.id, amount, advanceMethod as ReceiptMethod));
      } catch (e) {
        alert(errorText(e));
        return;
      } finally {
        setPosBusy(false);
      }
      alert(`Advance of AED ${amount.toFixed(2)} received via ${advanceMethod}!`);
    } else {
      alert(`Advance of AED ${advanceAmount} given via ${advanceMethod}!`);
    }
    setShowAdvanceModal(false);
    setAdvanceAmount('');
  };

  const recordCashMovement = async () => {
    const amount = parseFloat(cashDropForm.amount);
    if (!cashDropForm.amount || !cashDropForm.reason || !cashDropForm.receivedBy) {
      alert('Please fill all required fields');
      return;
    }
    if (!(amount > 0)) {
      alert('Enter an amount greater than zero.');
      return;
    }

    let record: ReturnType<typeof toCashDropRecord>;
    if (useServer) {
      setPosBusy(true);
      try {
        record = toCashDropRecord(
          await posApi.recordCashMovement({
            type: cashDropForm.type as CashMovementType,
            amount,
            reason: cashDropForm.reason,
            reference: cashDropForm.reference,
            receivedBy: cashDropForm.receivedBy,
            notes: cashDropForm.notes,
          }),
        );
      } catch (e) {
        alert(errorText(e)); // the form stays open so nothing typed is lost
        return;
      } finally {
        setPosBusy(false);
      }
    } else {
      record = {
        id: `${cashDropForm.type.toUpperCase().slice(0, 2)}${(cashDropRecords.length + 1).toString().padStart(3, '0')}`,
        date: new Date().toLocaleDateString('en-CA'),
        time: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
        type: cashDropForm.type as CashMovementType,
        amount,
        reason: cashDropForm.reason,
        reference: cashDropForm.reference || 'N/A',
        receivedBy: cashDropForm.receivedBy,
        notes: cashDropForm.notes,
        performedBy: user?.user_metadata.name ?? 'John Cashier',
      };
    }

    setCashDropRecords((records) => [record, ...records]);
    setShowCashDropModal(false);
    setCashDropForm({ type: 'drop', amount: '', reason: '', reference: '', receivedBy: '', notes: '' });
    alert(`${record.type === 'drop' ? 'Cash Drop' : record.type === 'cashout' ? 'Cash Out' : 'Card Out'} recorded successfully!`);
  };

  // Expected drawer cash: the server's figure, or the old sample number for demo accounts.
  const expectedCash = session ? session.expectedCash : 3450;
  // Sales for the open session (real accounts); demo accounts keep the sample figures.
  const sales = session?.sales;
  const fmt = (n: number) => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  // Saved on the backend for real accounts; demo accounts keep the sample customers above.
  const [customers, setCustomers] = useState<PosCustomer[]>(useServer ? [] : demoCustomers);
  const [recentTxns, setRecentTxns] = useState<LedgerRow[]>([]);
  const [statementTxns, setStatementTxns] = useState<LedgerRow[]>([]);
  const receivables = customers.filter((c) => c.balance > 0).reduce((sum, c) => sum + c.balance, 0);
  const advances = customers.filter((c) => c.balance < 0).reduce((sum, c) => sum - c.balance, 0);
  const vipCount = customers.filter((c) => c.status === 'VIP').length;

  // Mock outstanding bills for customers
  const mockOutstandingBills: Record<number, Array<{id: string, date: string, invoiceNo: string, totalAmount: number, receivedAmount: number, dueAmount: number, dueDate: string}>> = {
    1: [
      { id: 'B1', date: '2025-12-20', invoiceNo: 'INV-1234', totalAmount: 200.00, receivedAmount: 50.00, dueAmount: 150.00, dueDate: '2026-01-05' },
      { id: 'B2', date: '2025-12-25', invoiceNo: 'INV-1256', totalAmount: 180.00, receivedAmount: 0, dueAmount: 180.00, dueDate: '2026-01-10' },
      { id: 'B3', date: '2025-12-27', invoiceNo: 'INV-1289', totalAmount: 150.00, receivedAmount: 30.00, dueAmount: 120.00, dueDate: '2026-01-12' }
    ],
    2: [],
    3: [],
    4: [
      { id: 'B4', date: '2025-12-22', invoiceNo: 'INV-1245', totalAmount: 125.00, receivedAmount: 30.00, dueAmount: 95.00, dueDate: '2026-01-07' },
      { id: 'B5', date: '2025-12-28', invoiceNo: 'INV-1298', totalAmount: 185.00, receivedAmount: 0, dueAmount: 185.00, dueDate: '2026-01-13' }
    ]
  };

  const mockTransactions: LedgerRow[] = [
    { date: '2025-12-27', docNo: 'INV-1234', type: 'Invoice', debit: 450.00, credit: 0, balance: 450.00 },
    { date: '2025-12-26', docNo: 'PMT-0567', type: 'Payment', debit: 0, credit: 200.00, balance: 650.00 },
    { date: '2025-12-25', docNo: 'INV-1220', type: 'Invoice', debit: 350.00, credit: 0, balance: 850.00 },
    { date: '2025-12-24', docNo: 'ADV-0089', type: 'Advance', debit: 0, credit: 500.00, balance: 500.00 }
  ];

  // Saved ledger rows for real accounts, sample rows for the demo accounts.
  const recentRows: LedgerRow[] = useServer ? recentTxns : mockTransactions;
  const statementRows: LedgerRow[] = useServer ? statementTxns : mockTransactions;

  const { signOut, user } = useAuth();

  // On open, pick up a session that is still running (page refreshed, or opened on another screen).
  useEffect(() => {
    if (!useServer) return;
    syncSession().catch((e) => setPosError(errorText(e)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Load the saved cash drops / payouts whenever that page is opened.
  useEffect(() => {
    if (!useServer || currentView !== 'cashdrop') return;
    let cancelled = false;
    posApi
      .cashMovements()
      .then((list) => {
        if (!cancelled) setCashDropRecords(list.map(toCashDropRecord));
      })
      .catch((e) => {
        if (!cancelled) setPosError(errorText(e));
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentView]);

  // Customers: the card shows a count, the Customers page shows the list and recent transactions.
  useEffect(() => {
    if (!useServer || (currentView !== 'customers' && currentView !== 'cards')) return;
    customerApi.list().then(setCustomers).catch((e) => setPosError(errorText(e)));
    if (currentView === 'customers') customerApi.recentTransactions().then(setRecentTxns).catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentView]);

  // The statement is loaded when its window opens.
  useEffect(() => {
    if (!useServer || !showStatementModal || !activeCustomer) return;
    setStatementTxns([]);
    customerApi.statement(activeCustomer.id).then(setStatementTxns).catch((e) => alert(errorText(e)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showStatementModal, activeCustomer?.id]);

  return (
    <div className="size-full flex flex-col bg-dd-bg max-lg:block max-lg:overflow-y-auto">
      {/* Top Header - Sticky */}
      <header className="bg-dd-card border-b border-dd-border px-3 sm:px-8 py-2 sm:py-4 shadow-sm lg:sticky top-0 z-10">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <button
              onClick={currentView === 'cards' ? onBack : () => setCurrentView('cards')}
              className="p-2 hover:bg-gray-50 rounded-xl transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-dd-muted" />
            </button>
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex w-12 h-12 bg-[#F59E0B] rounded-xl items-center justify-center">
                <Store className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-base sm:text-xl font-semibold text-dd-text">ServePOS<span className="hidden sm:inline"> — Terminal & Sessions</span></h1>
                <p className="text-xs sm:text-sm text-dd-muted whitespace-nowrap">Terminal 01 • Main Branch</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-4">
            {/* Status Chips */}
            <div className="flex items-center gap-2 px-2 sm:px-3 py-2 bg-gray-50 rounded-xl">
              <Circle className={`w-3 h-3 ${sessionActive ? 'fill-dd-success text-dd-success' : 'fill-dd-danger text-dd-danger'}`} />
              <span className="hidden md:inline text-sm text-dd-muted">
                {sessionActive ? 'Session Active' : 'No Active Session'}
              </span>
            </div>
            
            <button className="p-2 hover:bg-gray-50 rounded-xl transition-colors">
              <Wifi className="w-5 h-5 text-dd-success" />
            </button>
            
            <button className="p-2 hover:bg-gray-50 rounded-xl transition-colors">
              <User className="w-5 h-5 text-dd-muted" />
            </button>

            <button
              onClick={() => signOut()}
              className="p-2 hover:bg-gray-50 rounded-xl transition-colors"
              title="Sign Out"
            >
              <LogOut className="w-5 h-5 text-dd-muted" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className={`flex-1 overflow-y-auto ${currentView === 'console' || currentView === 'live-orders' ? 'p-0 lg:p-8' : 'p-4 sm:p-6 lg:p-8'}`}>
        {posError && (
          <div
            role="alert"
            className="mb-4 flex items-start justify-between gap-3 rounded-xl border border-dd-danger/30 bg-dd-danger/10 px-4 py-3 text-sm text-dd-danger"
          >
            <span>{posError}</span>
            <button onClick={() => setPosError(null)} className="shrink-0 underline">
              Dismiss
            </button>
          </div>
        )}
        {/* Card View - Control Center */}
        {currentView === 'cards' && (
          <div>
            <div className="mb-8">
              <h2 className="text-2xl mb-2 text-dd-text">Terminal Operations</h2>
              <p className="text-dd-muted">Select a function to manage your terminal sessions and operations</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Start/Resume Session Card */}
              <button
                onClick={() => sessionActive ? setCurrentView('live-orders') : setCurrentView('start')}
                className="bg-dd-card p-6 rounded-2xl shadow-sm border border-dd-border hover:shadow-lg hover:border-dd-saffron transition-all text-left group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform ${sessionActive ? 'bg-dd-saffron/10' : 'bg-dd-success/10'}`}>
                    <PlayCircle className={`w-7 h-7 ${sessionActive ? 'text-dd-saffron' : 'text-dd-success'}`} />
                  </div>
                  <ChevronRight className="w-5 h-5 text-dd-muted group-hover:text-dd-saffron transition-colors" />
                </div>
                <h3 className="text-lg mb-2 text-dd-text">
                  {sessionActive ? 'Resume Session' : 'Start Session'}
                </h3>
                <p className="text-sm text-dd-muted mb-3">
                  {sessionActive ? 'Continue taking orders and managing your active session' : 'Open cash drawer and start cashier session with float entry'}
                </p>
                {sessionActive && (
                  <span className="inline-block text-xs px-2 py-1 rounded-lg bg-dd-success/20 text-dd-success whitespace-nowrap">
                    ✓ Session active - Click to resume
                  </span>
                )}
              </button>

              {/* X Report Card */}
              <button
                onClick={() => setCurrentView('xreport')}
                disabled={!sessionActive}
                className={`bg-dd-card p-6 rounded-2xl shadow-sm border transition-all text-left group ${!sessionActive ? 'border-dd-border opacity-50 cursor-not-allowed' : 'border-dd-border hover:shadow-lg hover:border-dd-saffron'}`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-14 h-14 bg-dd-danger/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <XCircle className="w-7 h-7 text-dd-danger" />
                  </div>
                  <ChevronRight className="w-5 h-5 text-dd-muted group-hover:text-dd-saffron transition-colors" />
                </div>
                <h3 className="text-lg mb-2 text-dd-text">X Report / Close Session</h3>
                <p className="text-sm text-dd-muted mb-3">Close current session with cash count and variance report</p>
                {sessionActive && (
                  <span className="inline-block text-xs px-2 py-1 rounded-lg bg-dd-success/20 text-dd-success whitespace-nowrap">
                    Session active
                  </span>
                )}
              </button>

              {/* Z Report Card */}
              <button
                onClick={() => setCurrentView('zreport')}
                className="bg-dd-card p-6 rounded-2xl shadow-sm border border-dd-border hover:shadow-lg hover:border-dd-saffron transition-all text-left group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-14 h-14 bg-dd-info/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <FileBarChart className="w-7 h-7 text-dd-info" />
                  </div>
                  <ChevronRight className="w-5 h-5 text-dd-muted group-hover:text-dd-saffron transition-colors" />
                </div>
                <h3 className="text-lg mb-2 text-dd-text">Z Report (End of Day)</h3>
                <p className="text-sm text-dd-muted mb-3">Consolidated daily report of all closed sessions</p>
                <span className="inline-block text-xs px-2 py-1 rounded-lg bg-dd-info/20 text-dd-info whitespace-nowrap">
                  3 sessions today
                </span>
              </button>

              {/* Customers Card */}
              <button
                onClick={() => setCurrentView('customers')}
                className="bg-dd-card p-6 rounded-2xl shadow-sm border border-dd-border hover:shadow-lg hover:border-dd-saffron transition-all text-left group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-14 h-14 bg-dd-teal/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Users className="w-7 h-7 text-dd-teal" />
                  </div>
                  <ChevronRight className="w-5 h-5 text-dd-muted group-hover:text-dd-saffron transition-colors" />
                </div>
                <h3 className="text-lg mb-2 text-dd-text">Customers</h3>
                <p className="text-sm text-dd-muted mb-3">Manage transactions, statements, payments, and advances</p>
                <span className="inline-block text-xs px-2 py-1 rounded-lg bg-dd-teal/20 text-dd-teal whitespace-nowrap">
                  {customers.length} customers
                </span>
              </button>

              {/* Cash Drop Card */}
              <button
                onClick={() => setCurrentView('cashdrop')}
                className="bg-dd-card p-6 rounded-2xl shadow-sm border border-dd-border hover:shadow-lg hover:border-dd-saffron transition-all text-left group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-14 h-14 bg-dd-warning/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <TrendingDown className="w-7 h-7 text-dd-warning" />
                  </div>
                  <ChevronRight className="w-5 h-5 text-dd-muted group-hover:text-dd-saffron transition-colors" />
                </div>
                <h3 className="text-lg mb-2 text-dd-text">CashDrop / Out</h3>
                <p className="text-sm text-dd-muted mb-3">Record cash drops to safe or bank and cash/card payouts</p>
              </button>

              {/* DashDine Console Card - ADMIN */}
              <div className="bg-dd-card p-4 sm:p-6 rounded-2xl shadow-sm border-2 border-dd-border hover:shadow-lg hover:border-dd-saffron transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-14 h-14 bg-dd-saffron rounded-xl flex items-center justify-center shadow-md shadow-dd-saffron/20">
                    <Settings className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex items-center gap-1 px-2 py-1 bg-dd-saffron rounded-lg">
                    <Shield className="w-3 h-3 text-white" />
                    <span className="text-xs text-white font-medium">Admin</span>
                  </div>
                </div>
                
                <h3 className="text-lg mb-2 text-dd-text">DashDine Console</h3>
                <p className="text-sm text-dd-muted mb-4">Settings & Operations Center</p>
                
                {/* Quick Action Chips */}
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-50 border border-dd-border rounded-lg text-xs text-dd-muted whitespace-nowrap">
                    <Home className="w-3 h-3" />
                    Tables
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-50 border border-dd-border rounded-lg text-xs text-dd-muted whitespace-nowrap">
                    <UserCog className="w-3 h-3" />
                    Users
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-50 border border-dd-border rounded-lg text-xs text-dd-muted whitespace-nowrap">
                    <Printer className="w-3 h-3" />
                    Devices
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-50 border border-dd-border rounded-lg text-xs text-dd-muted whitespace-nowrap">
                    <DollarSign className="w-3 h-3" />
                    Taxes
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-50 border border-dd-border rounded-lg text-xs text-dd-muted whitespace-nowrap">
                    <LayoutGrid className="w-3 h-3" />
                    More...
                  </span>
                </div>

                <button
                  onClick={() => setCurrentView('console')}
                  className="w-full bg-dd-saffron hover:bg-white text-dd-navy hover:text-dd-navy px-4 py-3 rounded-xl transition-colors flex items-center justify-center gap-2 font-medium border-2 border-dd-saffron hover:border-dd-navy"
                >
                  <Sliders className="w-4 h-4" />
                  Open Console
                </button>
              </div>

              {/* Quick Stats Card */}
              <div className="bg-gradient-to-br from-dd-saffron to-[#F97316] p-4 sm:p-6 rounded-2xl shadow-lg text-white">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center">
                    <DollarSign className="w-7 h-7" />
                  </div>
                </div>
                <h3 className="text-lg mb-2">Today's Overview</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-white/80">Total Sales</span>
                    <span className="text-sm">AED 12,450.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-white/80">Transactions</span>
                    <span className="text-sm">156</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-white/80">Active Session</span>
                    <span className="text-sm">{sessionActive ? 'Yes' : 'No'}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* System Status */}
            <div className="mt-8 bg-dd-card p-4 sm:p-6 rounded-2xl shadow-sm border border-dd-border">
              <h3 className="text-lg mb-4 text-dd-text">System Status</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-dd-success" />
                  <div>
                    <p className="text-sm text-dd-text">Printer</p>
                    <p className="text-xs text-dd-muted">Online</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-dd-success" />
                  <div>
                    <p className="text-sm text-dd-text">Kitchen Routing</p>
                    <p className="text-xs text-dd-muted">Connected</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-dd-success" />
                  <div>
                    <p className="text-sm text-dd-text">Cash Drawer</p>
                    <p className="text-xs text-dd-muted">Connected</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Wifi className="w-5 h-5 text-dd-success" />
                  <div>
                    <p className="text-sm text-dd-text">Sync Status</p>
                    <p className="text-xs text-dd-muted">Online</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Start Session View */}
        {currentView === 'start' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-dd-card p-4 sm:p-6 rounded-2xl shadow-sm border border-dd-border">
                <h3 className="text-lg mb-4 text-dd-text">Start Session & Open Drawer</h3>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="text-sm text-dd-muted block mb-2">Session Date/Time</label>
                    <p className="text-dd-text">{`${new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} • ${new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}`}</p>
                  </div>
                  <div>
                    <label className="text-sm text-dd-muted block mb-2">Cashier</label>
                    <p className="text-dd-text">{user?.user_metadata.name ?? 'Cashier'}</p>
                  </div>
                </div>

                <div className="mb-6">
                  <label className="text-sm text-dd-muted block mb-2">Starting Float Denominations</label>
                  <div className="border border-dd-border rounded-xl overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="text-left px-4 py-3 text-sm text-dd-muted">Denomination</th>
                          <th className="text-center px-4 py-3 text-sm text-dd-muted">Quantity</th>
                          <th className="text-right px-4 py-3 text-sm text-dd-muted">Amount</th>
                        </tr>
                      </thead>
                      <tbody>
                        {startDenominations.map((denom, index) => (
                          <tr key={index} className="border-t border-dd-border">
                            <td className="px-4 py-3 text-dd-text">{denom.label}</td>
                            <td className="px-4 py-3">
                              <input
                                type="number"
                                min="0"
                                value={denom.qty || ''}
                                onChange={(e) => updateDenomination(index, parseInt(e.target.value) || 0)}
                                className="w-full text-center border border-dd-border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                              />
                            </td>
                            <td className="px-4 py-3 text-right text-dd-text">
                              {(denom.value * denom.qty).toFixed(2)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot className="bg-gray-50 border-t-2 border-dd-border">
                        <tr>
                          <td className="px-4 py-3 text-dd-text">Total Float</td>
                          <td className="px-4 py-3"></td>
                          <td className="px-4 py-3 text-right text-lg text-dd-text">
                            AED {calculateTotal(startDenominations)}
                          </td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </div>

                <div className="mb-6">
                  <label className="text-sm text-dd-muted block mb-2">Reason / Notes (Optional)</label>
                  <textarea
                    rows={3}
                    className="w-full border border-dd-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-dd-saffron text-dd-text"
                    placeholder="Enter any notes about the starting float..."
                    value={startNotes}
                    onChange={(e) => setStartNotes(e.target.value)}
                    maxLength={500}
                  />
                </div>

                <div className="flex gap-3 max-sm:flex-wrap">
                  <button className="flex-1 border border-dd-border px-6 py-3 rounded-xl hover:bg-gray-50 transition-colors text-dd-text whitespace-nowrap">
                    Open Drawer
                  </button>
                  <button 
                    onClick={startSession}
                    disabled={posBusy || parseFloat(calculateTotal(startDenominations)) === 0}
                    className="flex-1 bg-dd-saffron text-dd-navy px-6 py-3 rounded-xl hover:bg-dd-saffron-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                  >
                    {posBusy ? "Starting…" : "Start Session"}
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-dd-card p-4 sm:p-6 rounded-2xl shadow-sm border border-dd-border">
                <h3 className="text-lg mb-4 text-dd-text">System Checklist</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-dd-success" />
                    <span className="text-dd-text">Printer online</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-dd-success" />
                    <span className="text-dd-text">Kitchen routing OK</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-dd-success" />
                    <span className="text-dd-text">Drawer connected</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 text-dd-warning" />
                    <span className="text-dd-text">Offline mode ready</span>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-dd-teal/10 to-dd-info/10 p-4 sm:p-6 rounded-2xl border border-dd-teal/20">
                <Printer className="w-8 h-8 text-dd-teal mb-3" />
                <h4 className="mb-2 text-dd-text">Quick Tip</h4>
                <p className="text-sm text-dd-muted">
                  Always count your starting float twice before starting the session to avoid discrepancies.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* X Report View */}
        {currentView === 'xreport' && (
          <div className="space-y-6">
            <div className="bg-dd-card p-4 sm:p-6 rounded-2xl shadow-sm border border-dd-border">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg text-dd-text">Current Session Snapshot</h3>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-dd-success/10 text-dd-success">
                  <Circle className="w-3 h-3 fill-current" />
                  <span className="text-sm">Session Active</span>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div>
                  <p className="text-sm text-dd-muted mb-1">Session ID</p>
                  <p className="text-dd-text">{session?.sessionNo ?? 'SES-2025-1227-001'}</p>
                </div>
                <div>
                  <p className="text-sm text-dd-muted mb-1">Open Time</p>
                  <p className="text-dd-text">{session ? new Date(session.openedAt).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) : '2:30 PM'}</p>
                </div>
                <div>
                  <p className="text-sm text-dd-muted mb-1">Cashier</p>
                  <p className="text-dd-text">{session?.cashier ?? 'John Cashier'}</p>
                </div>
                <div>
                  <p className="text-sm text-dd-muted mb-1">Terminal</p>
                  <p className="text-dd-text">{session?.terminal ?? 'Terminal 01'}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                <div className="bg-gray-50 p-4 rounded-xl">
                  <p className="text-sm text-dd-muted mb-1">Gross Sales</p>
                  <p className="text-xl text-dd-text">AED {sales ? fmt(sales.grossSales) : '4,850.00'}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-xl">
                  <p className="text-sm text-dd-muted mb-1">Discounts</p>
                  <p className="text-xl text-dd-danger">-AED {sales ? fmt(sales.discounts) : '125.00'}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-xl">
                  <p className="text-sm text-dd-muted mb-1">Tax</p>
                  <p className="text-xl text-dd-text">AED {sales ? fmt(sales.tax + sales.service) : '242.50'}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-xl">
                  <p className="text-sm text-dd-muted mb-1">Refunds</p>
                  <p className="text-xl text-dd-danger">-AED {sales ? '0.00' : '85.00'}</p>
                </div>
                <div className="bg-dd-saffron/10 p-4 rounded-xl">
                  <p className="text-sm text-dd-muted mb-1">Net Sales</p>
                  <p className="text-xl text-dd-saffron">AED {sales ? fmt(sales.netSales) : '4,882.50'}</p>
                </div>
              </div>
            </div>

            <div className="bg-dd-card p-4 sm:p-6 rounded-2xl shadow-sm border border-dd-border">
              <h3 className="text-lg mb-4 text-dd-text">Payment Breakdown</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                  <Banknote className="w-8 h-8 text-dd-success" />
                  <div>
                    <p className="text-sm text-dd-muted">Cash</p>
                    <p className="text-lg text-dd-text">AED {sales ? fmt(sales.cash) : '2,450.00'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                  <CreditCard className="w-8 h-8 text-dd-info" />
                  <div>
                    <p className="text-sm text-dd-muted">Card</p>
                    <p className="text-lg text-dd-text">AED {sales ? fmt(sales.card) : '1,850.00'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                  <DollarSign className="w-8 h-8 text-dd-teal" />
                  <div>
                    <p className="text-sm text-dd-muted">{sales ? 'Comp / Staff' : 'Bank Transfer'}</p>
                    <p className="text-lg text-dd-text">AED {sales ? fmt(sales.complimentary + sales.staffFood) : '482.50'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                  <Receipt className="w-8 h-8 text-dd-warning" />
                  <div>
                    <p className="text-sm text-dd-muted">Credit</p>
                    <p className="text-lg text-dd-text">AED {sales ? fmt(sales.credit) : '100.00'}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-dd-card p-4 sm:p-6 rounded-2xl shadow-sm border border-dd-border">
              <h3 className="text-lg mb-4 text-dd-text">Cash Count & Variance</h3>
              
              <div className="mb-6 flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div>
                  <p className="text-sm text-dd-muted mb-1">Expected Cash</p>
                  <p className="text-xl sm:text-2xl text-dd-text">AED {expectedCash.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-dd-muted mb-1">Counted Cash</p>
                  <p className="text-xl sm:text-2xl text-dd-text">AED {calculateTotal(closeDenominations)}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-dd-muted mb-1">Variance</p>
                  <p className={`text-xl sm:text-2xl ${parseFloat(calculateTotal(closeDenominations)) - expectedCash >= 0 ? 'text-dd-success' : 'text-dd-danger'}`}>
                    {parseFloat(calculateTotal(closeDenominations)) - expectedCash >= 0 ? '+' : ''}
                    {(parseFloat(calculateTotal(closeDenominations)) - expectedCash).toFixed(2)}
                  </p>
                </div>
              </div>

              {session && (
                <p className="-mt-3 mb-6 text-xs text-dd-muted">
                  Float AED {session.openingFloat.toFixed(2)} + cash sales AED {session.sales.cash.toFixed(2)} + customer cash AED{' '}
                  {session.customerReceipts.toFixed(2)} − cash drops AED {session.cashDrops.toFixed(2)} − cash payouts AED{' '}
                  {session.cashOuts.toFixed(2)}
                </p>
              )}

              <div className="border border-dd-border rounded-xl overflow-x-auto mb-6">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left px-4 py-3 text-sm text-dd-muted">Denomination</th>
                      <th className="text-center px-4 py-3 text-sm text-dd-muted">Quantity</th>
                      <th className="text-right px-4 py-3 text-sm text-dd-muted">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {closeDenominations.map((denom, index) => (
                      <tr key={index} className="border-t border-dd-border">
                        <td className="px-4 py-3 text-dd-text">{denom.label}</td>
                        <td className="px-4 py-3">
                          <input
                            type="number"
                            min="0"
                            value={denom.qty || ''}
                            onChange={(e) => updateDenomination(index, parseInt(e.target.value) || 0, true)}
                            className="w-full text-center border border-dd-border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                          />
                        </td>
                        <td className="px-4 py-3 text-right text-dd-text">
                          {(denom.value * denom.qty).toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-gray-50 border-t-2 border-dd-border">
                    <tr>
                      <td className="px-4 py-3 text-dd-text">Total Counted</td>
                      <td className="px-4 py-3"></td>
                      <td className="px-4 py-3 text-right text-lg text-dd-text">
                        AED {calculateTotal(closeDenominations)}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              <div className="flex gap-3 max-sm:flex-wrap">
                <button 
                  onClick={() => setShowXReport(true)}
                  className="flex-1 border border-dd-border px-6 py-3 rounded-xl hover:bg-gray-50 transition-colors text-dd-text flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <Download className="w-4 h-4" />
                  Generate X Report
                </button>
                <button 
                  onClick={closeSession}
                  disabled={posBusy}
                  className="flex-1 bg-dd-danger text-white px-6 py-3 rounded-xl hover:bg-red-600 transition-colors flex items-center justify-center gap-2 whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Shield className="w-4 h-4" />
                  Close Session (Manager PIN)
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Z Report View */}
        {currentView === 'zreport' && (
          <ZReportMain onBack={() => setCurrentView('cards')} />
        )}

        {currentView === 'customers' && (
          <div className="min-h-dvh bg-dd-background">
            {/* Header */}
            <div className="bg-dd-navy p-4 flex items-center justify-between sticky top-0 z-10 max-2xl:flex-wrap gap-x-4 gap-y-2">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setCurrentView('cards')}
                  className="text-white hover:text-dd-saffron transition-colors"
                >
                  <ArrowLeft className="w-6 h-6" />
                </button>
                <div>
                  <h2 className="text-white text-lg">Customer Management</h2>
                  <p className="text-dd-muted text-xs">View statements, payments & advances</p>
                </div>
              </div>
              <button
                onClick={() => {
                  setIsEditMode(false);
                  setEditingCustomerId(null);
                  setShowAddCustomerModal(true);
                }}
                className="bg-dd-saffron text-dd-navy px-4 py-2 rounded-lg hover:bg-dd-saffron/90 transition-colors flex items-center gap-2 whitespace-nowrap"
              >
                <UserPlus className="w-4 h-4" />
                Add Customer
              </button>
            </div>

            {/* Search Bar */}
            <div className="p-4 bg-white border-b border-dd-border">
              <div className="relative">
                <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-dd-muted" />
                <input
                  type="text"
                  placeholder="Search by name, phone, or ID..."
                  className="w-full pl-10 pr-4 py-3 border border-dd-border rounded-lg focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
              </div>
            </div>

            {/* Customer Stats */}
            <div className="p-4 grid grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="bg-white p-4 rounded-lg border border-dd-border">
                <div className="flex items-center gap-2 mb-2">
                  <Users className="w-4 h-4 text-dd-info" />
                  <span className="text-xs text-dd-muted">Total Customers</span>
                </div>
                <p className="text-xl sm:text-2xl text-dd-text">{customers.length}</p>
              </div>
              <div className="bg-white p-4 rounded-lg border border-dd-border">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-4 h-4 text-dd-success" />
                  <span className="text-xs text-dd-muted">Total Receivables</span>
                </div>
                <p className="text-xl sm:text-2xl text-dd-success">AED {receivables.toFixed(2)}</p>
              </div>
              <div className="bg-white p-4 rounded-lg border border-dd-border">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingDown className="w-4 h-4 text-dd-danger" />
                  <span className="text-xs text-dd-muted">Total Advances</span>
                </div>
                <p className="text-xl sm:text-2xl text-dd-danger">AED {advances.toFixed(2)}</p>
              </div>
              <div className="bg-white p-4 rounded-lg border border-dd-border">
                <div className="flex items-center gap-2 mb-2">
                  <Award className="w-4 h-4 text-dd-saffron" />
                  <span className="text-xs text-dd-muted">VIP Customers</span>
                </div>
                <p className="text-xl sm:text-2xl text-dd-text">{vipCount}</p>
              </div>
            </div>

            {/* Customer List */}
            <div className="p-4">
              <div className="bg-white rounded-xl border border-dd-border overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[575px]">
                    <thead className="bg-gray-50 border-b border-dd-border">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs text-dd-muted uppercase tracking-wide">Customer</th>
                        <th className="px-4 py-3 text-left text-xs text-dd-muted uppercase tracking-wide">Phone</th>
                        <th className="px-4 py-3 text-left text-xs text-dd-muted uppercase tracking-wide">Status</th>
                        <th className="px-4 py-3 text-right text-xs text-dd-muted uppercase tracking-wide">Balance</th>
                        <th className="px-4 py-3 text-center text-xs text-dd-muted uppercase tracking-wide">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-dd-border">
                      {customers.map((customer) => (
                        <tr key={customer.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-dd-navy/10 flex items-center justify-center">
                                <User className="w-5 h-5 text-dd-navy" />
                              </div>
                              <div>
                                <p className="text-dd-text">{customer.name}</p>
                                <p className="text-xs text-dd-muted">ID: #{customer.id.toString().padStart(4, '0')}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-2 text-dd-text">
                              <Phone className="w-4 h-4 text-dd-muted" />
                              {customer.phone}
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            <span className={`whitespace-nowrap inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs ${
                              customer.status === 'VIP' ? 'bg-dd-saffron/20 text-dd-saffron' :
                              customer.status === 'Active' ? 'bg-dd-success/20 text-dd-success' :
                              'bg-dd-danger/20 text-dd-danger'
                            }`}>
                              {customer.status === 'VIP' && <Award className="w-3 h-3" />}
                              {customer.status}
                            </span>
                          </td>
                          <td className="px-4 py-4 text-right">
                            <span className={`${
                              customer.balance > 0 ? 'text-dd-success' :
                              customer.balance < 0 ? 'text-dd-danger' :
                              'text-dd-text'
                            }`}>
                              AED {Math.abs(customer.balance).toFixed(2)}
                              {customer.balance < 0 && ' (Adv)'}
                            </span>
                          </td>
                          <td className="px-4 py-4">
                            <div className="flex items-center justify-center gap-2">
                              <button
                                onClick={() => {
                                  setActiveCustomer(customer);
                                  setShowStatementModal(true);
                                }}
                                className="p-2 hover:bg-dd-navy/10 rounded-lg transition-colors group"
                                title="View Statement"
                              >
                                <FileText className="w-4 h-4 text-dd-muted group-hover:text-dd-navy" />
                              </button>
                              <button
                                onClick={() => {
                                  setActiveCustomer(customer);
                                  setPaymentAmount('');
                                  setPaymentMethod('cash');
                                  setSelectedBills([]);
                                  setShowPaymentModal(true);
                                }}
                                className="p-2 hover:bg-dd-success/10 rounded-lg transition-colors group"
                                title="Receive Payment"
                              >
                                <DollarSign className="w-4 h-4 text-dd-muted group-hover:text-dd-success" />
                              </button>
                              <button
                                onClick={() => {
                                  setActiveCustomer(customer);
                                  setAdvanceAmount('');
                                  setAdvanceMethod('cash');
                                  setShowAdvanceModal(true);
                                }}
                                className="p-2 hover:bg-dd-info/10 rounded-lg transition-colors group"
                                title="Give Advance"
                              >
                                <Wallet className="w-4 h-4 text-dd-muted group-hover:text-dd-info" />
                              </button>
                              <button
                                onClick={() => {
                                  setActiveCustomer(customer);
                                  setIsEditMode(true);
                                  setEditingCustomerId(customer.id);
                                  setNewCustomerForm({ 
                                    customerCode: customer.customerCode || '',
                                    name: customer.name, 
                                    phone: customer.phone, 
                                    phone2: customer.phone2 || '',
                                    phone3: customer.phone3 || '',
                                    status: customer.status,
                                    address: customer.address || '',
                                    addressLabel: customer.addressLabel || 'Home',
                                    creditLimitType: customer.creditLimitType || 'amount',
                                    creditLimitAmount: customer.creditLimitAmount || '',
                                    creditLimitBills: customer.creditLimitBills || '',
                                    discountPercentage: customer.discountPercentage || '',
                                    openingBalance: customer.balance ? customer.balance.toString() : '',
                                    deliveryAddresses: customer.deliveryAddresses || []
                                  });
                                  setShowAddCustomerModal(true);
                                }}
                                className="p-2 hover:bg-dd-saffron/10 rounded-lg transition-colors group"
                                title="Edit Customer"
                              >
                                <Edit className="w-4 h-4 text-dd-muted group-hover:text-dd-saffron" />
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

            {/* Recent Transactions */}
            <div className="p-4">
              <div className="bg-white rounded-xl border border-dd-border overflow-hidden">
                <div className="p-4 border-b border-dd-border">
                  <h3 className="text-dd-text flex items-center gap-2">
                    <History className="w-5 h-5 text-dd-navy" />
                    Recent Transactions
                  </h3>
                </div>
                <div className="divide-y divide-dd-border">
                  {recentRows.length === 0 && (
                    <p className="p-4 text-sm text-dd-muted">No transactions yet.</p>
                  )}
                  {recentRows.map((txn, idx) => (
                    <div key={idx} className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors max-sm:flex-wrap gap-y-2">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          txn.type === 'Invoice' ? 'bg-dd-info/20' :
                          txn.type === 'Payment' ? 'bg-dd-success/20' :
                          'bg-dd-saffron/20'
                        }`}>
                          {txn.type === 'Invoice' ? <FileText className="w-5 h-5 text-dd-info" /> :
                           txn.type === 'Payment' ? <DollarSign className="w-5 h-5 text-dd-success" /> :
                           <Wallet className="w-5 h-5 text-dd-saffron" />}
                        </div>
                        <div>
                          <p className="text-dd-text">{txn.docNo}</p>
                          <p className="text-xs text-dd-muted">{txn.date} • {txn.type}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        {txn.debit > 0 && (
                          <p className="text-dd-danger">- AED {txn.debit.toFixed(2)}</p>
                        )}
                        {txn.credit > 0 && (
                          <p className="text-dd-success">+ AED {txn.credit.toFixed(2)}</p>
                        )}
                        <p className="text-xs text-dd-muted">Balance: AED {txn.balance.toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Statement Modal */}
            {showStatementModal && activeCustomer && (
              <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
                  <div className="bg-dd-navy p-4 flex items-center justify-between gap-x-4 gap-y-2">
                    <div className="min-w-0">
                      <h3 className="text-white text-lg">Customer Statement</h3>
                      <p className="text-dd-muted text-sm">{activeCustomer.name}</p>
                    </div>
                    <button
                      onClick={() => setShowStatementModal(false)}
                      className="text-white hover:text-dd-saffron transition-colors flex-shrink-0"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                  
                  <div className="p-4 sm:p-6 overflow-y-auto flex-1">
                    {/* Customer Info */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <p className="text-xs text-dd-muted mb-1">Customer ID</p>
                        <p className="text-dd-text">#{activeCustomer.id.toString().padStart(4, '0')}</p>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <p className="text-xs text-dd-muted mb-1">Phone</p>
                        <p className="text-dd-text">{activeCustomer.phone}</p>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <p className="text-xs text-dd-muted mb-1">Current Balance</p>
                        <p className={`text-lg ${
                          activeCustomer.balance > 0 ? 'text-dd-success' :
                          activeCustomer.balance < 0 ? 'text-dd-danger' :
                          'text-dd-text'
                        }`}>
                          AED {Math.abs(activeCustomer.balance).toFixed(2)}
                          {activeCustomer.balance < 0 && ' (Advance)'}
                        </p>
                      </div>
                    </div>

                    {/* Transaction Table */}
                    <div className="border border-dd-border rounded-lg overflow-hidden">
                      <table className="w-full min-w-[690px]">
                        <thead className="bg-gray-50 border-b border-dd-border">
                          <tr>
                            <th className="px-4 py-3 text-left text-xs text-dd-muted uppercase">Date</th>
                            <th className="px-4 py-3 text-left text-xs text-dd-muted uppercase">Doc No.</th>
                            <th className="px-4 py-3 text-left text-xs text-dd-muted uppercase">Type</th>
                            <th className="px-4 py-3 text-right text-xs text-dd-muted uppercase">Debit</th>
                            <th className="px-4 py-3 text-right text-xs text-dd-muted uppercase">Credit</th>
                            <th className="px-4 py-3 text-right text-xs text-dd-muted uppercase">Balance</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-dd-border">
                          {statementRows.map((txn, idx) => (
                            <tr key={idx} className="hover:bg-gray-50">
                              <td className="px-4 py-3 text-dd-text text-sm">{txn.date}</td>
                              <td className="px-4 py-3 text-dd-text text-sm">{txn.docNo}</td>
                              <td className="px-4 py-3">
                                <span className={`whitespace-nowrap inline-flex items-center gap-1 px-2 py-1 rounded text-xs ${
                                  txn.type === 'Invoice' ? 'bg-dd-info/20 text-dd-info' :
                                  txn.type === 'Payment' ? 'bg-dd-success/20 text-dd-success' :
                                  'bg-dd-saffron/20 text-dd-saffron'
                                }`}>
                                  {txn.type}
                                </span>
                              </td>
                              <td className="px-4 py-3 text-right text-dd-danger text-sm">
                                {txn.debit > 0 ? `AED ${txn.debit.toFixed(2)}` : '-'}
                              </td>
                              <td className="px-4 py-3 text-right text-dd-success text-sm">
                                {txn.credit > 0 ? `AED ${txn.credit.toFixed(2)}` : '-'}
                              </td>
                              <td className="px-4 py-3 text-right text-dd-text">
                                AED {txn.balance.toFixed(2)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="p-4 border-t border-dd-border flex gap-3 justify-end max-2xl:flex-wrap">
                    <button
                      onClick={() => {
                        alert('Printing statement...');
                      }}
                      className="px-4 py-2 bg-dd-saffron text-dd-navy rounded-lg hover:bg-dd-saffron-hover transition-colors flex items-center gap-2 shadow-md shadow-dd-saffron/20 whitespace-nowrap"
                    >
                      <Printer className="w-4 h-4" />
                      Print
                    </button>
                    <button
                      onClick={() => setShowStatementModal(false)}
                      className="px-4 py-2 border border-dd-border text-dd-text rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Payment Modal */}
            {showPaymentModal && activeCustomer && (
              <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col">
                  <div className="bg-dd-success p-4 flex items-center justify-between gap-x-4 gap-y-2">
                    <div className="min-w-0">
                      <h3 className="text-white text-lg">Receive Payment</h3>
                      <p className="text-white/80 text-sm">{activeCustomer.name}</p>
                    </div>
                    <button
                      onClick={() => {
                        setShowPaymentModal(false);
                        setSelectedBills([]);
                      }}
                      className="text-white hover:text-white/80 transition-colors flex-shrink-0"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                  
                  <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <p className="text-xs text-dd-muted mb-1">Total Outstanding</p>
                        <p className="text-xl sm:text-2xl text-dd-success">
                          AED {Math.abs(activeCustomer.balance).toFixed(2)}
                        </p>
                      </div>
                      <div className="bg-dd-success/10 p-4 rounded-lg border border-dd-success">
                        <p className="text-xs text-dd-success mb-1">Selected Bills Total</p>
                        <p className="text-xl sm:text-2xl text-dd-success">
                          AED {(mockOutstandingBills[activeCustomer.id] || [])
                            .filter(bill => selectedBills.includes(bill.id))
                            .reduce((sum, bill) => sum + bill.dueAmount, 0)
                            .toFixed(2)}
                        </p>
                      </div>
                    </div>

                    {/* Outstanding Bills Selection */}
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <label className="text-sm text-dd-text">Select Bills to Settle</label>
                        <button
                          onClick={() => {
                            const allBillIds = (mockOutstandingBills[activeCustomer.id] || []).map(b => b.id);
                            setSelectedBills(selectedBills.length === allBillIds.length ? [] : allBillIds);
                          }}
                          className="text-xs text-dd-success hover:underline"
                        >
                          {selectedBills.length === (mockOutstandingBills[activeCustomer.id] || []).length ? 'Deselect All' : 'Select All'}
                        </button>
                      </div>

                      {(mockOutstandingBills[activeCustomer.id] || []).length > 0 ? (
                        <div className="border border-dd-border rounded-lg divide-y divide-dd-border max-h-64 overflow-y-auto">
                          {mockOutstandingBills[activeCustomer.id].map((bill) => (
                            <label
                              key={bill.id}
                              className={`flex items-center gap-3 p-4 cursor-pointer hover:bg-gray-50 transition-colors ${
                                selectedBills.includes(bill.id) ? 'bg-dd-success/5' : ''
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={selectedBills.includes(bill.id)}
                                onChange={(e) => {
                                  if (e.target.checked) {
                                    setSelectedBills([...selectedBills, bill.id]);
                                  } else {
                                    setSelectedBills(selectedBills.filter(id => id !== bill.id));
                                  }
                                }}
                                className="w-5 h-5 text-dd-success rounded border-dd-border focus:ring-2 focus:ring-dd-success"
                              />
                              <div className="flex-1">
                                <div className="flex items-center justify-between mb-2">
                                  <p className="text-dd-text">{bill.invoiceNo}</p>
                                  <span className={`whitespace-nowrap px-2 py-0.5 rounded text-xs ${
                                    new Date(bill.dueDate) < new Date() 
                                      ? 'bg-dd-danger/20 text-dd-danger' 
                                      : 'bg-dd-info/20 text-dd-info'
                                  }`}>
                                    Due: {bill.dueDate}
                                  </span>
                                </div>
                                <div className="grid grid-cols-3 gap-2 text-xs">
                                  <div className="bg-gray-50 p-2 rounded">
                                    <p className="text-dd-muted mb-0.5">Bill Amount</p>
                                    <p className="text-dd-text">AED {bill.totalAmount.toFixed(2)}</p>
                                  </div>
                                  <div className="bg-dd-success/10 p-2 rounded">
                                    <p className="text-dd-muted mb-0.5">Received</p>
                                    <p className="text-dd-success">AED {bill.receivedAmount.toFixed(2)}</p>
                                  </div>
                                  <div className="bg-dd-danger/10 p-2 rounded">
                                    <p className="text-dd-muted mb-0.5">Due Amount</p>
                                    <p className="text-dd-danger">AED {bill.dueAmount.toFixed(2)}</p>
                                  </div>
                                </div>
                                <p className="text-xs text-dd-muted mt-1">Invoice Date: {bill.date}</p>
                              </div>
                            </label>
                          ))}
                        </div>
                      ) : (
                        <div className="border border-dd-border rounded-lg p-4 sm:p-6 lg:p-8 text-center">
                          <Receipt className="w-12 h-12 text-dd-muted mx-auto mb-2" />
                          <p className="text-dd-muted text-sm">No outstanding bills</p>
                        </div>
                      )}
                    </div>

                    {/* Manual Payment Amount Override */}
                    <div>
                      <label className="block text-sm text-dd-text mb-2">
                        Payment Amount
                        <span className="text-xs text-dd-muted ml-2">(Enter amount and click Allocate, or select bills manually)</span>
                      </label>
                      <div className="flex gap-2">
                        <div className="relative flex-1 min-w-0">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-dd-muted">AED</span>
                          <input
                            type="number"
                            value={paymentAmount || (mockOutstandingBills[activeCustomer.id] || [])
                              .filter(bill => selectedBills.includes(bill.id))
                              .reduce((sum, bill) => sum + bill.dueAmount, 0)}
                            onChange={(e) => setPaymentAmount(e.target.value)}
                            className="w-full pl-16 pr-4 py-3 border border-dd-border rounded-lg focus:outline-none focus:ring-2 focus:ring-dd-success"
                            placeholder="0.00"
                            step="0.01"
                          />
                        </div>
                        <button
                          onClick={() => {
                            const amount = parseFloat(paymentAmount || '0');
                            if (amount <= 0) {
                              alert('Please enter a valid payment amount to allocate');
                              return;
                            }

                            // Sort bills by due date (ascending - oldest first)
                            const sortedBills = [...(mockOutstandingBills[activeCustomer.id] || [])]
                              .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());

                            // Allocate payment to bills
                            let remainingAmount = amount;
                            const allocated: string[] = [];

                            for (const bill of sortedBills) {
                              if (remainingAmount >= bill.dueAmount) {
                                allocated.push(bill.id);
                                remainingAmount -= bill.dueAmount;
                              } else if (remainingAmount > 0) {
                                // Partial payment for this bill
                                allocated.push(bill.id);
                                break;
                              }
                            }

                            setSelectedBills(allocated);
                          }}
                          className="px-6 py-3 bg-dd-saffron text-dd-navy rounded-lg hover:bg-dd-saffron/90 transition-colors whitespace-nowrap flex items-center gap-2"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                          </svg>
                          Allocate
                        </button>
                      </div>
                    </div>

                    {/* Payment Method */}
                    <div>
                      <label className="block text-sm text-dd-text mb-2">Payment Method</label>
                      <div className="grid grid-cols-3 gap-2">
                        <button
                          onClick={() => setPaymentMethod('cash')}
                          className={`p-3 border rounded-lg flex flex-col items-center gap-2 transition-all ${
                            paymentMethod === 'cash'
                              ? 'border-dd-success bg-dd-success/10 text-dd-success'
                              : 'border-dd-border text-dd-muted hover:border-dd-success/50'
                          }`}
                        >
                          <Banknote className="w-5 h-5" />
                          <span className="text-xs">Cash</span>
                        </button>
                        <button
                          onClick={() => setPaymentMethod('card')}
                          className={`p-3 border rounded-lg flex flex-col items-center gap-2 transition-all ${
                            paymentMethod === 'card'
                              ? 'border-dd-success bg-dd-success/10 text-dd-success'
                              : 'border-dd-border text-dd-muted hover:border-dd-success/50'
                          }`}
                        >
                          <CreditCard className="w-5 h-5" />
                          <span className="text-xs">Card</span>
                        </button>
                        <button
                          onClick={() => setPaymentMethod('transfer')}
                          className={`p-3 border rounded-lg flex flex-col items-center gap-2 transition-all ${
                            paymentMethod === 'transfer'
                              ? 'border-dd-success bg-dd-success/10 text-dd-success'
                              : 'border-dd-border text-dd-muted hover:border-dd-success/50'
                          }`}
                        >
                          <DollarSign className="w-5 h-5" />
                          <span className="text-xs">Transfer</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 border-t border-dd-border flex gap-3 max-sm:flex-wrap">
                    <button
                      onClick={() => {
                        setShowPaymentModal(false);
                        setSelectedBills([]);
                        setPaymentAmount('');
                      }}
                      className="flex-1 px-4 py-3 border border-dd-border text-dd-text rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={submitPayment}
                      disabled={posBusy}
                      className="flex-1 px-4 py-3 bg-dd-success text-white rounded-lg hover:bg-dd-success/90 transition-colors whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Receive Payment
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Advance Modal */}
            {showAdvanceModal && activeCustomer && (
              <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl max-w-md w-full max-h-[calc(100dvh-2rem)] overflow-y-auto">
                  <div className="bg-dd-info p-4 flex items-center justify-between gap-x-4 gap-y-2">
                    <div className="min-w-0">
                      <h3 className="text-white text-lg">Give Advance</h3>
                      <p className="text-white/80 text-sm">{activeCustomer.name}</p>
                    </div>
                    <button
                      onClick={() => setShowAdvanceModal(false)}
                      className="text-white hover:text-white/80 transition-colors flex-shrink-0"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                  
                  <div className="p-4 sm:p-6 space-y-4">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-xs text-dd-muted mb-1">Current Balance</p>
                      <p className={`text-xl sm:text-2xl ${
                        activeCustomer.balance > 0 ? 'text-dd-success' :
                        activeCustomer.balance < 0 ? 'text-dd-danger' :
                        'text-dd-text'
                      }`}>
                        AED {Math.abs(activeCustomer.balance).toFixed(2)}
                        {activeCustomer.balance < 0 && ' (Advance)'}
                      </p>
                    </div>

                    <div>
                      <label className="block text-sm text-dd-text mb-2">Advance Amount</label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-dd-muted">AED</span>
                        <input
                          type="number"
                          value={advanceAmount}
                          onChange={(e) => setAdvanceAmount(e.target.value)}
                          className="w-full pl-16 pr-4 py-3 border border-dd-border rounded-lg focus:outline-none focus:ring-2 focus:ring-dd-info"
                          placeholder="0.00"
                          step="0.01"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm text-dd-text mb-2">Payment Method</label>
                      <div className="grid grid-cols-3 gap-2">
                        <button
                          onClick={() => setAdvanceMethod('cash')}
                          className={`p-3 border rounded-lg flex flex-col items-center gap-2 transition-all ${
                            advanceMethod === 'cash'
                              ? 'border-dd-info bg-dd-info/10 text-dd-info'
                              : 'border-dd-border text-dd-muted hover:border-dd-info/50'
                          }`}
                        >
                          <Banknote className="w-5 h-5" />
                          <span className="text-xs">Cash</span>
                        </button>
                        <button
                          onClick={() => setAdvanceMethod('card')}
                          className={`p-3 border rounded-lg flex flex-col items-center gap-2 transition-all ${
                            advanceMethod === 'card'
                              ? 'border-dd-info bg-dd-info/10 text-dd-info'
                              : 'border-dd-border text-dd-muted hover:border-dd-info/50'
                          }`}
                        >
                          <CreditCard className="w-5 h-5" />
                          <span className="text-xs">Card</span>
                        </button>
                        <button
                          onClick={() => setAdvanceMethod('transfer')}
                          className={`p-3 border rounded-lg flex flex-col items-center gap-2 transition-all ${
                            advanceMethod === 'transfer'
                              ? 'border-dd-info bg-dd-info/10 text-dd-info'
                              : 'border-dd-border text-dd-muted hover:border-dd-info/50'
                          }`}
                        >
                          <DollarSign className="w-5 h-5" />
                          <span className="text-xs">Transfer</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 border-t border-dd-border flex gap-3 max-sm:flex-wrap">
                    <button
                      onClick={() => setShowAdvanceModal(false)}
                      className="flex-1 px-4 py-3 border border-dd-border text-dd-text rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={submitAdvance}
                      disabled={posBusy}
                      className="flex-1 px-4 py-3 bg-dd-info text-white rounded-lg hover:bg-dd-info/90 transition-colors whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Give Advance
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Edit Customer Modal */}
            {showEditModal && activeCustomer && (
              <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl max-w-md w-full max-h-[calc(100dvh-2rem)] overflow-y-auto">
                  <div className="bg-dd-saffron p-4 flex items-center justify-between gap-x-4 gap-y-2">
                    <div className="min-w-0">
                      <h3 className="text-white text-lg">Edit Customer</h3>
                      <p className="text-white/80 text-sm">Update customer details</p>
                    </div>
                    <button
                      onClick={() => setShowEditModal(false)}
                      className="text-white hover:text-white/80 transition-colors flex-shrink-0"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                  
                  <div className="p-4 sm:p-6 space-y-4">
                    <div>
                      <label className="block text-sm text-dd-text mb-2">Customer Name</label>
                      <input
                        type="text"
                        value={editForm.name}
                        onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                        className="w-full px-4 py-3 border border-dd-border rounded-lg focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                        placeholder="Enter customer name"
                      />
                    </div>

                    <div>
                      <label className="block text-sm text-dd-text mb-2">Phone Number</label>
                      <input
                        type="tel"
                        value={editForm.phone}
                        onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                        className="w-full px-4 py-3 border border-dd-border rounded-lg focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                        placeholder="+971 XX XXX XXXX"
                      />
                    </div>

                    <div>
                      <label className="block text-sm text-dd-text mb-2">Customer Status</label>
                      <div className="grid grid-cols-3 gap-2">
                        <button
                          onClick={() => setEditForm({ ...editForm, status: 'Active' })}
                          className={`p-3 border rounded-lg flex flex-col items-center gap-2 transition-all ${
                            editForm.status === 'Active'
                              ? 'border-dd-success bg-dd-success/10 text-dd-success'
                              : 'border-dd-border text-dd-muted hover:border-dd-success/50'
                          }`}
                        >
                          <CheckCircle2 className="w-5 h-5" />
                          <span className="text-xs">Active</span>
                        </button>
                        <button
                          onClick={() => setEditForm({ ...editForm, status: 'VIP' })}
                          className={`p-3 border rounded-lg flex flex-col items-center gap-2 transition-all ${
                            editForm.status === 'VIP'
                              ? 'border-dd-saffron bg-dd-saffron/10 text-dd-saffron'
                              : 'border-dd-border text-dd-muted hover:border-dd-saffron/50'
                          }`}
                        >
                          <Award className="w-5 h-5" />
                          <span className="text-xs">VIP</span>
                        </button>
                        <button
                          onClick={() => setEditForm({ ...editForm, status: 'Credit Hold' })}
                          className={`p-3 border rounded-lg flex flex-col items-center gap-2 transition-all ${
                            editForm.status === 'Credit Hold'
                              ? 'border-dd-danger bg-dd-danger/10 text-dd-danger'
                              : 'border-dd-border text-dd-muted hover:border-dd-danger/50'
                          }`}
                        >
                          <AlertCircle className="w-5 h-5" />
                          <span className="text-xs">Hold</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 border-t border-dd-border flex gap-3 max-sm:flex-wrap">
                    <button
                      onClick={() => setShowEditModal(false)}
                      className="flex-1 px-4 py-3 border border-dd-border text-dd-text rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => {
                        if (editForm.name && editForm.phone) {
                          alert(`Customer "${editForm.name}" updated successfully!`);
                          setShowEditModal(false);
                        } else {
                          alert('Please fill all required fields');
                        }
                      }}
                      className="flex-1 px-4 py-3 bg-dd-saffron text-dd-navy rounded-lg hover:bg-dd-saffron/90 transition-colors whitespace-nowrap"
                    >
                      Save Changes
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Add Customer Modal - Enhanced */}
            {showAddCustomerModal && (
              <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
                  <div className="bg-dd-saffron p-4 flex items-center justify-between gap-x-4 gap-y-2">
                    <div className="min-w-0">
                      <h3 className="text-white text-lg">{isEditMode ? 'Edit Customer' : 'Add New Customer'}</h3>
                      <p className="text-white/80 text-sm">{isEditMode ? 'Update customer information' : 'Complete customer profile setup'}</p>
                    </div>
                    <button
                      onClick={() => {
                        setShowAddCustomerModal(false);
                        setIsEditMode(false);
                        setEditingCustomerId(null);
                        setNewCustomerForm({ 
                          customerCode: '',
                          name: '', 
                          phone: '', 
                          phone2: '',
                          phone3: '',
                          status: 'Active',
                          address: '',
                          addressLabel: 'Home',
                          creditLimitType: 'amount',
                          creditLimitAmount: '',
                          creditLimitBills: '',
                          discountPercentage: '',
                          openingBalance: '',
                          deliveryAddresses: []
                        });
                        setNewDeliveryAddress({ label: '', address: '' });
                      }}
                      className="text-white hover:text-white/80 transition-colors flex-shrink-0"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                  
                  <div className="p-4 sm:p-6 overflow-y-auto flex-1">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Left Column - Basic Info */}
                      <div className="space-y-4">
                        <h4 className="text-dd-text flex items-center gap-2 pb-2 border-b border-dd-border">
                          <User className="w-4 h-4" />
                          <span>Basic Information</span>
                        </h4>

                        <div>
                          <label className="block text-sm text-dd-text mb-2">Customer Code</label>
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={newCustomerForm.customerCode}
                              onChange={(e) => setNewCustomerForm({ ...newCustomerForm, customerCode: e.target.value })}
                              className="flex-1 px-4 py-3 border border-dd-border rounded-lg focus:outline-none focus:ring-2 focus:ring-dd-saffron min-w-0"
                              placeholder="Auto-generated or enter manually"
                            />
                            <button
                              onClick={() => {
                                const autoCode = generateCustomerCode();
                                setNewCustomerForm({ ...newCustomerForm, customerCode: autoCode });
                              }}
                              className="px-4 py-3 bg-dd-saffron text-dd-navy rounded-lg hover:bg-dd-saffron-hover transition-colors whitespace-nowrap shadow-md shadow-dd-saffron/20"
                            >
                              Auto Generate
                            </button>
                          </div>
                          <p className="text-xs text-dd-muted mt-1">Leave empty for auto-generation on save</p>
                        </div>

                        <div>
                          <label className="block text-sm text-dd-text mb-2">Customer Name *</label>
                          <input
                            type="text"
                            value={newCustomerForm.name}
                            onChange={(e) => setNewCustomerForm({ ...newCustomerForm, name: e.target.value })}
                            className="w-full px-4 py-3 border border-dd-border rounded-lg focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                            placeholder="Enter customer name"
                          />
                        </div>

                        <div>
                          <label className="block text-sm text-dd-text mb-2">Phone Number 1 *</label>
                          <input
                            type="tel"
                            value={newCustomerForm.phone}
                            onChange={(e) => setNewCustomerForm({ ...newCustomerForm, phone: e.target.value })}
                            className="w-full px-4 py-3 border border-dd-border rounded-lg focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                            placeholder="+971 XX XXX XXXX"
                          />
                        </div>

                        <div>
                          <label className="block text-sm text-dd-text mb-2">Phone Number 2</label>
                          <input
                            type="tel"
                            value={newCustomerForm.phone2}
                            onChange={(e) => setNewCustomerForm({ ...newCustomerForm, phone2: e.target.value })}
                            className="w-full px-4 py-3 border border-dd-border rounded-lg focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                            placeholder="+971 XX XXX XXXX (Optional)"
                          />
                        </div>

                        <div>
                          <label className="block text-sm text-dd-text mb-2">Phone Number 3</label>
                          <input
                            type="tel"
                            value={newCustomerForm.phone3}
                            onChange={(e) => setNewCustomerForm({ ...newCustomerForm, phone3: e.target.value })}
                            className="w-full px-4 py-3 border border-dd-border rounded-lg focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                            placeholder="+971 XX XXX XXXX (Optional)"
                          />
                        </div>

                        <div>
                          <label className="block text-sm text-dd-text mb-2">Primary Address</label>
                          <div className="flex gap-2 mb-2">
                            <select
                              value={newCustomerForm.addressLabel}
                              onChange={(e) => setNewCustomerForm({ ...newCustomerForm, addressLabel: e.target.value })}
                              className="px-4 py-3 border border-dd-border rounded-lg focus:outline-none focus:ring-2 focus:ring-dd-saffron bg-white"
                            >
                              <option value="Home">Home</option>
                              <option value="Work">Work</option>
                              <option value="Office">Office</option>
                              <option value="Business">Business</option>
                              <option value="Other">Other</option>
                            </select>
                          </div>
                          <textarea
                            value={newCustomerForm.address}
                            onChange={(e) => setNewCustomerForm({ ...newCustomerForm, address: e.target.value })}
                            className="w-full px-4 py-3 border border-dd-border rounded-lg focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                            placeholder="Enter customer address"
                            rows={3}
                          />
                        </div>

                        <div>
                          <label className="block text-sm text-dd-text mb-2">Customer Status</label>
                          <div className="grid grid-cols-3 gap-2">
                            <button
                              onClick={() => setNewCustomerForm({ ...newCustomerForm, status: 'Active' })}
                              className={`p-3 border rounded-lg flex flex-col items-center gap-2 transition-all ${
                                newCustomerForm.status === 'Active'
                                  ? 'border-dd-success bg-dd-success/10 text-dd-success'
                                  : 'border-dd-border text-dd-muted hover:border-dd-success/50'
                              }`}
                            >
                              <CheckCircle2 className="w-5 h-5" />
                              <span className="text-xs">Active</span>
                            </button>
                            <button
                              onClick={() => setNewCustomerForm({ ...newCustomerForm, status: 'VIP' })}
                              className={`p-3 border rounded-lg flex flex-col items-center gap-2 transition-all ${
                                newCustomerForm.status === 'VIP'
                                  ? 'border-dd-saffron bg-dd-saffron/10 text-dd-saffron'
                                  : 'border-dd-border text-dd-muted hover:border-dd-saffron/50'
                              }`}
                            >
                              <Award className="w-5 h-5" />
                              <span className="text-xs">VIP</span>
                            </button>
                            <button
                              onClick={() => setNewCustomerForm({ ...newCustomerForm, status: 'Credit Hold' })}
                              className={`p-3 border rounded-lg flex flex-col items-center gap-2 transition-all ${
                                newCustomerForm.status === 'Credit Hold'
                                  ? 'border-dd-danger bg-dd-danger/10 text-dd-danger'
                                  : 'border-dd-border text-dd-muted hover:border-dd-danger/50'
                              }`}
                            >
                              <AlertCircle className="w-5 h-5" />
                              <span className="text-xs">Hold</span>
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Right Column - Financial & Delivery */}
                      <div className="space-y-4">
                        <h4 className="text-dd-text flex items-center gap-2 pb-2 border-b border-dd-border">
                          <DollarSign className="w-4 h-4" />
                          <span>Financial Settings</span>
                        </h4>

                        <div>
                          <label className="block text-sm text-dd-text mb-2">Opening Balance</label>
                          <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-dd-muted">AED</span>
                            <input
                              type="number"
                              value={newCustomerForm.openingBalance}
                              onChange={(e) => setNewCustomerForm({ ...newCustomerForm, openingBalance: e.target.value })}
                              disabled={useServer && isEditMode}
                              className="w-full pl-16 pr-4 py-3 border border-dd-border rounded-lg focus:outline-none focus:ring-2 focus:ring-dd-saffron disabled:bg-gray-50 disabled:text-dd-muted"
                              placeholder="0.00"
                              step="0.01"
                            />
                          </div>
                          <p className="text-xs text-dd-muted mt-1">
                            {useServer && isEditMode
                              ? 'Current balance. It changes only through payments, advances and invoices.'
                              : 'Positive = Customer owes you, Negative = You owe customer'}
                          </p>
                        </div>

                        <div>
                          <label className="block text-sm text-dd-text mb-2">Discount Percentage</label>
                          <div className="relative">
                            <input
                              type="number"
                              value={newCustomerForm.discountPercentage}
                              onChange={(e) => setNewCustomerForm({ ...newCustomerForm, discountPercentage: e.target.value })}
                              className="w-full pl-4 pr-12 py-3 border border-dd-border rounded-lg focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                              placeholder="0"
                              min="0"
                              max="100"
                              step="0.1"
                            />
                            <Percent className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-dd-muted" />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm text-dd-text mb-2">Credit Limit</label>
                          <div className="flex gap-2 mb-2 max-sm:flex-wrap">
                            <button
                              onClick={() => setNewCustomerForm({ ...newCustomerForm, creditLimitType: 'amount' })}
                              className={`whitespace-nowrap flex-1 px-3 py-2 rounded-lg text-sm transition-all ${
                                newCustomerForm.creditLimitType === 'amount'
                                  ? 'bg-dd-saffron text-dd-navy'
                                  : 'bg-gray-100 text-dd-muted hover:bg-gray-200'
                              }`}
                            >
                              By Amount
                            </button>
                            <button
                              onClick={() => setNewCustomerForm({ ...newCustomerForm, creditLimitType: 'bills' })}
                              className={`whitespace-nowrap flex-1 px-3 py-2 rounded-lg text-sm transition-all ${
                                newCustomerForm.creditLimitType === 'bills'
                                  ? 'bg-dd-saffron text-dd-navy'
                                  : 'bg-gray-100 text-dd-muted hover:bg-gray-200'
                              }`}
                            >
                              By Bills Count
                            </button>
                          </div>
                          
                          {newCustomerForm.creditLimitType === 'amount' ? (
                            <div className="relative">
                              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-dd-muted">AED</span>
                              <input
                                type="number"
                                value={newCustomerForm.creditLimitAmount}
                                onChange={(e) => setNewCustomerForm({ ...newCustomerForm, creditLimitAmount: e.target.value })}
                                className="w-full pl-16 pr-4 py-3 border border-dd-border rounded-lg focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                                placeholder="0.00"
                                step="0.01"
                              />
                            </div>
                          ) : (
                            <input
                              type="number"
                              value={newCustomerForm.creditLimitBills}
                              onChange={(e) => setNewCustomerForm({ ...newCustomerForm, creditLimitBills: e.target.value })}
                              className="w-full px-4 py-3 border border-dd-border rounded-lg focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                              placeholder="Maximum outstanding bills"
                              min="0"
                            />
                          )}
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <label className="text-sm text-dd-text flex items-center gap-2">
                              <MapPin className="w-4 h-4" />
                              Delivery Addresses
                            </label>
                          </div>
                          
                          {/* Add Delivery Address Form */}
                          <div className="bg-gray-50 p-3 rounded-lg space-y-2 mb-2">
                            <input
                              type="text"
                              value={newDeliveryAddress.label}
                              onChange={(e) => setNewDeliveryAddress({ ...newDeliveryAddress, label: e.target.value })}
                              className="w-full px-3 py-2 border border-dd-border rounded-lg focus:outline-none focus:ring-2 focus:ring-dd-saffron text-sm"
                              placeholder="Label (e.g., Home, Office)"
                            />
                            <input
                              type="text"
                              value={newDeliveryAddress.address}
                              onChange={(e) => setNewDeliveryAddress({ ...newDeliveryAddress, address: e.target.value })}
                              className="w-full px-3 py-2 border border-dd-border rounded-lg focus:outline-none focus:ring-2 focus:ring-dd-saffron text-sm"
                              placeholder="Full delivery address"
                            />
                            <button
                              onClick={() => {
                                if (newDeliveryAddress.label && newDeliveryAddress.address) {
                                  const newAddr = {
                                    id: Date.now().toString(),
                                    label: newDeliveryAddress.label,
                                    address: newDeliveryAddress.address,
                                    isDefault: newCustomerForm.deliveryAddresses.length === 0
                                  };
                                  setNewCustomerForm({
                                    ...newCustomerForm,
                                    deliveryAddresses: [...newCustomerForm.deliveryAddresses, newAddr]
                                  });
                                  setNewDeliveryAddress({ label: '', address: '' });
                                }
                              }}
                              className="w-full px-3 py-2 bg-dd-saffron text-dd-navy rounded-lg hover:bg-dd-saffron/90 transition-colors text-sm flex items-center justify-center gap-2"
                            >
                              <Plus className="w-4 h-4" />
                              Add Address
                            </button>
                          </div>

                          {/* Delivery Addresses List */}
                          {newCustomerForm.deliveryAddresses.length > 0 && (
                            <div className="space-y-2 max-h-40 overflow-y-auto">
                              {newCustomerForm.deliveryAddresses.map((addr) => (
                                <div key={addr.id} className="flex items-start gap-2 p-3 bg-white border border-dd-border rounded-lg">
                                  <MapPin className="w-4 h-4 text-dd-saffron flex-shrink-0 mt-1" />
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2">
                                      <p className="text-sm text-dd-text">{addr.label}</p>
                                      {addr.isDefault && (
                                        <span className="px-2 py-0.5 bg-dd-success/10 text-dd-success text-xs rounded whitespace-nowrap">Default</span>
                                      )}
                                    </div>
                                    <p className="text-xs text-dd-muted mt-1">{addr.address}</p>
                                  </div>
                                  <button
                                    onClick={() => {
                                      setNewCustomerForm({
                                        ...newCustomerForm,
                                        deliveryAddresses: newCustomerForm.deliveryAddresses.filter(a => a.id !== addr.id)
                                      });
                                    }}
                                    className="text-dd-danger hover:bg-dd-danger/10 p-1 rounded transition-colors"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 border-t border-dd-border flex gap-3 max-sm:flex-wrap">
                    <button
                      onClick={() => {
                        setShowAddCustomerModal(false);
                        setIsEditMode(false);
                        setEditingCustomerId(null);
                        setNewCustomerForm({ 
                          customerCode: '',
                          name: '', 
                          phone: '', 
                          phone2: '',
                          phone3: '',
                          status: 'Active',
                          address: '',
                          addressLabel: 'Home',
                          creditLimitType: 'amount',
                          creditLimitAmount: '',
                          creditLimitBills: '',
                          discountPercentage: '',
                          openingBalance: '',
                          deliveryAddresses: []
                        });
                        setNewDeliveryAddress({ label: '', address: '' });
                      }}
                      className="flex-1 px-4 py-3 border border-dd-border text-dd-text rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={saveCustomer}
                      disabled={posBusy}
                      className="flex-1 px-4 py-3 bg-dd-saffron text-dd-navy rounded-lg hover:bg-dd-saffron/90 transition-colors flex items-center justify-center gap-2 whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isEditMode ? <Save className="w-5 h-5" /> : <UserPlus className="w-5 h-5" />}
                      {isEditMode ? 'Update Customer' : 'Add Customer'}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {currentView === 'cashdrop' && (
          <div className="min-h-dvh bg-dd-background">
            {/* Header */}
            <div className="bg-dd-navy p-4 flex items-center justify-between sticky top-0 z-10 max-2xl:flex-wrap gap-x-4 gap-y-2">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setCurrentView('cards')}
                  className="text-white hover:text-dd-saffron transition-colors"
                >
                  <ArrowLeft className="w-6 h-6" />
                </button>
                <div>
                  <h2 className="text-white text-lg">Cash Drop / Out Management</h2>
                  <p className="text-dd-muted text-xs">Record cash drops and payouts</p>
                </div>
              </div>
              <button
                onClick={() => setShowCashDropModal(true)}
                className="bg-dd-saffron text-dd-navy px-4 py-2 rounded-lg hover:bg-dd-saffron/90 transition-colors flex items-center gap-2 whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                New Transaction
              </button>
            </div>

            {/* Stats Cards */}
            <div className="p-4 sm:p-6">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 mb-6">
                <div className="bg-dd-card p-4 rounded-xl border border-dd-border">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-dd-info/10 rounded-lg flex items-center justify-center">
                      <ArrowDownToLine className="w-6 h-6 text-dd-info" />
                    </div>
                    <div>
                      <p className="text-sm text-dd-muted">Total Cash Drops</p>
                      <p className="text-xl text-dd-text">
                        AED {cashDropRecords.filter(r => r.type === 'drop').reduce((sum, r) => sum + r.amount, 0).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bg-dd-card p-4 rounded-xl border border-dd-border">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-dd-danger/10 rounded-lg flex items-center justify-center">
                      <ArrowUpFromLine className="w-6 h-6 text-dd-danger" />
                    </div>
                    <div>
                      <p className="text-sm text-dd-muted">Cash Payouts</p>
                      <p className="text-xl text-dd-text">
                        AED {cashDropRecords.filter(r => r.type === 'cashout').reduce((sum, r) => sum + r.amount, 0).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bg-dd-card p-4 rounded-xl border border-dd-border">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-dd-warning/10 rounded-lg flex items-center justify-center">
                      <CreditCard className="w-6 h-6 text-dd-warning" />
                    </div>
                    <div>
                      <p className="text-sm text-dd-muted">Card Payouts</p>
                      <p className="text-xl text-dd-text">
                        AED {cashDropRecords.filter(r => r.type === 'cardout').reduce((sum, r) => sum + r.amount, 0).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Records Table */}
              <div className="bg-dd-card rounded-xl border border-dd-border overflow-hidden">
                <div className="p-4 border-b border-dd-border">
                  <h3 className="text-dd-text">Transaction History</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[920px]">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="text-left px-4 py-3 text-sm text-dd-muted">ID</th>
                        <th className="text-left px-4 py-3 text-sm text-dd-muted">Date & Time</th>
                        <th className="text-left px-4 py-3 text-sm text-dd-muted">Type</th>
                        <th className="text-left px-4 py-3 text-sm text-dd-muted">Reason</th>
                        <th className="text-left px-4 py-3 text-sm text-dd-muted">Reference</th>
                        <th className="text-left px-4 py-3 text-sm text-dd-muted">Received By</th>
                        <th className="text-right px-4 py-3 text-sm text-dd-muted">Amount</th>
                        <th className="text-left px-4 py-3 text-sm text-dd-muted">Performed By</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cashDropRecords.map((record) => (
                        <tr key={record.id} className="border-t border-dd-border hover:bg-gray-50">
                          <td className="px-4 py-3 text-dd-text text-sm">{record.id}</td>
                          <td className="px-4 py-3 text-dd-text text-sm">
                            {record.date}<br />
                            <span className="text-xs text-dd-muted">{record.time}</span>
                          </td>
                          <td className="px-4 py-3">
                            {record.type === 'drop' && (
                              <span className="inline-flex items-center gap-1 px-2 py-1 bg-dd-info/10 text-dd-info rounded-lg text-xs whitespace-nowrap">
                                <ArrowDownToLine className="w-3 h-3" />
                                Cash Drop
                              </span>
                            )}
                            {record.type === 'cashout' && (
                              <span className="inline-flex items-center gap-1 px-2 py-1 bg-dd-danger/10 text-dd-danger rounded-lg text-xs whitespace-nowrap">
                                <Banknote className="w-3 h-3" />
                                Cash Out
                              </span>
                            )}
                            {record.type === 'cardout' && (
                              <span className="inline-flex items-center gap-1 px-2 py-1 bg-dd-warning/10 text-dd-warning rounded-lg text-xs whitespace-nowrap">
                                <CreditCard className="w-3 h-3" />
                                Card Out
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3 text-dd-text text-sm">{record.reason}</td>
                          <td className="px-4 py-3 text-dd-text text-sm">{record.reference}</td>
                          <td className="px-4 py-3 text-dd-text text-sm">{record.receivedBy}</td>
                          <td className="px-4 py-3 text-right text-dd-text">
                            <span className={record.type === 'drop' ? 'text-dd-info' : 'text-dd-danger'}>
                              AED {record.amount.toFixed(2)}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-dd-text text-sm">{record.performedBy}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Cash Drop/Out Modal */}
            {showCashDropModal && (
              <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col">
                  <div className="bg-dd-saffron p-4 flex items-center justify-between gap-x-4 gap-y-2">
                    <div className="min-w-0">
                      <h3 className="text-white text-lg">New Cash Transaction</h3>
                      <p className="text-white/80 text-sm">Record cash drop or payout</p>
                    </div>
                    <button
                      onClick={() => {
                        setShowCashDropModal(false);
                        setCashDropForm({
                          type: 'drop',
                          amount: '',
                          reason: '',
                          reference: '',
                          receivedBy: '',
                          notes: ''
                        });
                      }}
                      className="text-white hover:text-white/80 transition-colors flex-shrink-0"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  </div>

                  <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
                    {/* Transaction Type */}
                    <div>
                      <label className="block text-sm text-dd-text mb-2">Transaction Type *</label>
                      <div className="grid grid-cols-3 gap-3">
                        <button
                          onClick={() => setCashDropForm({ ...cashDropForm, type: 'drop' })}
                          className={`p-4 rounded-xl border-2 transition-all ${
                            cashDropForm.type === 'drop'
                              ? 'border-dd-info bg-dd-info/10'
                              : 'border-dd-border hover:border-dd-info/50'
                          }`}
                        >
                          <ArrowDownToLine className={`w-6 h-6 mx-auto mb-2 ${
                            cashDropForm.type === 'drop' ? 'text-dd-info' : 'text-dd-muted'
                          }`} />
                          <p className="text-sm text-dd-text">Cash Drop</p>
                          <p className="text-xs text-dd-muted">To Safe/Bank</p>
                        </button>
                        <button
                          onClick={() => setCashDropForm({ ...cashDropForm, type: 'cashout' })}
                          className={`p-4 rounded-xl border-2 transition-all ${
                            cashDropForm.type === 'cashout'
                              ? 'border-dd-danger bg-dd-danger/10'
                              : 'border-dd-border hover:border-dd-danger/50'
                          }`}
                        >
                          <Banknote className={`w-6 h-6 mx-auto mb-2 ${
                            cashDropForm.type === 'cashout' ? 'text-dd-danger' : 'text-dd-muted'
                          }`} />
                          <p className="text-sm text-dd-text">Cash Out</p>
                          <p className="text-xs text-dd-muted">Expense/Payment</p>
                        </button>
                        <button
                          onClick={() => setCashDropForm({ ...cashDropForm, type: 'cardout' })}
                          className={`p-4 rounded-xl border-2 transition-all ${
                            cashDropForm.type === 'cardout'
                              ? 'border-dd-warning bg-dd-warning/10'
                              : 'border-dd-border hover:border-dd-warning/50'
                          }`}
                        >
                          <CreditCard className={`w-6 h-6 mx-auto mb-2 ${
                            cashDropForm.type === 'cardout' ? 'text-dd-warning' : 'text-dd-muted'
                          }`} />
                          <p className="text-sm text-dd-text">Card Out</p>
                          <p className="text-xs text-dd-muted">Card Payment</p>
                        </button>
                      </div>
                    </div>

                    {/* Amount */}
                    <div>
                      <label className="block text-sm text-dd-text mb-2">Amount (AED) *</label>
                      <input
                        type="number"
                        step="0.01"
                        value={cashDropForm.amount}
                        onChange={(e) => setCashDropForm({ ...cashDropForm, amount: e.target.value })}
                        className="w-full px-4 py-3 border border-dd-border rounded-lg focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                        placeholder="0.00"
                      />
                    </div>

                    {/* Reason */}
                    <div>
                      <label className="block text-sm text-dd-text mb-2">Reason/Purpose *</label>
                      <select
                        value={cashDropForm.reason}
                        onChange={(e) => setCashDropForm({ ...cashDropForm, reason: e.target.value })}
                        className="w-full px-4 py-3 border border-dd-border rounded-lg focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                      >
                        <option value="">Select reason</option>
                        {cashDropForm.type === 'drop' && (
                          <>
                            <option value="Safe Deposit">Safe Deposit</option>
                            <option value="Bank Deposit">Bank Deposit</option>
                            <option value="Security">Security - Excess Cash</option>
                          </>
                        )}
                        {cashDropForm.type === 'cashout' && (
                          <>
                            <option value="Supplier Payment">Supplier Payment</option>
                            <option value="Petty Cash">Petty Cash Expense</option>
                            <option value="Utility Bill">Utility Bill</option>
                            <option value="Employee Advance">Employee Advance</option>
                            <option value="Other Expense">Other Expense</option>
                          </>
                        )}
                        {cashDropForm.type === 'cardout' && (
                          <>
                            <option value="Online Payment">Online Payment</option>
                            <option value="Subscription">Subscription</option>
                            <option value="Service Fee">Service Fee</option>
                            <option value="Other">Other</option>
                          </>
                        )}
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Reference */}
                      <div>
                        <label className="block text-sm text-dd-text mb-2">Reference No.</label>
                        <input
                          type="text"
                          value={cashDropForm.reference}
                          onChange={(e) => setCashDropForm({ ...cashDropForm, reference: e.target.value })}
                          className="w-full px-4 py-3 border border-dd-border rounded-lg focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                          placeholder="INV-001 or Slip No."
                        />
                      </div>

                      {/* Received By */}
                      <div>
                        <label className="block text-sm text-dd-text mb-2">Received By *</label>
                        <input
                          type="text"
                          value={cashDropForm.receivedBy}
                          onChange={(e) => setCashDropForm({ ...cashDropForm, receivedBy: e.target.value })}
                          className="w-full px-4 py-3 border border-dd-border rounded-lg focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                          placeholder="Manager/Supplier name"
                        />
                      </div>
                    </div>

                    {/* Notes */}
                    <div>
                      <label className="block text-sm text-dd-text mb-2">Notes</label>
                      <textarea
                        value={cashDropForm.notes}
                        onChange={(e) => setCashDropForm({ ...cashDropForm, notes: e.target.value })}
                        className="w-full px-4 py-3 border border-dd-border rounded-lg focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                        rows={3}
                        placeholder="Additional notes (optional)"
                      />
                    </div>
                  </div>

                  <div className="p-4 border-t border-dd-border flex gap-3 max-sm:flex-wrap">
                    <button
                      onClick={() => {
                        setShowCashDropModal(false);
                        setCashDropForm({
                          type: 'drop',
                          amount: '',
                          reason: '',
                          reference: '',
                          receivedBy: '',
                          notes: ''
                        });
                      }}
                      className="flex-1 px-4 py-3 border border-dd-border text-dd-text rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={recordCashMovement}
                      disabled={posBusy}
                      className="flex-1 px-4 py-3 bg-dd-saffron text-dd-navy rounded-lg hover:bg-dd-saffron/90 transition-colors flex items-center justify-center gap-2 whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Save className="w-5 h-5" />
                      {posBusy ? 'Saving…' : 'Record Transaction'}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Live Orders View */}
        {currentView === 'live-orders' && (
          <LiveOrdersManager onBack={() => setCurrentView('cards')} />
        )}

        {/* Console View */}
        {currentView === 'console' && (
          <ConsoleDashboard onNavigate={(section) => {
            console.log('Navigate to console section:', section);
          }} />
        )}
      </main>

      {/* X Report Modal */}
      {showXReport && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
            {/* Modal Header */}
            <div className="bg-dd-navy px-4 sm:px-6 py-4 flex items-center justify-between gap-x-4 gap-y-2">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 bg-dd-saffron rounded-lg flex items-center justify-center">
                  <FileBarChart className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-lg text-white">X Report</h2>
                  <p className="text-xs text-gray-300">Session Snapshot Report</p>
                </div>
              </div>
              <button
                onClick={() => setShowXReport(false)}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors flex-shrink-0"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            {/* Report Content - Scrollable */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-gray-50">
              <div className="max-w-3xl mx-auto bg-white border-2 border-gray-300 shadow-lg">
                {/* Report Header with Branding */}
                <div className="bg-gradient-to-r from-dd-navy to-dd-navy/90 px-4 sm:px-8 py-6 text-center border-b-4 border-dd-saffron">
                  <div className="flex items-center justify-center gap-3 mb-2">
                    <div className="w-12 h-12 bg-dd-saffron rounded-xl flex items-center justify-center">
                      <Store className="w-6 h-6 text-white" />
                    </div>
                    <h1 className="text-2xl text-white">DashDine</h1>
                  </div>
                  <p className="text-sm text-gray-300">Main Branch • Terminal 01</p>
                </div>

                {/* Report Title */}
                <div className="bg-dd-saffron px-4 sm:px-8 py-4 text-center">
                  <h2 className="text-2xl text-white">X REPORT</h2>
                  <p className="text-sm text-white/90">Session Snapshot (Mid-Shift Report)</p>
                </div>

                {/* Report Body */}
                <div className="p-4 sm:p-6 lg:p-8 space-y-6">
                  {/* Session Information */}
                  <div className="border-b-2 border-dashed border-gray-300 pb-4">
                    <h3 className="text-sm text-dd-muted mb-3 uppercase tracking-wide">Session Details</h3>
                    <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-dd-muted">Session ID:</span>
                        <span className="text-dd-text font-mono">{session?.sessionNo ?? 'SES-2025-1227-001'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-dd-muted">Terminal:</span>
                        <span className="text-dd-text">Terminal 01</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-dd-muted">Cashier:</span>
                        <span className="text-dd-text">John Cashier</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-dd-muted">Opened:</span>
                        <span className="text-dd-text">Jan 03, 2025 • 2:30 PM</span>
                      </div>
                      <div className="flex justify-between col-span-2">
                        <span className="text-dd-muted flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          Report Date/Time:
                        </span>
                        <span className="text-dd-text font-mono">Jan 03, 2025 • 6:45 PM</span>
                      </div>
                    </div>
                  </div>

                  {/* Transaction Summary */}
                  <div className="border-b-2 border-dashed border-gray-300 pb-4">
                    <h3 className="text-sm text-dd-muted mb-3 uppercase tracking-wide">Transaction Summary</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-dd-muted">Total Transactions:</span>
                        <span className="text-dd-text">42</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-dd-muted">Total Items Sold:</span>
                        <span className="text-dd-text">156</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-dd-muted">Average Transaction:</span>
                        <span className="text-dd-text">AED 116.25</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-dd-muted">Covers Served:</span>
                        <span className="text-dd-text">87</span>
                      </div>
                    </div>
                  </div>

                  {/* Sales Breakdown */}
                  <div className="border-b-2 border-dashed border-gray-300 pb-4">
                    <h3 className="text-sm text-dd-muted mb-3 uppercase tracking-wide">Sales Breakdown</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-dd-muted">Gross Sales:</span>
                        <span className="text-dd-text">AED 4,850.00</span>
                      </div>
                      <div className="flex justify-between text-dd-danger">
                        <span>Discounts:</span>
                        <span>- AED 125.00</span>
                      </div>
                      <div className="flex justify-between text-dd-danger">
                        <span>Refunds/Voids:</span>
                        <span>- AED 85.00</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-dd-muted">Subtotal:</span>
                        <span className="text-dd-text">AED 4,640.00</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-dd-muted">Tax (5%):</span>
                        <span className="text-dd-text">AED 242.50</span>
                      </div>
                      <div className="border-t-2 border-gray-300 pt-2 mt-2 flex justify-between">
                        <span className="text-dd-text">NET SALES:</span>
                        <span className="text-dd-saffron text-lg">AED 4,882.50</span>
                      </div>
                    </div>
                  </div>

                  {/* Sales by Category */}
                  <div className="border-b-2 border-dashed border-gray-300 pb-4">
                    <h3 className="text-sm text-dd-muted mb-3 uppercase tracking-wide">Sales by Category</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between items-center">
                        <span className="text-dd-muted">Appetizers:</span>
                        <div className="flex items-center gap-4">
                          <span className="text-dd-muted text-xs">24 qty</span>
                          <span className="text-dd-text w-28 text-right">AED 850.00</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-dd-muted">Main Course:</span>
                        <div className="flex items-center gap-4">
                          <span className="text-dd-muted text-xs">68 qty</span>
                          <span className="text-dd-text w-28 text-right">AED 2,450.00</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-dd-muted">Desserts:</span>
                        <div className="flex items-center gap-4">
                          <span className="text-dd-muted text-xs">22 qty</span>
                          <span className="text-dd-text w-28 text-right">AED 550.00</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-dd-muted">Beverages:</span>
                        <div className="flex items-center gap-4">
                          <span className="text-dd-muted text-xs">38 qty</span>
                          <span className="text-dd-text w-28 text-right">AED 750.00</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-dd-muted">Others:</span>
                        <div className="flex items-center gap-4">
                          <span className="text-dd-muted text-xs">4 qty</span>
                          <span className="text-dd-text w-28 text-right">AED 250.00</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Sales by Waiter/Waitress */}
                  <div className="border-b-2 border-dashed border-gray-300 pb-4">
                    <h3 className="text-sm text-dd-muted mb-3 uppercase tracking-wide">Sales by Waiter/Waitress</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between items-center">
                        <span className="text-dd-muted flex items-center gap-2">
                          <User className="w-3 h-3" />
                          Sarah Ahmed:
                        </span>
                        <div className="flex items-center gap-4">
                          <span className="text-dd-muted text-xs">42 txn</span>
                          <span className="text-dd-text w-28 text-right">AED 1,680.00</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-dd-muted flex items-center gap-2">
                          <User className="w-3 h-3" />
                          Ahmed Ali:
                        </span>
                        <div className="flex items-center gap-4">
                          <span className="text-dd-muted text-xs">58 txn</span>
                          <span className="text-dd-text w-28 text-right">AED 2,320.00</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-dd-muted flex items-center gap-2">
                          <User className="w-3 h-3" />
                          Fatima Hassan:
                        </span>
                        <div className="flex items-center gap-4">
                          <span className="text-dd-muted text-xs">36 txn</span>
                          <span className="text-dd-text w-28 text-right">AED 650.00</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-dd-muted flex items-center gap-2">
                          <User className="w-3 h-3" />
                          Omar Khalid:
                        </span>
                        <div className="flex items-center gap-4">
                          <span className="text-dd-muted text-xs">20 txn</span>
                          <span className="text-dd-text w-28 text-right">AED 200.00</span>
                        </div>
                      </div>
                      <div className="border-t-2 border-gray-300 pt-2 mt-2 flex justify-between">
                        <span className="text-dd-text flex items-center gap-2">
                          <Users className="w-4 h-4" />
                          TOTAL (4 waiters):
                        </span>
                        <div className="flex items-center gap-4">
                          <span className="text-dd-muted text-xs">156 txn</span>
                          <span className="text-dd-saffron text-lg w-28 text-right">AED 4,850.00</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Payment Methods */}
                  <div className="border-b-2 border-dashed border-gray-300 pb-4">
                    <h3 className="text-sm text-dd-muted mb-3 uppercase tracking-wide">Payment Methods</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between items-center">
                        <span className="text-dd-muted flex items-center gap-2">
                          <Banknote className="w-4 h-4 text-dd-success" />
                          Cash:
                        </span>
                        <span className="text-dd-text">AED 2,450.00</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-dd-muted flex items-center gap-2">
                          <CreditCard className="w-4 h-4 text-dd-info" />
                          Card:
                        </span>
                        <span className="text-dd-text">AED 1,850.00</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-dd-muted flex items-center gap-2">
                          <DollarSign className="w-4 h-4 text-dd-teal" />
                          Bank Transfer:
                        </span>
                        <span className="text-dd-text">AED 482.50</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-dd-muted flex items-center gap-2">
                          <Receipt className="w-4 h-4 text-dd-warning" />
                          Credit:
                        </span>
                        <span className="text-dd-text">AED 100.00</span>
                      </div>
                      <div className="border-t-2 border-gray-300 pt-2 mt-2 flex justify-between">
                        <span className="text-dd-text">TOTAL PAYMENTS:</span>
                        <span className="text-dd-saffron text-lg">AED 4,882.50</span>
                      </div>
                    </div>
                  </div>

                  {/* Receipts (Customer Credit & Advances) */}
                  <div className="border-b-2 border-dashed border-gray-300 pb-4">
                    <h3 className="text-sm text-dd-muted mb-3 uppercase tracking-wide">Receipts (Customer Credit & Advances)</h3>
                    <div className="space-y-3 text-sm">
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-dd-text font-medium">Customer Credit Receipts:</span>
                          <span className="text-dd-text">3 txn • AED 850.00</span>
                        </div>
                        <div className="space-y-1.5 ml-4 text-xs">
                          <div className="flex justify-between items-center">
                            <span className="text-dd-muted flex items-center gap-2">
                              <Banknote className="w-3 h-3 text-dd-success" />
                              Cash
                            </span>
                            <span className="text-dd-text">AED 450.00</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-dd-muted flex items-center gap-2">
                              <CreditCard className="w-3 h-3 text-dd-info" />
                              Card
                            </span>
                            <span className="text-dd-text">AED 300.00</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-dd-muted flex items-center gap-2">
                              <DollarSign className="w-3 h-3 text-dd-teal" />
                              Bank Transfer
                            </span>
                            <span className="text-dd-text">AED 100.00</span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-gray-50 p-3 rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-dd-text font-medium">Advance Payments:</span>
                          <span className="text-dd-text">2 txn • AED 600.00</span>
                        </div>
                        <div className="space-y-1.5 ml-4 text-xs">
                          <div className="flex justify-between items-center">
                            <span className="text-dd-muted flex items-center gap-2">
                              <Banknote className="w-3 h-3 text-dd-success" />
                              Cash
                            </span>
                            <span className="text-dd-text">AED 400.00</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-dd-muted flex items-center gap-2">
                              <CreditCard className="w-3 h-3 text-dd-info" />
                              Card
                            </span>
                            <span className="text-dd-text">AED 200.00</span>
                          </div>
                        </div>
                      </div>

                      <div className="border-t-2 border-gray-300 pt-2 mt-2 flex justify-between">
                        <span className="text-dd-text">TOTAL RECEIPTS:</span>
                        <span className="text-dd-saffron text-lg">AED 1,450.00</span>
                      </div>
                    </div>
                  </div>

                  {/* Cash Reconciliation */}
                  <div className="border-b-2 border-dashed border-gray-300 pb-4">
                    <h3 className="text-sm text-dd-muted mb-3 uppercase tracking-wide">Cash Reconciliation</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-dd-muted">Opening Float:</span>
                        <span className="text-dd-text">AED 1,000.00</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-dd-muted">Cash Sales:</span>
                        <span className="text-dd-text">AED 2,450.00</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-dd-muted">Customer Receipts (By Cash):</span>
                        <span className="text-dd-text">AED 850.00</span>
                      </div>
                      <div className="flex justify-between text-dd-danger">
                        <span>Cash Drops:</span>
                        <span>- AED 0.00</span>
                      </div>
                      <div className="flex justify-between text-dd-danger">
                        <span>Cash Payouts:</span>
                        <span>- AED 0.00</span>
                      </div>
                      <div className="border-t-2 border-gray-300 pt-2 mt-2 flex justify-between">
                        <span className="text-dd-text">EXPECTED CASH:</span>
                        <span className="text-dd-saffron text-lg">AED 4,300.00</span>
                      </div>
                    </div>
                  </div>

                  {/* Important Notes */}
                  <div className="bg-yellow-50 border-l-4 border-dd-saffron p-4">
                    <p className="text-xs text-dd-muted uppercase tracking-wide mb-1">⚠️ Important Notice</p>
                    <p className="text-sm text-dd-text">
                      This is a mid-shift snapshot (X Report). Session remains open. 
                      Physical cash count required before session closure.
                    </p>
                  </div>

                  {/* Report Footer */}
                  <div className="text-center pt-4 space-y-1">
                    <div className="flex items-center justify-center gap-2 text-xs text-dd-muted">
                      <Clock className="w-3 h-3" />
                      <span>Generated: Jan 03, 2026 • 6:45:32 PM</span>
                    </div>
                    <p className="text-xs text-dd-muted">Operator: {session?.cashier ?? 'John Cashier'} • {session?.terminal ?? 'Terminal 01'}</p>
                    <div className="border-t border-dashed border-gray-300 pt-2 mt-4">
                      <p className="text-xs text-dd-muted font-mono">Report #: XR-2025-1227-001</p>
                    </div>
                  </div>

                  {/* Signature Line */}
                  <div className="pt-8 mt-8 border-t-2 border-gray-300">
                    <div className="flex justify-between items-end">
                      <div className="text-center">
                        <div className="border-t border-dd-muted w-48 mb-2"></div>
                        <p className="text-xs text-dd-muted">Cashier Signature</p>
                      </div>
                      <div className="text-center">
                        <div className="border-t border-dd-muted w-48 mb-2"></div>
                        <p className="text-xs text-dd-muted">Manager Signature</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Report Watermark Footer */}
                <div className="bg-gray-50 px-4 sm:px-8 py-3 text-center border-t border-gray-300">
                  <p className="text-xs text-dd-muted">
                    Powered by <span className="text-dd-saffron">DashDine</span> • F&B Management System
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Footer - Action Buttons */}
            <div className="bg-gray-100 px-4 sm:px-6 py-4 flex items-center justify-between border-t border-gray-200 max-2xl:flex-wrap gap-y-2">
              <div className="text-sm text-dd-muted">
                <p>Session: {session?.sessionNo ?? 'SES-2025-1227-001'} • Status: <span className="text-dd-success">Active</span></p>
              </div>
              <div className="flex gap-3 max-2xl:flex-wrap">
                <button
                  onClick={() => window.print()}
                  className="px-6 py-2.5 bg-white border border-dd-border text-dd-text rounded-xl hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap"
                >
                  <Printer className="w-4 h-4" />
                  Print Report
                </button>
                <button
                  onClick={() => setShowXReport(false)}
                  className="px-6 py-2.5 bg-dd-saffron text-dd-navy rounded-xl hover:bg-dd-saffron/90 transition-colors flex items-center gap-2 whitespace-nowrap"
                >
                  <Download className="w-4 h-4" />
                  Download PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}