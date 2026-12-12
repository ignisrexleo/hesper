import {useBoundedSelectionPill} from './nav-motion';
import {moveScreen} from './motion';
import { feedbackArt } from './question-art';
import { courseProgress } from './course-progress';
import { practiceCheckFor } from './practice-depth';
import { lessonArt } from './lesson-art';
import { CORE_CASE, coreCase, practiceCases, browsablePracticeCases, type PracticeCase } from './context-catalog';
import { HomeKitPrompt, TrainingContexts } from './TrainingContexts';
import type { TrainingContexts as Contexts } from './training-context';
import { playHaptic, type HapticCue } from './haptics';
import { deviceKeys } from './device-profile';
import { AnswerFeedback } from './AnswerFeedback';
import { practiceText, practiceQuestion } from './practice-locale';
import {englishText} from './us-language';
import { EnglishContext, EnglishLabel, englishQuestion, useEnglish } from './EnglishLanguage';
import {englishDefault} from './english-profile';
import React, { useMemo, useState } from 'react';
import { useLocalState } from './on-device';
import { appAccess as defaultAccess,canOpen,FREE_MODULE,type Access } from './access';
import { AccessBadge, AccessModuleRow, LockedModule, UnlockCourse } from './CourseAccess';
import { Transfer } from './Transfer';
import {recommendModule} from './ordering';
import { PlacePicker } from './PlacePicker';
import { EmergencyPanel } from './EmergencyPanel';
import { countryLabel, matchTerritory } from './territory';
import { HOLD, UK_ONLY_UPDATE } from './review';
import { currentStreak, localDay, recordTrainingDay, trainingDays } from './streak';
import { DRAFT_VERSION } from './clinical';
import { guidanceForPlace, guidanceLabel, regionalCards, supportedModule, trainingCountry, US_CHILD_CHECK, US_VERSION, type Guidance } from './regional-training';
import {COMMON, COMMON_VERSION} from './common-training';
import { MODULES, Card, Mod } from './cards';
import { personaliseDecision, Profile, priority, profileWithContexts } from './persona';
import { orderReviewCards, questionFor, rotateQuestion, scenarioPilot, sessionPlan, shuffled } from './session-plan';
import { RapidFire } from './RapidFire';
import { ScenarioRuns } from './ScenarioRuns';
import { QuickTour } from './QuickTour';
import { ReviewSession, type ReviewPrompt } from './ReviewSession';
import type { Exposure } from './retention';
import { EMPTY_INVITE, REVIEW_INVITE_KEY, considerReviewInvite, validReviewInvite } from './review-invite';
import { RETENTION_KEY, type ReviewHistory, retentionKey, recordExposure, recordDelayedAnswer, reviewDue, delayedTotals, archivedLocaleReviews, otherEditionReviews } from './retention';

function StudyCategories({groups,index,onSelect}:{groups:string[];index:number;onSelect:(group:string)=>void}) {
  const motion=useBoundedSelectionPill(index,groups.length>0,true);
  return <section ref={motion.track} className="hs-seg hs-seg3 hs-study-groups" aria-label="Study categories">
    <span ref={motion.pill} className="hs-nav-pill" aria-hidden="true" />
    {groups.map((group,i)=><button key={group} aria-pressed={i===index} onClick={()=>onSelect(group)}>{group.split(' ')[0]}</button>)}
  </section>;
}

const FAMS = [
  { id: 'navy', name: 'Navy and coral' },
  { id: 'delft', name: 'Delft and marigold' },
  { id: 'sage', name: 'Sage and persimmon' },
  { id: 'plum', name: 'Plum and amber' },
];
const PLACES = ['At home', 'Office or desk work', 'Kitchens or hospitality', 'Building sites or workshops', 'Factories or warehouses', 'Farms or remote outdoors', 'Healthcare or care homes', 'Schools or nurseries', 'Shops or public places', 'Driving or transport', 'In the air', 'On or near water', 'Sport, gyms or events', 'Uniformed services'];
const AROUND = ['Young children', 'Babies', 'Older people', 'Colleagues', 'Strangers and the public', 'Dogs', 'Cats', 'Just me'];
const DOTS: Record<string, string[]> = { navy: ['#1f2d4a', '#f2705c', '#f6f3ee'], delft: ['#1c3566', '#e6a817', '#f2f4f8'], sage: ['#233b2e', '#e2603a', '#f2f5ef'], plum: ['#4a2350', '#f0a030', '#f6f1f7'] };

type Prog = Record<string, string | boolean>;

const todayISO = () => new Date().toISOString().slice(0, 10);
const lastPractised = (p: Prog) => Math.max(0, ...Object.values(p).map(v => (typeof v === 'string' ? Date.parse(v) : 0)).filter(Boolean));
const TABS = ['train', 'study', 'progress', 'menu'] as const;
type Tab = typeof TABS[number];

function Logo({ size = 46 }: { size?: number }) {
  const shine = React.useId();
  return <svg className="hs-mark" width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <defs><linearGradient id={shine} x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0" stopColor="#fff" stopOpacity=".32" />
      <stop offset=".62" stopColor="#fff" stopOpacity="0" />
      <stop offset="1" stopColor="#000" stopOpacity=".14" />
    </linearGradient></defs>
    <rect className="hs-mark-tile" width="64" height="64" rx="15" />
    <rect width="64" height="64" rx="15" fill={`url(#${shine})`} />
    <g transform="rotate(-40 32 32)">
      <rect x="8" y="19" width="48" height="26" rx="13" fill="#fff" />
      <rect className="hs-mark-pad" x="24" y="19" width="16" height="26" />
      {[27, 33, 39].map(y => <g className="hs-mark-holes" key={y}>
        <circle cx="29" cy={y} r="1.8" /><circle cx="35" cy={y} r="1.8" />
      </g>)}
    </g>
  </svg>;
}
const Sun = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden><circle cx="12" cy="12" r="4.2"/>{[0,45,90,135,180,225,270,315].map(a => <line key={a} x1="12" y1="2.8" x2="12" y2="5" transform={`rotate(${a} 12 12)`}/>)}</svg>;
const Moon = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.8 6.8 0 0 0 10.5 10.5Z"/></svg>;

// False only for private internal UX testing. Restore for the review build.
const SHOW_REVIEW_CHROME: boolean = false;

const isDraft = (m: Mod, country: string) => supportedModule(m.id,country);
const editionVersion=(country:string)=>country==='US'?US_VERSION:country===COMMON?COMMON_VERSION:DRAFT_VERSION;
const scorePrefix = (_m: Mod, country: string) => `${editionVersion(country)}:`;
const settingLabel=(setting:string,country:string,moduleId?:string)=>moduleId==='pets'?`${setting} · Veterinary guidance`:country===COMMON?setting:`${setting} · ${guidanceLabel(country)}`;
const statsKey = (m: Mod, country: string) => `${scorePrefix(m, country)}${m.id}`;
const decisionKey = (m: Mod, country: string, n: number, type: 'tap'|'sc'|'x') => `${scorePrefix(m, country)}${n}-${type}`;

const cardsOf = (m: Mod, country: string) => regionalCards(m.id,country);
const decisionsOf = (m: Mod, country: string) => cardsOf(m, country).flatMap(c => [decisionKey(m,country,c.n,'tap'), decisionKey(m,country,c.n,'sc'), ...(c.x ? [decisionKey(m,country,c.n,'x')] : [])]);


function DraftLabel({ mod, country }: {mod: Mod; country: string}) {
  if (!SHOW_REVIEW_CHROME || !isDraft(mod, country)) return null;
  const ref = (HOLD[mod.id] ?? UK_ONLY_UPDATE[mod.id])!;
  return <details className="hs-draft"><summary>UK draft · Sources</summary><p>Awaiting review by a qualified first-aid professional.</p><a href={ref.source} target="_blank" rel="noreferrer">{ref.title} ↗</a>{ref.more?.map(link => <React.Fragment key={link.source}> · <a href={link.source} target="_blank" rel="noreferrer">{link.title} ↗</a></React.Fragment>)}</details>;
}

