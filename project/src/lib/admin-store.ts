import { Admin, AdminPermissions } from '../types/admin';

class AdminStore {
  private admins: Admin[] = [
    {
      id: 'admin-1',
      username: 'superadmin',
      email: 'admin@poojyo.com',
      role: 'superadmin',
      permissions: {
        temples: true,
        templeServices: true,
        templeBookings: true,
        spiritualStore: true,
        userManagement: true,
        reports: true
      },
      isActive: true,
      createdAt: new Date('2023-01-01'),
      updatedAt: new Date('2024-01-15')
    }
  ];
  private listeners: Array<(admins: Admin[]) => void> = [];

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage() {
    try {
      const stored = localStorage.getItem('admins');
      if (stored) {
        const parsed = JSON.parse(stored);
        this.admins = parsed.map((admin: any) => ({
          ...admin,
          createdAt: new Date(admin.createdAt),
          updatedAt: new Date(admin.updatedAt),
        }));
      }
    } catch (error) {
      console.error('Error loading admins from storage:', error);
    }
  }

  private saveToStorage() {
    try {
      localStorage.setItem('admins', JSON.stringify(this.admins));
    } catch (error) {
      console.error('Error saving admins to storage:', error);
    }
  }

  private notifyListeners() {
    this.listeners.forEach(listener => listener([...this.admins]));
  }

  getAdmins(): Admin[] {
    return [...this.admins];
  }

  getActiveAdmins(): Admin[] {
    return this.admins.filter(admin => admin.isActive);
  }

  getAdminById(id: string): Admin | undefined {
    return this.admins.find(admin => admin.id === id);
  }

  getAdminByUsername(username: string): Admin | undefined {
    return this.admins.find(admin => admin.username === username);
  }

  addAdmin(admin: Omit<Admin, 'id' | 'createdAt' | 'updatedAt'>): Admin {
    const newAdmin: Admin = {
      ...admin,
      id: `admin-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.admins.push(newAdmin);
    this.saveToStorage();
    this.notifyListeners();
    return newAdmin;
  }

  updateAdmin(id: string, updates: Partial<Admin>): Admin | null {
    const index = this.admins.findIndex(admin => admin.id === id);
    if (index === -1) return null;

    this.admins[index] = {
      ...this.admins[index],
      ...updates,
      updatedAt: new Date(),
    };

    this.saveToStorage();
    this.notifyListeners();
    return this.admins[index];
  }

  deleteAdmin(id: string): boolean {
    const index = this.admins.findIndex(admin => admin.id === id);
    if (index === -1) return false;

    this.admins.splice(index, 1);
    this.saveToStorage();
    this.notifyListeners();
    return true;
  }

  authenticate(username: string, password: string): Admin | null {
    // Demo authentication - replace with real authentication
    if (username === 'admin' && password === 'poojyo123') {
      return this.getAdminByUsername('superadmin') || null;
    }
    return null;
  }

  subscribe(listener: (admins: Admin[]) => void): () => void {
    this.listeners.push(listener);
    return () => {
      const index = this.listeners.indexOf(listener);
      if (index > -1) {
        this.listeners.splice(index, 1);
      }
    };
  }

  getStats() {
    const total = this.admins.length;
    const active = this.admins.filter(a => a.isActive).length;
    const superadmins = this.admins.filter(a => a.role === 'superadmin').length;
    const subadmins = this.admins.filter(a => a.role === 'subadmin').length;

    return {
      total,
      active,
      superadmins,
      subadmins,
    };
  }
}

export const adminStore = new AdminStore();