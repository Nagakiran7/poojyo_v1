import { AIResponse } from '../types/ai-service';
import { aiServiceManager } from './ai-service-manager';

export async function queryAI(question: string): Promise<AIResponse> {
  // Use the default general assistant service
  return aiServiceManager.queryService('general-assistant', question);
}