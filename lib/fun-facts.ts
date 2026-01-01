// Fun facts about AI visibility to display during loading

export const funFacts = [
    "🤖 ChatGPT has over 100 million weekly active users, making AI visibility crucial for brands.",
    "📊 Studies show brands mentioned by AI assistants see a 35% increase in consideration.",
    "🔍 AI models are trained on trillions of words, but only cite a tiny fraction of brands.",
    "💡 The average AI response mentions 2-3 brands per category query.",
    "🌐 AI visibility is the new SEO - optimizing for AI recommendations matters more than ever.",
    "📈 Brands appearing in AI responses see 3x higher conversion rates from those users.",
    "🎯 Context matters: How your brand is described by AI impacts purchase intent by up to 40%.",
    "🚀 Early movers in AI optimization are seeing 10x ROI compared to traditional search.",
    "💬 Over 60% of consumers now use AI assistants for product research before buying.",
    "🔮 By 2025, AI-driven recommendations will influence over $2 trillion in purchases.",
];

export function getRandomFact(): string {
    return funFacts[Math.floor(Math.random() * funFacts.length)];
}
