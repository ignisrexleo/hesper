import type { Q } from './cards';

// Shared UK-based practice curriculum. The actual local contact is only shown in Safety.
export function practiceText(text: string, country: string): string {
  if (country === 'United Kingdom') return text;
  return text
    .replace(' Call NHS 111 if you are unsure whether the substance is harmful.', '')
    .replace(/\b999 is on speaker\b/g, 'the emergency call is on speaker')
    .replace(/\b999 is on the line\b/g, 'emergency services are on the line')
    .replace(/\b999 has been called\b/g, 'emergency services have been called')
    .replace(/\b999 call handler\b/g, 'emergency call handler')
    .replace(/\b999 call\b/g, 'emergency call')
    .replace(/\b999\b/g, 'emergency services')
    .replace(/(^|[.!?] )the emergency call/g, '$1The emergency call')
    .replace(/(^|[.!?] )emergency services are/g, '$1Emergency services are')
    .replace(/\burgent NHS advice\b/g, 'urgent medical advice');
}

export const practiceQuestion = (q: Q, country: string): Q => country === 'United Kingdom' ? q : ({
  ...q, q: practiceText(q.q, country), o: q.o.map(o => practiceText(o, country)), why: practiceText(q.why, country),
});
