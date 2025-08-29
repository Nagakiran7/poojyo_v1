export interface Admin {
  id: string;
  username: string;
  email: string;
  password?: string; // For demo purposes
  role: 'superadmin' | 'subadmin';
  permissions: AdminPermissions;
  assignedTemples?: string[]; // Temple IDs for sub-admins
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface AdminPermissions {
  temples: boolean;
  templeServices: boolean;
  templeBookings: boolean;
  spiritualStore: boolean;
  userManagement: boolean;
  reports: boolean;
}

export interface TempleAdmin {
  id: string;
  templeId: string;
  adminId: string;
  adminName: string;
  adminEmail: string;
  adminPhone: string;
  username: string;
  password: string; // For demo purposes
  permissions: TempleAdminPermissions;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface TempleAdminPermissions {
  manageServices: boolean;
  manageBookings: boolean;
  viewReports: boolean;
  manageTimings: boolean;
}

export interface StoreProduct {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  originalPrice?: number;
  images: string[];
  inStock: boolean;
  stockQuantity: number;
  sku: string;
  tags: string[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface StoreCategory {
  id: string;
  name: string;
  description: string;
  image?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface StoreOrder {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  shippingAddress: string;
  items: StoreOrderItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  paymentMethod: 'cod' | 'phonepe';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  orderStatus: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  transactionId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface StoreOrderItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  total: number;
}

export interface PaymentRequest {
  amount: number;
  orderId: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  returnUrl: string;
  callbackUrl: string;
}

export interface PaymentResponse {
  success: boolean;
  transactionId?: string;
  paymentUrl?: string;
  error?: string;
  status?: string;
  amount?: number;
}