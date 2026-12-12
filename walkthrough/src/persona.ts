// Personalisation engine (spec v0.1, draft). Core clinical steps and the right answer's meaning are locked in cards.ts.
// A wrapper only changes: scenario wording, setting, people, distractors, and the wording of the correct option (c) to fit the scene.
import type { Q } from './cards';
import type { TrainingContexts } from './training-context.ts';
export type Profile = { places: string[]; around: string[] };
export type Wrap = { tags: string[]; q?: string; d?: [string, string]; c?: string; set: string };

const W = (tags: string[], set: string, q?: string, d?: [string, string], c?: string): Wrap => ({ tags, set, q, d, c });
const NR = 'Wait to see if the gasping settles';

export const WRAP: Record<number, Wrap[]> = {
  1: [
    W(['In the air'], 'Aircraft cabin', 'A passenger in seat 14C slumps forward. Eyes closed, no answer. Their chest barely moves and they make a slow gasp every few seconds.', ['Recline the seat and let them rest', NR]),
    W(['Kitchens or hospitality'], 'Restaurant kitchen', 'A chef collapses behind the pass in the middle of service. Eyes closed, no answer. Their chest barely moves and they make a slow gasp every few seconds.', ['Sit them on a crate and give them water', NR]),
    W(['Building sites or workshops', 'Factories or warehouses'], 'Work site', 'A worker collapses beside the machinery. Eyes closed, no answer. Their chest barely moves and they make a slow gasp every few seconds.', ['Sit them against a wall and give them water', NR]),
    W(['On or near water'], 'Marina pontoon', 'A man collapses on the marina pontoon. Eyes closed, no answer. His chest barely moves and he makes a slow gasp every few seconds.', ['Roll him into the recovery position', NR]),
    W(['Healthcare or care homes'], 'Care home lounge', 'A resident slumps in the lounge. Eyes closed, no answer. Her chest barely moves and she makes a slow gasp every few seconds.', ['Roll her into the recovery position', NR]),
    W(['Older people'], 'Family home', 'Your father slumps in his armchair. Eyes closed, no answer. His chest barely moves and he makes a slow gasp every few seconds.', ['Roll him into the recovery position', NR]),
    W(['Office or desk work', 'Colleagues'], 'Office', 'A colleague slumps at their desk. Eyes closed, no answer. Their chest barely moves and they make a slow gasp every few seconds.', ['Move them to the sofa and let them rest', NR]),
    W(['Sport, gyms or events'], 'Gym floor', 'A man collapses on the gym floor after a set. Eyes closed, no answer. His chest barely moves and he makes a slow gasp every few seconds.', ['Sit him up and give him water', NR]),
    W(['Schools or nurseries'], 'Staff room', 'A teacher collapses in the staff room. Eyes closed, no answer. Their chest barely moves and they make a slow gasp every few seconds.', ['Roll them into the recovery position', NR]),
    W(['Driving or transport'], 'Parked vehicle', 'A driver slumps at the wheel of a parked taxi. Eyes closed, no answer. Their chest barely moves and they make a slow gasp every few seconds.', ['Sit them up and open the window', NR]),
  ],
  2: [
    W(['Office or desk work', 'Colleagues', 'Building sites or workshops', 'Factories or warehouses', 'Healthcare or care homes'], 'Workplace', 'You are doing CPR on a colleague. After two minutes your arms are tiring and another colleague arrives.', undefined, 'Ask the colleague to take over pushes, swapping with as little pause as possible'),
    W(['In the air'], 'Aircraft aisle', 'You are doing CPR in the aisle. After two minutes your arms are tiring and another crew member arrives.', undefined, 'Ask the crew member to take over pushes, swapping with as little pause as possible'),
    W(['Sport, gyms or events'], 'Gym or event', 'You are doing CPR on a gym member. After two minutes your arms are tiring and a trainer arrives.', undefined, 'Ask the trainer to take over pushes, swapping with as little pause as possible'),
    W(['Older people'], 'Family home', 'You are doing CPR on your father. After two minutes your arms are tiring and a neighbour walks in.', undefined, undefined),
  ],
  3: [
    W(['On or near water', 'Sport, gyms or events'], 'Pool or poolside', undefined),
    W(['In the air'], 'Aircraft cabin', 'The onboard AED arrives for a passenger in the aisle. Their shirt is soaked from a spilled drink.', undefined, 'Dry the chest quickly, then apply the pads'),
    W(['Kitchens or hospitality'], 'Restaurant', 'The AED arrives for a diner who collapsed. Their chest is wet with soup.', undefined, 'Dry the chest quickly, then apply the pads'),
    W(['Farms or remote outdoors'], 'Remote outdoors', 'The AED arrives for a walker who collapsed in the rain. Their chest is soaking wet.', undefined, 'Dry the chest quickly, then apply the pads'),
  ],
  4: [
    W(['Young children', 'At home'], 'Family bathroom', undefined),
    W(['On or near water'], 'Pool or marina', 'A dad lifts a toddler out of the water by the boat. She is limp and not breathing.', ['Hold her upside down to drain the water', 'Push on the chest only, no breaths']),
    W(['Schools or nurseries'], 'Nursery', 'A nursery child is lifted out of the paddling pool. She is limp and not breathing.', ['Hold her upside down to drain the water', 'Push on the chest only, no breaths']),
  ],
  5: [
    W(['Babies', 'At home'], 'Nursery cot', undefined),
    W(['Schools or nurseries'], 'Nursery', 'You find a 3-month-old limp in a nursery cot, not breathing. Another carer is nearby with a phone.', undefined, 'Carer calls on speaker, 5 gentle breaths, then 30 pushes and 2 breaths'),
    W(['Driving or transport'], 'Car', 'You find your 3-month-old limp in the car seat, not breathing. You have pulled over. You are alone with your phone.', ['Shake her to wake her', 'Drive to hospital first']),
  ],
  6: [
    W(['Schools or nurseries', 'Young children'], 'School canteen', 'A 6-year-old coughs loudly after a nut at lunch. She is red-faced and teary but can talk.'),
    W(['Kitchens or hospitality'], 'Restaurant', 'A child at your restaurant table coughs loudly after a nut. She is red-faced and teary but can talk.'),
  ],
  7: [
    W(['Babies'], 'Family home', undefined),
    W(['Schools or nurseries'], 'Nursery', 'An 8-month-old at the nursery chokes on a piece of apple. She is silent and her lips look blue.'),
  ],
  8: [
    W(['Kitchens or hospitality'], 'Kitchen', 'A colleague cuts his forearm on a broken glass during service. Blood is spurting. The first-aid kit is across the building.', ['Rinse it first', 'Wait for someone to find a kit']),
    W(['Building sites or workshops', 'Factories or warehouses'], 'Work site', 'A worker slices his forearm on sheet metal. Blood is spurting. There is no first-aid kit nearby.'),
    W(['Farms or remote outdoors'], 'Remote outdoors', 'A friend cuts his forearm on a fence wire. Blood is spurting. You are an hour from help and have no kit.'),
    W(['Office or desk work'], 'Office', 'A colleague cuts his forearm on a broken mug. Blood is spurting. The first-aid kit is on another floor.', ['Rinse it first', 'Wait for someone to find a kit']),
    W(['In the air'], 'Aircraft', 'A passenger gashes his forearm on a broken glass. Blood is spurting. The first-aid kit is at the back of the cabin.', ['Rinse it first', 'Wait for someone to bring the kit']),
  ],
  9: [
    W(['Building sites or workshops', 'Factories or warehouses'], 'Work site', 'A worker\'s leg is crushed by a load. Dressings and pressure are soaking through and he is getting pale.'),
    W(['Farms or remote outdoors'], 'Remote outdoors', 'A man\'s leg is crushed by a farm machine. Dressings and pressure are soaking through and he is getting pale.'),
    W(['Uniformed services'], 'Incident scene', 'At the scene, a casualty\'s leg is crushed. Dressings and pressure are soaking through and they are getting pale.'),
  ],
  10: [
    W(['Sport, gyms or events'], 'Gym or event', 'A woman faints at an event, does not wake, but you can see her chest rising and falling normally.'),
    W(['Office or desk work', 'Colleagues'], 'Office', 'A colleague faints in the office, does not wake, but you can see their chest rising and falling normally.', ['Start CPR', 'Sit them up and give them water'], 'Recovery position, call, keep checking breathing'),
    W(['In the air'], 'Aircraft', 'A passenger faints in the aisle, does not wake, but you can see their chest rising and falling normally.', ['Start CPR', 'Sit them up and give them water'], 'Recovery position, call, keep checking breathing'),
    W(['Older people'], 'Family home', 'Your mother faints in the kitchen, does not wake, but you can see her chest rising and falling normally.', ['Start CPR', 'Sit her up and give her water'], 'Recovery position, call, keep checking breathing'),
  ],
  11: [
    W(['Kitchens or hospitality'], 'Kitchen', 'A cook cuts his arm badly and turns grey and sweaty. He says he feels dizzy.'),
    W(['Building sites or workshops', 'Factories or warehouses'], 'Work site', 'A worker cuts his arm badly and turns grey and sweaty. He says he feels dizzy.'),
  ],
  12: [
    W(['Office or desk work', 'Colleagues'], 'Office', undefined),
    W(['Older people'], 'Family home', 'Your father has chest pain spreading to his jaw. He says it is probably indigestion.', ['Tell him to have an antacid and carry on', 'Drive him to the surgery yourself'], 'Call for an ambulance and help him rest'),
    W(['In the air'], 'Aircraft', 'A passenger has chest pain spreading to her jaw. She says it is probably indigestion.', ['Tell her to wait until landing', 'Move her to the back of the cabin'], 'Alert the crew, call for medical help and help her rest'),
  ],
  13: [
    W(['Older people'], 'Family home', undefined),
    W(['Colleagues', 'Office or desk work'], 'Office', 'A colleague suddenly speaks with slurred words, but their smile and arms look fine.', ['Give them water and wait an hour', 'Let them sleep it off']),
  ],
  14: [
    W(['Schools or nurseries'], 'School', 'A seizure starts in the school playground. Ten minutes later it is still going.'),
    W(['Sport, gyms or events'], 'Gym or event', 'A seizure starts at the gym. Ten minutes later it is still going.'),
    W(['Driving or transport'], 'Station or stop', undefined),
  ],
  15: [
    W(['Schools or nurseries', 'Young children', 'Sport, gyms or events'], 'Pitch or playground', undefined),
    W(['Office or desk work', 'Colleagues'], 'Office', 'A colleague is wheezing after the stairs. Their inhaler has not helped after 10 minutes.', ['Send them back to their desk', 'Wait another half hour'], 'Call the emergency number and keep giving puffs'),
  ],
  16: [
    W(['Sport, gyms or events'], 'Gym or pitch', 'A player twists an ankle and cannot put weight on it.'),
    W(['Building sites or workshops', 'Factories or warehouses'], 'Work site', 'A worker twists an ankle stepping off a platform and cannot put weight on it.', ['Put a hot water bottle on it', 'Tell them to walk it off'], undefined),
  ],
  17: [
    W(['Schools or nurseries', 'Young children'], 'School', 'At school a pupil with a known allergy goes pale and struggles to breathe. Her injector is in her bag.', undefined, 'Inject into her outer thigh, call for an ambulance, lay her down'),
    W(['Kitchens or hospitality'], 'Restaurant', 'A diner with a known allergy goes pale and struggles to breathe. Her injector is in her bag.'),
    W(['In the air'], 'Aircraft', 'On board a passenger with a known allergy goes pale and struggles to breathe. Her injector is in her bag overhead.'),
  ],
  18: [
    W(['Driving or transport'], 'Station or stop', undefined),
    W(['Older people'], 'Family home', 'Your diabetic father is drowsy and does not respond to you.', ['Pour a sweet drink into his mouth', 'Leave him to sleep'], 'Call the emergency number and do not feed him'),
  ],
  19: [
    W(['Sport, gyms or events'], 'Pitch or gym', 'A player is knocked out briefly after a fall, now awake but sleepy and sick.'),
    W(['Building sites or workshops', 'Farms or remote outdoors'], 'Work site', 'A worker is knocked out briefly after a fall from height, now awake but sleepy and sick.'),
  ],
  20: [
    W(['Building sites or workshops', 'Factories or warehouses'], 'Work site', 'A colleague touches a damaged cable on site and falls. The isolator is nearby.', ['Grab him straight away', 'Spray him with a hose'], 'Turn off the power, then check them and call for help'),
    W(['Young children', 'At home'], 'Garage or home', undefined),
  ],
  21: [
    W(['Farms or remote outdoors'], 'Remote outdoors', undefined),
    W(['Building sites or workshops', 'Factories or warehouses', 'Kitchens or hospitality'], 'Hot workplace', 'A worker in a hot workplace is flushed, confused and hot to touch. He has stopped sweating.', ['Give him a hot drink', 'Keep him working in the shade'], 'Move him somewhere cool, cool him down and call for help'),
  ],
  22: [
    W(['Kitchens or hospitality', 'Factories or warehouses', 'Healthcare or care homes'], 'Workplace', 'A worker gets cleaning chemical splash in his eye.'),
  ],
  23: [
    W(['On or near water'], 'Poolside or boat', 'A swimmer is helped onto the boat, coughing and says she is fine.'),
    W(['Schools or nurseries', 'Young children'], 'Pool', 'A child is pulled from the pool, coughing and says she is fine.'),
  ],
};