function LessonImage({art,lazy=false}:{art:NonNullable<ReturnType<typeof lessonArt>>;lazy?:boolean}) {
 const style=useEnglish();
 return <img className="hs-art hs-lesson-art" src={art.src} alt={englishText(art.alt,style)} loading={lazy?'lazy':undefined}/>;
}

function CourseScore({percent, streak, tour=false}: {percent:number; streak:number; tour?:boolean}) {
 return <div className="hs-score" data-tour-target={tour ? 'score' : undefined}><b>{percent}%</b>questions completed<b>{streak}</b>day streak</div>;
}

function StudyArt({card,i,country}:{card:Card;i:number;country:string}){
 const art=lessonArt(card,i);return art ? <LessonImage art={art} lazy/> : null;
}

const regionCheck = (id:string,country:string) => country===COMMON ? undefined : country==='US' ? (id==='cpr-child' ? US_CHILD_CHECK : undefined) : practiceCheckFor(id);

function Session({ mod, country, variant, scenarioRun, onDone, onPracticeNext, onLeave, onResult, onExposure, cue }: { variant?:PracticeCase; cue:(type:HapticCue)=>void; mod: Mod; country: string; scenarioRun?: number; onDone: (score: number) => void; onPracticeNext?: (score:number)=>void; onLeave: () => void; onResult: (k: string) => void; onExposure: Exposure }) {
  const style=useEnglish();
  const wording=(text:string)=>englishText(practiceText(text,country),style);
  const isScenario = scenarioRun !== undefined;
  const trainingCards = useMemo(()=>variant ? [variant.card] : cardsOf(mod,country),[mod,country,variant]);
  const caseId = variant?.id ?? CORE_CASE;
  const setting = settingLabel(variant?.setting ?? coreCase(trainingCards[0]!).setting,country,mod.id);
  const initial = useMemo(() => sessionPlan(trainingCards, scenarioRun, variant ? undefined : regionCheck(mod.id,country)), [trainingCards, scenarioRun, variant, mod.id,country]);
  const [places] = useLocalState<string[]>('hs.places.v1', []);
  const [around] = useLocalState<string[]>('hs.around.v1', []);
  const profile: Profile = { places, around };
  const [queue, setQueue] = useState(initial);
  const [pos, setPos] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [missed, setMissed] = useState<string[]>([]);
  const [missedCards,setMissedCards] = useState<number[]>([]);
  const [reviewSteps,setReviewSteps] = useState(false);
  const [confirmLeave, setConfirmLeave] = useState(false);
  const totalDecisions = initial.filter(item=>item.kind!=='step').length;
  const firstTry = totalDecisions - missed.length;
  const practiceId = variant ? undefined : regionCheck(mod.id,country)?.id;
  const coreTotal = totalDecisions - Number(!!practiceId);
  const score = Math.round(100 * (coreTotal - missed.filter(k=>k!==practiceId).length) / coreTotal);
  const leave = <button className="hs-link hs-exit" onClick={() => moveScreen(() => setConfirmLeave(true))}>Leave session</button>;
  if (confirmLeave) return <div className="hs-body"><h1 className="hs-h1">Leave this session?</h1><p className="hs-p">{(isScenario || variant) ? 'This session does not change your module progress. Next time starts a new scenario.' : 'Correct answers count towards your progress. Next time, this module starts from the beginning.'}</p><button className="hs-btn pri" onClick={() => moveScreen(() => setConfirmLeave(false))}>Keep training</button><button className="hs-btn" onClick={() => moveScreen(onLeave)}>Leave session</button></div>;
  if (reviewSteps) {
    const cards = orderReviewCards(trainingCards,missedCards);
    return <div className="hs-body" key="run-review"><h1 className="hs-h1">Review the steps</h1><p className="hs-p">{mod.title}{missedCards.length ? ' · Missed topics first' : ''}</p>
      <p className="hs-p">Practice setting: {wording(setting)}.</p>
      {cards.map(c=><div key={c.n} className="hs-row hs-part">{missedCards.includes(c.n) && <div className="hs-missed-topic">From a question you missed</div>}<b>{wording(c.title)}</b><ol>{c.steps.map((step,i)=><li key={i}>{wording(step)}<StudyArt card={c} i={i} country={country} /></li>)}</ol></div>)}
      <button className="hs-btn pri" onClick={()=>moveScreen(()=>setReviewSteps(false))}>Back to results</button></div>;
  }
  const item = queue[pos];
  if (!item) return <div className="hs-body"><div className="hs-eyebrow">{variant ? 'Practice case complete' : isScenario ? 'Scenario complete' : 'Module complete'}</div><h1 className="hs-h1">{mod.title}</h1><DraftLabel mod={mod} country={country} /><p className="hs-score hs-run-score"><b>{firstTry} / {totalDecisions}</b></p><p className="hs-p">{missed.length ? 'Correct on the first try. You got every question right by the end.' : 'Every question right on the first try.'}</p><button className="hs-btn pri" onClick={()=>moveScreen(()=>{cue('navigate');setReviewSteps(true);})}>{missedCards.length ? 'Review missed steps' : 'Review the steps'}</button>{onPracticeNext && <button className="hs-btn" onClick={()=>moveScreen(()=>onPracticeNext(score))}>{wording('Practise a scenario')}</button>}<button className="hs-btn" onClick={() => moveScreen(() => onDone(score))}>Back to Train</button></div>;
  const bar = <div className="hs-prog" role="progressbar" aria-label="Session progress" aria-valuemin={0} aria-valuemax={initial.length} aria-valuenow={Math.min(pos, initial.length)}><i style={{ width: `${Math.min(pos / initial.length, 1) * 100}%` }} /></div>;
  const next = () => moveScreen(() => { cue(pos+1>=queue.length ? 'complete' : 'confirm'); setPick(null); setPos(pos + 1); });
  if (item.kind === 'step') {
    const c = item.card, total = c.steps.length;
    const art = lessonArt(c,item.i!);
    return <div className="hs-body hs-paged" key={pos}>
    {bar}<DraftLabel mod={mod} country={country} />
      <div className="hs-eyebrow">{wording(c.title)}</div>
      <div className="hs-dots">{c.steps.map((_, j) => <i key={j} className={j <= item.i! ? 'on' : ''} />)}</div>
      <p className="hs-case-setting">Practice setting: {wording(setting)}.</p>
      <div className="hs-p">Step {item.i! + 1} of {total}</div>
      <div className="hs-step">{wording(c.steps[item.i!])}</div>
      {art && <LessonImage art={art}/>}
      <button className="hs-btn pri" onClick={next}>{item.i! + 1 < total ? 'Next step' : 'Continue to decision'}</button>
      {leave}
    </div>;
  }
  const core = questionFor(item);
  const pz = item.practice || isDraft(mod, country) ? {q: core, w: null} : personaliseDecision(item.card.n, item.kind, core, profile);
  const offset = isDraft(mod, country) ? (item.card.n + (item.kind === 'tap' ? 0 : item.kind === 'sc' ? 1 : 2)) % 3 : 0;
  const q = rotateQuestion(englishQuestion(practiceQuestion(pz.q, country),style), offset + (scenarioRun ?? 0) + (isScenario && pos >= initial.length ? pos - initial.length + 1 : 0));
  const key = item.practice?.id ?? decisionKey(mod, country, item.card.n, item.kind);
  const answered = pick !== null;
  const choose = (i: number) => {
    if (answered) return; if (!item.practice) onExposure(mod.id,item.card.n,item.kind,caseId); setPick(i); cue(i===q.a ? 'correct' : 'incorrect');
    if (i === q.a) { if (!item.practice) onResult(key); return; }
    setMissed(prev => prev.includes(key) ? prev : [...prev, key]);
    setMissedCards(prev=>prev.includes(item.card.n)?prev:[...prev,item.card.n]);
    setQueue(prev => {
      if (!isScenario || pos >= initial.length || item.followup || item.practice) return [...prev, item];
      const rest = [...prev];
      // A fresh decision on the same card comes next when available. Do not move an explicit continuation ahead of its context.
      const sibIdx = rest.findIndex((it, j) => j > pos && j < initial.length && it.card.n === item.card.n && it.kind !== 'step' && !it.practice && it.kind !== item.kind && (it.kind !== 'x' || it.card.n === 6));
      if (sibIdx !== -1) {
        const followup = rest.splice(sibIdx, 1)[0]!;
        if (followup.kind !== 'step') rest.splice(pos + 1, 0, { ...followup, followup: true });
      }
      rest.push({ ...item, followup: false });
      return rest;
    });
  };
  return <div className="hs-body hs-paged" key={pos}>
    {bar}<DraftLabel mod={mod} country={country} />
    <div className="hs-eyebrow">{pos >= initial.length ? 'Try again' : item.practice || item.followup ? 'Related practice' : isScenario && pos === 0 ? 'Start with a scenario' : wording(item.card.title)} · {item.kind === 'tap' ? 'What next?' : item.kind === 'x' ? 'Keep going' : 'Scenario'}</div>
    <p className="hs-case-setting">Practice setting: {wording(item.practice?.setting ?? setting)}.</p>
    <div className="hs-step" style={{ fontSize: 19, margin: '4px 0 12px' }}>{q.q}</div>
    {q.o.map((o, i) => <button key={i} className={'hs-btn' + (answered ? (i === q.a ? ' ok' : i === pick ? ' bad' : '') : '')} aria-disabled={answered} onClick={() => choose(i)}>{o}</button>)}
    {answered && <><AnswerFeedback correct={pick===q.a} reason={q.why} art={item.practice ? undefined : feedbackArt(pz.q)} retry={pick!==q.a} /><button className="hs-btn pri" onClick={next}>{isScenario && pos === 0 && queue[pos + 1]?.kind === 'step' ? 'See the steps' : 'Continue'}</button></>}
    {leave}
  </div>;
}

