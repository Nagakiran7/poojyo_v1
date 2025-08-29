import { Temple, PoojaService, TempleBooking, SearchFilters } from '../types/temple';

class TempleStore {
  private temples: Temple[] = [
    {
      id: 'temple-1',
      name: 'Shri Ganesha Temple',
      address: 'Sector 15, Noida, Uttar Pradesh, India',
      coordinates: {
        latitude: 28.5937,
        longitude: 77.3629
      },
      description: 'Ancient Ganesha temple known for removing obstacles and blessing devotees with success.',
      photos: ['https://images.pexels.com/photos/2007401/pexels-photo-2007401.jpeg?auto=compress&cs=tinysrgb&w=800'],
      isActive: true,
      createdAt: new Date('2023-01-15'),
      updatedAt: new Date('2024-01-15')
    },
    {
      id: 'temple-2',
      name: 'Lakshmi Narayan Mandir',
      address: 'Connaught Place, New Delhi, India',
      coordinates: {
        latitude: 28.6315,
        longitude: 77.2167
      },
      description: 'Beautiful temple dedicated to Lord Vishnu and Goddess Lakshmi, perfect for prosperity prayers.',
      photos: ['https://images.pexels.com/photos/2007401/pexels-photo-2007401.jpeg?auto=compress&cs=tinysrgb&w=800'],
      isActive: true,
      createdAt: new Date('2023-02-20'),
      updatedAt: new Date('2024-01-10')
    },
    {
      id: 'temple-3',
      name: 'Hanuman Mandir',
      address: 'Karol Bagh, New Delhi, India',
      coordinates: {
        latitude: 28.6519,
        longitude: 77.1909
      },
      description: 'Powerful Hanuman temple known for strength, courage, and protection blessings.',
      photos: ['https://images.pexels.com/photos/2007401/pexels-photo-2007401.jpeg?auto=compress&cs=tinysrgb&w=800'],
      isActive: true,
      createdAt: new Date('2023-03-10'),
      updatedAt: new Date('2024-01-05')
    }
  ];

  private services: PoojaService[] = [
    {
      id: 'service-1',
      templeId: 'temple-1',
      name: 'Ganesha Aarti',
      description: 'Daily evening aarti with prasadam',
      price: 101,
      duration: '30 minutes',
      timeSlots: ['6:00 AM', '12:00 PM', '7:00 PM'],
      isActive: true,
      createdAt: new Date('2023-01-15'),
      updatedAt: new Date('2024-01-15')
    },
    {
      id: 'service-2',
      templeId: 'temple-1',
      name: 'Modak Offering',
      description: 'Special modak offering to Lord Ganesha',
      price: 251,
      duration: '45 minutes',
      timeSlots: ['10:00 AM', '4:00 PM'],
      isActive: true,
      createdAt: new Date('2023-01-15'),
      updatedAt: new Date('2024-01-15')
    },
    {
      id: 'service-3',
      templeId: 'temple-2',
      name: 'Vishnu Sahasranama',
      description: 'Chanting of 1000 names of Lord Vishnu',
      price: 501,
      duration: '1 hour',
      timeSlots: ['8:00 AM', '6:00 PM'],
      isActive: true,
      createdAt: new Date('2023-02-20'),
      updatedAt: new Date('2024-01-10')
    },
    {
      id: 'service-4',
      templeId: 'temple-2',
      name: 'Lakshmi Puja',
      description: 'Special puja for wealth and prosperity',
      price: 751,
      duration: '1.5 hours',
      timeSlots: ['9:00 AM', '5:00 PM'],
      isActive: true,
      createdAt: new Date('2023-02-20'),
      updatedAt: new Date('2024-01-10')
    },
    {
      id: 'service-5',
      templeId: 'temple-3',
      name: 'Hanuman Chalisa',
      description: 'Recitation of Hanuman Chalisa with aarti',
      price: 151,
      duration: '20 minutes',
      timeSlots: ['6:00 AM', '12:00 PM', '6:00 PM', '8:00 PM'],
      isActive: true,
      createdAt: new Date('2023-03-10'),
      updatedAt: new Date('2024-01-05')
    }
  ];

  private bookings: TempleBooking[] = [];
  private listeners: Array<() => void> = [];

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage() {
    try {
      const templesData = localStorage.getItem('temples');
      const servicesData = localStorage.getItem('temple-services');
      const bookingsData = localStorage.getItem('temple-bookings');

      if (templesData) {
        this.temples = JSON.parse(templesData).map((temple: any) => ({
          ...temple,
          createdAt: new Date(temple.createdAt),
          updatedAt: new Date(temple.updatedAt)
        }));
      }

      if (servicesData) {
        this.services = JSON.parse(servicesData).map((service: any) => ({
          ...service,
          createdAt: new Date(service.createdAt),
          updatedAt: new Date(service.updatedAt)
        }));
      }

      if (bookingsData) {
        this.bookings = JSON.parse(bookingsData).map((booking: any) => ({
          ...booking,
          createdAt: new Date(booking.createdAt),
          updatedAt: new Date(booking.updatedAt)
        }));
      }
    } catch (error) {
      console.error('Error loading temple data from storage:', error);
    }
  }

  private saveToStorage() {
    try {
      localStorage.setItem('temples', JSON.stringify(this.temples));
      localStorage.setItem('temple-services', JSON.stringify(this.services));
      localStorage.setItem('temple-bookings', JSON.stringify(this.bookings));
    } catch (error) {
      console.error('Error saving temple data to storage:', error);
    }
  }

