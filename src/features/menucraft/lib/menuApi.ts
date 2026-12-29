import { api } from '@/lib/api/client';

export interface ServerMenuItem {
  id: string;
  serialNumber: number;
  itemCode: string;
  barcode: string | null;
  name: string;
  localName: string | null;
  description: string | null;
  unit: string;
  menuType: string | null;
  menuCategory: string | null;
  category: string;
  categoryCode: string;
  subCategory: string | null;
  station: string;
  price: number;
  cost: number;
  gp: number;
  status: 'draft' | 'active' | 'hidden';
  sellableInPos: boolean;
  channelPos: boolean;
  channelQr: boolean;
  channelDelivery: boolean;
  channelAggregator: boolean;
  tags: string[];
  dietaryTags: string[];
  hasModifiers: boolean;
  popular: boolean;
}

export interface ServerMenuCategory {
  id: string;
  name: string;
  count: number;
}

export interface MenuItemInput {
  name: string;
  itemCode?: string;
  barcode?: string;
  localName?: string;
  description?: string;
  unit?: string;
  menuType?: string;
  menuCategory?: string;
  category: string;
  subCategory?: string;
  station: string;
  price: number;
  cost?: number;
  status: 'draft' | 'active' | 'hidden';
  channelPos?: boolean;
  channelQr?: boolean;
  channelDelivery?: boolean;
  channelAggregator?: boolean;
  tags?: string[];
  dietaryTags?: string[];
}

export const menuApi = {
  items: () => api<ServerMenuItem[]>('/api/menu/items'),
  categories: () => api<ServerMenuCategory[]>('/api/menu/categories'),
  createCategory: (name: string) =>
    api<ServerMenuCategory>('/api/menu/categories', { method: 'POST', body: JSON.stringify({ name }) }),
  create: (input: MenuItemInput) =>
    api<ServerMenuItem>('/api/menu/items', { method: 'POST', body: JSON.stringify(input) }),
  update: (id: string, input: MenuItemInput) =>
    api<ServerMenuItem>(`/api/menu/items/${id}`, { method: 'PUT', body: JSON.stringify(input) }),
  setStatus: (id: string, status: 'draft' | 'active' | 'hidden') =>
    api<ServerMenuItem>(`/api/menu/items/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  publishAll: () => api<{ published: number }>('/api/menu/publish', { method: 'POST' }),
};
