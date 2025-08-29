export interface Priest {
  id: string;
  name: string;
  email: string;
  phone: string;
  experience: number; // years
  specializations: string[];
  languages: string[];
  rating: number;
  totalBookings: number;
  isActive: boolean;
  profileImage?: string;
  address: string;
  certifications: string[];
  availability: {
    [key: string]: string[]; // day: time slots
  };
  pricePerHour: number;
  bio: string;
  createdAt: Date;
  updatedAt: Date;
}

class PriestStore {
  private priests: Priest[] = [
    {
      id: 'priest-1',
      name: 'Pandit Ravi Sharma',
      email: 'ravi.sharma@poojyo.com',
      phone: '+91 98765 43210',
      experience: 15,
      specializations: ['Ganesha Puja', 'Satyanarayana Puja', 'Griha Pravesha', 'Rudrabhishekam'],
      languages: ['Hindi', 'English', 'Sanskrit'],
      rating: 4.8,
      totalBookings: 234,
      isActive: true,
      address: 'Sector 15, Noida, UP',
      certifications: ['Vedic Studies Certificate', 'Temple Priest Certification'],
      availability: {
        'Monday': ['6:00 AM - 8:00 AM', '10:00 AM - 12:00 PM', '4:00 PM - 6:00 PM'],
        'Tuesday': ['6:00 AM - 8:00 AM', '10:00 AM - 12:00 PM', '4:00 PM - 6:00 PM'],
        'Wednesday': ['6:00 AM - 8:00 AM', '10:00 AM - 12:00 PM', '4:00 PM - 6:00 PM'],
        'Thursday': ['6:00 AM - 8:00 AM', '10:00 AM - 12:00 PM', '4:00 PM - 6:00 PM'],
        'Friday': ['6:00 AM - 8:00 AM', '10:00 AM - 12:00 PM', '4:00 PM - 6:00 PM'],
        'Saturday': ['6:00 AM - 10:00 AM', '2:00 PM - 8:00 PM'],
        'Sunday': ['6:00 AM - 10:00 AM', '2:00 PM - 8:00 PM'],
      },
      pricePerHour: 500,
      bio: 'Experienced Vedic priest with 15+ years of expertise in traditional Hindu ceremonies and rituals.',
      createdAt: new Date('2023-01-15'),
      updatedAt: new Date('2024-01-15'),
    },
    {
      id: 'priest-2',
      name: 'Dr. Sunita Acharya',
      email: 'sunita.acharya@poojyo.com',
      phone: '+91 98765 43211',
      experience: 12,
      specializations: ['Lakshmi Puja', 'Durga Puja', 'Saraswati Puja', 'Navagraha Puja'],
      languages: ['Hindi', 'English', 'Sanskrit', 'Bengali'],
      rating: 4.9,
      totalBookings: 189,
      isActive: true,
      address: 'Dwarka, New Delhi',
      certifications: ['PhD in Sanskrit', 'Vedic Astrology Certificate'],
      availability: {
        'Monday': ['8:00 AM - 10:00 AM', '2:00 PM - 4:00 PM', '6:00 PM - 8:00 PM'],
        'Tuesday': ['8:00 AM - 10:00 AM', '2:00 PM - 4:00 PM', '6:00 PM - 8:00 PM'],
        'Wednesday': ['8:00 AM - 10:00 AM', '2:00 PM - 4:00 PM', '6:00 PM - 8:00 PM'],
        'Thursday': ['8:00 AM - 10:00 AM', '2:00 PM - 4:00 PM', '6:00 PM - 8:00 PM'],
        'Friday': ['8:00 AM - 10:00 AM', '2:00 PM - 4:00 PM', '6:00 PM - 8:00 PM'],
        'Saturday': ['8:00 AM - 12:00 PM', '4:00 PM - 8:00 PM'],
        'Sunday': ['8:00 AM - 12:00 PM', '4:00 PM - 8:00 PM'],
      },
      pricePerHour: 600,
      bio: 'PhD in Sanskrit with specialization in Goddess worship and women-centric rituals.',
      createdAt: new Date('2023-03-20'),
      updatedAt: new Date('2024-01-10'),
    },
    {
      id: 'priest-3',
      name: 'Acharya Vikash Joshi',
      email: 'vikash.joshi@poojyo.com',
      phone: '+91 98765 43212',
      experience: 20,
      specializations: ['Shiva Puja', 'Homa Ceremonies', 'Ancestral Rituals', 'Vastu Shanti'],
      languages: ['Hindi', 'English', 'Gujarati'],
      rating: 4.7,
      totalBookings: 312,
      isActive: true,
      address: 'Ahmedabad, Gujarat',
      certifications: ['Traditional Vedic Studies', 'Fire Ritual Specialist'],
      availability: {
        'Monday': ['6:00 AM - 8:00 AM', '12:00 PM - 2:00 PM', '6:00 PM - 8:00 PM'],
        'Tuesday': ['6:00 AM - 8:00 AM', '12:00 PM - 2:00 PM', '6:00 PM - 8:00 PM'],
        'Wednesday': ['6:00 AM - 8:00 AM', '12:00 PM - 2:00 PM', '6:00 PM - 8:00 PM'],
        'Thursday': ['6:00 AM - 8:00 AM', '12:00 PM - 2:00 PM', '6:00 PM - 8:00 PM'],
        'Friday': ['6:00 AM - 8:00 AM', '12:00 PM - 2:00 PM', '6:00 PM - 8:00 PM'],
        'Saturday': ['6:00 AM - 10:00 AM', '4:00 PM - 8:00 PM'],
        'Sunday': ['6:00 AM - 10:00 AM', '4:00 PM - 8:00 PM'],
      },
      pricePerHour: 700,
      bio: 'Senior Acharya with 20+ years of experience in complex Vedic rituals and fire ceremonies.',
      createdAt: new Date('2022-11-10'),
      updatedAt: new Date('2024-01-05'),
    },
  ];
  private listeners: Array<(priests: Priest[]) => void> = [];

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage() {
    try {
      const stored = localStorage.getItem('priests');
      if (stored) {
        const parsed = JSON.parse(stored);
        this.priests = parsed.map((priest: any) => ({
          ...priest,
          createdAt: new Date(priest.createdAt),
          updatedAt: new Date(priest.updatedAt),
        }));
      }
    } catch (error) {
      console.error('Error loading priests from storage:', error);
    }
  }

