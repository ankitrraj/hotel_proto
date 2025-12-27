export interface Room {
  id: number;
  name: string;
  price: number;
  status: 'available' | 'booked';
  image?: string;
}

export interface Table {
  id: string;
  status: 'occupied' | 'vacant' | 'payment_pending';
  bill: number;
}

export interface MenuItem {
  id: number;
  name: string;
  price: number;
  image?: string;
}

export interface MenuCategory {
  [category: string]: MenuItem[];
}

export interface Order {
  table: string;
  item: string;
  qty: number;
  total: number;
}

export interface Booking {
  room: number;
  guest: string;
  date: string;
  status: 'confirmed' | 'pending' | 'cancelled';
}

export interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}