const WHY: Record<string, string> = {"cpr-adult": "Cardiac arrest is the emergency where minutes decide the outcome, and bystander CPR can double survival.", "recovery": "It keeps the airway clear for someone who is breathing but not responding.", "choking": "Back blows and thrusts clear a blocked airway before it becomes cardiac arrest.", "bleeding": "Severe bleeding can be fatal quickly and pressure is the first thing that works.", "cpr-child": "Children usually arrest from breathing problems, so breaths matter more.", "cpr-baby": "Babies need a gentler technique and the order of steps differs.", "choking-baby": "Infant choking is common and needs different back blows and chest thrusts.", "shock": "Spotting shock early gives you time to act before it worsens.", "heart-stroke": "Both are time critical, so the fast signs and a quick call matter.", "seizures": "Most seizures end alone, and knowing what not to do prevents harm.", "asthma": "Quick use of a reliever and calm support can stop an attack escalating.", "allergy": "Anaphylaxis can progress in minutes and the auto-injector needs to be used early.", "diabetic": "Low blood sugar looks like confusion and needs sugar quickly.", "fractures": "Good support limits pain and further damage until help arrives.", "head-spine": "Moving the wrong way can make a spinal injury worse.", "electric": "Your own safety comes first, so you must cut the power before you touch anyone.", "heat-cold": "Heat stroke and hypothermia both worsen fast without action.", "poisoning": "Knowing what to do and who to call matters more than guessing a cure.", "drowning": "Rescue breaths come first, and your own safety around water comes before any rescue."};
function Setup({ contexts,setContexts, place, setPlace, area, setArea, finish, skip, places, setPlaces, around, setAround }: { contexts:Contexts;setContexts:(v:Contexts)=>void;place:string; setPlace:(c:string)=>void; area:string; setArea:(s:string)=>void; finish:()=>void; skip:()=>void; places:string[]; setPlaces:(v:string[])=>void; around:string[]; setAround:(v:string[])=>void }) {
  const [step, setStep] = useState(0);
  const toggle = (list: string[], set: (v: string[]) => void, x: string) => set(list.includes(x) ? list.filter(y => y !== x) : [...list, x]);
  const sel = step === 1 ? places : around;
  const next = () => moveScreen(() => step === 3 ? finish() : setStep(step + 1));
  const titles = ['', 'Where do you spend your time?', 'Who is around you?', 'Where are you?'];
  return <div className="hs-body" key={step}>
    {step > 0 && <div className="hs-prog"><i style={{ width: `${step * 33.3}%` }} /></div>}
    {step === 0 ? <>
      <div style={{ display: 'grid', placeItems: 'center', margin: '28px 0 8px' }}><Logo size={84} /></div>
      <h1 className="hs-h1">Welcome to Hesper</h1>
      <p className="hs-p">Calm, practical first-aid, shaped around your life.<br />A few quick questions to get you started</p>
      <button className="hs-btn pri" onClick={next}>Begin</button>
      <button className="hs-link hs-skip" onClick={()=>moveScreen(skip)}>Skip for now</button>
    </> : <>
      <h1 className="hs-h1">{titles[step]}</h1>
      <p className="hs-p">{step < 3 ? 'Pick any that fit. Skip if you like.' : 'Optional. Add your location to look up emergency contacts and show local lessons where available. You can skip this.'}</p>
      {step < 3 ? <div className="hs-grid">{(step === 1 ? PLACES : AROUND).map(x => <button key={x} className="hs-row" aria-pressed={sel.includes(x)} onClick={() => step === 1 ? toggle(places, setPlaces, x) : toggle(around, setAround, x)}><span className="t" style={{ textAlign: 'center' }}>{<EnglishLabel id={x}/>}</span></button>)}</div> : <>
        <PlacePicker value={place} onChange={setPlace} />
        {place && <EmergencyPanel code={place} area={area} setArea={setArea} clear={()=>setPlace('')}/>}
        <button className="hs-btn pri" onClick={next}>{place ? 'Start training' : 'Start training without a location'}</button>
      </>}
      {step === 1 && places.includes('At home') && <HomeKitPrompt value={contexts} onChange={setContexts} />}
      {step < 3 && <button className="hs-btn pri" onClick={next}>{sel.length ? 'Continue' : 'Skip'}</button>}
      <button className="hs-link" onClick={() => moveScreen(() => setStep(step - 1))}>Back</button>
    </>}
  </div>;
}

const STAGES: string[][] = [['cpr-adult', 'recovery', 'choking', 'bleeding', 'first-aider'], ['cpr-child', 'cpr-baby', 'choking-baby'], ['shock', 'heart-stroke', 'seizures', 'asthma', 'allergy', 'diabetic', 'opioid-overdose', 'fainting', 'child-illness'], ['fractures', 'head-spine', 'electric', 'heat-cold', 'poisoning', 'drowning', 'burns', 'minor-injuries', 'bites-stings', 'face-injury', 'eye-injury', 'major-injury', 'pets']];
const stageOf = (id: string) => STAGES.findIndex(s => s.includes(id)) + 1;

