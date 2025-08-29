export interface AIService {
  id: string;
  name: string;
  description: string;
  endpoint: string;
  isActive: boolean;
  icon: string;
  category: 'astrology' | 'numerology' | 'palmistry' | 'general';
  confidenceThreshold: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface AIResponse {
  intent: string;
  response: string;
  confidence: number;
  serviceId?: string;
}

export interface ChatMessage {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
  serviceId?: string;
  serviceName?: string;
}