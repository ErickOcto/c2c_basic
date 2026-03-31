// ============================================
// C2C Marketplace — Mock Data
// ============================================

export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice: number;
  description: string;
  category: string;
  brand: string;
  condition: string;
  size: string[];
  colors: string[];
  images: string[];
  emoji: string;
  sellerId: number;
  stock: number;
  status: 'active' | 'inactive' | 'sold_out' | 'deleted';
  rating: number;
  reviewCount: number;
}

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  avatar: string;
  initials: string;
  location: string;
  rating: number;
  walletBalance: number;
  role: 'buyer' | 'seller' | 'admin';
}

export interface Message {
  id: number;
  senderId: number;
  receiverId: number;
  content: string;
  timestamp: string;
  isRead: boolean;
}

export interface Conversation {
  id: number;
  userId: number;
  lastMessage: string;
  timestamp: string;
  unread: number;
}

export interface Order {
  id: number;
  productId: number;
  buyerId: number;
  sellerId: number;
  status: 'pending' | 'paid' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  totalAmount: number;
  shippingCost: number;
  paymentMethod: string;
  trackingNumber: string;
  createdAt: string;
}

export interface Notification {
  id: number;
  type: 'order' | 'chat' | 'system' | 'promo';
  title: string;
  message: string;
  isRead: boolean;
  timestamp: string;
}

export interface Review {
  id: number;
  productId: number;
  userId: number;
  rating: number;
  comment: string;
  date: string;
}

// --- Current User ---
export const currentUser: User = {
  id: 1,
  name: 'Frederick Octoramadhan',
  username: 'frederick_o',
  email: 'frederick@example.com',
  phone: '+62 812-3456-7890',
  avatar: '',
  initials: 'FO',
  location: 'Bandung, Indonesia',
  rating: 4.8,
  walletBalance: 2500000,
  role: 'seller',
};

// --- Users ---
export const users: User[] = [
  currentUser,
  { id: 2, name: 'Sarah Putri', username: 'sarah_p', email: 'sarah@example.com', phone: '+62 813-1111-2222', avatar: '', initials: 'SP', location: 'Jakarta, Indonesia', rating: 4.9, walletBalance: 1800000, role: 'seller' },
  { id: 3, name: 'Ahmad Rizky', username: 'ahmad_r', email: 'ahmad@example.com', phone: '+62 814-3333-4444', avatar: '', initials: 'AR', location: 'Surabaya, Indonesia', rating: 4.6, walletBalance: 950000, role: 'buyer' },
  { id: 4, name: 'Dewi Lestari', username: 'dewi_l', email: 'dewi@example.com', phone: '+62 815-5555-6666', avatar: '', initials: 'DL', location: 'Yogyakarta, Indonesia', rating: 4.7, walletBalance: 3200000, role: 'seller' },
  { id: 5, name: 'Budi Santoso', username: 'budi_s', email: 'budi@example.com', phone: '+62 816-7777-8888', avatar: '', initials: 'BS', location: 'Semarang, Indonesia', rating: 4.5, walletBalance: 500000, role: 'buyer' },
];

