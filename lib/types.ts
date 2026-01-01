// Type definitions for AI Visibility Tracking Dashboard

export interface AnalysisRequest {
  category: string;
  brands: string[];
}

// Webhook response types
export interface BrandMention {
  brand: string;
  mentioned: boolean;
  count: number;
  context?: string;
  sentiment?: 'positive' | 'neutral' | 'negative';
}

export interface WebhookBrandStat {
  brand: string;
  visibilityPercentage: number;
  citationShare: number;
  totalMentions: number;
  totalAppearances: number;
  avgSentiment: 'positive' | 'neutral' | 'negative';
  topContexts?: Array<{
    prompt: string;
    context: string;
  }>;
}

export interface WebhookPromptResult {
  prompt: string;
  response: string;
  mentions: Array<{
    brand: string;
    mentioned: boolean;
    count: number;
    sentiment?: string;
  }>;
}

export interface WebhookResponse {
  success: boolean;
  message: string;
  data: {
    runId: string;
    category: string;
    brands: string[];
    metrics?: {
      totalPrompts: number;
      timestamp: string;
      analysisComplete: boolean;
    };
    brandStats: WebhookBrandStat[];
    promptResults?: WebhookPromptResult[];
    summary?: {
      highestVisibility: WebhookBrandStat;
      lowestVisibility: WebhookBrandStat;
      averageVisibility: number;
    };
    completedAt?: string;
    status?: string;
  };
  meta?: {
    totalPrompts: number;
    completedAt: string;
    processingTime?: number;
  };
}

// Frontend types (existing, for compatibility)
export interface BrandMetric {
  rank: number;
  brand: string;
  mentions: number;
  visibilityPercent: number;
  citationSharePercent: number;
  contextSnippets: string[];
}

export interface PromptData {
  id: string;
  question: string;
  mentionedBrands: string[];
  missingBrands: string[];
  fullResponse: string;
}

export interface AnalysisMetrics {
  aiVisibilityPercent: number;
  visibilityTrend: 'up' | 'down' | 'neutral';
  citationSharePercent: number;
  comparisonToAverage: 'above' | 'below' | 'average';
  promptsTracked: number;
  timestamp: string;
}

export interface AnalysisResult {
  metrics: AnalysisMetrics;
  leaderboard: BrandMetric[];
  prompts: PromptData[];
}

export interface AnalysisHistory {
  id: string;
  category: string;
  brands: string[];
  timestamp: string;
  results: AnalysisResult;
}