  private saveToStorage() {
    try {
      localStorage.setItem('priests', JSON.stringify(this.priests));
    } catch (error) {
      console.error('Error saving priests to storage:', error);
    }
  }

  private notifyListeners() {
    this.listeners.forEach(listener => listener([...this.priests]));
  }

  getPriests(): Priest[] {
    return [...this.priests];
  }

  getActivePriests(): Priest[] {
    return this.priests.filter(priest => priest.isActive);
  }

  getPriestById(id: string): Priest | undefined {
    return this.priests.find(priest => priest.id === id);
  }

  addPriest(priest: Omit<Priest, 'id' | 'createdAt' | 'updatedAt' | 'totalBookings' | 'rating'>): Priest {
    const newPriest: Priest = {
      ...priest,
      id: `priest-${Date.now()}`,
      totalBookings: 0,
      rating: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.priests.push(newPriest);
    this.saveToStorage();
    this.notifyListeners();
    return newPriest;
  }

  updatePriest(id: string, updates: Partial<Priest>): Priest | null {
    const index = this.priests.findIndex(priest => priest.id === id);
    if (index === -1) return null;

    this.priests[index] = {
      ...this.priests[index],
      ...updates,
      updatedAt: new Date(),
    };

    this.saveToStorage();
    this.notifyListeners();
    return this.priests[index];
  }

  deletePriest(id: string): boolean {
    const index = this.priests.findIndex(priest => priest.id === id);
    if (index === -1) return false;

    this.priests.splice(index, 1);
    this.saveToStorage();
    this.notifyListeners();
    return true;
  }

  subscribe(listener: (priests: Priest[]) => void): () => void {
    this.listeners.push(listener);
    return () => {
      const index = this.listeners.indexOf(listener);
      if (index > -1) {
        this.listeners.splice(index, 1);
      }
    };
  }

  getStats() {
    const total = this.priests.length;
    const active = this.priests.filter(p => p.isActive).length;
    const inactive = total - active;
    const avgRating = this.priests.reduce((sum, p) => sum + p.rating, 0) / total;
    const totalBookings = this.priests.reduce((sum, p) => sum + p.totalBookings, 0);

    return {
      total,
      active,
      inactive,
      avgRating: isNaN(avgRating) ? 0 : avgRating,
      totalBookings,
    };
  }
}

export const priestStore = new PriestStore();