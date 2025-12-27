import { Room, Table, MenuCategory, Order, Booking } from '@/types';

export const rooms: Room[] = [
  { 
    id: 101, 
    name: "Standard Room", 
    price: 1500, 
    status: "available",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80"
  },
  { 
    id: 102, 
    name: "Deluxe Room", 
    price: 2200, 
    status: "booked",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80"
  },
  { 
    id: 103, 
    name: "Family Suite", 
    price: 2800, 
    status: "available",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80"
  },
];

export const tables: Table[] = [
  { id: "T1", status: "occupied", bill: 450 },
  { id: "T2", status: "vacant", bill: 0 },
  { id: "T3", status: "payment_pending", bill: 780 },
];

export const menu: MenuCategory = {
  "Hot Drinks": [
    { id: 1, name: "Tea (चाय)", price: 20, image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400&q=80" },
    { id: 2, name: "Coffee (कॉफी)", price: 25, image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&q=80" },
    { id: 3, name: "Doodh (Elaichi)", price: 45, image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&q=80" },
  ],
  "Breakfast": [
    { id: 10, name: "Butter Toast", price: 60, image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&q=80" },
    { id: 11, name: "Bread Sandwich", price: 75, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&q=80" },
    { id: 12, name: "Cheese Sandwich", price: 90, image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=400&q=80" },
    { id: 13, name: "Veg Burger", price: 70, image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400&q=80" },
    { id: 14, name: "Veg Pakora (1 Plate)", price: 100, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80" },
    { id: 15, name: "Cheese Pakora (1 Plate)", price: 100 },
    { id: 16, name: "Bread Pakora (Masala)", price: 110 },
    { id: 17, name: "Paneer Pakora (1 Plate)", price: 130 },
    { id: 18, name: "Pani Pattice", price: 60 },
    { id: 19, name: "Pani Samosa", price: 90, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80" },
    { id: 20, name: "Aloo Bhaji", price: 90 },
    { id: 21, name: "Rajkachori", price: 15 },
    { id: 22, name: "Dahi Bhatura", price: 150, image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=400&q=80" },
    { id: 23, name: "Rajkachori Bhatura", price: 40 },
    { id: 24, name: "Poha", price: 70, image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400&q=80" },
  ],
  "Rice/Pulao": [
    { id: 30, name: "Sada Chawal", price: 90, image: "https://images.unsplash.com/photo-1516684732162-798a0062be99?w=400&q=80" },
    { id: 31, name: "Jeera Chawal", price: 110, image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400&q=80" },
    { id: 32, name: "Fried Rice", price: 150, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&q=80" },
    { id: 33, name: "Veg Pulao", price: 170, image: "https://images.unsplash.com/photo-1645177628172-a94c30a5e3e8?w=400&q=80" },
    { id: 34, name: "Matar Pulao", price: 150 },
  ],
  "Salad": [
    { id: 40, name: "Tomato Salad", price: 60, image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&q=80" },
    { id: 41, name: "Pyaj Salad", price: 30 },
    { id: 42, name: "Green Salad", price: 60, image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80" },
    { id: 43, name: "Mixed Fried Plate", price: 40 },
    { id: 44, name: "Cucumber Salad", price: 60 },
  ],
  "Parantha": [
    { id: 50, name: "Sada Paratha", price: 50, image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=400&q=80" },
    { id: 51, name: "Aloo Pyaj Paratha", price: 65, image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&q=80" },
    { id: 52, name: "Mix Veg Paratha", price: 80 },
    { id: 53, name: "Laccha Paratha", price: 65 },
    { id: 54, name: "Paneer Paratha", price: 100, image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&q=80" },
    { id: 55, name: "Onion Paratha", price: 55 },
    { id: 56, name: "Gobhi Paratha", price: 65 },
    { id: 57, name: "Mooli Paratha", price: 65 },
    { id: 58, name: "Paneer Kulcha", price: 100 },
    { id: 59, name: "Stuffed Kulcha", price: 110 },
    { id: 60, name: "Stuffed Naan", price: 110 },
  ],
  "Vegetables": [
    { id: 70, name: "Tawa Sabji Curry", price: 110 },
    { id: 71, name: "Dal Fry", price: 90, image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&q=80" },
    { id: 72, name: "Dal Tadka Desi Ghee", price: 110, image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80" },
    { id: 73, name: "Kadi Pakoda", price: 90 },
    { id: 74, name: "Matar Masala", price: 95 },
    { id: 75, name: "Aloo Matar", price: 95, image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80" },
    { id: 76, name: "Aloo Tamatar", price: 95 },
    { id: 77, name: "Aloo Palak", price: 95 },
    { id: 78, name: "Aloo Chola", price: 95 },
    { id: 79, name: "Aloo Jeera", price: 100 },
    { id: 80, name: "Aloo Onion", price: 100 },
    { id: 81, name: "Sab Tamato", price: 95 },
    { id: 82, name: "Bhindi Fry", price: 100, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80" },
    { id: 83, name: "Dal Butter Fry", price: 100 },
    { id: 84, name: "Mix Vegetable", price: 120, image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&q=80" },
    { id: 85, name: "Gatta Masala", price: 95 },
    { id: 86, name: "Chana Masala", price: 115, image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80" },
  ],
  "Paneer Special": [
    { id: 90, name: "Palak Paneer", price: 130, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80" },
    { id: 91, name: "Matar Paneer", price: 130, image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&q=80" },
    { id: 92, name: "Dam Aloo", price: 150 },
    { id: 93, name: "Malai Pyaj", price: 160 },
    { id: 94, name: "Malai Kofta", price: 150, image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=400&q=80" },
    { id: 95, name: "Shahi Paneer", price: 140, image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&q=80" },
    { id: 96, name: "Paneer Butter Masala", price: 150, image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&q=80" },
    { id: 97, name: "Kadhai Paneer", price: 170, image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&q=80" },
    { id: 98, name: "Paneer Bhurji", price: 180 },
    { id: 99, name: "Khoya Paneer", price: 140 },
    { id: 100, name: "Kaju Kari", price: 160 },
  ],
  "Mushroom Special": [
    { id: 110, name: "Mushroom Curry", price: 140, image: "https://images.unsplash.com/photo-1621510456681-2330135e5871?w=400&q=80" },
    { id: 111, name: "Mushroom Masala", price: 150 },
  ],
  "Raita": [
    { id: 120, name: "Masala Raita", price: 22, image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=400&q=80" },
    { id: 121, name: "Dahi Raita", price: 45 },
    { id: 122, name: "Hari Dahi", price: 45 },
    { id: 123, name: "Boondi Raita", price: 35 },
    { id: 124, name: "Puri Raita", price: 70 },
    { id: 125, name: "Puri Dahi", price: 76 },
    { id: 126, name: "Achar Raita", price: 90 },
    { id: 127, name: "Masala Raita Raita", price: 25 },
  ],
  "Roti/Naan": [
    { id: 130, name: "Tawa Chapati", price: 10, image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=400&q=80" },
    { id: 131, name: "Tawa Chapati (Desi Ghee)", price: 13 },
    { id: 132, name: "Tandoori Chapati Tawa", price: 10 },
    { id: 133, name: "Tandoori Chapati Tawa (Desi Ghee)", price: 13 },
    { id: 134, name: "Missi Roti", price: 35 },
    { id: 135, name: "Bajra Roti (Desi Ghee)", price: 35 },
    { id: 136, name: "Butter Naan Roti", price: 35, image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&q=80" },
    { id: 137, name: "Makka Roti", price: 35 },
  ],
  "Papad": [
    { id: 140, name: "Sada Papad", price: 20, image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=400&q=80" },
    { id: 141, name: "Fry Papad", price: 35 },
    { id: 142, name: "Masala Papad", price: 50 },
    { id: 143, name: "Kachumber Mirchi Papad", price: 40 },
  ],
};

export const demoOrders: Order[] = [
  { table: "T1", item: "Dal Fry", qty: 2, total: 220 },
  { table: "T3", item: "Paneer Butter Masala", qty: 1, total: 150 },
];

export const demoBookings: Booking[] = [
  { room: 102, guest: "Rahul Sharma", date: "2025-01-05", status: "confirmed" },
];