  private notifyListeners() {
    this.listeners.forEach(listener => listener());
  }

  // Temple CRUD operations
  getTemples(filters?: SearchFilters): { temples: Temple[], total: number } {
    let filteredTemples = this.temples.filter(temple => temple.isActive);

    // Text search
    if (filters?.query) {
      const query = filters.query.toLowerCase();
      filteredTemples = filteredTemples.filter(temple =>
        temple.name.toLowerCase().includes(query) ||
        temple.address.toLowerCase().includes(query) ||
        temple.description.toLowerCase().includes(query)
      );
    }

    // Location-based search
    if (filters?.location) {
      const { latitude, longitude, radius } = filters.location;
      filteredTemples = filteredTemples.filter(temple => {
        const distance = this.calculateDistance(
          latitude,
          longitude,
          temple.coordinates.latitude,
          temple.coordinates.longitude
        );
        return distance <= radius;
      });
    }

    const total = filteredTemples.length;

    // Pagination
    if (filters?.page && filters?.limit) {
      const startIndex = (filters.page - 1) * filters.limit;
      filteredTemples = filteredTemples.slice(startIndex, startIndex + filters.limit);
    }

    return { temples: filteredTemples, total };
  }

  getTempleById(id: string): Temple | undefined {
    return this.temples.find(temple => temple.id === id);
  }

  addTemple(temple: Omit<Temple, 'id' | 'createdAt' | 'updatedAt'>): Temple {
    const newTemple: Temple = {
      ...temple,
      id: `temple-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    this.temples.push(newTemple);
    this.saveToStorage();
    this.notifyListeners();
    return newTemple;
  }

  updateTemple(id: string, updates: Partial<Temple>): Temple | null {
    const index = this.temples.findIndex(temple => temple.id === id);
    if (index === -1) return null;

    this.temples[index] = {
      ...this.temples[index],
      ...updates,
      updatedAt: new Date()
    };

    this.saveToStorage();
    this.notifyListeners();
    return this.temples[index];
  }

  deleteTemple(id: string): boolean {
    const index = this.temples.findIndex(temple => temple.id === id);
    if (index === -1) return false;

    // Soft delete - mark as inactive
    this.temples[index].isActive = false;
    this.temples[index].updatedAt = new Date();

    this.saveToStorage();
    this.notifyListeners();
    return true;
  }

  // Service CRUD operations
  getServicesByTempleId(templeId: string): PoojaService[] {
    return this.services.filter(service => 
      service.templeId === templeId && service.isActive
    );
  }

  getServiceById(id: string): PoojaService | undefined {
    return this.services.find(service => service.id === id);
  }

  addService(service: Omit<PoojaService, 'id' | 'createdAt' | 'updatedAt'>): PoojaService {
    const newService: PoojaService = {
      ...service,
      id: `service-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    this.services.push(newService);
    this.saveToStorage();
    this.notifyListeners();
    return newService;
  }

  updateService(id: string, updates: Partial<PoojaService>): PoojaService | null {
    const index = this.services.findIndex(service => service.id === id);
    if (index === -1) return null;

    this.services[index] = {
      ...this.services[index],
      ...updates,
      updatedAt: new Date()
    };

    this.saveToStorage();
    this.notifyListeners();
    return this.services[index];
  }

  deleteService(id: string): boolean {
    const index = this.services.findIndex(service => service.id === id);
    if (index === -1) return false;

    // Soft delete - mark as inactive
    this.services[index].isActive = false;
    this.services[index].updatedAt = new Date();

    this.saveToStorage();
    this.notifyListeners();
    return true;
  }

  // Booking CRUD operations
  addBooking(booking: Omit<TempleBooking, 'id' | 'createdAt' | 'updatedAt'>): TempleBooking {
    const newBooking: TempleBooking = {
      ...booking,
      id: `TB${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    this.bookings.unshift(newBooking);
    this.saveToStorage();
    this.notifyListeners();
    return newBooking;
  }

  getBookings(): TempleBooking[] {
    return [...this.bookings];
  }

  getBookingById(id: string): TempleBooking | undefined {
    return this.bookings.find(booking => booking.id === id);
  }

  updateBooking(id: string, updates: Partial<TempleBooking>): TempleBooking | null {
    const index = this.bookings.findIndex(booking => booking.id === id);
    if (index === -1) return null;

    this.bookings[index] = {
      ...this.bookings[index],
      ...updates,
      updatedAt: new Date()
    };

    this.saveToStorage();
    this.notifyListeners();
    return this.bookings[index];
  }

  // Utility methods
  private calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371; // Earth's radius in kilometers
    const dLat = this.toRadians(lat2 - lat1);
    const dLon = this.toRadians(lon2 - lon1);
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(this.toRadians(lat1)) * Math.cos(this.toRadians(lat2)) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  }

  private toRadians(degrees: number): number {
    return degrees * (Math.PI / 180);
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
      totalTemples: this.temples.filter(t => t.isActive).length,
      totalServices: this.services.filter(s => s.isActive).length,
      totalBookings: this.bookings.length,
      pendingBookings: this.bookings.filter(b => b.status === 'pending').length,
      confirmedBookings: this.bookings.filter(b => b.status === 'confirmed').length,
      totalRevenue: this.bookings
        .filter(b => b.status === 'completed')
        .reduce((sum, b) => sum + b.totalAmount, 0)
    };
  }
}

export const templeStore = new TempleStore();