// --- Products ---
export const products: Product[] = [
  { id: 1, name: 'Vintage Denim Jacket — Levi\'s Original', price: 350000, originalPrice: 850000, description: 'Authentic Levi\'s denim jacket from the 90s. Excellent condition with natural fading. Size fits true to measurements. Minor wear on cuffs adds to the vintage character.', category: 'Outerwear', brand: 'Levi\'s', condition: 'Good', size: ['S', 'M', 'L'], colors: ['Blue'], images: [], emoji: '🧥', sellerId: 2, stock: 1, status: 'active', rating: 4.8, reviewCount: 23 },
  { id: 2, name: 'Nike Air Max 90 — White/Grey', price: 450000, originalPrice: 1200000, description: 'Pre-loved Nike Air Max 90 in white/grey colorway. Size 42. Worn a few times, still in great condition. Comes with original box.', category: 'Shoes', brand: 'Nike', condition: 'Like New', size: ['42', '43'], colors: ['White', 'Grey'], images: [], emoji: '👟', sellerId: 4, stock: 1, status: 'active', rating: 4.6, reviewCount: 15 },
  { id: 3, name: 'MacBook Pro 2019 — 13" i5', price: 8500000, originalPrice: 18000000, description: 'MacBook Pro 2019 model with Intel i5 processor, 8GB RAM, 256GB SSD. Battery health at 87%. Minor scratch on the bottom case. Comes with charger.', category: 'Electronics', brand: 'Apple', condition: 'Good', size: ['13"'], colors: ['Space Grey'], images: [], emoji: '💻', sellerId: 1, stock: 1, status: 'active', rating: 4.9, reviewCount: 42 },
  { id: 4, name: 'Uniqlo Flannel Shirt — Plaid', price: 120000, originalPrice: 299000, description: 'Uniqlo flannel shirt in red/black plaid pattern. Comfortable and warm. Washed a few times but still maintains its color and shape.', category: 'Shirts', brand: 'Uniqlo', condition: 'Good', size: ['M', 'L', 'XL'], colors: ['Red', 'Black'], images: [], emoji: '👔', sellerId: 2, stock: 3, status: 'active', rating: 4.4, reviewCount: 8 },
  { id: 5, name: 'Canon EOS 700D Camera Body', price: 3200000, originalPrice: 7500000, description: 'Canon EOS 700D camera body only. Shutter count around 15,000. Works perfectly. LCD screen has a minor scratch (barely visible). Great for beginners.', category: 'Electronics', brand: 'Canon', condition: 'Good', size: [], colors: ['Black'], images: [], emoji: '📷', sellerId: 4, stock: 1, status: 'active', rating: 4.7, reviewCount: 31 },
  { id: 6, name: 'Zara Leather Bag — Crossbody', price: 250000, originalPrice: 599000, description: 'Zara faux leather crossbody bag in black. Adjustable strap. Multiple compartments. Used for about 6 months. Very good condition.', category: 'Bags', brand: 'Zara', condition: 'Very Good', size: [], colors: ['Black'], images: [], emoji: '👜', sellerId: 2, stock: 1, status: 'active', rating: 4.5, reviewCount: 12 },
  { id: 7, name: 'Adidas Ultraboost 21 Running Shoes', price: 550000, originalPrice: 2200000, description: 'Adidas Ultraboost 21 in core black. Size 44. Used for casual wear only. Boost sole is still responsive. Great for daily running.', category: 'Shoes', brand: 'Adidas', condition: 'Good', size: ['43', '44'], colors: ['Black'], images: [], emoji: '🏃', sellerId: 1, stock: 1, status: 'active', rating: 4.8, reviewCount: 27 },
  { id: 8, name: 'Vintage Band T-Shirt — Nirvana', price: 180000, originalPrice: 400000, description: 'Authentic vintage Nirvana t-shirt. Soft cotton fabric with classic smiley face print. Some natural fading which adds character.', category: 'T-Shirts', brand: 'Vintage', condition: 'Fair', size: ['M', 'L'], colors: ['Black'], images: [], emoji: '👕', sellerId: 4, stock: 2, status: 'active', rating: 4.3, reviewCount: 19 },
  { id: 9, name: 'Sony WH-1000XM4 Headphones', price: 2100000, originalPrice: 4200000, description: 'Sony WH-1000XM4 noise-cancelling headphones in silver. Excellent sound quality. Battery holds about 25 hours. Comes with carrying case and cables.', category: 'Electronics', brand: 'Sony', condition: 'Like New', size: [], colors: ['Silver'], images: [], emoji: '🎧', sellerId: 1, stock: 1, status: 'active', rating: 4.9, reviewCount: 56 },
  { id: 10, name: 'H&M Oversized Hoodie — Sage Green', price: 95000, originalPrice: 249000, description: 'H&M oversized hoodie in trendy sage green color. Super comfortable and warm. Worn about 5 times. No stains or damage.', category: 'Hoodies', brand: 'H&M', condition: 'Very Good', size: ['S', 'M', 'L'], colors: ['Green'], images: [], emoji: '🧶', sellerId: 2, stock: 2, status: 'active', rating: 4.6, reviewCount: 14 },
  { id: 11, name: 'IKEA Desk Lamp — Minimalist White', price: 75000, originalPrice: 200000, description: 'IKEA minimalist desk lamp in white. LED bulb included. Adjustable arm. Perfect for studying or work desk setup.', category: 'Home', brand: 'IKEA', condition: 'Good', size: [], colors: ['White'], images: [], emoji: '💡', sellerId: 4, stock: 1, status: 'active', rating: 4.2, reviewCount: 6 },
  { id: 12, name: 'Samsung Galaxy S21 — 128GB', price: 4500000, originalPrice: 10000000, description: 'Samsung Galaxy S21 5G in Phantom Gray. 128GB storage. Screen protector and case included. Minor scratches on the back. Battery health is excellent.', category: 'Electronics', brand: 'Samsung', condition: 'Good', size: ['128GB'], colors: ['Grey'], images: [], emoji: '📱', sellerId: 1, stock: 1, status: 'sold_out', rating: 4.7, reviewCount: 38 },
];

