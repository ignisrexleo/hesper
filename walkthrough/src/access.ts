export const FREE_MODULE = 'cpr-adult';
export type Access = 'free' | 'full';
export const canOpen = (id:string, access:Access) => access === 'full' || id === FREE_MODULE;
// Fixed test-build access. Never read entitlements from preferences or backups.
export const appAccess:Access = 'full';
