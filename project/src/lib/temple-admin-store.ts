import { TempleAdmin, TempleAdminPermissions } from '../types/admin';

class TempleAdminStore {
  private templeAdmins: TempleAdmin[] = [];
  private listeners: Array<() => void> = [];

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage() {
    try {
      const stored = localStorage.getItem('templeAdmins');
      if (stored) {
        const parsed = JSON.parse(stored);
        this.templeAdmins = parsed.map((admin: any) => ({
          ...admin,
          createdAt: new Date(admin.createdAt),
          updatedAt: new Date(admin.updatedAt),
        }));
      }
    } catch (error) {
      console.error('Error loading temple admins from storage:', error);
    }
  }

  private saveToStorage() {
    try {
      localStorage.setItem('templeAdmins', JSON.stringify(this.templeAdmins));
    } catch (error) {
      console.error('Error saving temple admins to storage:', error);
    }
  }

  private notifyListeners() {
    this.listeners.forEach(listener => listener());
  }

  getTempleAdmins(): TempleAdmin[] {
    return [...this.templeAdmins];
  }

  getAdminsByTempleId(templeId: string): TempleAdmin[] {
    return this.templeAdmins.filter(admin => admin.templeId === templeId && admin.isActive);
  }

  getTempleAdminById(id: string): TempleAdmin | undefined {
    return this.templeAdmins.find(admin => admin.id === id);
  }

  addTempleAdmin(admin: Omit<TempleAdmin, 'id' | 'createdAt' | 'updatedAt'>): TempleAdmin {
    const newAdmin: TempleAdmin = {
      ...admin,
      id: `temple-admin-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.templeAdmins.push(newAdmin);
    this.saveToStorage();
    this.notifyListeners();
    return newAdmin;
  }

  updateTempleAdmin(id: string, updates: Partial<TempleAdmin>): TempleAdmin | null {
    const index = this.templeAdmins.findIndex(admin => admin.id === id);
    if (index === -1) return null;

    this.templeAdmins[index] = {
      ...this.templeAdmins[index],
      ...updates,
      updatedAt: new Date(),
    };

    this.saveToStorage();
    this.notifyListeners();
    return this.templeAdmins[index];
  }

  deleteTempleAdmin(id: string): boolean {
    const index = this.templeAdmins.findIndex(admin => admin.id === id);
    if (index === -1) return false;

    this.templeAdmins.splice(index, 1);
    this.saveToStorage();
    this.notifyListeners();
    return true;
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
    const total = this.templeAdmins.length;
    const active = this.templeAdmins.filter(a => a.isActive).length;
    const templesWithAdmins = [...new Set(this.templeAdmins.map(a => a.templeId))].length;

    return {
      total,
      active,
      templesWithAdmins,
    };
  }
}

export const templeAdminStore = new TempleAdminStore();