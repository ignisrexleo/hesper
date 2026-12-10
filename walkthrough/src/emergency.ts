type Emergency = { number: string; authority: string; source: string; note?: string };
const eu: Emergency = { number: '112', authority: 'European Commission', source: 'https://digital-strategy.ec.europa.eu/en/policies/112' };
const euCountries = ['Austria', 'Belgium', 'Bulgaria', 'Croatia', 'Cyprus', 'Czechia', 'Denmark', 'Estonia', 'Finland', 'France', 'Germany', 'Greece', 'Hungary', 'Ireland', 'Italy', 'Latvia', 'Lithuania', 'Luxembourg', 'Malta', 'Netherlands', 'Poland', 'Portugal', 'Romania', 'Slovakia', 'Slovenia', 'Spain', 'Sweden'];
export const VERIFIED: Record<string, Emergency> = {
  ...Object.fromEntries(euCountries.map(country => [country, eu])),
  'United Kingdom': { number: '999 or 112', authority: 'GOV.UK', source: 'https://www.gov.uk/guidance/999-and-112-the-uks-national-emergency-numbers' },
  Ireland: { number: '112 or 999', authority: 'Health Service Executive', source: 'https://www2.hse.ie/emergencies/when-to-call-112-or-999/' },
  India: { number: '112', authority: 'Emergency Response Support System', source: 'https://www.112.gov.in/' },
  'United States': { number: '911', authority: 'National 911 Program', source: 'https://www.911.gov/calling-911/' },
  Canada: { number: '911 where available', authority: 'Canadian Radio-television and Telecommunications Commission', source: 'https://crtc.gc.ca/eng/phone/911/can.htm', note: 'Some communities, including in Nunavut, use a local number. Check the number for your community in advance.' },
  Australia: { number: '000', authority: 'Triple Zero', source: 'https://www.triplezero.gov.au/triple-zero/How-to-Call-000' },
  'New Zealand': { number: '111', authority: 'New Zealand Government', source: 'https://www.govt.nz/browse/law-crime-and-justice/crimes-and-emergencies/111-emergency-service/' },
  Singapore: { number: '995', authority: 'Singapore Civil Defence Force', source: 'https://www.scdf.gov.sg/home/about-scdf/emergency-medical-services' },
  UAE: { number: '998', authority: 'United Arab Emirates Government', source: 'https://u.ae/en/information-and-services/justice-safety-and-the-law/safety/handling-emergencies' },
  Switzerland: { number: '144', authority: 'Swiss Confederation', source: 'https://www.ch.ch/en/safety-and-justice/emergencies-and-danger/' },
  'South Africa': { number: '10177', authority: 'Department of Tourism', source: 'https://www.tourism.gov.za/Pages/Safety--Travel-Tips-Info.aspx' },
  Japan: { number: '119', authority: 'Fire and Disaster Management Agency', source: 'https://www.fdma.go.jp/publication/portal/items/portal001_pamphiet_english.pdf' },
};
