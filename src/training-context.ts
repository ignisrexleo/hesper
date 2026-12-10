export const environments = ['home', 'land', 'airliner-passenger', 'vessel-passenger', 'vessel-operator', 'offshore-installation', 'remote-land'] as const;
export const equipment = ['commercial-tourniquet', 'haemostatic-dressing', 'standard-dressing', 'clean-cloth'] as const;
export const channels = ['phone', 'marine-radio', 'site-plan', 'remote-plan'] as const;
export type Environment = typeof environments[number];
export type Equipment = typeof equipment[number];
export type Channel = typeof channels[number];
type Evidence = 'available' | 'unavailable' | 'unknown';
export type TrainingContext = { environment: Environment; equipment: Partial<Record<Equipment, Evidence>>; channels: Partial<Record<Channel, Evidence>> };
export type TrainingContexts = TrainingContext[];
const object = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
const entries = (v: unknown, keys: readonly string[]) => object(v) && Object.entries(v).every(([k,val]) => keys.includes(k) && (val === 'available' || val === 'unavailable' || val === 'unknown'));
export function validTrainingContexts(v: unknown): v is TrainingContexts {
  if (!Array.isArray(v) || v.length > environments.length) return false;
  const seen = new Set<unknown>();
  for (const c of v) {
    if (!object(c) || Object.keys(c).length !== 3 || !environments.includes(c.environment as Environment) || seen.has(c.environment) || !entries(c.equipment,equipment) || !entries(c.channels,channels)) return false;
    seen.add(c.environment);
  }
  return true;
}
export const emptyContext = (environment: Environment): TrainingContext => ({ environment, equipment:{}, channels:{} });
// Preferences describe familiar settings, not a live incident, location, actual kit or current signal.
export const firstAlertReviewRoute = (c: TrainingContext) => {
  switch (c.environment) {
    case 'airliner-passenger': return 'cabin-crew';
    case 'vessel-passenger': return 'notify-vessel-crew';
    case 'offshore-installation': return 'site-first-aider-or-medic';
    case 'vessel-operator': return c.channels['marine-radio']==='available' ? 'verify-maritime-radio-route' : 'verify-maritime-alternative';
    case 'remote-land': return c.channels.phone==='available' ? 'verify-local-phone-route' : 'verify-remote-plan';
    default: return c.channels.phone==='available' ? 'verify-local-phone-route' : 'verify-phone-or-other-help';
  }
};
// Internal review keys, never directions to learners or a substitution for a signed-off lesson.
export function bleedingReviewRoute(c: TrainingContext, state: { location: 'limb'|'other'|'unclear'; pressure: 'not-tried'|'working'|'ineffective'|'not-feasible'; trainedWithCommercial?: boolean }) {
  if (state.location !== 'limb' || (state.pressure !== 'ineffective' && state.pressure !== 'not-feasible')) return 'review-direct-pressure-scenario';
  if (c.equipment['commercial-tourniquet']==='available' && state.trainedWithCommercial === true) return 'review-manufactured-tourniquet-scenario';
  return 'clinician-review-uncontrolled-bleeding-fallback';
}

// Saved answers rank candidate settings. They never supply incident facts.
// An author or the learner must explicitly supply a fact for this practice.
export function resolvePracticeContext(authored: TrainingContext, current?: TrainingContext): TrainingContext {
  if (!current) return authored;
  if (current.environment !== authored.environment) return current;
  return {environment:current.environment, equipment:{...authored.equipment,...current.equipment}, channels:{...authored.channels,...current.channels}};
}
type ReviewedChoice = {id:string; environment:Environment; equipment?: Partial<Record<Equipment,Evidence>>; channels?:Partial<Record<Channel,Evidence>>; review:'draft'|'approved'; priority:number};
export function selectReviewedChoice(c: TrainingContext, candidates: readonly ReviewedChoice[], reviewedGeneralId: string) {
  const matches = (actual:Record<string,Evidence>, needed?:Record<string,Evidence>) => Object.entries(needed??{}).every(([k,v])=>v!=='unknown' && actual[k]===v);
  return candidates.filter(x=>x.review==='approved' && x.environment===c.environment && matches(c.equipment,x.equipment) && matches(c.channels,x.channels)).sort((a,b)=>b.priority-a.priority||a.id.localeCompare(b.id))[0]?.id??reviewedGeneralId;
}

// This ranks already-authored/approved practice cases; it never copies a saved assumption into a case.
// For baseline practice, required equipment or channels must be confirmed; unknown routes to a broader case.
export function rankBaselineCases(saved: TrainingContexts, candidates: readonly ReviewedChoice[]) {
  const bySetting = new Map(saved.map(c=>[c.environment,c]));
  const evidence = (candidate: ReviewedChoice) => {
    const saved = bySetting.get(candidate.environment);
    const expected = [...Object.entries(candidate.equipment??{}).map(([k,v])=>[saved?.equipment[k as Equipment],v]),...Object.entries(candidate.channels??{}).map(([k,v])=>[saved?.channels[k as Channel],v])];
    const unsupported = expected.some(([observed,required])=>required === 'unknown' || observed !== required);
    const matches = expected.filter(([observed,required])=>observed !== undefined && observed !== 'unknown' && observed === required).length;
    return {unsupported,score:(saved ? 1 : 0)+matches};
  };
  return candidates.filter(c=>c.review==='approved').map(c=>({c,...evidence(c)})).filter(({unsupported})=>!unsupported).sort((a,b)=>b.score-a.score || a.c.id.localeCompare(b.c.id)).map(({c})=>c.id);
}
