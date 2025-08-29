export interface PriestBooking {
  id: string;
  serviceId: string;
  serviceName: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  customerAddress: string;
  selectedDate: string;
  selectedTime: string;
  specialRequests?: string;
  price: number;
  status: 'pending' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled';
  createdAt: Date;
  updatedAt: Date;
  priestAssigned?: string;
  paymentStatus: 'pending' | 'paid' | 'refunded';
}

class BookingStore {
  private bookings: PriestBooking[] = [];
  private listeners: Array<(bookings: PriestBooking[]) => void> = [];

  constructor() {
    // Load bookings from localStorage on initialization
    this.loadFromStorage();
  }

  private loadFromStorage() {
    try {
      const stored = localStorage.getItem('priestBookings');
      if (stored) {
        const parsed = JSON.parse(stored);
        this.bookings = parsed.map((booking: any) => ({
          ...booking,
          createdAt: new Date(booking.createdAt),
          updatedAt: new Date(booking.updatedAt),
        }));
      }
    } catch (error) {
      console.error('Error loading bookings from storage:', error);
    }
  }

  private saveToStorage() {
    try {
      localStorage.setItem('priestBookings', JSON.stringify(this.bookings));
    } catch (error) {
      console.error('Error saving bookings to storage:', error);
    }
  }

  private notifyListeners() {
    this.listeners.forEach(listener => listener([...this.bookings]));
  }

  addBooking(booking: Omit<PriestBooking, 'id' | 'createdAt' | 'updatedAt' | 'status' | 'paymentStatus'>): PriestBooking {
    const newBooking: PriestBooking = {
      ...booking,
      id: `PB${Date.now()}`,
      status: 'pending',
      paymentStatus: 'pending',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.bookings.unshift(newBooking); // Add to beginning for latest first
    this.saveToStorage();
    this.notifyListeners();
    return newBooking;
  }

  updateBooking(id: string, updates: Partial<PriestBooking>): PriestBooking | null {
    const index = this.bookings.findIndex(booking => booking.id === id);
    if (index === -1) return null;

    this.bookings[index] = {
      ...this.bookings[index],
      ...updates,
      updatedAt: new Date(),
    };

    this.saveToStorage();
    this.notifyListeners();
    return this.bookings[index];
  }

  getBookings(): PriestBooking[] {
    return [...this.bookings];
  }

  getBookingById(id: string): PriestBooking | undefined {
    return this.bookings.find(booking => booking.id === id);
  }

  getBookingsByStatus(status: PriestBooking['status']): PriestBooking[] {
    return this.bookings.filter(booking => booking.status === status);
  }

  getBookingsByDateRange(startDate: Date, endDate: Date): PriestBooking[] {
    return this.bookings.filter(booking => {
      const bookingDate = new Date(booking.selectedDate);
      return bookingDate >= startDate && bookingDate <= endDate;
    });
  }

  getTodaysBookings(): PriestBooking[] {
    const today = new Date();
    const todayStr = today.toISOString().split('T')[0];
    return this.bookings.filter(booking => booking.selectedDate === todayStr);
  }

  getStats() {
    const total = this.bookings.length;
    const pending = this.bookings.filter(b => b.status === 'pending').length;
    const confirmed = this.bookings.filter(b => b.status === 'confirmed').length;
    const completed = this.bookings.filter(b => b.status === 'completed').length;
    const cancelled = this.bookings.filter(b => b.status === 'cancelled').length;
    const totalRevenue = this.bookings
      .filter(b => b.status === 'completed')
      .reduce((sum, b) => sum + b.price, 0);

    return {
      total,
      pending,
      confirmed,
      completed,
      cancelled,
      totalRevenue,
    };
  }

  subscribe(listener: (bookings: PriestBooking[]) => void): () => void {
    this.listeners.push(listener);
    return () => {
      const index = this.listeners.indexOf(listener);
      if (index > -1) {
        this.listeners.splice(index, 1);
      }
    };
  }

  deleteBooking(id: string): boolean {
    const index = this.bookings.findIndex(booking => booking.id === id);
    if (index === -1) return false;

    this.bookings.splice(index, 1);
    this.saveToStorage();
    this.notifyListeners();
    return true;
  }
}

export const bookingStore = new BookingStore();