import m49 from './territories.json' with {type:'json'};
const additions=[{code:'TW',name:'Taiwan',m49:null,basis:'Retained app entry; separate review required'},{code:'XK',name:'Kosovo',m49:null,basis:'Retained app entry; XK internal code, not ISO-assigned'}];
export const registry = [...m49,...additions].sort((a,b)=>a.code.localeCompare(b.code));
const norm = (v: string) => v.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const byKey = new Map<string, Set<string>>();
function add(n: string,code: string){const k=norm(n);const codes=byKey.get(k) ?? new Set();codes.add(code);byKey.set(k,codes);}
const names = ['en','fr','es','ar','zh','hi','pt','de','ja'].map(l=>new Intl.DisplayNames([l],{type:'region',fallback:'none'}));
const aliases: Record<string,string[]> = {BS:['The Bahamas'],FM:['Federated States of Micronesia'],HK:['Hong Kong'],MO:['Macao','Macau'],KN:['St Kitts and Nevis'],VC:['St Vincent and the Grenadines'],WF:['Wallis and Futuna'],GB:['United Kingdom','UK','Great Britain'],US:['United States','USA'],AE:['UAE'],CI:['Ivory Coast',"Cote d'Ivoire"],CZ:['Czech Republic'],TR:['Turkey'],TW:['Taiwan'],XK:['Kosovo'],LA:['Laos'],CD:['DR Congo','Democratic Republic of Congo','Congo'],CG:['Republic of the Congo','Congo'],KP:['North Korea'],KR:['South Korea'],VN:['Vietnam'],PS:['Palestine'],TL:['East Timor'],ST:['São Tomé and Príncipe'],CV:['Cape Verde']};
for(const row of registry){for(const n of [row.name,row.code,...names.map(d=>d.of(row.code)),...(aliases[row.code]??[])].filter(Boolean))add(n,row.code);}
export function matchTerritory(input: unknown){
 if(typeof input!=='string' || !norm(input))return {status:'unresolved',candidates:[]};
 const candidates=[...(byKey.get(norm(input))??[])].sort();
 return candidates.length===1 ? {status:'matched',code:candidates[0]} : {status:candidates.length?'ambiguous':'unresolved',candidates};
}

const en = new Intl.DisplayNames(['en'], {type:'region'});
export const countryLabel = (code: string) => code === 'XK' ? 'Kosovo' : registry.some(row => row.code === code) ? (en.of(code) ?? code) : '';
export const countryOptions = registry.map(({code,name}) => ({code,label:countryLabel(code),name})).sort((a,b)=>a.label.localeCompare(b.label));
export const filterCountries = (query:string) => {
 const q = norm(query);
 if (!q) return countryOptions;
 const exact = byKey.get(q);
 if (exact?.size) return countryOptions.filter(x=>exact.has(x.code));
 const codes = new Set<string>();
 for (const [word, matches] of byKey) if (word.includes(q)) for(const code of matches) codes.add(code);
 return countryOptions.filter(x=>codes.has(x.code));
};
