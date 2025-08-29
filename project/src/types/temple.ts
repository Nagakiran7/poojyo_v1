export interface Temple {
  id: string;
  name: string;
  address: string;
  coordinates: {
    latitude: number;
    longitude: number;
  };
  description: string;
  photos: string[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface PoojaService {
  id: string;
  templeId: string;
  name: string;
  description: string;
  price: number;
  duration: string;
  timeSlots: string[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface TempleBooking {
  id: string;
  templeId: string;
  serviceId: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  selectedDate: string;
  selectedTime: string;
  specialRequests?: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  paymentStatus: 'pending' | 'paid' | 'refunded';
  totalAmount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface SearchFilters {
  query?: string;
  location?: {
    latitude: number;
    longitude: number;
    radius: number; // in kilometers
  };
  page?: number;
  limit?: number;
}