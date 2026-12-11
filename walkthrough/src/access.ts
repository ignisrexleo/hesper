export const DEMO_MODULES = ['cpr-adult','choking'] as const;
export type Access = 'demo' | 'subscriber';
export const canOpen = (id:string,access:Access)=>access==='subscriber'||(DEMO_MODULES as readonly string[]).includes(id);
// A real app must obtain this from a native, store-verified entitlement. Never load it from a backup.
export const appAccess:Access = 'subscriber';
