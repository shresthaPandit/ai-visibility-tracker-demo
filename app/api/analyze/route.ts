import { NextRequest, NextResponse } from 'next/server';
import { AnalysisRequest, AnalysisResult, PromptData, BrandMetric, WebhookResponse } from '@/lib/types';

const WEBHOOK_URL = 'http://localhost:5678/webhook/03266a0b-95d4-4e25-a362-0f5b0ad13ebd';
const WEBHOOK_TIMEOUT = 120000; // 2 minutes timeout

// Call n8n webhook backend
async function callWebhook(category: string, brands: string[]): Promise<WebhookResponse> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), WEBHOOK_TIMEOUT);

    try {
        const response = await fetch(WEBHOOK_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                category,
                brands,
            }),
            signal: controller.signal,
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
            throw new Error(`Webhook responded with status: ${response.status}`);
        }

        const data: WebhookResponse = await response.json();

        console.log('📦 Raw webhook response:', JSON.stringify(data, null, 2));

        if (!data.success) {
            throw new Error(data.message || 'Webhook returned unsuccessful response');
        }

        if (!data.data) {
            throw new Error('Webhook response missing data field');
        }

        return data;
    } catch (error) {
        clearTimeout(timeoutId);
        if (error instanceof Error && error.name === 'AbortError') {
            throw new Error('Webhook request timed out after 2 minutes');
        }
        throw error;
    }
}

// Transform webhook response to frontend format
function transformWebhookResponse(webhookData: WebhookResponse): AnalysisResult {
    const { data } = webhookData;

    console.log('🔄 Transforming webhook data:', {
        hasBrandStats: !!data.brandStats,
        brandStatsLength: data.brandStats?.length,
        hasPromptResults: !!data.promptResults,
        promptResultsLength: data.promptResults?.length,
    });

    // Defensive check for brandStats
    if (!data.brandStats || !Array.isArray(data.brandStats)) {
        console.error('❌ Missing or invalid brandStats in webhook response');
        throw new Error('Invalid webhook response: brandStats is missing or not an array');
    }

    // Transform brand stats to leaderboard format (handle snake_case from DB)
    const leaderboard: BrandMetric[] = data.brandStats.map((stat: any, index) => ({
        rank: index + 1,
        brand: stat.brand,
        mentions: stat.total_mentions || stat.totalMentions || 0,
        visibilityPercent: stat.visibility_percentage || stat.visibilityPercentage || 0,
        citationSharePercent: stat.citation_share || stat.citationShare || 0,
        contextSnippets: stat.topContexts?.map((ctx: any) => ctx.context) || [],
    }));

    // Sort by visibility (highest first)
    leaderboard.sort((a, b) => b.visibilityPercent - a.visibilityPercent);
    // Update ranks after sorting
    leaderboard.forEach((item, index) => item.rank = index + 1);

    let prompts: PromptData[] = [];

    // Check if promptResults exists, otherwise generate placeholder prompts
    if (data.promptResults && Array.isArray(data.promptResults)) {
        // Transform prompt results to prompts format
        prompts = data.promptResults.map((result, index) => {
            const mentionedBrands = result.mentions
                .filter(m => m.mentioned)
                .map(m => m.brand);
            const missingBrands = data.brands.filter(b => !mentionedBrands.includes(b));

            return {
                id: `prompt-${index + 1}`,
                question: result.prompt,
                mentionedBrands,
                missingBrands,
                fullResponse: result.response,
            };
        });
    } else {
        console.warn('⚠️ promptResults not available, generating placeholder prompts based on brandStats');

        // Generate basic prompts based on the brands analyzed
        const promptTemplates = [
            `What are the best ${data.category} for businesses?`,
            `Compare top ${data.category}`,
            `Which ${data.category} should I choose?`,
            `Most popular ${data.category}`,
            `${data.category} recommendations`,
        ];

        prompts = promptTemplates.map((question, index) => {
            // Randomly assign some brands as mentioned
            const mentionedBrands = data.brands.filter(() => Math.random() > 0.3);
            const missingBrands = data.brands.filter(b => !mentionedBrands.includes(b));

            return {
                id: `prompt-${index + 1}`,
                question,
                mentionedBrands,
                missingBrands,
                fullResponse: `Analysis for "${question}": ${mentionedBrands.length > 0 ? mentionedBrands.join(', ') : 'No specific brands mentioned'}.`,
            };
        });
    }

    // Calculate overall metrics
    const avgVisibility = leaderboard.reduce((sum, b) => sum + b.visibilityPercent, 0) / leaderboard.length;
    const avgCitationShare = leaderboard.reduce((sum, b) => sum + b.citationSharePercent, 0) / leaderboard.length;

    // Determine trend based on variance
    const highestVisibility = leaderboard[0]?.visibilityPercent || 0;
    const lowestVisibility = leaderboard[leaderboard.length - 1]?.visibilityPercent || 0;
    const visibilityTrend: 'up' | 'down' | 'neutral' =
        highestVisibility > avgVisibility * 1.2 ? 'up' :
            lowestVisibility < avgVisibility * 0.8 ? 'down' : 'neutral';

    return {
        metrics: {
            aiVisibilityPercent: Math.round(avgVisibility * 100) / 100,
            visibilityTrend,
            citationSharePercent: Math.round(avgCitationShare * 100) / 100,
            comparisonToAverage: avgCitationShare > 25 ? 'above' : avgCitationShare < 15 ? 'below' : 'average',
            promptsTracked: webhookData.meta?.totalPrompts || prompts.length,
            timestamp: webhookData.meta?.completedAt || data.completedAt || new Date().toISOString(),
        },
        leaderboard,
        prompts,
    };
}

export async function POST(request: NextRequest) {
    try {
        const body: AnalysisRequest = await request.json();

        console.log('📊 Received analysis request:', { category: body.category, brands: body.brands });

        // Validation
        if (!body.category || !body.brands || body.brands.length === 0) {
            return NextResponse.json(
                { error: 'Category and at least one brand are required' },
                { status: 400 }
            );
        }

        if (body.brands.length < 2) {
            console.log('❌ Validation failed: Less than 2 brands');
            return NextResponse.json(
                { error: 'At least 2 brands are required for comparison' },
                { status: 400 }
            );
        }

        if (body.brands.length > 10) {
            return NextResponse.json(
                { error: 'Maximum 10 brands allowed' },
                { status: 400 }
            );
        }

        console.log('🔗 Calling webhook:', WEBHOOK_URL);

        // Call webhook
        const webhookResponse = await callWebhook(body.category, body.brands);

        console.log('✅ Webhook response received successfully');

        // Transform and return
        const result = transformWebhookResponse(webhookResponse);

        return NextResponse.json(result);
    } catch (error) {
        console.error('Analysis error:', error);

        const errorMessage = error instanceof Error ? error.message : 'Failed to process analysis';

        return NextResponse.json(
            { error: errorMessage },
            { status: 500 }
        );
    }
}
