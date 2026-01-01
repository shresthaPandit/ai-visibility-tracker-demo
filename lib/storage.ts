// LocalStorage helper functions for analysis history

import { AnalysisHistory } from './types';

const STORAGE_KEY = 'ai-visibility-history';
const MAX_HISTORY_ITEMS = 5;

export function saveAnalysis(history: AnalysisHistory): void {
    if (typeof window === 'undefined') return;

    try {
        const existing = getHistory();
        const updated = [history, ...existing].slice(0, MAX_HISTORY_ITEMS);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (error) {
        console.error('Failed to save analysis to history:', error);
    }
}

export function getHistory(): AnalysisHistory[] {
    if (typeof window === 'undefined') return [];

    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
    } catch (error) {
        console.error('Failed to load analysis history:', error);
        return [];
    }
}

export function clearHistory(): void {
    if (typeof window === 'undefined') return;

    try {
        localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
        console.error('Failed to clear history:', error);
    }
}
