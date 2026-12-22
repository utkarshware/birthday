/**
 * Lightweight localStorage persistence so Sam's discovered hidden messages,
 * redeemed coupons, and written birthday wish never vanish while navigating
 * or refreshing the page.
 */

export interface PersistedState {
  foundSecrets: string[];
  redeemedCoupons: string[];
  wishText: string;
  wishSubmitted: boolean;
}

const STORAGE_KEY = 'sam_birthday_scrapbook_v1';

const EMPTY_STATE: PersistedState = {
  foundSecrets: [],
  redeemedCoupons: [],
  wishText: '',
  wishSubmitted: false,
};

export function loadPersistedState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      foundSecrets: Array.isArray(parsed.foundSecrets) ? parsed.foundSecrets : [],
      redeemedCoupons: Array.isArray(parsed.redeemedCoupons) ? parsed.redeemedCoupons : [],
      wishText: typeof parsed.wishText === 'string' ? parsed.wishText : '',
      wishSubmitted: Boolean(parsed.wishSubmitted),
    };
  } catch {
    return EMPTY_STATE;
  }
}

export function savePersistedState(state: PersistedState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Gracefully ignore private-mode or quota errors
  }
}
