// Order Storage Utility for DashDine POS
// Uses localStorage for prototype - replace with Supabase in production

export interface KotRound {
  roundNumber: number;
  items: CartItem[];
  sentAt?: Date;
  kotNumber?: string;
  status: 'new' | 'sent' | 'preparing' | 'ready' | 'served';
}

export interface CartItem {
  id: string;
  menuItem: {
    id: string;
    name: string;
    price: number;
    category: string;
    isVeg: boolean;
  };
  quantity: number;
  variant?: string;
  modifiers: string[];
  notes?: string;
  discount?: number;
  isComplimentary?: boolean;
  roundNumber: number;
}

export interface Order {
  id: string;
  type: 'dine-in' | 'takeaway' | 'delivery' | 'online';
  status: 'new' | 'preparing' | 'ready' | 'served' | 'pending-payment' | 'completed';
  token: string;
  table?: string;
  tableId?: string;
  customerName?: string;
  customerPhone?: string;
  kotRounds: KotRound[];
  items: Array<{ name: string; qty: number; price: number }>; // Flattened items for display
  totalAmount: number;
  createdAt: Date;
  updatedAt: Date;
  flags?: ('vip' | 'allergy' | 'birthday' | 'paid-online')[];
  platform?: string;
  isPrepaid?: boolean;
  isPriority?: boolean;
  guestCount?: number;
  waiter?: string;
  orderNotes?: string;
}

const STORAGE_KEY = 'dashdine_orders';

export const orderStorage = {
  // Get all orders
  getAll(): Order[] {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (!data) return [];
      const orders = JSON.parse(data);
      // Parse dates
      return orders.map((order: any) => ({
        ...order,
        createdAt: new Date(order.createdAt),
        updatedAt: new Date(order.updatedAt),
        kotRounds: order.kotRounds.map((round: any) => ({
          ...round,
          sentAt: round.sentAt ? new Date(round.sentAt) : undefined
        }))
      }));
    } catch (error) {
      console.error('Error reading orders:', error);
      return [];
    }
  },

  // Get active orders (not completed)
  getActive(): Order[] {
    return this.getAll().filter(order => order.status !== 'completed');
  },

  // Get order by ID
  getById(id: string): Order | null {
    const orders = this.getAll();
    return orders.find(order => order.id === id) || null;
  },

  // Get orders by table
  getByTable(tableId: string): Order[] {
    return this.getAll().filter(order => order.tableId === tableId && order.status !== 'completed');
  },

  // Save/update order
  save(order: Order): void {
    try {
      const orders = this.getAll();
      const index = orders.findIndex(o => o.id === order.id);
      
      if (index >= 0) {
        orders[index] = { ...order, updatedAt: new Date() };
      } else {
        orders.push({ ...order, createdAt: new Date(), updatedAt: new Date() });
      }
      
      localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
    } catch (error) {
      console.error('Error saving order:', error);
    }
  },

  // Delete order
  delete(id: string): void {
    try {
      const orders = this.getAll().filter(order => order.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
    } catch (error) {
      console.error('Error deleting order:', error);
    }
  },

  // Generate KOT number
  generateKotNumber(tableNumber: string, roundNumber: number): string {
    const timestamp = Date.now().toString().slice(-4);
    return `${tableNumber}-KOT-${roundNumber.toString().padStart(3, '0')}-${timestamp}`;
  },

  // Calculate order total
  calculateTotal(kotRounds: KotRound[]): number {
    return kotRounds.reduce((total, round) => {
      return total + round.items.reduce((roundTotal, item) => {
        const itemPrice = item.menuItem.price * item.quantity;
        const discount = item.discount || 0;
        return roundTotal + (itemPrice - discount);
      }, 0);
    }, 0);
  }
};