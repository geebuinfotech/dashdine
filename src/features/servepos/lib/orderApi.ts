// ServePOS orders, menu and tables on the Spring Boot backend (see dashdine-backend/.../order and .../menu).
import { api } from '@/lib/api/client';

export interface MenuItemDto {
  id: string;
  name: string;
  price: number;
  category: string;
  station: string;
  hasModifiers: boolean;
  popular: boolean;
  isVeg: boolean;
}

export interface MenuDto {
  categories: { id: string; name: string }[];
  items: MenuItemDto[];
}

export type OrderTypeCode = 'dine-in' | 'takeaway' | 'delivery' | 'online';

export interface OrderSummaryDto {
  id: string;
  type: OrderTypeCode;
  status: 'open' | 'paid' | 'cancelled';
  table: string | null;
  floor: string | null;
  customer: string;
  customerPhone: string | null;
  aggregator: string | null;
  createdAt: string;
  kotRounds: number;
  itemCount: number;
  netAmount: number;
  subtotal: number;
  tax: number;
  service: number;
  checkPrinted: boolean;
  checkPrintedAt: string | null;
  items: { name: string; qty: number }[];
}

export interface OrderItemDto {
  id: number;
  name: string;
  quantity: number;
  unitPrice: number;
  modifiers: string | null;
  notes: string | null;
  station: string;
  status: 'active' | 'void';
  voidReason: string | null;
}

export interface OrderRoundDto {
  roundNo: number;
  kotNo: string;
  status: 'sent' | 'preparing' | 'ready' | 'served';
  sentAt: string;
  sentBy: string;
  items: OrderItemDto[];
}

export interface OrderTotals {
  subtotal: number;
  discount: number;
  tax: number;
  service: number;
  total: number;
}

export interface OrderDetailDto {
  order: OrderSummaryDto;
  tableId: number | null;
  guestCount: number | null;
  notes: string | null;
  aggregatorRef: string | null;
  priceMultiplier: number;
  taxRate: number;
  serviceRate: number;
  totals: OrderTotals;
  rounds: OrderRoundDto[];
  payments: { method: string; amount: number; tendered: number | null; changeGiven: number; reference: string | null }[];
}

export interface TableDto {
  id: number;
  number: string;
  floor: string;
  zone: string;
  capacity: number;
  status: 'empty' | 'occupied';
  orderId: string | null;
  customerName: string | null;
  orderTime: string | null;
  amount: number | null;
  pax: number | null;
}

export interface NewRoundItem {
  menuItemId: number;
  quantity: number;
  modifiers?: string;
  extraPrice?: number;
  notes?: string;
}

export interface SettlePayment {
  method: 'cash' | 'card' | 'credit' | 'complimentary' | 'staff-food';
  amount: number;
  tendered?: number;
  reference?: string;
  customerPhone?: string;
}

export interface SettleBody {
  discountType?: 'amount' | 'percentage';
  discountValue?: number;
  payments: SettlePayment[];
}

const json = (body: unknown) => JSON.stringify(body);
const base = (orderNo: string) => `/api/pos/orders/${encodeURIComponent(orderNo)}`;

export const orderApi = {
  menu: () => api<MenuDto>('/api/pos/menu'),
  tables: () => api<TableDto[]>('/api/pos/tables'),
  list: () => api<OrderSummaryDto[]>('/api/pos/orders?status=open'),
  get: (orderNo: string) => api<OrderDetailDto>(base(orderNo)),

  create: (body: {
    type: OrderTypeCode;
    tableId?: number;
    guestCount?: number;
    aggregator?: string;
    aggregatorRef?: string;
    priceMultiplier?: number;
    customerName?: string;
    customerPhone?: string;
  }) => api<OrderDetailDto>('/api/pos/orders', { method: 'POST', body: json(body) }),

  update: (
    orderNo: string,
    body: {
      customerName?: string;
      customerPhone?: string;
      notes?: string;
      guestCount?: number;
      aggregator?: string;
      aggregatorRef?: string;
      priceMultiplier?: number;
    },
  ) => api<OrderDetailDto>(base(orderNo), { method: 'PATCH', body: json(body) }),

  sendRound: (orderNo: string, items: NewRoundItem[]) =>
    api<OrderDetailDto>(`${base(orderNo)}/rounds`, { method: 'POST', body: json({ items }) }),

  voidItem: (orderNo: string, itemId: number | string, reason?: string) =>
    api<OrderDetailDto>(`${base(orderNo)}/items/${itemId}/void`, { method: 'POST', body: json({ reason }) }),

  voidRound: (orderNo: string, roundNo: number, reason?: string) =>
    api<OrderDetailDto>(`${base(orderNo)}/rounds/${roundNo}/void`, { method: 'POST', body: json({ reason }) }),

  printCheck: (orderNo: string) => api<OrderDetailDto>(`${base(orderNo)}/print-check`, { method: 'POST', body: '{}' }),

  cancel: (orderNo: string, reason?: string) =>
    api<OrderDetailDto>(`${base(orderNo)}/cancel`, { method: 'POST', body: json({ reason }) }),

  settle: (orderNo: string, body: SettleBody) =>
    api<OrderDetailDto>(`${base(orderNo)}/settle`, { method: 'POST', body: json(body) }),
};

// ---- shapes the existing screens already understand -----------------------------------------------

const TYPE_LABEL: Record<OrderTypeCode, string> = {
  'dine-in': 'Dine In',
  takeaway: 'Take Away',
  delivery: 'Delivery',
  online: 'Online',
};

export const typeFromLabel = (label: string): OrderTypeCode | null =>
  (Object.keys(TYPE_LABEL) as OrderTypeCode[]).find((k) => TYPE_LABEL[k] === label) ?? null;

export const typeLabel = (type: OrderTypeCode) => TYPE_LABEL[type];

/** "Just now", "7m", "1h 5m" */
function timeAgo(iso: string): string {
  const mins = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 60000));
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m`;
  return `${Math.floor(mins / 60)}h ${mins % 60}m`;
}

/** A live order in the shape LiveOrdersList draws. */
export function toLiveOrder(o: OrderSummaryDto) {
  return {
    id: o.id,
    type: TYPE_LABEL[o.type],
    status: o.checkPrinted ? 'check-printed' : 'running',
    orderState: o.checkPrinted ? 'check-printed' : 'running',
    table: o.table ?? undefined,
    floor: o.floor ?? undefined,
    customer: o.customer,
    aggregator: o.aggregator ?? undefined,
    timeAgo: timeAgo(o.createdAt),
    kotRounds: o.kotRounds,
    lockedItems: o.itemCount,
    netAmount: o.netAmount,
    subtotal: o.subtotal,
    tax: o.tax,
    service: o.service,
    checkPrinted: o.checkPrinted,
    checkPrintedAt: o.checkPrintedAt
      ? new Date(o.checkPrintedAt).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
      : undefined,
    items: o.items,
  };
}

/** "35 min" style age used by the table picker. */
export function minutesLabel(iso: string | null): string | undefined {
  if (!iso) return undefined;
  const mins = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 60000));
  return `${mins} min`;
}
