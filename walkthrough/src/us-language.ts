import type {EnglishStyle} from './english-profile.ts';
// Only unambiguous spelling; clinical terms, EMS routes, units and scenario meaning are authored in the regional content.
const terms: Record<string,string>={practise:'practice',practises:'practices',practised:'practiced',practising:'practicing',recognise:'recognize',recognises:'recognizes',recognised:'recognized',recognising:'recognizing',personalise:'personalize',personalised:'personalized',paediatric:'pediatric',centre:'center',centres:'centers',analyses:'analyzes',laboured:'labored',neighbour:'neighbor',colour:'color',colours:'colors',organise:'organize',organised:'organized',programme:'program',programmes:'programs',towards:'toward',grey:'gray',greyish:'grayish',behaviour:'behavior',behaviours:'behaviors','de-energised':'de-energized',analysing:'analyzing'};
export function localSpelling(text:string,country:string){return country==='US'?applyTerms(text,terms):text;}

const settings:Record<string,string>={'Schools or nurseries':'Schools or child care','Shops or public places':'Stores or public places','Sport, gyms or events':'Sports, gyms or events','Building sites or workshops':'Construction sites or workshops','Driving or transport':'Driving or transportation','Colleagues':'Coworkers'};
export const localSetting=(id:string,country:string)=>country==='US'?settings[id]??id:id;

const usWords:Record<string,string>={recognize:'recognise',recognizes:'recognises',recognized:'recognised',recognizing:'recognising',personalize:'personalise',personalized:'personalised',pediatric:'paediatric',center:'centre',centers:'centres',analyzes:'analyses',analyzing:'analysing',labored:'laboured',neighbor:'neighbour',color:'colour',colors:'colours',gray:'grey',grayish:'greyish',behavior:'behaviour',behaviors:'behaviours',organize:'organise',organized:'organised','de-energized':'de-energised'};
const internationalLabels:Record<string,string>={'Schools or nurseries':'Schools or child care','Shops or public places':'Retail or public places','Sport, gyms or events':'Sports, gyms or events','Building sites or workshops':'Construction sites or workshops','Driving or transport':'Driving or transport'};
const labelOverrides:Partial<Record<EnglishStyle,Record<string,string>>>={
 'en-US':settings,'en-CA':{...settings,'Schools or nurseries':'Schools or child care centres'},'en-IN':{'Schools or nurseries':'Schools or childcare centres','Shops or public places':'Shops or public places','Sport, gyms or events':'Sports, gyms or events'},
 'en-AU':{'Schools or nurseries':'Schools or childcare centres','Sport, gyms or events':'Sport, gyms or events'},
 'en-NZ':{'Schools or nurseries':'Schools or childcare centres'},'en-SG':{'Schools or nurseries':'Schools or childcare centres'},
 'en-GB':{},'en-IE':{'Schools or nurseries':'Schools or childcare services'},'en-ZA':{'Schools or nurseries':'Schools or early childhood centres'},
 'en-HK':{'Schools or nurseries':'Schools or child care centres'},'en-MY':{'Schools or nurseries':'Schools or childcare centres'},'en-NG':{},'en-PH':{'Schools or nurseries':'Schools or child care centers'},
};
const patternCache=new WeakMap<Record<string,string>,RegExp>();
function applyTerms(text:string,words:Record<string,string>){let pattern=patternCache.get(words);if(!pattern){pattern=new RegExp(`\\b(${Object.keys(words).join('|')})\\b`,'gi');patternCache.set(words,pattern);}return text.replace(pattern,word=>{const next=words[word.toLowerCase()];return word===word.toUpperCase()?next.toUpperCase():/^[A-Z]/.test(word)?next[0]!.toUpperCase()+next.slice(1):next;});}
const oxfordWords={recognise:'recognize',recognises:'recognizes',recognised:'recognized',recognising:'recognizing',personalise:'personalize',personalised:'personalized',organise:'organize',organised:'organized','de-energised':'de-energized'};
const australianWords={programme:'program',programmes:'programs'};
const canadianWords={center:'centre',centers:'centres',color:'colour',colors:'colours',neighbor:'neighbour',behavior:'behaviour'};
export function englishSpelling(text:string,style:EnglishStyle){
 if(style==='en-US'||style==='en-PH'||style==='en-US-x-plain')return localSpelling(text,'US');
 if(style==='en-CA')return applyTerms(localSpelling(text,'US'),canadianWords);
 const british=applyTerms(text,usWords).replace(/\bpracticing\b/gi,word=>word[0]===word[0]?.toUpperCase()?'Practising':'practising').replace(/\bpractice(?= (?:your|Adult CPR|child CPR|decisions|making|first[- ]aid|situations))/gi,word=>word[0]===word[0]?.toUpperCase()?'Practise':'practise');
 return style==='en-GB-oxendict'?applyTerms(british,oxfordWords):style==='en-AU'||style==='en-AU-x-plain'?applyTerms(british,australianWords):british;
}
export function englishSetting(id:string,style:EnglishStyle){const specific=labelOverrides[style];if(style==='en-GB'||style==='en-IE'||style==='en-ZA')return specific?.[id]??id;return specific?.[id]??internationalLabels[id]??id;}
const suchWords: Record<string,{northAmerican:string;british:string;neutral:string}>={carFront:{northAmerican:'hood',british:'bonnet',neutral:'cover over the engine compartment'},carStorage:{northAmerican:'trunk',british:'boot',neutral:'luggage compartment'}};
export function englishConcept(key:'carFront'|'carStorage',style:EnglishStyle){const choices=suchWords[key]!;return style==='en-US'||style==='en-CA'?choices.northAmerican:style==='en-GB'||style==='en-AU'||style==='en-NZ'?choices.british:choices.neutral;}