export function pick(n: number, p: Profile): Wrap | null {
  const list = WRAP[n] ?? [];
  let best: Wrap | null = null, bs = 0;
  for (const w of list) {
    const s = w.tags.reduce((a, t) => a + (p.places.includes(t) ? 3 : 0) + (p.around.includes(t) ? 2 : 0), 0);
    if (s > bs) { bs = s; best = w; }
  }
  return best;
}

// Build the personalised scenario. Correct answer and 'why' always come from the core; shuffle is deterministic per card.
export function personalise(n: number, core: Q, p: Profile): { q: Q; w: Wrap | null } {
  const w = pick(n, p);
  if (!w) return { q: core, w: null };
  const right = w.c ?? core.o[core.a];
  const wrong = w.d ?? core.o.filter((_, i) => i !== core.a) as [string, string];
  const o = [...wrong]; const at = core.a;
  o.splice(at, 0, right);
  return { q: { q: w.q ?? core.q, o, a: at, why: core.why }, w };
}

// Up next: universal life-savers first, then personal top risks, then the rest.
const RISK: Record<string, string[]> = {
  'Kitchens or hospitality': ['bleeding', 'choking', 'allergy', 'heat-cold'],
  'Building sites or workshops': ['bleeding', 'electric', 'head-spine', 'fractures'],
  'Factories or warehouses': ['bleeding', 'electric', 'head-spine', 'fractures'],
  'Farms or remote outdoors': ['bleeding', 'heat-cold', 'head-spine', 'fractures'],
  'Healthcare or care homes': ['heart-stroke', 'diabetic', 'seizures'],
  'Schools or nurseries': ['choking', 'allergy', 'asthma', 'cpr-child'],
  'Shops or public places': ['heart-stroke', 'seizures', 'shock'],
  'Driving or transport': ['bleeding', 'head-spine', 'shock'],
  'In the air': ['heart-stroke', 'allergy', 'seizures', 'shock'],
  'On or near water': ['drowning', 'heat-cold', 'cpr-child'],
  'Sport, gyms or events': ['fractures', 'head-spine', 'asthma', 'heart-stroke'],
  'Uniformed services': ['bleeding', 'shock', 'head-spine'],
  'Office or desk work': ['heart-stroke', 'seizures'],
  'At home': ['choking', 'poisoning', 'electric'],
  'Young children': ['cpr-child', 'choking', 'poisoning', 'allergy'],
  'Babies': ['cpr-baby', 'choking-baby'],
  'Older people': ['heart-stroke', 'fractures', 'diabetic'],
  'Dogs': ['pets'],
  'Cats': ['pets'],
};
export const priority = (id: string, p: Profile): number => [...p.places, ...p.around].reduce((a, t) => a + (RISK[t]?.includes(id) ? 1 : 0), 0);
export function reasonFor(id: string, p: Profile): string | null {
  const t = [...p.places, ...p.around].find(x => RISK[x]?.includes(id));
  return t ? `Because of: ${t.toLowerCase()}` : null;
}

