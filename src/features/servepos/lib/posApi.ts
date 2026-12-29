// ServePOS calls to the Spring Boot backend (see dashdine-backend/.../pos/PosController).
import { api, getToken } from '@/lib/api/client';

export interface PosSession {
  id: number;
  sessionNo: string;
  terminal: string;
  status: 'open' | 'closed';
  openedAt: string;
  cashier: string;
  openingFloat: number;
  cashDrops: number;
  cashOuts: number;
  cardOuts: number;
  /** Cash customers paid in (payments and advances) during this session. */
  customerReceipts: number;
  /** Float + cash sales + customer cash receipts - cash dropped - cash paid out. */
  expectedCash: number;
  sales: SessionSales;
  closedAt: string | null;
  countedCash: number | null;
  variance: number | null;
}

/** What was sold in this session and how it was paid. */
export interface SessionSales {
  orders: number;
  grossSales: number;
  discounts: number;
  tax: number;
  service: number;
  netSales: number;
  cash: number;
  card: number;
  credit: number;
  complimentary: number;
  staffFood: number;
  openOrders: number;
}

export type CashMovementType = 'drop' | 'cashout' | 'cardout';

export interface CashMovement {
  id: number;
  movementNo: string;
  sessionNo: string;
  type: CashMovementType;
  amount: number;
  reason: string;
  reference: string | null;
  receivedBy: string;
  notes: string | null;
  performedBy: string;
  createdAt: string;
}

export interface NewCashMovement {
  type: CashMovementType;
  amount: number;
  reason: string;
  reference?: string;
  receivedBy: string;
  notes?: string;
}

interface Denomination {
  value: number;
  qty: number;
}

/**
 * The built-in demo accounts never sign in to the backend, so they have no token.
 * For them ServePOS keeps working on sample data in the browser.
 */
export const hasServerLogin = () => getToken() !== null;

const countBody = (denominations: Denomination[], notes: string) =>
  JSON.stringify({
    denominations: denominations.filter((d) => d.qty > 0).map(({ value, qty }) => ({ value, qty })),
    notes: notes.trim() || undefined,
  });

export const posApi = {
  /** The open session, or null when the drawer is closed. */
  currentSession: async () => (await api<PosSession | undefined>('/api/pos/sessions/current')) ?? null,

  openSession: (denominations: Denomination[], notes: string) =>
    api<PosSession>('/api/pos/sessions', { method: 'POST', body: countBody(denominations, notes) }),

  closeSession: (id: number, denominations: Denomination[], notes: string) =>
    api<PosSession>(`/api/pos/sessions/${id}/close`, { method: 'POST', body: countBody(denominations, notes) }),

  /** Sessions opened on a day (yyyy-MM-dd), for the Z Report. */
  sessionsForDay: (date: string) => api<PosSession[]>(`/api/pos/sessions?date=${date}`),

  cashMovements: () => api<CashMovement[]>('/api/pos/cash-movements'),

  recordCashMovement: (movement: NewCashMovement) =>
    api<CashMovement>('/api/pos/cash-movements', { method: 'POST', body: JSON.stringify(movement) }),
};

// ---- Customers --------------------------------------------------------------------------------

export interface DeliveryAddress {
  id: string;
  label: string;
  address: string;
  isDefault: boolean;
}

/**
 * A customer as the Customers screen uses it. Optional numbers are kept as strings
 * because they live in text inputs; balance > 0 means the customer owes us, < 0 means paid in advance.
 */
export interface PosCustomer {
  id: number;
  customerCode: string;
  name: string;
  phone: string;
  phone2: string;
  phone3: string;
  status: string;
  address: string;
  addressLabel: string;
  creditLimitType: string;
  creditLimitAmount: string;
  creditLimitBills: string;
  discountPercentage: string;
  balance: number;
  deliveryAddresses: DeliveryAddress[];
}

/** The add / edit customer form. */
export interface CustomerForm {
  customerCode: string;
  name: string;
  phone: string;
  phone2: string;
  phone3: string;
  status: string;
  address: string;
  addressLabel: string;
  creditLimitType: string;
  creditLimitAmount: string;
  creditLimitBills: string;
  discountPercentage: string;
  openingBalance: string;
  deliveryAddresses: DeliveryAddress[];
}

/** A statement / recent-transactions row. */
export interface LedgerRow {
  date: string;
  docNo: string;
  type: string;
  debit: number;
  credit: number;
  balance: number;
}

