import type { Store } from './device-profile';

// A page session owns this profile. Nothing is sent, stored in the browser,
// or shared with the native app. Refreshing the page starts a fresh session.
const values = new Map<string, string>();
export const privateStore: Store = {
  getItem: key => values.get(key) ?? null,
  setItem: (key, value) => { values.set(key, value); },
  removeItem: key => { values.delete(key); },
};
