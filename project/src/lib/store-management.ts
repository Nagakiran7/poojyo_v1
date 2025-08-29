import { StoreProduct, StoreCategory, StoreOrder, StoreOrderItem } from '../types/admin';

class StoreManagement {
  private products: StoreProduct[] = [
    {
      id: 'prod-1',
      name: 'Tirupati Balaji Laddu',
      description: 'Sacred laddu prasadam from Tirupati temple',
      category: 'Prasad',
      price: 250,
      images: ['🍯'],
      inStock: true,
      stockQuantity: 50,
      sku: 'TBL001',
      tags: ['prasad', 'tirupati', 'laddu'],
      isActive: true,
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date('2024-01-15')
    },
    {
      id: 'prod-2',
      name: '5 Mukhi Rudraksha',
      description: 'Most common Rudraksha for general well-being',
      category: 'Rudraksha',
      price: 500,
      images: ['📿'],
      inStock: true,
      stockQuantity: 25,
      sku: 'RUD005',
      tags: ['rudraksha', '5mukhi', 'spiritual'],
      isActive: true,
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date('2024-01-15')
    }
  ];

  private categories: StoreCategory[] = [
    {
      id: 'cat-1',
      name: 'Prasad',
      description: 'Sacred food offerings from temples',
      isActive: true,
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date('2024-01-15')
    },
    {
      id: 'cat-2',
      name: 'Rudraksha',
      description: 'Sacred beads for spiritual practices',
      isActive: true,
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date('2024-01-15')
    },
    {
      id: 'cat-3',
      name: 'Puja Materials',
      description: 'Essential items for worship and rituals',
      isActive: true,
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date('2024-01-15')
    }
  ];

  private orders: StoreOrder[] = [];
  private listeners: Array<() => void> = [];

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage() {
    try {
      const productsData = localStorage.getItem('store-products');
      const categoriesData = localStorage.getItem('store-categories');
      const ordersData = localStorage.getItem('store-orders');

      if (productsData) {
        this.products = JSON.parse(productsData).map((product: any) => ({
          ...product,
          createdAt: new Date(product.createdAt),
          updatedAt: new Date(product.updatedAt)
        }));
      }

      if (categoriesData) {
        this.categories = JSON.parse(categoriesData).map((category: any) => ({
          ...category,
          createdAt: new Date(category.createdAt),
          updatedAt: new Date(category.updatedAt)
        }));
      }

      if (ordersData) {
        this.orders = JSON.parse(ordersData).map((order: any) => ({
          ...order,
          createdAt: new Date(order.createdAt),
          updatedAt: new Date(order.updatedAt)
        }));
      }
    } catch (error) {
      console.error('Error loading store data from storage:', error);
    }
  }

  private saveToStorage() {
    try {
      localStorage.setItem('store-products', JSON.stringify(this.products));
      localStorage.setItem('store-categories', JSON.stringify(this.categories));
      localStorage.setItem('store-orders', JSON.stringify(this.orders));
    } catch (error) {
      console.error('Error saving store data to storage:', error);
    }
  }

  private notifyListeners() {
    this.listeners.forEach(listener => listener());
  }

  // Product Management
  getProducts(): StoreProduct[] {
    return [...this.products];
  }

  getActiveProducts(): StoreProduct[] {
    return this.products.filter(product => product.isActive && product.inStock);
  }

  getProductById(id: string): StoreProduct | undefined {
    return this.products.find(product => product.id === id);
  }

  addProduct(product: Omit<StoreProduct, 'id' | 'createdAt' | 'updatedAt'>): StoreProduct {
    const newProduct: StoreProduct = {
      ...product,
      id: `prod-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    this.products.push(newProduct);
    this.saveToStorage();
    this.notifyListeners();
    return newProduct;
  }

  updateProduct(id: string, updates: Partial<StoreProduct>): StoreProduct | null {
    const index = this.products.findIndex(product => product.id === id);
    if (index === -1) return null;

    this.products[index] = {
      ...this.products[index],
      ...updates,
      updatedAt: new Date()
    };

    this.saveToStorage();
    this.notifyListeners();
    return this.products[index];
  }

  deleteProduct(id: string): boolean {
    const index = this.products.findIndex(product => product.id === id);
    if (index === -1) return false;

    this.products.splice(index, 1);
    this.saveToStorage();
    this.notifyListeners();
    return true;
  }

  // Category Management
  getCategories(): StoreCategory[] {
    return [...this.categories];
  }

  getActiveCategories(): StoreCategory[] {
    return this.categories.filter(category => category.isActive);
  }

  addCategory(category: Omit<StoreCategory, 'id' | 'createdAt' | 'updatedAt'>): StoreCategory {
    const newCategory: StoreCategory = {
      ...category,
      id: `cat-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    this.categories.push(newCategory);
    this.saveToStorage();
    this.notifyListeners();
    return newCategory;
  }

  updateCategory(id: string, updates: Partial<StoreCategory>): StoreCategory | null {
    const index = this.categories.findIndex(category => category.id === id);
    if (index === -1) return null;

    this.categories[index] = {
      ...this.categories[index],
      ...updates,
      updatedAt: new Date()
    };

    this.saveToStorage();
    this.notifyListeners();
    return this.categories[index];
  }

  deleteCategory(id: string): boolean {
    const index = this.categories.findIndex(category => category.id === id);
    if (index === -1) return false;

    this.categories.splice(index, 1);
    this.saveToStorage();
    this.notifyListeners();
    return true;
  }

  // Order Management
  getOrders(): StoreOrder[] {
    return [...this.orders];
  }

  getOrderById(id: string): StoreOrder | undefined {
    return this.orders.find(order => order.id === id);
  }

  addOrder(order: Omit<StoreOrder, 'id' | 'createdAt' | 'updatedAt'>): StoreOrder {
    const newOrder: StoreOrder = {
      ...order,
      id: `SO${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    this.orders.unshift(newOrder);
    this.saveToStorage();
    this.notifyListeners();
    return newOrder;
  }

  updateOrder(id: string, updates: Partial<StoreOrder>): StoreOrder | null {
    const index = this.orders.findIndex(order => order.id === id);
    if (index === -1) return null;

    this.orders[index] = {
      ...this.orders[index],
      ...updates,
      updatedAt: new Date()
    };

    this.saveToStorage();
    this.notifyListeners();
    return this.orders[index];
  }

  subscribe(listener: () => void): () => void {
    this.listeners.push(listener);
    return () => {
      const index = this.listeners.indexOf(listener);
      if (index > -1) {
        this.listeners.splice(index, 1);
      }
    };
  }

  getStats() {
    return {
      totalProducts: this.products.length,
      activeProducts: this.products.filter(p => p.isActive).length,
      totalCategories: this.categories.length,
      totalOrders: this.orders.length,
      pendingOrders: this.orders.filter(o => o.orderStatus === 'pending').length,
      totalRevenue: this.orders
        .filter(o => o.orderStatus === 'delivered')
        .reduce((sum, o) => sum + o.total, 0)
    };
  }
}

export const storeManagement = new StoreManagement();