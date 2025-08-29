interface AuthUser {
  id: string;
  username: string;
  email: string;
  role: 'superadmin' | 'temple-admin';
  permissions: any;
  assignedTemples?: string[];
  templeId?: string; // For temple admins
  templeName?: string; // For temple admins
}

class AuthStore {
  private currentUser: AuthUser | null = null;
  private listeners: Array<(user: AuthUser | null) => void> = [];

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage() {
    try {
      const stored = localStorage.getItem('currentUser');
      if (stored) {
        this.currentUser = JSON.parse(stored);
      }
    } catch (error) {
      console.error('Error loading auth data:', error);
    }
  }

  private saveToStorage() {
    try {
      if (this.currentUser) {
        localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
      } else {
        localStorage.removeItem('currentUser');
      }
    } catch (error) {
      console.error('Error saving auth data:', error);
    }
  }

  private notifyListeners() {
    this.listeners.forEach(listener => listener(this.currentUser));
  }

  async login(username: string, password: string): Promise<{ success: boolean; user?: AuthUser; error?: string }> {
    try {
      // Check super admin credentials
      if (username === 'admin' && password === 'poojyo123') {
        this.currentUser = {
          id: 'admin-1',
          username: 'admin',
          email: 'admin@poojyo.com',
          role: 'superadmin',
          permissions: {
            temples: true,
            templeServices: true,
            templeBookings: true,
            spiritualStore: true,
            userManagement: true,
            reports: true
          }
        };
        
        this.saveToStorage();
        this.notifyListeners();
        return { success: true, user: this.currentUser };
      }

      // Check temple admin credentials
      const templeAdmins = this.getTempleAdmins();
      const templeAdmin = templeAdmins.find(admin => 
        admin.username === username && admin.password === password && admin.isActive
      );

      if (templeAdmin) {
        // Get temple details
        const { templeStore } = await import('./temple-store');
        const temple = templeStore.getTempleById(templeAdmin.templeId);
        
        this.currentUser = {
          id: templeAdmin.id,
          username: templeAdmin.username,
          email: templeAdmin.adminEmail,
          role: 'temple-admin',
          permissions: templeAdmin.permissions,
          templeId: templeAdmin.templeId,
          templeName: temple?.name || 'Unknown Temple'
        };
        
        this.saveToStorage();
        this.notifyListeners();
        return { success: true, user: this.currentUser };
      }

      return { success: false, error: 'Invalid credentials' };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: 'Login failed' };
    }
  }

  logout() {
    this.currentUser = null;
    localStorage.removeItem('currentUser');
    localStorage.removeItem('adminToken');
    this.notifyListeners();
  }

  getCurrentUser(): AuthUser | null {
    return this.currentUser;
  }

  isAuthenticated(): boolean {
    return this.currentUser !== null;
  }

  isSuperAdmin(): boolean {
    return this.currentUser?.role === 'superadmin';
  }

  isTempleAdmin(): boolean {
    return this.currentUser?.role === 'temple-admin';
  }

  getAssignedTempleId(): string | null {
    return this.currentUser?.templeId || null;
  }

  hasPermission(permission: string): boolean {
    if (!this.currentUser) return false;
    if (this.isSuperAdmin()) return true; // Super admin has all permissions
    
    return this.currentUser.permissions[permission] || false;
  }

  private getTempleAdmins() {
    try {
      const stored = localStorage.getItem('templeAdmins');
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (error) {
      console.error('Error loading temple admins:', error);
    }
    return [];
  }

  subscribe(listener: (user: AuthUser | null) => void): () => void {
    this.listeners.push(listener);
    return () => {
      const index = this.listeners.indexOf(listener);
      if (index > -1) {
        this.listeners.splice(index, 1);
      }
    };
  }
}

export const authStore = new AuthStore();