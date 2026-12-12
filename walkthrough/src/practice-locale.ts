import type { Q } from './cards';
import { localDispatchCopy } from './lesson-dispatch.ts';

// Remove narrator labels without changing the selected case, sourced clinical
// instructions, emergency numbers, or the names of services such as Poison Control.
export function lessonCopy(text:string):string {
  return text
    .replace(/\b(a|the|hot) (?:US|UK) (?=(beach|care home|child care center|gym|kitchen|office|offshore installation|pool(?:side)?|public pool|restaurant|school|shop|sports (?:event|field|pitch)|station|store|street|trail|warehouse|workplace|workshop)\b)/gi,(_, article:string, place:string) => `${article.toLowerCase()==='a' && /^o/i.test(place) ? article+'n' : article} `)
    .replace(/\b(in|off) (?:the )?UK (waters|coast)\b/gi,(_, pre, place) => `${pre} ${place.toLowerCase()==='coast' ? 'the ' : ''}${place}`)
    .replace(/\bat home in (?:the UK|England)\b/gi, match => match[0] === 'A' ? 'At home' : 'at home')
    .replace(/\b(the) UK coast\b/gi,'$1 coast')
    .replace(/\bUS (child CPR|lay-rescuer sequence)\b/g,'$1')
    .replace(/\bUS Red Cross drowning sequence\b/g,'drowning sequence');
}

// The older common path still uses its original emergency-routing adjustment.
export function practiceText(text: string, country: string, trainingPlace?: string): string {
  if (trainingPlace !== undefined) return localDispatchCopy(lessonCopy(text), trainingPlace);
  if (country === 'United Kingdom' || country === 'US') return lessonCopy(text);
  return lessonCopy(text)
    .replace(' Call NHS 111 if you are unsure whether the substance is harmful.', '')
    .replace(/\b999 is on speaker\b/g, 'the emergency call is on speaker')
    .replace(/\b999 is on the line\b/g, 'emergency services are on the line')
    .replace(/\b999 has been called\b/g, 'emergency services have been called')
    .replace(/\b999 call handler\b/g, 'emergency call handler')
    .replace(/\b999 call\b/g, 'emergency call')
    .replace(/\b999\b/g, 'emergency services')
    .replace(/(^|[.!?] )the emergency call/g, '$1The emergency call')
    .replace(/(^|[.!?]\s+)emergency services\b/g, '$1Emergency services')
    .replace(/\burgent NHS advice\b/g, 'urgent medical advice');
}

export const practiceQuestion = (q: Q, country: string, trainingPlace?: string): Q => ({
  ...q, q: practiceText(q.q, country, trainingPlace), o: q.o.map(o => practiceText(o, country, trainingPlace)), why: practiceText(q.why, country, trainingPlace),
});
