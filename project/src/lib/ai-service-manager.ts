import { AIService, AIResponse } from '../types/ai-service';

class AIServiceManager {
  private services: AIService[] = [
    {
      id: 'general-assistant',
      name: 'General Spiritual Assistant',
      description: 'General spiritual guidance and assistance',
      endpoint: 'https://ai.supertool.build/api/v1/prediction/749f2447-d2b1-4aa1-9b9b-44bcf7fe2f6c',
      isActive: true,
      icon: '🕉️',
      category: 'general',
      confidenceThreshold: 0.7,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: 'astrology-expert',
      name: 'Astrology Expert',
      description: 'Specialized in horoscope readings and astrological guidance',
      endpoint: 'https://ai.supertool.build/api/v1/prediction/749f2447-d2b1-4aa1-9b9b-44bcf7fe2f6c',
      isActive: true,
      icon: '⭐',
      category: 'astrology',
      confidenceThreshold: 0.8,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: 'kundli-horoscope-agent',
      name: 'AI Kundli & Personalized Horoscopes',
      description: 'Generate instant Kundli, horoscope predictions, and dosha detection',
      endpoint: 'http://localhost:5000',
      isActive: true,
      icon: '🔮',
      category: 'astrology',
      confidenceThreshold: 0.9,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: 'numerology-specialist',
      name: 'Numerology Specialist',
      description: 'Expert in numerological analysis and life path guidance',
      endpoint: 'https://ai.supertool.build/api/v1/prediction/749f2447-d2b1-4aa1-9b9b-44bcf7fe2f6c',
      isActive: true,
      icon: '🔢',
      category: 'numerology',
      confidenceThreshold: 0.8,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: 'palmistry-reader',
      name: 'Palmistry Reader',
      description: 'Palm reading and hand analysis expert',
      endpoint: 'https://ai.supertool.build/api/v1/prediction/749f2447-d2b1-4aa1-9b9b-44bcf7fe2f6c',
      isActive: false,
      icon: '🤚',
      category: 'palmistry',
      confidenceThreshold: 0.75,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];

  getServices(): AIService[] {
    return this.services;
  }

  getActiveServices(): AIService[] {
    return this.services.filter(service => service.isActive);
  }

  getServiceById(id: string): AIService | undefined {
    return this.services.find(service => service.id === id);
  }

  addService(service: Omit<AIService, 'id' | 'createdAt' | 'updatedAt'>): AIService {
    const newService: AIService = {
      ...service,
      id: `service-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.services.push(newService);
    return newService;
  }

  updateService(id: string, updates: Partial<AIService>): AIService | null {
    const index = this.services.findIndex(service => service.id === id);
    if (index === -1) return null;

    this.services[index] = {
      ...this.services[index],
      ...updates,
      updatedAt: new Date(),
    };
    return this.services[index];
  }

  deleteService(id: string): boolean {
    const index = this.services.findIndex(service => service.id === id);
    if (index === -1) return false;

    this.services.splice(index, 1);
    return true;
  }

  async queryService(serviceId: string, question: string): Promise<AIResponse> {
    const service = this.getServiceById(serviceId);
    if (!service || !service.isActive) {
      throw new Error('Service not found or inactive');
    }

    try {
      console.log(`Querying ${service.name} with endpoint: ${service.endpoint}`);
      
      // Handle Kundli Agent differently
      if (serviceId === 'kundli-horoscope-agent') {
        return await this.queryKundliAgent(service, question);
      }
      
      const response = await fetch(service.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ question }),
      });

      if (!response.ok) {
        throw new Error(`AI service request failed: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      console.log('AI Response:', data);
      
      return this.parseAIResponse(data, question, serviceId);
    } catch (error) {
      console.error('AI service error:', error);
      return {
        intent: 'unknown',
        response: `I apologize, but I'm having trouble connecting to the ${service.name} service. Please try again later.`,
        confidence: 0,
        serviceId,
      };
    }
  }

  private async queryKundliAgent(service: AIService, question: string): Promise<AIResponse> {
    try {
      // Analyze the question to determine the appropriate endpoint
      const lowerQuestion = question.toLowerCase();
      
      if (lowerQuestion.includes('kundli') || lowerQuestion.includes('birth chart') || lowerQuestion.includes('natal chart')) {
        return {
          intent: 'kundli_generation',
          response: 'I can generate your Kundli (birth chart) for you! I need your birth details: full name, date of birth (YYYY-MM-DD), time of birth (HH:MM), and place of birth. Please provide these details and I\'ll create your personalized Kundli with planetary positions, houses, and astrological insights.',
          confidence: 0.9,
          serviceId: service.id,
        };
      }
      
      if (lowerQuestion.includes('horoscope') || lowerQuestion.includes('prediction') || lowerQuestion.includes('daily') || lowerQuestion.includes('weekly') || lowerQuestion.includes('monthly')) {
        return {
          intent: 'horoscope_prediction',
          response: 'I can provide personalized horoscope predictions for you! I offer daily, weekly, monthly, and yearly predictions based on your birth chart. Please share your birth details (date, time, and place of birth) and let me know what type of prediction you\'d like (daily/weekly/monthly/yearly).',
          confidence: 0.9,
          serviceId: service.id,
        };
      }
      
      if (lowerQuestion.includes('dosha') || lowerQuestion.includes('mangal') || lowerQuestion.includes('kaal sarp') || lowerQuestion.includes('pitru')) {
        return {
          intent: 'dosha_detection',
          response: 'I can analyze your birth chart for doshas (astrological afflictions) and provide remedies! I check for Mangal Dosh, Kaal Sarp Dosh, Pitru Dosh, Shani Dosh, and Rahu Dosh. Please provide your birth details (date, time, and place of birth) for a comprehensive dosha analysis with personalized remedies.',
          confidence: 0.9,
          serviceId: service.id,
        };
      }
      
      if (lowerQuestion.includes('compatibility') || lowerQuestion.includes('marriage') || lowerQuestion.includes('match')) {
        return {
          intent: 'compatibility_check',
          response: 'I can check marriage compatibility between two people using Vedic astrology! I analyze Rashi and Nakshatra compatibility using the traditional Ashtakoot system. Please provide birth details for both persons (name, date, time, and place of birth) for a detailed compatibility analysis.',
          confidence: 0.9,
          serviceId: service.id,
        };
      }
      
      // General astrology question
      return {
        intent: 'astrology_general',
        response: 'I\'m your AI Kundli & Horoscope specialist! I can help you with:\n\n🔮 **Kundli Generation** - Complete birth chart with planetary positions\n⭐ **Horoscope Predictions** - Daily, weekly, monthly, yearly forecasts\n\nWhat would you like to explore? Just ask me about any of these services!',
        confidence: 0.8,
        serviceId: service.id,
      };
      
    } catch (error) {
      console.error('Kundli Agent error:', error);
      return {
        intent: 'error',
        response: 'I apologize, but I\'m having trouble with the Kundli service right now. Please try again later.',
        confidence: 0,
        serviceId: service.id,
      };
    }
  }
  private parseAIResponse(data: any, originalQuestion: string, serviceId: string): AIResponse {
    // Handle different response formats from AI services
    const response = data.response || data.message || data.answer || data.text || 'I received your message but couldn\'t generate a proper response.';
    
    // Intent mapping based on keywords
    const intentMap = {
      'book priest': '/book/priest',
      'book puja': '/book/priest',
      'astrology': '/consult/astrology',
      'horoscope': '/consult/astrology',
      'kundli': '/consult/astrology',
      'prasad': '/store',
      'store': '/store',
      'buy': '/store',
      'shop': '/store',
      'rudraksha': '/store',
      'gemstone': '/store',
      'yantra': '/store',
      'my orders': '/user/orders',
      'order history': '/user/orders',
    };

    let detectedIntent = 'chat';
    let confidence = 0.5;

    const lowerQuestion = originalQuestion.toLowerCase();
    for (const [keyword, intent] of Object.entries(intentMap)) {
      if (lowerQuestion.includes(keyword)) {
        detectedIntent = intent;
        confidence = 0.8;
        break;
      }
    }

    return {
      intent: detectedIntent,
      response: response,
      confidence,
      serviceId,
    };
  }
}

export const aiServiceManager = new AIServiceManager();