// One selection layer: saved equipment/settings contexts merge into the questionnaire tags that drive personalisation.
const ENV_TAGS: Record<string, string[]> = { home: ['At home'], land: [], 'airliner-passenger': ['In the air'], 'vessel-passenger': ['On or near water'], 'vessel-operator': ['On or near water'], 'offshore-installation': ['On or near water'], 'remote-land': ['Farms or remote outdoors'] };
export function profileWithContexts(p: Profile, contexts: TrainingContexts): Profile {
  const extra = contexts.flatMap(c => ENV_TAGS[c.environment] ?? []);
  return { places: [...new Set([...p.places, ...extra])], around: p.around };
}

// These wrappers preserve the original answer choices and explanation, and do not change the medical situation.
const TAP: Record<number, Wrap[]> = {
  6: [W(['Kitchens or hospitality', 'Colleagues'], 'Kitchen', 'Your colleague is choking. Five back blows did not clear it. What next?'), W(['In the air'], 'Cabin', 'A passenger is choking. Five back blows did not clear it. What next?')],
  8: [W(['Kitchens or hospitality', 'Office or desk work', 'Colleagues'], 'Workplace', 'Blood soaks through the pad on your colleague’s wound. What do you do?')],
  9: [W(['Building sites or workshops', 'Factories or warehouses', 'Uniformed services'], 'Work site', 'At work, a serious limb bleed has not stopped with pressure. Where does a tourniquet go?')],
  11: [W(['Driving or transport'], 'Roadside', 'A passenger is pale, clammy and faint after a crash. What next?')],
  12: [W(['Older people'], 'At home', 'An older man at home has crushing chest pain and sweats. What first?')],
  14: [W(['Schools or nurseries', 'Sport, gyms or events'], 'Sports hall', 'Someone has a seizure in the sports hall. What should you not do?')],
  17: [W(['Kitchens or hospitality'], 'Restaurant', 'A diner with a nut allergy has swollen lips and wheezes. What first?')],
  19: [W(['Sport, gyms or events'], 'Cycling event', 'At a cycling event, a cyclist falls and complains of neck pain. What do you do?')],
};
const EXTRA: Record<number, Wrap[]> = {
  9: [W(['Building sites or workshops', 'Factories or warehouses', 'Colleagues'], 'Work site', 'Bleeding has stopped after you applied a tourniquet. A coworker suggests loosening it. What do you do?')],
};
export function personaliseDecision(n: number, kind: 'tap' | 'sc' | 'x', core: Q, p: Profile): { q: Q; w: Wrap | null } {
  if (kind === 'sc') return personalise(n, core, p);
  const list = (kind === 'tap' ? TAP : EXTRA)[n] ?? [];
  const w = list.find(v => v.tags.some(t => p.places.includes(t) || p.around.includes(t))) ?? null;
  return { q: w?.q ? { ...core, q: w.q } : core, w };
}
