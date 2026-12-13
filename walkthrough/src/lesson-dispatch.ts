import contacts from './dispatch.json' with { type: 'json' };

type DispatchContact = { number?: string; note?: string; heading?: string; source: string };
const dispatch: Record<string, DispatchContact | undefined> = contacts;

// Use the same sourced directory as Safety. Do not flatten coverage caveats,
// area-specific numbers or multiple services into one country-wide answer.
export function lessonEmergencyNumber(code: string): string | undefined {
  if (code === 'GB') return '999'; // Both 999 and 112 are valid; preserve the UK lesson convention.
  const entry = dispatch[code];
  return !entry?.note && !entry?.heading && entry?.source && /^[0-9]{2,5}$/.test(entry.number ?? '') ? entry.number : undefined;
}

export function localDispatchCopy(text: string, code: string): string {
  let copy = text;
  if (code !== 'US') {
    copy = copy.replace(/\b(?:US )?Poison (?:Control|Help)(?: at 1-800-222-1222)?\b/gi, 'a local poison information service')
      .replace(/\bget a local poison information service advice\b/gi, 'get advice from a local poison information service')
      .replace(/\bfollow a local poison information service guidance\b/gi, 'follow advice from a local poison information service')
      .replace(/\bWhich number should you call for guidance\?/gi, 'Who should you contact for guidance?')
      .replace(/^a local poison information service/, 'A local poison information service');
  }
  if (code !== 'GB') copy = copy
    .replace(/\b(?:NHS 111|111)(?=(?: for urgent advice| for advice|[.;,]))|\bNHS 111\b/g, 'a local urgent medical advice service')
    .replace(/\burgent NHS advice\b/g, 'urgent medical advice');
  const number = lessonEmergencyNumber(code);
  // Protect the full specialist number before replacing standalone emergency numbers.
  const emergencyToken = /\b(0800 111 999)\b|\b(?:911|999)\b/g;
  if (number) return copy.replace(emergencyToken, (_, specialist) => specialist ?? number);
  return copy
    .replace(/\b(?:911|999) is on speaker\b/g, 'the emergency call is on speaker')
    .replace(/\b(?:911|999) is on the line\b/g, 'emergency services are on the line')
    .replace(/\b(?:911|999) has been called\b/g, 'emergency services have been called')
    .replace(/\b(?:911|999) was called\b/g, 'emergency services were called')
    .replace(/\b(?:911|999) already called\b/g, 'emergency services already called')
    .replace(/\b(?:the )?(?:911|999) dispatcher\b/g, 'the emergency dispatcher')
    .replace(/\b(?:911|999) call handler\b/g, 'emergency call handler')
    .replace(/\b(?:911|999) call\b/g, 'emergency call')
    .replace(emergencyToken, (_, specialist) => specialist ?? 'the local emergency number')
    .replace(/(^|[.!?] )(the emergency call|emergency services)\b/g, (_, start, words) => start + words[0].toUpperCase() + words.slice(1));
}