// --- Orders ---
export const orders: Order[] = [
  { id: 1001, productId: 1, buyerId: 3, sellerId: 2, status: 'pending', totalAmount: 370000, shippingCost: 20000, paymentMethod: 'E-Wallet', trackingNumber: '', createdAt: '2026-03-31T10:30:00' },
  { id: 1002, productId: 3, buyerId: 5, sellerId: 1, status: 'paid', totalAmount: 8530000, shippingCost: 30000, paymentMethod: 'Virtual Account', trackingNumber: '', createdAt: '2026-03-30T14:15:00' },
  { id: 1003, productId: 7, buyerId: 3, sellerId: 1, status: 'shipped', totalAmount: 575000, shippingCost: 25000, paymentMethod: 'E-Wallet', trackingNumber: 'JNE-2026033112345', createdAt: '2026-03-28T09:00:00' },
  { id: 1004, productId: 9, buyerId: 5, sellerId: 1, status: 'delivered', totalAmount: 2125000, shippingCost: 25000, paymentMethod: 'Virtual Account', trackingNumber: 'JNE-2026032754321', createdAt: '2026-03-25T11:45:00' },
  { id: 1005, productId: 2, buyerId: 3, sellerId: 4, status: 'cancelled', totalAmount: 470000, shippingCost: 20000, paymentMethod: 'E-Wallet', trackingNumber: '', createdAt: '2026-03-29T16:20:00' },
];

// --- Reviews ---
export const reviews: Review[] = [
  { id: 1, productId: 1, userId: 3, rating: 5, comment: 'Amazing vintage jacket! The quality is superb and the fading looks authentic. Very happy with this purchase.', date: '2026-03-20' },
  { id: 2, productId: 1, userId: 5, rating: 4, comment: 'Great jacket, fits perfectly. Delivery was fast too. Only minor point is there was a small stain I wasn\'t told about.', date: '2026-03-18' },
  { id: 3, productId: 3, userId: 3, rating: 5, comment: 'MacBook works like a charm! Battery life is as described. The scratch is barely noticeable. Excellent deal!', date: '2026-03-15' },
  { id: 4, productId: 9, userId: 5, rating: 5, comment: 'These headphones are incredible. Noise cancellation is top-notch. Feels brand new. Highly recommended seller!', date: '2026-03-22' },
];