// Render audited everyday phrases after spelling. Never map bare polysemous words
// such as flat, store, boot, dressing, mobile, or response.
const peopleUS={colleague:'coworker',colleagues:'coworkers','co-worker':'coworker','co-workers':'coworkers'};
const peopleUK={coworker:'colleague',coworkers:'colleagues','co-worker':'colleague','co-workers':'colleagues'};
const usEveryday={...peopleUS,'in a uk shop':'in a UK store','in a shop':'in a store'};
const shopEveryday={'in a us store':'in a US shop','in a store':'in a shop','the store and follow':'the shop and follow','store help line':'shop help line','school hallway':'school corridor'};
const ukEveryday={...peopleUK,...shopEveryday,'school cafeteria':'school canteen','in the cafeteria':'in the canteen','apartment building':'block of flats'};
const indiaEveryday={...peopleUK,...shopEveryday,'school cafeteria':'school canteen','in the cafeteria':'in the canteen'};
const singaporeEveryday={'school cafeteria':'school canteen','in the cafeteria':'in the canteen','school hallway':'school corridor'};
const pakistanEveryday={'school cafeteria':'school canteen','in the cafeteria':'in the canteen'};
const newZealandEveryday={'school cafeteria':'school canteen','in the cafeteria':'in the canteen'};
const australiaEveryday={...peopleUK,'school cafeteria':'school canteen','in the cafeteria':'in the canteen'};
const neutralEveryday={'school hallway':'school corridor','school cafeteria':'school dining area','in the cafeteria':'in the dining area','mobile signal':'phone signal','mobile phone can connect':'phone can connect','cell signal':'phone signal'};
const everydayByStyle:Partial<Record<EnglishStyle,Record<string,string>>>={
 'en-US':usEveryday,'en-GB':ukEveryday,'en-IN':indiaEveryday,'en-AU':australiaEveryday,'en-NZ':newZealandEveryday,'en-SG':singaporeEveryday,'en-001':neutralEveryday,'en-GB-x-plain':neutralEveryday,'en-US-x-plain':neutralEveryday,'en-AU-x-plain':neutralEveryday,'en-GB-oxendict':neutralEveryday,'en-PK':pakistanEveryday,
};
// Unlike the one-word spelling list, these phrases can contain an acronym with fixed case.
const everydayPatternCache=new WeakMap<Record<string,string>,RegExp>();
function applyEveryday(text:string,words:Record<string,string>){
 let pattern=everydayPatternCache.get(words);
 if(!pattern){pattern=new RegExp(`\\b(?:${Object.keys(words).sort((a,b)=>b.length-a.length).join('|')})\\b`,'gi');everydayPatternCache.set(words,pattern);}
 return text.replace(pattern,phrase=>{const value=words[phrase.toLowerCase()]!;return phrase===phrase.toUpperCase()?value.toUpperCase():/^[A-Z]/.test(phrase)?value[0]!.toUpperCase()+value.slice(1):value;});
}
export function englishText(text:string,style:EnglishStyle){const words=everydayByStyle[style];const spelled=englishSpelling(text,style);return (words?applyEveryday(spelled,words):spelled).replace(/\bfirst (?=aid(?:ers?)?\b)/gi, prefix=>prefix.trimEnd()+'-');}