export function App({access:appAccess=defaultAccess,unlockReveal=false,onUnlockCourse,storageNotice}:{access?:Access;unlockReveal?:boolean;onUnlockCourse?:()=>void;storageNotice?:string}={}) {
  const [showUnlock,setShowUnlock]=useState(unlockReveal);
  React.useEffect(()=>{if(!showUnlock)return;setTab('train');const t=setTimeout(()=>setShowUnlock(false),3400);return()=>clearTimeout(t);},[]);
  const [haptics,setHaptics] = useLocalState(deviceKeys.haptics,true);
  const cue = (type:HapticCue) => playHaptic(type,haptics === true);
  const [fam, setFam] = useLocalState('hs.fam.v2', 'navy');
  const [mode, setMode] = useLocalState('hs.mode.v2', 'light');
  const [amoled, setAmoled] = useState(false);
  const [remember, setRemember] = useState(false);
  const [black, setBlack] = useState(false);
  const [legacyCountry, setLegacyCountry] = useLocalState('hs.country.v1', '');
  const [savedPlace, setSavedPlace] = useLocalState<string | null>('hs.place.v2', null);
  const [area, setArea] = useLocalState('hs.dispatch-area.v1','');
  const legacy = matchTerritory(legacyCountry);
  const place = savedPlace ?? (legacy.status==='matched' ? legacy.code ?? '' : '');
  const setPlace = (code:string) => { if(code!==place) setArea(''); setSavedPlace(code); };
  const [contexts,setContexts]=useLocalState<Contexts>(deviceKeys.contexts,[]);
  const [guidance,setGuidance] = useLocalState<Guidance>(deviceKeys.guidance,'');
  const courseChoice=trainingCountry(guidance)?guidance:guidanceForPlace(place);
  const country = trainingCountry(courseChoice);
  // Store only the optional onboarding answer; Safety can later change place independently.
  const [onboardingCountry,setOnboardingCountry]=useLocalState(deviceKeys.onboardingCountry,'');
  const style=englishDefault(onboardingCountry).locale;
  const setSetupPlace=(code:string)=>{setPlace(code);setOnboardingCountry(code);};
  const local = (text:string)=>englishText(text,style);
  const [prog, setProg] = useLocalState<Prog>('hs.prog.v1', {});
  const [savedTrainingDays,setTrainingDays]=useLocalState<string[]|null>(deviceKeys.streakDays,null);
  const days=trainingDays(savedTrainingDays,prog);
  const [reviewHistory,setReviewHistory] = useLocalState<ReviewHistory>(RETENTION_KEY, {});
  const earlierReviews=archivedLocaleReviews(reviewHistory,DRAFT_VERSION);
  const inactiveEditionReviews=otherEditionReviews(reviewHistory,editionVersion(country),[DRAFT_VERSION,US_VERSION,COMMON_VERSION]);
  const [reviewRun,setReviewRun] = useState<{ prompts: ReviewPrompt[]; sample: boolean } | null>(null);
  const [inviteState,setInviteState] = useLocalState(REVIEW_INVITE_KEY, EMPTY_INVITE);
  const [inviteOpen,setInviteOpen] = useState(false);
  const inviteVisit = React.useRef(false);
  const rapidEntry = React.useRef<HTMLButtonElement>(null);
  const [,refreshReviewClock] = useState(0);
  React.useEffect(()=>{ const refresh=()=>refreshReviewClock(v=>v+1); const t=window.setInterval(refresh,30_000); window.addEventListener('focus',refresh); return ()=>{window.clearInterval(t);window.removeEventListener('focus',refresh);}; },[]);
  const [setupDone, setSetupDone] = useLocalState('hs.setup.v1', false);
  // One-time routing; a later Safety lookup is not evidence of a change of training course.
  React.useEffect(()=>{ if(setupDone&&!trainingCountry(guidance))setGuidance(courseChoice); },[setupDone,guidance,courseChoice]);
  const finishSetup=()=>{setGuidance(courseChoice);setSetupDone(true);};
  const [lsPlaces, setLsPlaces] = useLocalState<string[]>('hs.places.v1', []);
  const [lsAround, setLsAround] = useLocalState<string[]>('hs.around.v1', []);
  const [adding, setAdding] = useState(false);
  const [library, setLibrary] = useState(false);
  const [tourDone, setTourDone] = useLocalState('hs.quick-tour.v2', false);
  const [tab, setTab] = useState<Tab>('train');
  const [replayingTour, setReplayingTour] = useState(false);
  const tourReturnFocus = React.useRef<HTMLButtonElement>(null);
  const GROUPS = ['Foundations', 'Common emergencies', 'Injuries and environment', 'Pets'];
  const [studyGroup, setStudyGroup] = useState(GROUPS[0]);
  const [studyMod, setStudyMod] = useState<Mod | null>(null);
  const [mtab, setMtab] = useState<'look' | 'safety'>('look');
  const [trainingLocationOpen,setTrainingLocationOpen]=useState(false);
  const [trainingLocation,setTrainingLocation]=useState('');
  const [unavailable,setUnavailable] = useState<Mod|null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [rapid, setRapid] = useState(false);
  const [scenarioRuns, setScenarioRuns] = useState(false);
  const [upgrade, setUpgrade] = useState(false);
  const [locked, setLocked] = useState<Mod | null>(null);
  const freeCourse = appAccess === 'free';
  const [active, setActive] = useState<Mod | null>(null);
  const [session, setSession] = useState<{ mod: Mod; scenarioRun?: number; variant?:PracticeCase } | null>(null);
  const [scenarioVisits, setScenarioVisits] = useLocalState<Record<string, number>>('hs.scenario-visits.v1', {});
  const startSession = (mod: Mod, walkthrough = false) => {
    cue('confirm');
    if (!supportedModule(mod.id,country)) { setUnavailable(mod); return; }
    if (!canOpen(mod.id,appAccess)) { setLocked(mod); return; }
    if (!walkthrough && scenarioPilot(mod.id, country)) {
      const run = scenarioVisits[mod.id] ?? 0;
      setScenarioVisits({ ...scenarioVisits, [mod.id]: run + 1 });
      setSession({ mod, scenarioRun: run });
    } else setSession({ mod });
  };
  const playVariant = (mod:Mod,variant:PracticeCase) => { if (!supportedModule(mod.id,country)) { setUnavailable(mod); return; }
    if (!canOpen(mod.id,appAccess)) { setLocked(mod); return; } cue('confirm'); setTab('train'); setActive(null); setSession({mod,variant}); };
  const openModule = (mod: Mod) => {
    if (!supportedModule(mod.id,country)) { setUnavailable(mod); return; }
    if (!canOpen(mod.id,appAccess)) { setLocked(mod); return; }
    if (cardsOf(mod, country).length === 1 && availableCases(mod).length === 0) { startSession(mod, true); return; }
    setActive(mod);
  };
  const [stats, setStats] = useLocalState<Record<string, { runs: number; best: number; last: string }>>('hs.stats.v1', {});

  const dark = mode === 'dark' || amoled;
  const toggle = () => { cue('navigate'); if (amoled) { setAmoled(false); setMode('light'); setRemember(true); } else if (mode === 'light') { setMode('dark'); setAmoled(remember); setBlack(remember); } else { setMode('light'); } };
  const pickFam = (id: string) => { cue('navigate'); setFam(id); setAmoled(false); setRemember(false); setBlack(false); };
  const pickAmoled = () => { setMode('dark'); setAmoled(true); setBlack(false); setRemember(true); };
  const startOver = () => { setTrainingLocationOpen(false); setGuidance(''); setOnboardingCountry(''); setUnavailable(null); setLocked(null); setUpgrade(false); setScenarioRuns(false); setRapid(false); setConfirmReset(false); setProg({}); setTrainingDays(null); setReviewHistory({}); setReviewRun(null); setInviteOpen(false); setInviteState(EMPTY_INVITE); setStats({}); setScenarioVisits({}); setLsPlaces([]); setLsAround([]); setContexts([]); setLegacyCountry(''); setSavedPlace(''); setArea(''); setSetupDone(false); setTourDone(false); setReplayingTour(false); setTab('train'); setActive(null); setSession(null); setLibrary(false); };
  const PLAYABLE = MODULES.filter(m=>canOpen(m.id,appAccess) && supportedModule(m.id,country));
  const { course, byModule } = courseProgress(PLAYABLE, m => decisionsOf(m, country), prog);
  const modulePercent = (m: Mod) => byModule.get(m.id)?.percent ?? 0;
  const streak=currentStreak(days,new Date());
  const keyFor = (moduleId:string,n:number,kind:string,id:string) => retentionKey(editionVersion(country),country,moduleId,n,kind,id);
  const onExposure:Exposure = (moduleId,n,kind,id) => {
    if (kind==='x' || !PLAYABLE.some(m=>m.id===moduleId) || !regionalCards(moduleId,country).some(c=>c.n===n)) return;
    setReviewHistory(recordExposure(reviewHistory,keyFor(moduleId,n,kind,id),Date.now()));
  };
  const modulesCases = (mod:Mod) => cardsOf(mod,country).flatMap(base=>practiceCases(base,mod.id,country,contexts,undefined,lsPlaces));
  const matchedCases = (mod:Mod) => modulesCases(mod).filter(c=>c.id!==CORE_CASE);
  const availableCases = (mod:Mod) => {
    const matched = new Set(matchedCases(mod).map(c=>c.id));
    return cardsOf(mod,country).flatMap(base=>browsablePracticeCases(base,mod.id,country,contexts,lsPlaces)).sort((a,b)=>Number(matched.has(b.id))-Number(matched.has(a.id)));
  };
  const reviewPrompts: ReviewPrompt[] = PLAYABLE.flatMap(mod => cardsOf(mod,country).flatMap(base=>
    practiceCases(base,mod.id,country,contexts,id=>['tap','sc'].some(kind=>!!reviewHistory[keyFor(mod.id,base.n,kind,id)]),lsPlaces)
    .flatMap(({card,id,setting})=>(['tap','sc'] as const).map(kind=>({ key:keyFor(mod.id,card.n,kind,id), moduleId:mod.id, setting:settingLabel(setting,country,mod.id), priority:['cpr-adult','choking','bleeding','cpr-child','cpr-baby','choking-baby'].includes(mod.id), topic:card.title, q:englishQuestion(practiceQuestion(card[kind],country),style), art:feedbackArt(card[kind]) })))));
  const now=Date.now();
  const duePrompts = reviewDue(reviewPrompts,reviewHistory,now);
  const nextReviewAt=reviewPrompts.reduce((soon,p)=>{const r=reviewHistory[p.key];return r&&r.due>now?Math.min(soon,r.due):soon;},Infinity);
  const nextReviewLabel=(at:number)=>new Intl.DateTimeFormat(style,{weekday:'long',day:'numeric',month:'short'}).format(at);
  const recall = delayedTotals(reviewPrompts,reviewHistory);
  const profile: Profile = { places: lsPlaces, around: lsAround };
  const displayProfile = profileWithContexts(profile, contexts);
  const open = PLAYABLE.filter(m => modulePercent(m) < 100);
  const upNext = PLAYABLE.length ? recommendModule(open, displayProfile, PLAYABLE[0]!) : undefined;
  const settingPick=lsPlaces.includes('In the air')||contexts.some(c=>c.environment==='airliner-passenger') ?
    PLAYABLE.flatMap(mod=>availableCases(mod).filter(v=>v.id==='adult-cpr-cabin-alert-v1').map(variant=>({mod,variant})))[0]:undefined;
  const settingAction=settingPick && <button className="hs-row hs-rapid-entry hs-access-row" onClick={()=>moveScreen(()=>playVariant(settingPick.mod,settingPick.variant))}><span className="t"><strong>{local('Practise in your setting')}</strong><small>{local(settingPick.variant.card.title)}</small></span><span className="hs-access-chevron" aria-hidden="true">›</span></button>;
  const forYou = PLAYABLE.filter(m => priority(m.id, displayProfile) > 0 || matchedCases(m).length > 0).sort((a, b) => MODULES.indexOf(a) - MODULES.indexOf(b));
  const go = (t: Tab) => { setTrainingLocationOpen(false); if(t!==tab)cue('navigate'); setUpgrade(false); setUnavailable(null); setLocked(null); setScenarioRuns(false); setRapid(false); setReviewRun(null); setConfirmReset(false); setAdding(false); setLibrary(false); setTab(t); setActive(null); setSession(null); setStudyMod(null); };
  // The public walkthrough can change access mid-screen. Close a stale lock
  // after upgrading; on downgrade, leave any Full-only surface before paint.
  const previousAccess = React.useRef(appAccess);
  React.useLayoutEffect(() => {
    if (previousAccess.current === appAccess) return;
    previousAccess.current = appAccess;
    if ((appAccess === 'full' && locked) || (appAccess === 'free' &&
        (rapid || scenarioRuns || reviewRun || [session?.mod, active, studyMod].some(mod => mod && !canOpen(mod.id, appAccess))))) {
      go(tab);
    }
  }, [appAccess]);

  // An owner view change keeps the same saved profile and tab. Only close
  // transient flows that are no longer valid in the new access view.
  const previousView = React.useRef(appAccess);
  React.useLayoutEffect(()=>{
    const changed=previousView.current!==appAccess;
    previousView.current=appAccess;
    if(!changed)return;
    setLocked(null);setUpgrade(false);
    if(active && !canOpen(active.id,appAccess))setActive(null);
    if(studyMod && !canOpen(studyMod.id,appAccess))setStudyMod(null);
    if(session && !canOpen(session.mod.id,appAccess))setSession(null);
    setReviewRun(null);setScenarioRuns(false);setRapid(false);
  },[appAccess,active,studyMod,session]);

  const changeTab = (t: Tab) => {
    if (t !== tab || active || adding || library || studyMod || locked || upgrade || unavailable || trainingLocationOpen || confirmReset) go(t);
  };
  const trainHome = setupDone && tab === 'train' && !session && !active && !adding && !library && !rapid && !scenarioRuns && !reviewRun && !locked && !upgrade && !unavailable && !trainingLocationOpen && !!country;
  const tourOpen = trainHome && (!tourDone || replayingTour);
  const tourLocked = tourOpen;
  const completedForReview = PLAYABLE.filter(m => (stats[statsKey(m,country)]?.runs ?? 0) > 0 && reviewPrompts.some(p=>p.moduleId===m.id));
  const samplePrompts = () => shuffled(completedForReview).slice(0,2).map(m=>shuffled(reviewPrompts.filter(p=>p.moduleId===m.id))[0]!);
  const reviewDueNow = duePrompts.length > 0;
  const inviteReady = !freeCourse;
  const inviteHome = trainHome && !tourLocked && !confirmReset && !upgrade;
  React.useEffect(()=>{
    if (!inviteHome || reviewDueNow) { inviteVisit.current=false; setInviteOpen(false); return; }
    if (!inviteReady || inviteVisit.current) return;
    inviteVisit.current=true;
    const current = validReviewInvite(inviteState) ? inviteState : EMPTY_INVITE;
    const result = considerReviewInvite(completedForReview.map(m=>m.id),false,current,Date.now());
    if (result.state!==current) setInviteState(result.state);
    if (result.show) setInviteOpen(true);
  },[inviteHome,reviewDueNow,inviteReady,completedForReview.length,inviteState]);
  const dismissInvite = () => { setInviteOpen(false); rapidEntry.current?.focus({preventScroll:true}); };

  const finishTour = () => {
    if (!tourDone) setTourDone(true);
    setReplayingTour(false);
    requestAnimationFrame(() => tourReturnFocus.current?.focus({ preventScroll: true }));
  };

  const completeSession=(score:number,openScenarios=false)=>{
    if(!session)return;
    setLibrary(false);
    if(session.scenarioRun===undefined&&!session.variant){
      const key=statsKey(session.mod,country);
      const previous=stats[key]??{runs:0,best:0,last:''};
      setStats({...stats,[key]:{runs:previous.runs+1,best:Math.max(previous.best,score),last:new Date().toLocaleDateString(style,{day:'numeric',month:'short'})}});
    }
    setSession(null);setActive(null);if(openScenarios)setScenarioRuns(true);
  };
  const common = country===COMMON;
  const availableModules=MODULES.filter(m=>supportedModule(m.id,country));
  const studyGroups=GROUPS.filter(g=>availableModules.some(m=>m.group===g));
  const studyIndex=Math.max(0,studyGroups.indexOf(studyGroup));
  const selectedStudyGroup=studyGroups[studyIndex];
  const openTrainingLocation=()=>{go('menu');setTrainingLocation(editionVersion(country)===US_VERSION?'US':editionVersion(country)===DRAFT_VERSION?'GB':'');setTrainingLocationOpen(true);};
  const locationLink=<button className="hs-link hs-course-location-link" onClick={()=>moveScreen(openTrainingLocation)}>Update training location</button>;
  const pastModules=MODULES.flatMap(m=>[DRAFT_VERSION,US_VERSION,COMMON_VERSION].filter(v=>v!==editionVersion(country)).flatMap(v=>{const scores=Object.keys(prog).filter(k=>regionalCards(m.id,v===DRAFT_VERSION?'United Kingdom':v===US_VERSION?'US':COMMON).some(c=>['tap','sc','x'].some(q=>k===`${v}:${c.n}-${q}`))).length;const record=stats[`${v}:${m.id}`];return scores||record?[{m,v,scores,record}]:[];}));
  let body: React.ReactNode;
  if (!setupDone) body = <Setup contexts={contexts} setContexts={setContexts} places={lsPlaces} setPlaces={setLsPlaces} around={lsAround} setAround={setLsAround} place={place} setPlace={setSetupPlace} area={area} setArea={setArea} finish={finishSetup} skip={finishSetup} />;
  else if(trainingLocationOpen) body=<div className="hs-body" key="training-location"><h1 className="hs-h1">Training location</h1><p className="hs-p">Optional. Set the country where you want to learn first-aid. This won’t change your Safety lookup.</p><PlacePicker value={trainingLocation} onChange={setTrainingLocation}/>{trainingLocation&&<p className="hs-p" role="status">{countryLabel(trainingLocation)}{trainingLocation==='GB'?'. You’ll learn the UK first-aid edition.':'. You’ll learn the US first-aid edition.'}</p>}<button className="hs-btn pri" disabled={!trainingLocation} onClick={()=>{setGuidance(guidanceForPlace(trainingLocation));go('train');}}>Use this location</button><button className="hs-link" onClick={()=>{setGuidance('US');go('train');}}>Continue with the US first-aid edition</button><button className="hs-link" onClick={()=>moveScreen(()=>setTrainingLocationOpen(false))}>Cancel</button></div>;
  else if (unavailable) body=<div className="hs-body hs-access-body"><h1 className="hs-h1">{unavailable.title}</h1><p className="hs-p">This module is not available with {guidanceLabel(country)}.</p><button className="hs-btn" onClick={()=>setUnavailable(null)}>Back</button></div>;
  else if (upgrade && locked) body=<UnlockCourse country={country} onBack={()=>setUpgrade(false)} onKeep={()=>go('train')} onUnlock={onUnlockCourse} />;
  else if (locked) body=<LockedModule country={country} mod={locked} onBack={()=>setLocked(null)} onUnlock={()=>setUpgrade(true)} />;
  else if (reviewRun) body = <ReviewSession prompts={reviewRun.prompts} sample={reviewRun.sample} onAnswer={(key,correct)=>setReviewHistory(recordDelayedAnswer(reviewHistory,key,correct,Date.now()))} onExit={()=>setReviewRun(null)} returnLabel={tab==='progress'?'Back to Progress':'Back to Train'} cue={value=>cue(value==='continue'?'confirm':value)} />;
  else if (scenarioRuns) body = <ScenarioRuns onExposure={onExposure} access={appAccess} contexts={contexts} tags={lsPlaces} cue={cue} country={country} onLeave={() => setScenarioRuns(false)} />;
  else if (rapid) body = <RapidFire onExposure={onExposure} access={appAccess} contexts={contexts} tags={lsPlaces} cue={cue} country={country} onLeave={() => setRapid(false)} />;
  else if (session) body = <Session onExposure={onExposure} variant={session.variant} cue={cue} mod={session.mod} country={country} scenarioRun={session.scenarioRun} onLeave={() => { setSession(null); }} onDone={completeSession} onPracticeNext={session.scenarioRun===undefined&&!session.variant?score=>completeSession(score,true):undefined} onResult={(k) => { if (session.scenarioRun === undefined && !session.variant) { const now=new Date();if(!savedTrainingDays||!days.includes(localDay(now)))setTrainingDays(recordTrainingDay(days,now));setProg({ ...prog, [k]: now.toISOString() }); } }} />;
  else if (tab === 'train' && adding) { const tg = (l: string[], s: (v: string[]) => void, x: string) => s(l.includes(x) ? l.filter(y => y !== x) : [...l, x]); body = <div className="hs-body" key="add">
    <h1 className="hs-h1">Add training</h1><p className="hs-p">Add anything that is part of your life and your training will fit around it.</p>
    <div className="hs-eyebrow">Where you spend time</div>
    <div className="hs-grid">{PLACES.map(x => <button key={x} className="hs-row" aria-pressed={lsPlaces.includes(x)} onClick={() => tg(lsPlaces, setLsPlaces, x)}><span className="t" style={{ textAlign: 'center' }}>{<EnglishLabel id={x}/>}</span></button>)}</div>
    <div className="hs-eyebrow">Who is around you</div>
    <div className="hs-grid">{AROUND.map(x => <button key={x} className="hs-row" aria-pressed={lsAround.includes(x)} onClick={() => tg(lsAround, setLsAround, x)}><span className="t" style={{ textAlign: 'center' }}>{<EnglishLabel id={x}/>}</span></button>)}</div>
    <TrainingContexts value={contexts} onChange={setContexts} />
    <button className="hs-btn pri" style={{ marginTop: 14 }} onClick={()=>moveScreen(()=>setAdding(false))}>Done</button></div>; }
  else if (tab === 'train' && active) body = <div className="hs-body" key={active.id}>
    <h1 className="hs-h1">{active.title}</h1>{(!isDraft(active, country) || SHOW_REVIEW_CHROME) && <p className="hs-p">{isDraft(active, country) ? "Training sources" : active.blurb}</p>}<DraftLabel mod={active} country={country} />{!isDraft(active, country) && WHY[active.id] && <><div className="hs-eyebrow">Why it matters</div><p className="hs-p">{WHY[active.id]}</p></>}
    <div className="hs-eyebrow">Parts</div>
    {cardsOf(active, country).map((c,i) => <div className="hs-row" key={c.n} style={{ cursor:'default' }}><span className="n">{i + 1}</span><span className="t">{local(c.title)}</span></div>)}
    <button className="hs-btn pri" style={{ marginTop: 14 }} onClick={()=>moveScreen(()=>startSession(active, cardsOf(active, country).length === 1))}>Start training</button>
    {cardsOf(active, country).length > 1 && scenarioPilot(active.id, country) && <button className="hs-btn" onClick={()=>moveScreen(()=>startSession(active, true))}>Step-by-step training</button>}
    {availableCases(active).length > 0 && <div className="hs-eyebrow">Extra practice</div>}
    {availableCases(active).map(v=><button key={v.id} className="hs-row hs-rapid-entry" onClick={()=>moveScreen(()=>playVariant(active,v))}><span className="t"><strong>{local(v.card.title)}</strong><small>{local(v.setting)}</small></span><span className="p" aria-hidden="true">›</span></button>)}
    <button className="hs-btn" onClick={()=>moveScreen(()=>setActive(null))}>Back</button></div>;
  else if (tab === 'train' && library && freeCourse) body = <div className="hs-body hs-access-body" key="free-library">
    <div className="hs-access-heading"><div className="hs-eyebrow" style={{margin:0}}>Train</div><h1 className="hs-h1">Training library</h1><p className="hs-p">Adult CPR is included. Tap any module to see what it covers.</p></div>
    {GROUPS.filter(g=>availableModules.some(m=>m.group===g)).map(g=><section key={g} aria-label={g}><h2 className="hs-eyebrow hs-access-subtitle">{g}</h2>{availableModules.filter(m=>m.group===g).map(m=><AccessModuleRow key={m.id} mod={m} included={canOpen(m.id,appAccess)} onOpen={()=>moveScreen(()=>openModule(m))}/>)}</section>)}
    <button className="hs-btn" onClick={()=>moveScreen(()=>setLibrary(false))}>Back to Train</button></div>;
  else if (tab === 'train' && library) body = <div className="hs-body" key="train-library"><h1 className="hs-h1">Training library</h1><p className="hs-p">{'Choose a first-aid topic to practise.'}</p>
    <div>{GROUPS.filter(g=>availableModules.some(m=>m.group===g)).map(g=><div key={g}><div className="hs-eyebrow">{g}</div>{availableModules.filter(m=>m.group===g).map(m=><button key={m.id} className="hs-row" onClick={()=>openModule(m)}><span className="n">{MODULES.indexOf(m)+1}</span><span className="t">{m.title}</span><span className="p">{!supportedModule(m.id,country)?'Unavailable':canOpen(m.id,appAccess)?modulePercent(m)+'%':'Full course'}</span></button>)}</div>)}</div>
    <button className="hs-btn" onClick={()=>moveScreen(()=>setLibrary(false))}>Back to Train</button></div>;
  else if (tab === 'train') body = <div className="hs-body" key="train">
    {showUnlock&&<p className="hs-unlock-banner" role="status">Full course unlocked — every module is now open.</p>}<div className={showUnlock?'hs-unlock-in':undefined}>
    <CourseScore percent={course.percent} streak={streak} tour />
    {(()=>{const heroMod=freeCourse?PLAYABLE.find(m=>m.id===FREE_MODULE)!:upNext!;return <button className="hs-hero" data-tour-target="next" onClick={()=>moveScreen(()=>openModule(heroMod))}><div className="hs-eyebrow">{freeCourse?(modulePercent(heroMod)>0?local('Keep practising'):local('Start here')):Object.values(prog).some(v => v) ? 'Up next' : 'Up first'}{!freeCourse&&` · Stage ${stageOf(heroMod.id)} of 4`}{freeCourse&&' · Included'}</div><h2>{heroMod.title}</h2>{(!isDraft(heroMod, country) || SHOW_REVIEW_CHROME) && <p>{isDraft(heroMod, country) ? "Training sources" : heroMod.blurb}</p>}</button>;})()}
    <button className="hs-row hs-rapid-entry" data-tour-target="lessons" onClick={()=>moveScreen(()=>{cue('navigate');setLibrary(true);})}><span className="t"><strong>Browse all training</strong><small>Open the lesson library</small></span><span className="p" aria-hidden="true">›</span></button>
    {settingAction}
    <button className="hs-row hs-rapid-entry" data-tour-target="scenarios" onClick={()=>moveScreen(()=>setScenarioRuns(true))}><span className="t"><strong>Scenario runs</strong><small>{local(country==='US'?'Practice realistic first-aid situations':'Themed situations, with extra cases for your settings')}</small></span><span className="p" aria-hidden="true">›</span></button>
    <button ref={rapidEntry} className="hs-row hs-rapid-entry" data-tour-target="quiz" onClick={()=>moveScreen(()=>setRapid(true))}><span className="t"><strong>Rapid-fire quiz</strong><small>{country==='US'?'Ten questions from US training':country===COMMON?'Quick questions on first-aid essentials':'Ten random questions across first-aid'}</small></span><span className="p" aria-hidden="true">›</span></button>
    {duePrompts.length>0 ? <button className="hs-row hs-rapid-entry" onClick={()=>moveScreen(()=>setReviewRun({prompts:duePrompts,sample:false}))}><span className="t"><strong>Due review</strong><small>{duePrompts.length} {duePrompts.length===1?'question':'questions'} to recall</small></span><span className="p" aria-hidden="true">›</span></button> : inviteOpen && completedForReview.length >= 3 ? <section className="hs-row hs-review-invite" aria-label="Optional sample review"><div className="hs-review-invite-copy"><strong>Try a sample review</strong><small>Two questions from modules you've finished. No change to your progress.</small></div><div className="hs-review-invite-actions"><button type="button" className="hs-btn" onClick={()=>{setInviteOpen(false);setReviewRun({prompts:samplePrompts(),sample:true});}}>Try it</button><button type="button" className="hs-link" onClick={dismissInvite}>Not now</button></div></section> : null}
    <div className="hs-eyebrow">Personalised for you</div>
    {forYou.length === 0 && <p className="hs-p">{lsPlaces.length || lsAround.length ? 'No recommendations for those choices yet. Start with the essentials or browse the library.' : 'Start with the essentials, or add training to get recommendations for your settings.'}</p>}
    {(forYou.length > 0 ? forYou : PLAYABLE.filter(m=>m.group==='Foundations')).map(m => <button key={m.id} className="hs-row hs-for-you" onClick={()=>moveScreen(()=>openModule(m))}><span className="n">{MODULES.indexOf(m) + 1}</span><span className="t"><strong>{m.title}</strong></span><span className="p">{modulePercent(m)}%</span></button>)}
    <button className="hs-row" data-tour-target="add" style={{ borderStyle: 'dashed', color: 'var(--mut)' }} onClick={()=>moveScreen(()=>setAdding(true))}><span className="n">+</span><span className="t">Add training</span></button>
    </div>
  </div>;
  else if (tab === 'study' && studyMod) { const m = studyMod; body = <div className="hs-body" key={'study-' + m.id}>
    <h1 className="hs-h1">{m.title}</h1>
    <DraftLabel mod={m} country={country} />{!isDraft(m, country) && WHY[m.id] && <p className="hs-p">{WHY[m.id]}</p>}
    {modulesCases(m).map(({ card:c, id, setting }) => <div key={`${c.n}:${id}`} className="hs-row hs-part"><p className="hs-case-setting">{id === CORE_CASE ? 'Core lesson' : 'Extra practice'} · {local(settingLabel(setting,country,m.id))}</p><b>{local(c.title)}</b><ol>{c.steps.map((s, i) => <li key={i}>{local(practiceText(s,country))}<StudyArt card={c} i={i} country={country} /></li>)}</ol>{id!==CORE_CASE && <button className="hs-btn" onClick={()=>moveScreen(()=>playVariant(m,{card:c,id,setting}))}>{local('Practise this case')}</button>}</div>)}
    <button className="hs-btn pri" onClick={() => moveScreen(() => { setTab('train'); startSession(m); })}>Train this module</button>
    <button className="hs-btn" onClick={()=>moveScreen(()=>setStudyMod(null))}>Back to Study</button></div>; }
  else if (tab === 'study') body = <div className="hs-body hs-study-library" key="study"><h1 className="hs-h1">Study</h1><p className="hs-p">Choose a topic to read through.</p>
    <StudyCategories groups={studyGroups} index={studyIndex} onSelect={setStudyGroup} />
    <div className="hs-eyebrow">{selectedStudyGroup}</div>
    {availableModules.filter(m => m.group === selectedStudyGroup).map(m => freeCourse ? <AccessModuleRow key={m.id} mod={m} included={canOpen(m.id,appAccess)} onOpen={()=>moveScreen(()=>canOpen(m.id,appAccess) ? setStudyMod(m) : setLocked(m))}/> : <button key={m.id} className="hs-row" onClick={() => moveScreen(() => supportedModule(m.id,country) ? setStudyMod(m) : setUnavailable(m))}><span className="n">{MODULES.indexOf(m) + 1}</span><span className="t">{m.title}</span><span className="p">{!supportedModule(m.id,country)?'Unavailable':`${cardsOf(m, country).length} ${cardsOf(m, country).length === 1 ? 'part' : 'parts'}`}</span></button>)}</div>;
  else if (tab === 'progress') body = <div className="hs-body" key="progress"><h1 className="hs-h1">Progress</h1><CourseScore percent={course.percent} streak={streak} />
    <section className="hs-row hs-part hs-progress-review" aria-label="Review"><div><b>Review</b>
      <p className="hs-p">{duePrompts.length?'Review ready':Number.isFinite(nextReviewAt)?`Next review ${nextReviewLabel(nextReviewAt)}`:local('Practise a lesson to get review questions tomorrow.')}</p>
      {(duePrompts.length>0||Number.isFinite(nextReviewAt)) && <small>Check what you remember without rereading the lesson.</small>}
      {recall.attempts>0 && <p className="hs-p">Correct on the first try: {recall.correct} of {recall.attempts}</p>}
    </div>{duePrompts.length>0?<button className="hs-btn" onClick={()=>moveScreen(()=>setReviewRun({prompts:duePrompts,sample:false}))}>Start review</button>:!Number.isFinite(nextReviewAt)?<button className="hs-btn hs-review-go-train" onClick={()=>go('train')}>Go to Train</button>:null}</section>
    {earlierReviews.questions>0 && <section className="hs-row hs-part" aria-label="Earlier reviews"><div><b>Earlier reviews</b><p className="hs-p">Some earlier reviews were tied to your Safety location. They’re kept on this device, but won’t appear in your current review schedule.</p>{earlierReviews.attempts>0 && <small>Earlier results: {earlierReviews.correct} of {earlierReviews.attempts} correct on the first try.</small>}</div></section>}
    {(pastModules.length>0||inactiveEditionReviews.questions>0) && <details className="hs-row hs-part"><summary>Earlier course progress</summary><p className="hs-p">Previous course results are kept separately from the lessons you’re using now.</p>{inactiveEditionReviews.questions>0&&<p className="hs-p">Earlier course reviews: {inactiveEditionReviews.correct} of {inactiveEditionReviews.attempts} correct on the first try. Due questions stay with their original course.</p>}<ul>{pastModules.map(({m,v,scores,record})=><li key={v+m.id}>{m.title} ({v===DRAFT_VERSION?'UK course':v===US_VERSION?'US course':'First-aid essentials'}): {scores} correct decisions{record?`, ${record.runs} ${record.runs===1?'run':'runs'}, best ${record.best}%`:''}</li>)}</ul></details>}
    <table className="hs-tbl"><thead><tr>{['Module', 'Done', 'Runs', 'Best', 'Last'].map(h => <th key={h} className="hs-th">{h}</th>)}</tr></thead><tbody>{PLAYABLE.map(m => { const s = stats[statsKey(m, country)]; return <tr key={m.id}><td style={{ textAlign: 'left' }}>{m.title}</td><td style={{ color: 'var(--acc2)' }}>{canOpen(m.id,appAccess) ? modulePercent(m) + '%' : '–'}</td><td>{s?.runs ?? 0}</td><td>{s ? s.best + '%' : '–'}</td><td style={{ fontSize: 12 }}>{s?.last || 'never'}</td></tr>; })}</tbody></table>
    <div className="hs-note" style={{ borderTop: 0 }}>Course completion counts questions in your current course. Done is the percentage answered correctly at least once in each module. Best is your highest first-try score in a completed run.</div></div>;
  else if (confirmReset) body = <div className="hs-body" key="reset"><h1 className="hs-h1">Start over?</h1><p className="hs-p">This clears your profile, training progress and scores on this device.</p><button className="hs-btn pri" onClick={()=>moveScreen(()=>setConfirmReset(false))}>Keep my progress</button><button className="hs-btn" onClick={()=>moveScreen(startOver)}>Clear and start over</button></div>;
  else body = <div className="hs-body" key="menu">
    <div className="hs-mast" aria-label="About Hesper"><Logo size={56} /><h1 className="hs-h1" style={{ margin: '8px 0 2px' }}>Hesper</h1><p className="hs-p" style={{ margin: 0 }}>Calm in an emergency</p></div>
    <div className="hs-seg hs-regional-menu"><button aria-pressed={mtab === 'look'} onClick={() => setMtab('look')}>Theme</button><button aria-pressed={mtab === 'safety'} onClick={() => setMtab('safety')}>Safety</button></div>
    {mtab === 'look' ? <>
    <button type="button" className="hs-row hs-haptics" role="switch" aria-label="Haptics" aria-checked={haptics===true} onClick={()=>{const next=haptics!==true;setHaptics(next);if(next)playHaptic('confirm',true);}}><span className="t">Haptics</span><span className="p" aria-hidden="true">{haptics===true?'On':'Off'}</span></button>
    <button type="button" className="hs-link hs-tour-menu" onClick={() => moveScreen(() => { go('train'); setReplayingTour(true); })}>Replay quick tour</button>
      {FAMS.map(f => <button key={f.id} className="hs-row" aria-pressed={!amoled && fam === f.id} onClick={() => pickFam(f.id)}><span className="hs-dots3">{DOTS[f.id].map(c => <i key={c} style={{ background: c }} />)}</span><span className="t">{f.name}</span></button>)}
      <button className="hs-row" aria-pressed={amoled} onClick={pickAmoled}><span className="hs-dots3"><i style={{ background: '#1c1c1c' }} /><i style={{ background: '#fc8b78' }} /><i style={{ background: '#000' }} /></span><span className="t">Midnight</span></button>
      <button className="hs-btn" onClick={() => moveScreen(() => { setTab('train'); setLibrary(false); setAdding(true); })}>Add training</button>
      {locationLink}<button className="hs-btn hs-reset-entry" onClick={()=>moveScreen(()=>setConfirmReset(true))}>Start over with a new profile</button><Transfer /></> : <>
      {savedPlace===null && legacy.status==='ambiguous' && <p className="hs-p">Your previous location matches more than one place. Search for it again to choose the right one.</p>}
      <PlacePicker value={place} onChange={setPlace} />
      <EmergencyPanel code={place} area={area} setArea={setArea} clear={()=>setPlace('')} />
      {SHOW_REVIEW_CHROME && <><p className="hs-p">Hesper is for practice, not use in a live emergency. If someone needs help now, call the emergency number for the place you're in.</p>
      <details className="hs-review-list"><summary>Lessons currently under review</summary><p className="hs-p">These lessons are available as UK drafts. They have not been professionally reviewed.</p><ul>{MODULES.filter(m => HOLD[m.id]).map(m => <li key={m.id}><a href={HOLD[m.id]!.source} target="_blank" rel="noreferrer">{m.title} ↗</a></li>)}</ul></details></>} </>}
  </div>;

  const navVisible = setupDone && !session && !rapid && !scenarioRuns && !reviewRun;
  const navigation = useBoundedSelectionPill(TABS.indexOf(tab), navVisible, true);
  return <EnglishContext.Provider value={style}><div className="hs-stage" lang={style}><div className="hs-app" data-session={!!session || rapid || scenarioRuns || !!reviewRun} data-fam={fam} data-mode={dark ? 'dark' : 'light'} data-amoled={amoled} data-black={amoled && black}>
    <div className="hs-tour-shell" ref={node => { node?.toggleAttribute('inert', tourLocked); }} aria-hidden={tourLocked || undefined}>
    <div className="hs-head"><div className="hs-logo"><Logo /></div>
      {navVisible && <nav ref={navigation.track} className="hs-nav" data-tour-target="navigation" aria-label="Main navigation"><span ref={navigation.pill} className="hs-nav-pill" aria-hidden="true" />{TABS.map(t => <button key={t} ref={t === 'train' ? tourReturnFocus : undefined} aria-current={tab === t} onClick={() => changeTab(t)}>{t[0].toUpperCase() + t.slice(1)}</button>)}</nav>}
      <button className="hs-tog" onClick={toggle} aria-label={dark ? 'Switch to light' : 'Switch to dark'}>{dark ? <Sun /> : <Moon />}</button></div>
    {storageNotice && <p className="hs-storage-status" role="status">{storageNotice}</p>}
    {body}
    </div>
    {tourOpen && <QuickTour onFinish={finishTour} onStartLesson={()=>{finishTour();const first=freeCourse?PLAYABLE.find(m=>m.id===FREE_MODULE):upNext;if(first)openModule(first);}} freeCourse={freeCourse} />}
  </div></div></EnglishContext.Provider>;
}