// --- Conversations ---
export const conversations: Conversation[] = [
  { id: 1, userId: 2, lastMessage: 'Is the jacket still available?', timestamp: '2026-03-31T09:15:00', unread: 2 },
  { id: 2, userId: 3, lastMessage: 'Thanks for the fast shipping!', timestamp: '2026-03-30T18:30:00', unread: 0 },
  { id: 3, userId: 4, lastMessage: 'Can you do Rp 3,000,000 for the camera?', timestamp: '2026-03-30T14:00:00', unread: 1 },
  { id: 4, userId: 5, lastMessage: 'Package received, looks great!', timestamp: '2026-03-29T20:45:00', unread: 0 },
];

// --- Messages ---
export const messages: Message[] = [
  { id: 1, senderId: 2, receiverId: 1, content: 'Hi! Is the vintage denim jacket still available?', timestamp: '2026-03-31T09:10:00', isRead: false },
  { id: 2, senderId: 2, receiverId: 1, content: 'I\'m interested in buying it for my collection.', timestamp: '2026-03-31T09:15:00', isRead: false },
  { id: 3, senderId: 1, receiverId: 3, content: 'Your MacBook has been shipped! Tracking: JNE-2026033112345', timestamp: '2026-03-30T10:00:00', isRead: true },
  { id: 4, senderId: 3, receiverId: 1, content: 'Thanks for the fast shipping!', timestamp: '2026-03-30T18:30:00', isRead: true },
  { id: 5, senderId: 4, receiverId: 1, content: 'I saw the Canon 700D listing. Can you do Rp 3,000,000?', timestamp: '2026-03-30T14:00:00', isRead: false },
  { id: 6, senderId: 5, receiverId: 1, content: 'Package received, the headphones look great!', timestamp: '2026-03-29T20:45:00', isRead: true },
];

// --- Notifications ---
export const notifications: Notification[] = [
  { id: 1, type: 'order', title: 'New Order Received', message: 'Budi Santoso ordered your MacBook Pro 2019', isRead: false, timestamp: '2026-03-31T10:30:00' },
  { id: 2, type: 'chat', title: 'New Message', message: 'Sarah Putri sent you a message about Vintage Denim Jacket', isRead: false, timestamp: '2026-03-31T09:15:00' },
  { id: 3, type: 'order', title: 'Order Shipped', message: 'Your order for Adidas Ultraboost has been shipped', isRead: true, timestamp: '2026-03-30T14:00:00' },
  { id: 4, type: 'system', title: 'Welcome to C2C!', message: 'Complete your profile to start selling preloved items', isRead: true, timestamp: '2026-03-28T08:00:00' },
  { id: 5, type: 'order', title: 'Order Delivered', message: 'Sony WH-1000XM4 has been delivered to Budi Santoso', isRead: true, timestamp: '2026-03-27T16:00:00' },
  { id: 6, type: 'promo', title: 'Flash Sale!', message: 'Up to 50% off on electronics this weekend. Don\'t miss out!', isRead: false, timestamp: '2026-03-31T07:00:00' },
];

// --- Categories ---
export const categories = [
  { name: 'Outerwear', emoji: '🧥', count: 42 },
  { name: 'Shoes', emoji: '👟', count: 78 },
  { name: 'Electronics', emoji: '📱', count: 56 },
  { name: 'Shirts', emoji: '👔', count: 93 },
  { name: 'Bags', emoji: '👜', count: 34 },
  { name: 'T-Shirts', emoji: '👕', count: 121 },
  { name: 'Hoodies', emoji: '🧶', count: 47 },
  { name: 'Home', emoji: '🏠', count: 29 },
];

// --- Helpers ---
export function formatPrice(price: number): string {
  return `Rp ${price.toLocaleString('id-ID')}`;
}

export function getUser(id: number): User | undefined {
  return users.find(u => u.id === id);
}

export function getProduct(id: number): Product | undefined {
  return products.find(p => p.id === id);
}

export function timeAgo(timestamp: string): string {
  const now = new Date();
  const date = new Date(timestamp);
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  if (seconds < 60) return 'Just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}
