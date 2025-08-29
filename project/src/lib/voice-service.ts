class VoiceService {
  private recognition: SpeechRecognition | null = null;
  private synthesis: SpeechSynthesis | null = null;
  private isListening = false;
  private voicesLoaded = false;

  constructor() {
    if (typeof window !== 'undefined') {
      this.synthesis = window.speechSynthesis;
      
      // Load voices when they become available
      if (this.synthesis) {
        this.synthesis.onvoiceschanged = () => {
          this.voicesLoaded = true;
          console.log('Available voices:', this.synthesis?.getVoices().map(v => `${v.name} (${v.lang})`));
        };
      }
      
      if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        this.recognition = new SpeechRecognition();
        this.recognition.continuous = false;
        this.recognition.interimResults = false;
        this.recognition.lang = 'en-IN';
      }
    }
  }

  async startListening(): Promise<string> {
    return new Promise((resolve, reject) => {
      if (!this.recognition) {
        reject(new Error('Speech recognition not supported'));
        return;
      }

      this.recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        this.isListening = false;
        resolve(transcript);
      };

      this.recognition.onerror = (event) => {
        this.isListening = false;
        reject(new Error(`Speech recognition error: ${event.error}`));
      };

      this.recognition.start();
      this.isListening = true;
    });
  }

  speak(text: string): Promise<void> {
    return new Promise((resolve) => {
      if (!this.synthesis) {
        console.log('Speech synthesis not available');
        resolve();
        return;
      }

      // Stop any ongoing speech
      this.synthesis.cancel();
      
      // Wait for voices to load if they haven't already
      if (!this.voicesLoaded && this.synthesis.getVoices().length === 0) {
        setTimeout(() => this.speak(text).then(resolve), 100);
        return;
      }

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.85;
      utterance.pitch = 1.1;
      utterance.volume = 0.8;
      utterance.lang = 'en-IN';
      
      // Try to find an Indian female voice
      const voices = this.synthesis.getVoices();
      const indianFemaleVoice = voices.find(voice => 
        (voice.lang.includes('en-IN') || voice.name.toLowerCase().includes('indian')) && 
        voice.name.toLowerCase().includes('female')
      );
      
      const femaleVoice = voices.find(voice => 
        voice.name.toLowerCase().includes('female') ||
        voice.name.toLowerCase().includes('woman') ||
        voice.name.toLowerCase().includes('samantha') ||
        voice.name.toLowerCase().includes('zira') ||
        voice.name.toLowerCase().includes('hazel')
      );
      
      const indianVoice = voices.find(voice => 
        voice.lang.includes('en-IN') || 
        voice.name.toLowerCase().includes('indian') ||
        voice.name.toLowerCase().includes('ravi') ||
        voice.name.toLowerCase().includes('veena')
      );
      
      // Priority: Indian female > Indian voice > Female voice > Default
      if (indianFemaleVoice) {
        utterance.voice = indianFemaleVoice;
        console.log('Using Indian female voice:', indianFemaleVoice.name);
      } else if (indianVoice) {
        utterance.voice = indianVoice;
        console.log('Using Indian voice:', indianVoice.name);
      } else if (femaleVoice) {
        utterance.voice = femaleVoice;
        console.log('Using female voice:', femaleVoice.name);
      } else {
        console.log('Using default voice');
      }
      
      utterance.onend = () => resolve();
      utterance.onerror = (event) => {
        console.error('Speech synthesis error:', event);
        resolve();
      };
      
      console.log('Speaking:', text);
      this.synthesis.speak(utterance);
    });
  }

  stopSpeaking() {
    if (this.synthesis) {
      this.synthesis.cancel();
    }
  }

  stopListening() {
    if (this.recognition && this.isListening) {
      this.recognition.stop();
      this.isListening = false;
    }
  }

  get isCurrentlyListening() {
    return this.isListening;
  }
}

export const voiceService = new VoiceService();