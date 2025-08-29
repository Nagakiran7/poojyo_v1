import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mic, Send, X, Calendar, MapPin, Clock, User } from 'lucide-react';
import { aiServiceManager } from '../lib/ai-service-manager';
import { voiceService } from '../lib/voice-service';
import { ChatMessage } from '../types/ai-service';
import ServiceSelector from './ServiceSelector';

interface VoiceAssistantProps {
  onClose: () => void;
}

interface BirthDetails {
  name: string;
  dateOfBirth: string;
  timeOfBirth: string;
  placeOfBirth: string;
}

export default function VoiceAssistant({ onClose }: VoiceAssistantProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [inputText, setInputText] = useState('');
  const [selectedServiceId, setSelectedServiceId] = useState<string>('general-assistant');
  const [showBirthDetailsForm, setShowBirthDetailsForm] = useState(false);
  const [birthDetails, setBirthDetails] = useState<BirthDetails>({
    name: '',
    dateOfBirth: '',
    timeOfBirth: '',
    placeOfBirth: ''
  });
  const [collectingDetails, setCollectingDetails] = useState<string | null>(null);
  const [isGeneratingKundli, setIsGeneratingKundli] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    // Welcome message
    const welcomeMessage = 'Namaste! I\'m your spiritual assistant. Select a service above and ask me anything!';
    addMessage(welcomeMessage, false);
  }, []);

  const addMessage = (text: string, isUser: boolean, serviceId?: string) => {
    const service = serviceId ? aiServiceManager.getServiceById(serviceId) : null;
    const message: ChatMessage = {
      id: Date.now().toString(),
      text,
      isUser,
      timestamp: new Date(),
      serviceId,
      serviceName: service?.name,
    };
    setMessages(prev => [...prev, message]);
  };

  const handleVoiceInput = async () => {
    if (isListening) {
      voiceService.stopListening();
      setIsListening(false);
      return;
    }

    try {
      setIsListening(true);
      const transcript = await voiceService.startListening();
      setIsListening(false);
      
      if (transcript) {
        await processInput(transcript);
      }
    } catch (error) {
      setIsListening(false);
      addMessage('Sorry, I couldn\'t hear you clearly. Please try again or type your message.', false);
    }
  };

  const handleTextInput = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    
    await processInput(inputText);
    setInputText('');
  };

  const processInput = async (input: string) => {
    addMessage(input, true, selectedServiceId);
    setIsProcessing(true);

    try {
      // Check if user wants kundli generation
      const lowerInput = input.toLowerCase();
      if ((lowerInput.includes('kundli') || lowerInput.includes('birth chart') || lowerInput.includes('natal chart')) && selectedServiceId === 'kundli-horoscope-agent') {
        await handleKundliRequest();
        setIsProcessing(false);
        return;
      }
      
      // Check if user is providing birth details during collection
      if (collectingDetails) {
        await handleBirthDetailInput(input);
        setIsProcessing(false);
        return;
      }

      const aiResponse = await aiServiceManager.queryService(selectedServiceId, input);
      addMessage(aiResponse.response, false, selectedServiceId);

      // Only speak if user explicitly requested voice interaction
      if (input.trim() && !isProcessing) {
        setIsSpeaking(true);
        try {
          await voiceService.speak(aiResponse.response);
        } catch (error) {
          console.error('Speech synthesis error:', error);
        } finally {
          setIsSpeaking(false);
        }
      }

      // Route to appropriate module if intent is detected
      if (aiResponse.intent !== 'chat' && aiResponse.intent !== 'unknown' && aiResponse.confidence > 0.7) {
        setTimeout(() => {
          navigate(aiResponse.intent);
          onClose();
        }, 2000);
      }
    } catch (error) {
      addMessage('I apologize, but I\'m having trouble processing your request. Please try again.', false);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleKundliRequest = async () => {
    const message = 'I\'d be happy to generate your Kundli! I need your birth details. Let me collect them step by step. What is your full name?';
    addMessage(message, false, selectedServiceId);
    
    setCollectingDetails('name');
    setShowBirthDetailsForm(true);
  };

  const handleBirthDetailInput = async (input: string) => {

    switch (collectingDetails) {
      case 'name':
        setBirthDetails(prev => ({ ...prev, name: input }));
        const dateMessage = 'Thank you! Now, what is your date of birth? Please say it in the format like "15th May 1990" or "May 15, 1990".';
        addMessage(dateMessage, false, selectedServiceId);
        setCollectingDetails('dateOfBirth');
        break;
        
      case 'dateOfBirth':
        const parsedDate = parseDateFromSpeech(input);
        setBirthDetails(prev => ({ ...prev, dateOfBirth: parsedDate }));
        const timeMessage = 'Great! What time were you born? Please say it like "2:30 PM" or "14:30".';
        addMessage(timeMessage, false, selectedServiceId);
        setCollectingDetails('timeOfBirth');
        break;
        
      case 'timeOfBirth':
        const parsedTime = parseTimeFromSpeech(input);
        setBirthDetails(prev => ({ ...prev, timeOfBirth: parsedTime }));
        const placeMessage = 'Perfect! Finally, where were you born? Please say the city and country, like "New Delhi, India" or "Mumbai, India".';
        addMessage(placeMessage, false, selectedServiceId);
        setCollectingDetails('placeOfBirth');
        break;
        
      case 'placeOfBirth':
        setBirthDetails(prev => ({ ...prev, placeOfBirth: input }));
        setCollectingDetails(null);
        await generateKundli(input);
        break;
    }
  };

  const parseDateFromSpeech = (input: string): string => {
    // Simple date parsing from speech
    const dateRegex = /(\d{1,2})(?:st|nd|rd|th)?\s+(january|february|march|april|may|june|july|august|september|october|november|december)\s+(\d{4})/i;
    const match = input.match(dateRegex);
    
    if (match) {
      const day = match[1].padStart(2, '0');
      const monthNames = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
      const month = (monthNames.indexOf(match[2].toLowerCase()) + 1).toString().padStart(2, '0');
      const year = match[3];
      return `${year}-${month}-${day}`;
    }
    
    // Alternative format: May 15, 1990
    const altRegex = /(january|february|march|april|may|june|july|august|september|october|november|december)\s+(\d{1,2}),?\s+(\d{4})/i;
    const altMatch = input.match(altRegex);
    
    if (altMatch) {
      const monthNames = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
      const month = (monthNames.indexOf(altMatch[1].toLowerCase()) + 1).toString().padStart(2, '0');
      const day = altMatch[2].padStart(2, '0');
      const year = altMatch[3];
      return `${year}-${month}-${day}`;
    }
    
    return input; // Return as-is if parsing fails
  };

  const parseTimeFromSpeech = (input: string): string => {
    // Parse time from speech
    const timeRegex = /(\d{1,2}):?(\d{2})?\s*(am|pm|a\.m\.|p\.m\.)?/i;
    const match = input.match(timeRegex);
    
    if (match) {
      let hour = parseInt(match[1]);
      const minute = match[2] ? parseInt(match[2]) : 0;
      const period = match[3]?.toLowerCase();
      
      if (period && (period.includes('pm') || period.includes('p.m.')) && hour !== 12) {
        hour += 12;
      } else if (period && (period.includes('am') || period.includes('a.m.')) && hour === 12) {
        hour = 0;
      }
      
      return `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
    }
    
    return input; // Return as-is if parsing fails
  };

  const generateKundli = async (place: string) => {
    setIsGeneratingKundli(true);
    const finalDetails = { ...birthDetails, placeOfBirth: place };
    
    const processingMessage = 'Perfect! I have all your details. Let me generate your Kundli now. This will take a moment...';
    addMessage(processingMessage, false, selectedServiceId);
    
    try {
      // Call the Kundli API
      const response = await fetch('http://localhost:5000/generate_kundli', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: finalDetails.name,
          date_of_birth: finalDetails.dateOfBirth,
          time_of_birth: finalDetails.timeOfBirth,
          place_of_birth: finalDetails.placeOfBirth,
          language: 'english'
        }),
      });
      
      if (response.ok) {
        const kundliData = await response.json();
        await displayKundliResults(kundliData);
      } else {
        throw new Error('Failed to generate Kundli');
      }
    } catch (error) {
      const errorMessage = 'I apologize, but I\'m having trouble generating your Kundli right now. Please make sure the Kundli service is running and try again.';
      addMessage(errorMessage, false, selectedServiceId);
    } finally {
      setIsGeneratingKundli(false);
      setShowBirthDetailsForm(false);
      setBirthDetails({ name: '', dateOfBirth: '', timeOfBirth: '', placeOfBirth: '' });
    }
  };

  const displayKundliResults = async (kundliData: any) => {
    const resultMessage = `🔮 Your Kundli has been generated successfully!\n\n` +
      `👤 **Name:** ${kundliData.name}\n` +
      `📅 **Birth Details:** ${kundliData.birth_details.date} at ${kundliData.birth_details.time}\n` +
      `📍 **Place:** ${kundliData.birth_details.place}\n\n` +
      `🌅 **Ascendant (Lagna):** ${kundliData.ascendant.sign}\n` +
      `🌙 **Rashi (Moon Sign):** ${kundliData.rashi.name}\n` +
      `⭐ **Nakshatra:** ${kundliData.nakshatra.name} (Pada ${kundliData.nakshatra.pada})\n\n` +
      `🪐 **Key Planetary Positions:**\n` +
      `☀️ Sun: ${kundliData.planets.Sun.sign}\n` +
      `🌙 Moon: ${kundliData.planets.Moon.sign}\n` +
      `🔴 Mars: ${kundliData.planets.Mars.sign}\n` +
      `💚 Mercury: ${kundliData.planets.Mercury.sign}\n` +
      `🟡 Jupiter: ${kundliData.planets.Jupiter.sign}\n` +
      `💖 Venus: ${kundliData.planets.Venus.sign}\n` +
      `🔵 Saturn: ${kundliData.planets.Saturn.sign}\n\n` +
      `Would you like me to explain any specific aspect of your Kundli or generate your horoscope predictions?`;
    
    addMessage(resultMessage, false, selectedServiceId);
    
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end sm:items-center justify-center p-4">
      <div className="bg-white rounded-t-3xl sm:rounded-3xl w-full max-w-lg h-3/4 sm:h-auto sm:max-h-[600px] flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center">
              <span className="text-white text-sm">🤖</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Spiritual Assistant</h3>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Service Selector */}
        <div className="p-4 border-b border-gray-200">
          <ServiceSelector
            selectedServiceId={selectedServiceId}
            onServiceSelect={setSelectedServiceId}
          />
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* Birth Details Form */}
          {showBirthDetailsForm && (
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-4 border border-purple-200">
              <h4 className="text-sm font-semibold text-purple-800 mb-3 flex items-center">
                <User className="w-4 h-4 mr-2" />
                Birth Details Collection
              </h4>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="flex items-center text-gray-600">
                    <User className="w-3 h-3 mr-1" />
                    Name:
                  </span>
                  <span className={`font-medium ${birthDetails.name ? 'text-green-600' : 'text-gray-400'}`}>
                    {birthDetails.name || 'Pending...'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center text-gray-600">
                    <Calendar className="w-3 h-3 mr-1" />
                    Date:
                  </span>
                  <span className={`font-medium ${birthDetails.dateOfBirth ? 'text-green-600' : 'text-gray-400'}`}>
                    {birthDetails.dateOfBirth || 'Pending...'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center text-gray-600">
                    <Clock className="w-3 h-3 mr-1" />
                    Time:
                  </span>
                  <span className={`font-medium ${birthDetails.timeOfBirth ? 'text-green-600' : 'text-gray-400'}`}>
                    {birthDetails.timeOfBirth || 'Pending...'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center text-gray-600">
                    <MapPin className="w-3 h-3 mr-1" />
                    Place:
                  </span>
                  <span className={`font-medium ${birthDetails.placeOfBirth ? 'text-green-600' : 'text-gray-400'}`}>
                    {birthDetails.placeOfBirth || 'Pending...'}
                  </span>
                </div>
              </div>
              {collectingDetails && (
                <div className="mt-3 text-xs text-purple-700 bg-purple-100 rounded-lg p-2">
                  Currently collecting: <strong>{collectingDetails.replace(/([A-Z])/g, ' $1').toLowerCase()}</strong>
                </div>
              )}
            </div>
          )}

          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
            >
              <div className="max-w-xs lg:max-w-md">
                {!message.isUser && message.serviceName && (
                  <div className="text-xs text-gray-500 mb-1 px-2">
                    {message.serviceName}
                  </div>
                )}
                <div
                  className={`px-4 py-2 rounded-2xl ${
                    message.isUser
                      ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white'
                      : 'bg-gray-100 text-gray-900'
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                </div>
              </div>
            </div>
          ))}
          
          {isGeneratingKundli && (
            <div className="flex justify-start">
              <div className="bg-gradient-to-r from-purple-100 to-pink-100 px-4 py-3 rounded-2xl border border-purple-200">
                <div className="text-sm text-purple-800 font-medium">🔮 Generating your Kundli...</div>
              </div>
            </div>
          )}
          
          {isProcessing && (
            <div className="flex justify-start">
              <div className="bg-gray-100 px-4 py-2 rounded-2xl">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center justify-between mb-3">
            <div className="text-xs text-gray-500">
              Connected to: {aiServiceManager.getServiceById(selectedServiceId)?.name || 'Unknown Service'}
            </div>
          </div>
          <form onSubmit={handleTextInput} className="flex items-center space-x-3">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              disabled={isProcessing || isListening || isGeneratingKundli}
            />
            
            <button
              type="button"
              onClick={handleVoiceInput}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 ${
                isListening
                  ? 'bg-red-500 text-white animate-pulse'
                  : 'bg-gradient-to-r from-orange-500 to-red-500 text-white hover:shadow-lg'
              }`}
              disabled={isProcessing || isGeneratingKundli}
            >
              <Mic className="w-5 h-5" />
            </button>
            
            <button
              type="submit"
              className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full flex items-center justify-center hover:shadow-lg transition-all duration-200 disabled:opacity-50"
              disabled={isProcessing || isListening || isGeneratingKundli || !inputText.trim()}
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}