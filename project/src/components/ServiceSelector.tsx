import { useState } from 'react';
import { AIService } from '../types/ai-service';
import { aiServiceManager } from '../lib/ai-service-manager';

interface ServiceSelectorProps {
  selectedServiceId: string | null;
  onServiceSelect: (serviceId: string) => void;
}

export default function ServiceSelector({ selectedServiceId, onServiceSelect }: ServiceSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const activeServices = aiServiceManager.getActiveServices();
  const selectedService = selectedServiceId ? aiServiceManager.getServiceById(selectedServiceId) : null;

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors"
      >
        <span className="text-lg">{selectedService?.icon || '🕉️'}</span>
        <span className="text-sm font-medium text-gray-700">
          {selectedService?.name || 'Select Service'}
        </span>
        <span className="text-gray-400">▼</span>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-10">
          <div className="p-2">
            {activeServices.map((service) => (
              <button
                key={service.id}
                onClick={() => {
                  onServiceSelect(service.id);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left hover:bg-gray-50 transition-colors ${
                  selectedServiceId === service.id ? 'bg-orange-50 text-orange-700' : 'text-gray-700'
                }`}
              >
                <span className="text-lg">{service.icon}</span>
                <div>
                  <div className="font-medium text-sm">{service.name}</div>
                  <div className="text-xs text-gray-500">{service.description}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}