export type ReceiptMethod = 'cash' | 'card' | 'transfer';

interface ApiCustomer {
  id: number;
  customerCode: string;
  name: string;
  phone: string;
  phone2: string | null;
  phone3: string | null;
  status: string;
  address: string | null;
  addressLabel: string | null;
  creditLimitType: string;
  creditLimitAmount: number | null;
  creditLimitBills: number | null;
  discountPercentage: number | null;
  balance: number;
  deliveryAddresses: { id: number; label: string; address: string; isDefault: boolean }[];
}

interface ApiLedgerLine {
  date: string;
  docNo: string;
  type: string;
  debit: number;
  credit: number;
  balance: number;
}

const text = (v: string | number | null | undefined) => (v === null || v === undefined ? '' : String(v));

const toPosCustomer = (c: ApiCustomer): PosCustomer => ({
  id: c.id,
  customerCode: c.customerCode,
  name: c.name,
  phone: c.phone,
  phone2: text(c.phone2),
  phone3: text(c.phone3),
  status: c.status,
  address: text(c.address),
  addressLabel: text(c.addressLabel) || 'Home',
  creditLimitType: c.creditLimitType,
  creditLimitAmount: text(c.creditLimitAmount),
  creditLimitBills: text(c.creditLimitBills),
  discountPercentage: text(c.discountPercentage),
  balance: c.balance,
  deliveryAddresses: c.deliveryAddresses.map((a) => ({ ...a, id: String(a.id) })),
});

const toLedgerRow = (l: ApiLedgerLine): LedgerRow => ({
  date: new Date(l.date).toLocaleDateString('en-CA'), // yyyy-mm-dd, local time
  docNo: l.docNo,
  type: l.type.charAt(0).toUpperCase() + l.type.slice(1),
  debit: l.debit,
  credit: l.credit,
  balance: l.balance,
});

const number = (v: string) => (v.trim() === '' || Number.isNaN(Number(v)) ? null : Number(v));

/** Form -> request body. The opening balance is only sent for a new customer. */
const customerBody = (f: CustomerForm, isNew: boolean) =>
  JSON.stringify({
    customerCode: f.customerCode.trim() || undefined,
    name: f.name.trim(),
    phone: f.phone.trim(),
    phone2: f.phone2.trim() || undefined,
    phone3: f.phone3.trim() || undefined,
    status: f.status,
    address: f.address.trim() || undefined,
    addressLabel: f.addressLabel.trim() || undefined,
    creditLimitType: f.creditLimitType,
    creditLimitAmount: number(f.creditLimitAmount),
    creditLimitBills: number(f.creditLimitBills),
    discountPercentage: number(f.discountPercentage),
    openingBalance: isNew ? (number(f.openingBalance) ?? undefined) : undefined,
    deliveryAddresses: f.deliveryAddresses.map(({ label, address, isDefault }) => ({ label, address, isDefault })),
  });

export const customerApi = {
  list: async () => (await api<ApiCustomer[]>('/api/pos/customers')).map(toPosCustomer),

  create: async (form: CustomerForm) =>
    toPosCustomer(await api<ApiCustomer>('/api/pos/customers', { method: 'POST', body: customerBody(form, true) })),

  update: async (id: number, form: CustomerForm) =>
    toPosCustomer(await api<ApiCustomer>(`/api/pos/customers/${id}`, { method: 'PUT', body: customerBody(form, false) })),

  /** Statement rows, newest first. */
  statement: async (id: number) =>
    (await api<{ lines: ApiLedgerLine[] }>(`/api/pos/customers/${id}/statement`)).lines.map(toLedgerRow).reverse(),

  recentTransactions: async () => (await api<ApiLedgerLine[]>('/api/pos/customers/transactions?limit=20')).map(toLedgerRow),

  receivePayment: async (id: number, amount: number, method: ReceiptMethod) =>
    toPosCustomer(
      await api<ApiCustomer>(`/api/pos/customers/${id}/payments`, { method: 'POST', body: JSON.stringify({ amount, method }) }),
    ),

  giveAdvance: async (id: number, amount: number, method: ReceiptMethod) =>
    toPosCustomer(
      await api<ApiCustomer>(`/api/pos/customers/${id}/advances`, { method: 'POST', body: JSON.stringify({ amount, method }) }),
    ),
};
