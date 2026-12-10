const adult = 'https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/adult-basic-life-support-guidelines';
const paediatric = 'https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/paediatric-basic-life-support-guidelines';
const firstAid = 'https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/first-aid-guidelines';
export const HOLD: Partial<Record<string, { source: string; title: string; provider?: string; more?: { source: string; title: string }[] }>> = {
  'cpr-adult': { source: adult, title: 'Adult basic life support' },
  'cpr-child': { source: paediatric, title: 'Paediatric basic life support' },
  'cpr-baby': { source: paediatric, title: 'Paediatric basic life support' },
  'choking-baby': { source: paediatric, title: 'Paediatric choking and life support' },
  'asthma': { source: 'https://www.nhs.uk/conditions/asthma/', title: 'NHS asthma guidance', provider: 'NHS' },
  'recovery': { source: firstAid, title: 'Recovery position', more: [{ source: 'https://www.sja.org.uk/first-aid-advice/recovery-position/', title: 'Adult positioning steps' }, { source: 'https://www.sja.org.uk/first-aid-advice/child-recovery-position/', title: 'Child positioning steps' }] },
  'shock': { source: 'https://www.sja.org.uk/first-aid-advice/shock/', title: 'Recognition and first aid', provider: 'St John Ambulance', more: [{ source: firstAid, title: 'Suspected spinal injury' }] },
  'seizures': { source: 'https://www.nhs.uk/symptoms/what-to-do-if-someone-has-a-seizure-fit/', title: 'NHS seizure guidance', provider: 'NHS', more: [{ source: 'https://www.sja.org.uk/first-aid-advice/seizure/', title: 'St John Ambulance seizure first aid' }, { source: adult, title: 'Adult basic life support' }] },
  'choking': { source: firstAid, title: 'Adult choking guidance', more: [{ source: paediatric, title: 'Choking in children' }, { source: 'https://www.neas.nhs.uk/community-learning/emergency-advice/choking', title: 'NHS choking precautions' }] },
  'bleeding': { source: firstAid, title: 'Life-threatening bleeding guidance', more: [{ source: 'https://www.sja.org.uk/first-aid-advice/severe-bleeding/', title: 'Embedded objects and direct pressure' }] },
  'allergy': { source: 'https://www.nhs.uk/conditions/anaphylaxis/', title: 'NHS anaphylaxis guidance', provider: 'NHS', more: [{ source: firstAid, title: 'RCUK first-aid guidance' }] },
  'head-spine': { source: firstAid, title: 'Suspected spinal injury guidance' },
  'electric': { source: 'https://www.nidirect.gov.uk/conditions/burns-and-scalds', title: 'NI Direct electrical burns guidance', provider: 'NI Direct', more: [{ source: 'https://www.sja.org.uk/first-aid-advice/electrocution/', title: 'Low-voltage electrocution' }] },
  'heat-cold': { source: 'https://www.nhs.uk/conditions/heat-exhaustion-heatstroke/', title: 'Heat exhaustion and heatstroke', provider: 'NHS', more: [{ source: 'https://www.nhs.uk/conditions/hypothermia/', title: 'Hypothermia' }] },
  'poisoning': { source: 'https://www.nhs.uk/conditions/poisoning/', title: 'NHS poisoning guidance', provider: 'NHS', more: [{ source: 'https://www.nhs.uk/conditions/acid-and-chemical-burns/', title: 'Acid and chemical burns' }, { source: 'https://www.nhs.uk/conditions/eye-injuries/', title: 'Eye injuries' }] },
};

export const UK_ONLY_UPDATE: typeof HOLD = {
  'heart-stroke': {source:'https://www.nhs.uk/conditions/heart-attack/',title:'NHS heart attack guidance',more:[{source:'https://www.nhs.uk/conditions/stroke/symptoms/',title:'NHS stroke symptoms and when to call'}]},
  'diabetic': {source:'https://www.nhs.uk/conditions/low-blood-sugar-hypoglycaemia/',title:'NHS low blood sugar guidance'},
  'fractures': {source:'https://www.sja.org.uk/first-aid-advice/fractures-and-broken-bones/',title:'St John Ambulance fractures guidance',more:[{source:'https://www.nhs.uk/conditions/broken-arm-or-wrist/',title:'NHS broken arm or wrist'},{source:'https://www.nhs.uk/conditions/sprains-and-strains/',title:'NHS sprains and strains'}]},
  'drowning': {source:firstAid,title:'RCUK drowning first aid',more:[{source:'https://www.sja.org.uk/first-aid-advice/drowning/',title:'St John Ambulance drowning and aftercare'}]},
};
