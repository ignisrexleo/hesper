import { WelcomeExit, WelcomeMoment, useWelcomeFlow, usePageEntrance } from '../shared/welcome-motion';
import iconMark from './photos/icon-mark-128.png';
import {Paged} from './Paged';
import { PartTransition, type PartMoment } from './PartTransition';
import { feedbackArt } from './question-art';
import { courseProgress } from './course-progress';
import { practiceCheckFor } from './practice-depth';
import { lessonArt } from './lesson-art';
import { CORE_CASE, coreCase, practiceCases, browsablePracticeCases, type PracticeCase } from './context-catalog';
import { EquipmentCheck,EquipmentSettings,hasEquipmentDetails } from '../shared/EquipmentCheck';
import type { TrainingContexts as Contexts } from './training-context';
import { playHaptic, type HapticCue } from './haptics';
import { deviceKeys } from './device-profile';
import { AnswerFeedback } from './AnswerFeedback';
import { practiceText, practiceQuestion } from './practice-locale';
import React, { useMemo, useState } from 'react';
import { useLocalState } from './on-device';
import { appAccess,canOpen } from './access';
import { Transfer } from './Transfer';
import {recommendModule} from './ordering';
import { PlacePicker } from './PlacePicker';
import { EmergencyPanel } from './EmergencyPanel';
import { matchTerritory } from './territory';
import { HOLD, UK_ONLY_UPDATE } from './review';
import { CLINICAL_DRAFT, DRAFT_VERSION } from './clinical';
import { CARDS, MODULES, Card, Mod } from './cards';
import { personaliseDecision, Profile, priority, profileWithContexts, reasonFor } from './persona';
import { orderReviewCards, questionFor, rotateQuestion, scenarioPilot, sessionPlan, nextTrainingPartIndex, shuffled } from './session-plan';
import { RapidFire } from './RapidFire';
import { ScenarioRuns } from './ScenarioRuns';
import { QuickTour } from '../shared/QuickTour';
import { ReviewSession, type ReviewPrompt } from './ReviewSession';
import type { Exposure } from './retention';
import { EMPTY_INVITE, REVIEW_INVITE_KEY, considerReviewInvite, validReviewInvite } from './review-invite';
import { RETENTION_KEY, type ReviewHistory, retentionKey, recordExposure, recordDelayedAnswer, reviewDue, delayedTotals } from './retention';

const FAMS = [
  { id: 'navy', name: 'Navy and coral' },
  { id: 'delft', name: 'Delft and marigold' },
  { id: 'sage', name: 'Sage and persimmon' },
  { id: 'plum', name: 'Plum and amber' },
];
const PLACES = ['At home', 'Office or desk work', 'Kitchens or hospitality', 'Building sites or workshops', 'Factories or warehouses', 'Farms or remote outdoors', 'Healthcare or care homes', 'Schools or nurseries', 'Shops or public places', 'Driving or transport', 'In the air', 'On or near water', 'Sport, gyms or events', 'Uniformed services'];
const AROUND = ['Young children', 'Babies', 'Older people', 'Colleagues', 'Strangers and the public', 'Just me'];
const DOTS: Record<string, string[]> = { navy: ['#1f2d4a', '#f2705c', '#f6f3ee'], delft: ['#1c3566', '#e6a817', '#f2f4f8'], sage: ['#233b2e', '#e2603a', '#f2f5ef'], plum: ['#4a2350', '#f0a030', '#f6f1f7'] };

type Prog = Record<string, string | boolean>;
const DAY = 864e5;
const todayISO = () => new Date().toISOString().slice(0, 10);
const lastPractised = (p: Prog) => Math.max(0, ...Object.values(p).map(v => (typeof v === 'string' ? Date.parse(v) : 0)).filter(Boolean));
const TABS = ['train', 'study', 'progress', 'menu'] as const;
type Tab = typeof TABS[number];

function Logo({ size = 46 }: { size?: number }) {
  return <img className="hs-mark" src={iconMark} width={size} height={size} alt="" aria-hidden="true" />;
}
const Sun = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden><circle cx="12" cy="12" r="4.2"/>{[0,45,90,135,180,225,270,315].map(a => <line key={a} x1="12" y1="2.8" x2="12" y2="5" transform={`rotate(${a} 12 12)`}/>)}</svg>;
const Moon = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.8 6.8 0 0 0 10.5 10.5Z"/></svg>;

// False only for private internal UX testing. Restore for the review build.
const SHOW_REVIEW_CHROME: boolean = false;

const isDraft = (m: Mod, _country: string) => !!CLINICAL_DRAFT[m.id];
const scorePrefix = (m: Mod, country: string) => isDraft(m, country) ? `${DRAFT_VERSION}:` : '';
const statsKey = (m: Mod, country: string) => `${scorePrefix(m, country)}${m.id}`;
const decisionKey = (m: Mod, country: string, n: number, type: 'tap'|'sc'|'x') => `${scorePrefix(m, country)}${n}-${type}`;

const cardsOf = (m: Mod, country: string) => isDraft(m, country) ? CLINICAL_DRAFT[m.id]! : m.parts.map(n => CARDS.find(c => c.n === n)!);
const decisionsOf = (m: Mod, country: string) => cardsOf(m, country).flatMap(c => [decisionKey(m,country,c.n,'tap'), decisionKey(m,country,c.n,'sc'), ...(c.x ? [decisionKey(m,country,c.n,'x')] : [])]);


function DraftLabel({ mod, country }: {mod: Mod; country: string}) {
  if (!SHOW_REVIEW_CHROME || !isDraft(mod, country)) return null;
  const ref = (HOLD[mod.id] ?? UK_ONLY_UPDATE[mod.id])!;
  return <details className="hs-draft"><summary>UK draft · Sources</summary><p>Awaiting review by a qualified first-aid professional.</p><a href={ref.source} target="_blank" rel="noreferrer">{ref.title} ↗</a>{ref.more?.map(link => <React.Fragment key={link.source}> · <a href={link.source} target="_blank" rel="noreferrer">{link.title} ↗</a></React.Fragment>)}</details>;
}

function LessonImage({art,lazy=false}:{art:NonNullable<ReturnType<typeof lessonArt>>;lazy?:boolean}) {
 return <img className="hs-art hs-lesson-art" src={art.src} alt={art.alt} loading={lazy?'lazy':undefined}/>;
}

function CourseScore({percent, streak, tour=false}: {percent:number; streak:number; tour?:boolean}) {
 return <div className="hs-score" data-tour-target={tour ? 'score' : undefined}><b>{percent}%</b>questions completed<b>{streak}</b>day streak</div>;
}

function StudyArt({card,i}:{card:Card;i:number}){
 const art=lessonArt(card,i);return art ? <LessonImage art={art} lazy/> : null;
}

function Session({ mod, country, variant, scenarioRun, onDone, onLeave, onResult, onExposure, cue }: { variant?:PracticeCase; cue:(type:HapticCue)=>void; mod: Mod; country: string; scenarioRun?: number; onDone: (score: number) => void; onLeave: () => void; onResult: (k: string) => void; onExposure: Exposure }) {
  const isScenario = scenarioRun !== undefined;
  const trainingCards = useMemo(()=>variant ? [variant.card] : cardsOf(mod,country),[mod,country,variant]);
  const caseId = variant?.id ?? CORE_CASE;
  const setting = variant?.setting ?? coreCase(trainingCards[0]!).setting;
  const initial = useMemo(() => sessionPlan(trainingCards, scenarioRun, variant ? undefined : practiceCheckFor(mod.id)), [trainingCards, scenarioRun, variant, mod.id]);
  const [places] = useLocalState<string[]>('hs.places.v1', []);
  const [around] = useLocalState<string[]>('hs.around.v1', []);
  const profile: Profile = { places, around };
  const [queue, setQueue] = useState(initial);
  const [moment,setMoment]=useState<PartMoment|null>(null);
  const [announcement,setAnnouncement]=useState('');
  const finishing=React.useRef(false);
  const stepBody=React.useRef<HTMLDivElement>(null);
  const closeMoment=React.useCallback(()=>{
    finishing.current=document.activeElement?.classList.contains('hs-part-transition-forward')??false;
    setMoment(null);
  },[]);
  React.useEffect(()=>{if(!moment&&finishing.current){finishing.current=false;stepBody.current?.focus({preventScroll:true});}},[moment]);
  const sessionView=(content:React.ReactNode)=><><span className="hs-part-announcement" role="status" aria-live="polite" aria-atomic="true">{announcement}</span>{content}</>;
  const [pos, setPos] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [missed, setMissed] = useState<string[]>([]);
  const [missedCards,setMissedCards] = useState<number[]>([]);
  const [reviewSteps,setReviewSteps] = useState(false);
  const [confirmLeave, setConfirmLeave] = useState(false);
  const totalDecisions = initial.filter(item=>item.kind!=='step').length;
  const firstTry = totalDecisions - missed.length;
  const practiceId = variant ? undefined : practiceCheckFor(mod.id)?.id;
  const coreTotal = totalDecisions - Number(!!practiceId);
  const score = Math.round(100 * (coreTotal - missed.filter(k=>k!==practiceId).length) / coreTotal);
  const leave = <button className="hs-link hs-exit" onClick={() => setConfirmLeave(true)}>Leave session</button>;
  if (confirmLeave) return <div className="hs-body"><h1 className="hs-h1">Leave this session?</h1><p className="hs-p">{(isScenario || variant) ? 'This session does not change your module progress. Next time starts a new scenario.' : 'Your correct answers are saved. Next time, this module starts from the beginning.'}</p><button className="hs-btn pri" onClick={() => setConfirmLeave(false)}>Keep training</button><button className="hs-btn" onClick={onLeave}>Leave session</button></div>;
  if (reviewSteps) {
    const cards = orderReviewCards(trainingCards,missedCards);
    return <div className="hs-body" key="run-review"><h1 className="hs-h1">Review the steps</h1><p className="hs-p">{mod.title}{missedCards.length ? ' · Missed topics first' : ''}</p>
      <p className="hs-p">Practice setting: {setting}.</p>
      {cards.map(c=><div key={c.n} className="hs-row hs-part">{missedCards.includes(c.n) && <div className="hs-missed-topic">From a question you missed</div>}<b>{c.title}</b><ol>{c.steps.map((step,i)=><li key={i}>{practiceText(step,country)}<StudyArt card={c} i={i} /></li>)}</ol></div>)}
      <button className="hs-btn pri" onClick={()=>setReviewSteps(false)}>Back to results</button></div>;
  }
  const item = queue[pos];
  if (!item) return <div className="hs-body"><div className="hs-eyebrow">{variant ? 'Practice case complete' : isScenario ? 'Scenario complete' : 'Module complete'}</div><h1 className="hs-h1">{mod.title}</h1><DraftLabel mod={mod} country={country} /><p className="hs-score hs-run-score"><b>{firstTry} / {totalDecisions}</b></p><p className="hs-p">{missed.length ? 'Correct on the first try. You got every question right by the end.' : 'Every question right on the first try.'}</p><button className="hs-btn pri" onClick={()=>{cue('navigate');setReviewSteps(true);}}>{missedCards.length ? 'Review missed steps' : 'Review the steps'}</button><button className="hs-btn" onClick={() => onDone(score)}>Back to Train</button></div>;
  const bar = <div className="hs-prog" role="progressbar" aria-label="Session progress" aria-valuemin={0} aria-valuemax={initial.length} aria-valuenow={Math.min(pos, initial.length)}><i style={{ width: `${Math.min(pos / initial.length, 1) * 100}%` }} /></div>;
  const next = () => {
    const part=variant ? undefined : nextTrainingPartIndex(trainingCards,queue,pos,initial.length);
    const advance=()=>{cue(pos+1>=queue.length ? 'complete' : 'confirm');setPick(null);setPos(pos+1);};
    if(part===undefined){advance();return;}
    const title=trainingCards[part]!.title;
    setAnnouncement(`Starting Part ${part+1}: ${title}`);
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches){setMoment({part:part+1,title});advance();}
    else advance();
  };
  if(moment)return sessionView(<div className="hs-body hs-paged hs-part-transition-screen" key={pos}>{bar}<PartTransition moment={moment} onFinish={closeMoment}/></div>);
  if (item.kind === 'step') {
    const c = item.card, total = c.steps.length;
    const art = lessonArt(c,item.i!);
    return sessionView(<Paged k={pos} ref={stepBody} tabIndex={-1}>
    {bar}<DraftLabel mod={mod} country={country} />
      <div className="hs-eyebrow">{c.title}</div>
      <div className="hs-dots">{c.steps.map((_, j) => <i key={j} className={j <= item.i! ? 'on' : ''} />)}</div>
      <p className="hs-case-setting">Practice setting: {setting}.</p>
      <div className="hs-p">Step {item.i! + 1} of {total}</div>
      <div className="hs-step">{practiceText(c.steps[item.i!], country)}</div>
      {art && <LessonImage art={art}/>}
      <button className="hs-btn pri" onClick={next}>{item.i! + 1 < total ? 'Next step' : 'Continue to decision'}</button>
      {leave}
    </Paged>);
  }
  const core = questionFor(item);
  const pz = item.practice || isDraft(mod, country) ? {q: core, w: null} : personaliseDecision(item.card.n, item.kind, core, profile);
  const offset = isDraft(mod, country) ? (item.card.n + (item.kind === 'tap' ? 0 : item.kind === 'sc' ? 1 : 2)) % 3 : 0;
  const q = rotateQuestion(practiceQuestion(pz.q, country), offset + (scenarioRun ?? 0) + (isScenario && pos >= initial.length ? pos - initial.length + 1 : 0));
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
  return sessionView(<Paged k={pos} ref={stepBody} tabIndex={-1}>
    {bar}<DraftLabel mod={mod} country={country} />
    <div className="hs-eyebrow">{pos >= initial.length ? 'Try again' : item.practice || item.followup ? 'Related practice' : isScenario && pos === 0 ? 'Start with a scenario' : item.card.title} · {item.kind === 'tap' ? 'What next?' : item.kind === 'x' ? 'Keep going' : 'Scenario'}</div>
    <p className="hs-case-setting">Practice setting: {item.practice?.setting ?? setting}.</p>
    <div className="hs-step" style={{ fontSize: 19, margin: '4px 0 12px' }}>{q.q}</div>
    <div className="hs-options" role="group" aria-label="Answer options">{q.o.map((o, i) => <button key={i} className={'hs-btn' + (answered ? (i === q.a ? ' ok' : i === pick ? ' bad' : '') : '')} aria-disabled={answered} onClick={() => choose(i)}>{o}</button>)}</div>
    {answered && <><AnswerFeedback correct={pick===q.a} reason={q.why} art={item.practice ? undefined : feedbackArt(pz.q)} retry={pick!==q.a} /><button className="hs-btn pri hs-in" onClick={next}>{isScenario && pos === 0 && queue[pos + 1]?.kind === 'step' ? 'See the steps' : 'Continue'}</button></>}
    {leave}
  </Paged>);
}

const WHY: Record<string, string> = {"cpr-adult": "Cardiac arrest is the emergency where minutes decide the outcome, and bystander CPR can double survival.", "recovery": "It keeps the airway clear for someone who is breathing but not responding.", "choking": "Back blows and thrusts clear a blocked airway before it becomes cardiac arrest.", "bleeding": "Severe bleeding can be fatal quickly and pressure is the first thing that works.", "cpr-child": "Children usually arrest from breathing problems, so breaths matter more.", "cpr-baby": "Babies need a gentler technique and the order of steps differs.", "choking-baby": "Infant choking is common and needs different back blows and chest thrusts.", "shock": "Spotting shock early gives you time to act before it worsens.", "heart-stroke": "Both are time critical, so the fast signs and a quick call matter.", "seizures": "Most seizures end alone, and knowing what not to do prevents harm.", "asthma": "Quick use of a reliever and calm support can stop an attack escalating.", "allergy": "Anaphylaxis can progress in minutes and the auto-injector needs to be used early.", "diabetic": "Low blood sugar looks like confusion and needs sugar quickly.", "fractures": "Good support limits pain and further damage until help arrives.", "head-spine": "Moving the wrong way can make a spinal injury worse.", "electric": "Your own safety comes first, so you must cut the power before you touch anyone.", "heat-cold": "Heat stroke and hypothermia both worsen fast without action.", "poisoning": "Knowing what to do and who to call matters more than guessing a cure.", "drowning": "Rescue breaths come first, and your own safety around water comes before any rescue."};
function Setup({ contexts,setContexts, place, setPlace, area, setArea, finish, skip, places, setPlaces, around, setAround }: { contexts:Contexts;setContexts:(v:Contexts)=>void;place:string; setPlace:(c:string)=>void; area:string; setArea:(s:string)=>void; finish:()=>void; skip:()=>void; places:string[]; setPlaces:(v:string[])=>void; around:string[]; setAround:(v:string[])=>void }) {
  const [step, setStep] = useState(0);
  const title = React.useRef<HTMLHeadingElement>(null);
  React.useLayoutEffect(() => { title.current?.focus({preventScroll:true}); }, [step]);
  const toggle = (list: string[], set: (v: string[]) => void, x: string) => set(list.includes(x) ? list.filter(y => y !== x) : [...list, x]);
  const sel = step === 1 ? places : around;
  const next = () => step === 4 ? finish() : setStep(step + 1);
  const titles = ['', 'Where do you spend your time?', 'What do you usually have?', 'Who is around you?', 'Where are you?'];
  return <div className="hs-body hs-setup-screen" key={step} data-setup-step={step}>
    {step > 0 && <div className="hs-prog"><i style={{ width: `${step * 25}%` }} /></div>}
    {step === 0 ? <>
      <h1 className="hs-h1" ref={title} tabIndex={-1}>Begin training</h1>
      <p className="hs-p">Answer a few optional questions to tailor your training, or go straight to the lessons.</p>
      <button className="hs-btn pri" onClick={next}>Begin</button>
      <button className="hs-link hs-skip" onClick={skip}>Skip for now</button>
    </> : <>
      <h1 className="hs-h1" ref={title} tabIndex={-1}>{titles[step]}</h1>
      {step !== 2 && <p className="hs-p">{step < 4 ? 'Pick any that fit. Skip if you like.' : 'Choose the place you are in for emergency contacts. You can change your location under Safety.'}</p>}
      {step === 2 ? <EquipmentCheck value={contexts} onChange={setContexts} places={places} /> : step < 4 ? <div className="hs-grid">{(step === 1 ? PLACES : AROUND).map(x => <button key={x} className="hs-row" aria-pressed={sel.includes(x)} onClick={() => step === 1 ? toggle(places, setPlaces, x) : toggle(around, setAround, x)}><span className="t" style={{ textAlign: 'center' }}>{x}</span></button>)}</div> : <>
        <PlacePicker value={place} onChange={setPlace} />
        {place && <EmergencyPanel code={place} area={area} setArea={setArea} clear={()=>setPlace('')}/>}
        <button className="hs-btn pri" onClick={next}>{place ? 'Start training' : 'Start training without a location'}</button>
      </>}
      {step < 4 && <button className="hs-btn pri" onClick={next}>{(step === 2 ? hasEquipmentDetails(contexts) : sel.length > 0) ? 'Continue' : 'Skip'}</button>}
      <button className="hs-link" onClick={() => setStep(step - 1)}>Back</button>
    </>}
  </div>;
}

const STAGES: string[][] = [['cpr-adult', 'recovery', 'choking', 'bleeding'], ['cpr-child', 'cpr-baby', 'choking-baby'], ['shock', 'heart-stroke', 'seizures', 'asthma', 'allergy', 'diabetic'], ['fractures', 'head-spine', 'electric', 'heat-cold', 'poisoning', 'drowning']];
const stageOf = (id: string) => STAGES.findIndex(s => s.includes(id)) + 1;

export function App() {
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
  const country = place === 'GB' ? 'United Kingdom' : place;
  const [prog, setProg] = useLocalState<Prog>('hs.prog.v1', {});
  const [reviewHistory,setReviewHistory] = useLocalState<ReviewHistory>(RETENTION_KEY, {});
  const [reviewRun,setReviewRun] = useState<{ prompts: ReviewPrompt[]; sample: boolean } | null>(null);
  const [inviteState,setInviteState] = useLocalState(REVIEW_INVITE_KEY, EMPTY_INVITE);
  const [inviteOpen,setInviteOpen] = useState(false);
  const inviteVisit = React.useRef(false);
  const rapidEntry = React.useRef<HTMLButtonElement>(null);
  const [,refreshReviewClock] = useState(0);
  React.useEffect(()=>{ const refresh=()=>refreshReviewClock(v=>v+1); const t=window.setInterval(refresh,30_000); window.addEventListener('focus',refresh); return ()=>{window.clearInterval(t);window.removeEventListener('focus',refresh);}; },[]);
  const [setupDone, setSetupDone] = useLocalState('hs.setup.v1', false);
  const welcome = useWelcomeFlow(setupDone, () => setSetupDone(true));
  const [lsPlaces, setLsPlaces] = useLocalState<string[]>('hs.places.v1', []);
  const [lsAround, setLsAround] = useLocalState<string[]>('hs.around.v1', []);
  const [adding, setAdding] = useState(false);
  const [library, setLibrary] = useState(false);
  const [tourDone, setTourDone] = useLocalState('hs.quick-tour.v2', false);
  const [tab, setTab] = useState<Tab>('train');
  const [replayingTour, setReplayingTour] = useState(false);
  const tourLesson = React.useRef<HTMLButtonElement>(null);
  const tourReplay = React.useRef<HTMLButtonElement>(null);
  const tourReplayScroll = React.useRef(0);
  const tourReturn = React.useRef<'train' | 'menu' | null>(null);
  const GROUPS = ['Foundations', 'Common emergencies', 'Injuries and environment'];
  const [studyGroup, setStudyGroup] = useState(GROUPS[0]);
  const [studyMod, setStudyMod] = useState<Mod | null>(null);
  const [mtab, setMtab] = useState<'look' | 'safety'>('look');
  const [confirmReset, setConfirmReset] = useState(false);
  const [rapid, setRapid] = useState(false);
  const [scenarioRuns, setScenarioRuns] = useState(false);
  const [upgrade, setUpgrade] = useState(false);
  const [active, setActive] = useState<Mod | null>(null);
  const [session, setSession] = useState<{ mod: Mod; scenarioRun?: number; variant?:PracticeCase } | null>(null);
  const [scenarioVisits, setScenarioVisits] = useLocalState<Record<string, number>>('hs.scenario-visits.v1', {});
  const startSession = (mod: Mod, walkthrough = false) => {
    cue('confirm');
    if (!canOpen(mod.id,appAccess)) { setUpgrade(true); return; }
    if (!walkthrough && scenarioPilot(mod.id, country)) {
      const run = scenarioVisits[mod.id] ?? 0;
      setScenarioVisits({ ...scenarioVisits, [mod.id]: run + 1 });
      setSession({ mod, scenarioRun: run });
    } else setSession({ mod });
  };
  const playVariant = (mod:Mod,variant:PracticeCase) => { cue('confirm'); setTab('train'); setActive(null); setSession({mod,variant}); };
  const openModule = (mod: Mod) => {
    if (!canOpen(mod.id,appAccess)) { setUpgrade(true); return; }
    if (cardsOf(mod, country).length === 1 && availableCases(mod).length === 0) { startSession(mod, true); return; }
    setActive(mod);
  };
  const [stats, setStats] = useLocalState<Record<string, { runs: number; best: number; last: string }>>('hs.stats.v1', {});

  const dark = mode === 'dark' || amoled;
  const toggle = () => { cue('navigate'); if (amoled) { setAmoled(false); setMode('light'); setRemember(true); } else if (mode === 'light') { setMode('dark'); setAmoled(remember); setBlack(remember); } else { setMode('light'); } };
  const pickFam = (id: string) => { cue('navigate'); setFam(id); setAmoled(false); setRemember(false); setBlack(false); };
  const pickAmoled = () => { setMode('dark'); setAmoled(true); setBlack(false); setRemember(true); };
  const startOver = () => { setScenarioRuns(false); setRapid(false); setConfirmReset(false); setProg({}); setReviewHistory({}); setReviewRun(null); setInviteOpen(false); setInviteState(EMPTY_INVITE); setStats({}); setScenarioVisits({}); setLsPlaces([]); setLsAround([]); setContexts([]); setLegacyCountry(''); setSavedPlace(''); setArea(''); setSetupDone(false); welcome.reset(); setTourDone(false); setReplayingTour(false); setTab('train'); setActive(null); setSession(null); setLibrary(false); };
  const PLAYABLE = MODULES.filter(m=>canOpen(m.id,appAccess));
  const { course, byModule } = courseProgress(PLAYABLE, m => decisionsOf(m, country), prog);
  const modulePercent = (m: Mod) => byModule.get(m.id)?.percent ?? 0;
  const daySet = new Set(Object.values(prog).map(v => (typeof v === 'string' ? v.slice(0, 10) : '')).filter(Boolean));
  let streak = 0; for (let d = new Date(); daySet.has(d.toISOString().slice(0, 10)) || (streak === 0 && (d = new Date(d.getTime() - DAY), daySet.has(d.toISOString().slice(0, 10)))); d = new Date(d.getTime() - DAY)) streak++;
  const keyFor = (moduleId:string,n:number,kind:string,id:string) => retentionKey(DRAFT_VERSION,country,moduleId,n,kind,id);
  const onExposure:Exposure = (moduleId,n,kind,id) => {
    if (kind==='x' || !PLAYABLE.some(m=>m.id===moduleId) || !CLINICAL_DRAFT[moduleId]?.some(c=>c.n===n)) return;
    setReviewHistory(recordExposure(reviewHistory,keyFor(moduleId,n,kind,id),Date.now()));
  };
  const modulesCases = (mod:Mod) => cardsOf(mod,country).flatMap(base=>practiceCases(base,mod.id,country,contexts,undefined,lsPlaces));
  const matchedCases = (mod:Mod) => modulesCases(mod).filter(c=>c.id!==CORE_CASE);
  const availableCases = (mod:Mod) => {
    const matched = new Set(matchedCases(mod).map(c=>c.id));
    return cardsOf(mod,country).flatMap(base=>browsablePracticeCases(base,mod.id,country,contexts,lsPlaces)).sort((a,b)=>Number(matched.has(b.id))-Number(matched.has(a.id)));
  };
  const reviewPrompts: ReviewPrompt[] = PLAYABLE.flatMap(mod => (CLINICAL_DRAFT[mod.id] ?? []).flatMap(base=>
    practiceCases(base,mod.id,country,contexts,id=>['tap','sc'].some(kind=>!!reviewHistory[keyFor(mod.id,base.n,kind,id)]),lsPlaces)
    .flatMap(({card,id,setting})=>(['tap','sc'] as const).map(kind=>({ key:keyFor(mod.id,card.n,kind,id), moduleId:mod.id, setting, priority:['cpr-adult','choking','bleeding','cpr-child','cpr-baby','choking-baby'].includes(mod.id), topic:card.title, q:practiceQuestion(card[kind],country), art:feedbackArt(card[kind]) })))));
  const duePrompts = reviewDue(reviewPrompts,reviewHistory,Date.now());
  const recall = delayedTotals(reviewPrompts,reviewHistory);
  const profile: Profile = { places: lsPlaces, around: lsAround };
  const displayProfile = profileWithContexts(profile, contexts);
  const open = PLAYABLE.filter(m => modulePercent(m) < 100);
  const upNext = recommendModule(open, displayProfile, PLAYABLE[0]);
  const forYou = PLAYABLE.filter(m => priority(m.id, displayProfile) > 0 || matchedCases(m).length > 0).sort((a, b) => priority(b.id, displayProfile) - priority(a.id, displayProfile) || modulePercent(a) - modulePercent(b) || MODULES.indexOf(a) - MODULES.indexOf(b));
  const go = (t: Tab) => { if(t!==tab)cue('navigate'); setUpgrade(false); setScenarioRuns(false); setRapid(false); setReviewRun(null); setConfirmReset(false); setAdding(false); setLibrary(false); setTab(t); setActive(null); setSession(null); setStudyMod(null); };

  const trainHome = setupDone && !welcome.moment && tab === 'train' && !session && !active && !adding && !library && !rapid && !scenarioRuns && !reviewRun;
  const tourOpen = trainHome && (!tourDone || replayingTour);
  const tourLocked = tourOpen;
  const completedForReview = PLAYABLE.filter(m => (stats[statsKey(m,country)]?.runs ?? 0) > 0 && reviewPrompts.some(p=>p.moduleId===m.id));
  const samplePrompts = () => shuffled(completedForReview).slice(0,2).map(m=>shuffled(reviewPrompts.filter(p=>p.moduleId===m.id))[0]!);
  const reviewDueNow = duePrompts.length > 0;
  const inviteReady = true;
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
    tourReturn.current = replayingTour ? 'menu' : 'train';
    if (!tourDone) setTourDone(true);
    setReplayingTour(false);
    if (replayingTour) go('menu');
  };
  const replayTour = () => {
    tourReplayScroll.current = tourReplay.current?.closest('.hs-body')?.scrollTop ?? 0;
    go('train');
    setReplayingTour(true);
  };
  React.useLayoutEffect(() => {
    const destination = tourReturn.current;
    if (tourOpen || !destination) return;
    tourReturn.current = null;
    const opener = destination === 'menu' ? tourReplay.current : tourLesson.current;
    const pane = opener?.closest('.hs-body');
    if (pane) pane.scrollTop = destination === 'menu' ? tourReplayScroll.current : 0;
    opener?.focus({ preventScroll: true });
  }, [tourOpen]);

  let body: React.ReactNode;
  if (welcome.moment) body = <WelcomeMoment key={welcome.moment} moment={welcome.moment} active={welcome.active} mark={<Logo size={90} />} />;
  else if (!setupDone) body = <Setup contexts={contexts} setContexts={setContexts} places={lsPlaces} setPlaces={setLsPlaces} around={lsAround} setAround={setLsAround} place={place} setPlace={setPlace} area={area} setArea={setArea} finish={welcome.arrive} skip={welcome.arrive} />;
  else if (upgrade) body=<div className="hs-body"><h1 className="hs-h1">All training</h1><p className="hs-p">The full course includes every lesson and practice mode.</p><button className="hs-btn pri" onClick={()=>setUpgrade(false)}>Back</button></div>;
  else if (reviewRun) body = <ReviewSession prompts={reviewRun.prompts} sample={reviewRun.sample} onAnswer={(key,correct)=>setReviewHistory(recordDelayedAnswer(reviewHistory,key,correct,Date.now()))} onExit={()=>setReviewRun(null)} cue={value=>cue(value==='continue'?'confirm':value)} />;
  else if (scenarioRuns) body = <ScenarioRuns onExposure={onExposure} contexts={contexts} tags={lsPlaces} cue={cue} country={country} onLeave={() => setScenarioRuns(false)} />;
  else if (rapid) body = <RapidFire onExposure={onExposure} contexts={contexts} tags={lsPlaces} cue={cue} country={country} onLeave={() => setRapid(false)} />;
  else if (session) body = <Session onExposure={onExposure} variant={session.variant} cue={cue} mod={session.mod} country={country} scenarioRun={session.scenarioRun} onLeave={() => { setSession(null); }} onDone={(score) => { setLibrary(false); if (session.scenarioRun !== undefined || session.variant) { setSession(null); setActive(null); setLibrary(false); return; } const s = stats[statsKey(session.mod, country)] ?? { runs: 0, best: 0, last: '' }; setStats({ ...stats, [statsKey(session.mod, country)]: { runs: s.runs + 1, best: Math.max(s.best, score), last: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) } }); setSession(null); setActive(null); }} onResult={(k) => { if (session.scenarioRun === undefined && !session.variant) setProg({ ...prog, [k]: new Date().toISOString() }); }} />;
  else if (tab === 'train' && adding) { const tg = (l: string[], s: (v: string[]) => void, x: string) => s(l.includes(x) ? l.filter(y => y !== x) : [...l, x]); body = <div className="hs-body" key="add">
    <h1 className="hs-h1">Add training</h1><p className="hs-p">Add anything that is part of your life and your training will fit around it.</p>
    <div className="hs-eyebrow">Where you spend time</div>
    <div className="hs-grid">{PLACES.map(x => <button key={x} className="hs-row" aria-pressed={lsPlaces.includes(x)} onClick={() => tg(lsPlaces, setLsPlaces, x)}><span className="t" style={{ textAlign: 'center' }}>{x}</span></button>)}</div>
    <div className="hs-eyebrow">Who is around you</div>
    <div className="hs-grid">{AROUND.map(x => <button key={x} className="hs-row" aria-pressed={lsAround.includes(x)} onClick={() => tg(lsAround, setLsAround, x)}><span className="t" style={{ textAlign: 'center' }}>{x}</span></button>)}</div>
    <EquipmentSettings value={contexts} onChange={setContexts} places={lsPlaces} />
    <button className="hs-btn pri" style={{ marginTop: 14 }} onClick={() => setAdding(false)}>Done</button></div>; }
  else if (tab === 'train' && active) body = <div className="hs-body" key={active.id}>
    <h1 className="hs-h1">{active.title}</h1>{(!isDraft(active, country) || SHOW_REVIEW_CHROME) && <p className="hs-p">{isDraft(active, country) ? "UK training preview" : active.blurb}</p>}<DraftLabel mod={active} country={country} />{!isDraft(active, country) && WHY[active.id] && <><div className="hs-eyebrow">Why it matters</div><p className="hs-p">{WHY[active.id]}</p></>}
    <div className="hs-eyebrow">Parts</div>
    {cardsOf(active, country).map((c,i) => <div className="hs-row" key={c.n} style={{ cursor:'default' }}><span className="n">{i + 1}</span><span className="t">{c.title}</span></div>)}
    <button className="hs-btn pri" style={{ marginTop: 14 }} onClick={() => startSession(active, cardsOf(active, country).length === 1)}>Start training</button>
    {cardsOf(active, country).length > 1 && scenarioPilot(active.id, country) && <button className="hs-btn" onClick={() => startSession(active, true)}>Step-by-step training</button>}
    {availableCases(active).length > 0 && <div className="hs-eyebrow">Extra practice</div>}
    {availableCases(active).map(v=><button key={v.id} className="hs-row hs-rapid-entry" onClick={()=>playVariant(active,v)}><span className="t"><strong>{v.card.title}</strong><small>{v.setting}</small></span><span className="p" aria-hidden="true">›</span></button>)}
    <button className="hs-btn" onClick={() => setActive(null)}>Back</button></div>;
  else if (tab === 'train' && library) body = <div className="hs-body" key="train-library"><h1 className="hs-h1">Training library</h1><p className="hs-p">Browse every lesson without changing your training profile.</p>
    {GROUPS.map(g=><div key={g}><div className="hs-eyebrow">{g}</div>{MODULES.filter(m=>m.group===g).map(m=><button key={m.id} className="hs-row" onClick={()=>openModule(m)}><span className="n">{MODULES.indexOf(m)+1}</span><span className="t">{m.title}</span><span className="p">{canOpen(m.id,appAccess)?modulePercent(m)+'%':'Locked'}</span></button>)}</div>)}
    <button className="hs-btn" onClick={()=>setLibrary(false)}>Back to Train</button></div>;
  else if (tab === 'train') body = <div className="hs-body" key="train">
    <CourseScore percent={course.percent} streak={streak} tour />
    <button className="hs-hero" ref={tourLesson} data-tour-target="next" onClick={() => openModule(upNext)}><div className="hs-eyebrow">{Object.values(prog).some(v => v) ? 'Up next' : 'Up first'} · Stage {stageOf(upNext.id)} of 4</div><h2>{upNext.title}</h2>{(!isDraft(upNext, country) || SHOW_REVIEW_CHROME) && <p>{isDraft(upNext, country) ? "UK training preview" : upNext.blurb}</p>}</button>
    <button className="hs-row hs-rapid-entry" data-tour-target="scenarios" onClick={() => appAccess === 'subscriber' ? setScenarioRuns(true) : setUpgrade(true)}><span className="t"><strong>Scenario runs</strong><small>{appAccess === 'subscriber' ? 'Themed situations, with extra cases for your settings' : 'Included in the full course'}</small></span><span className="p" aria-hidden="true">›</span></button>
    <button ref={rapidEntry} className="hs-row hs-rapid-entry" data-tour-target="quiz" onClick={() => appAccess === 'subscriber' ? setRapid(true) : setUpgrade(true)}><span className="t"><strong>Rapid-fire quiz</strong><small>{appAccess === 'subscriber' ? 'Ten random questions across first-aid' : 'Included in the full course'}</small></span><span className="p" aria-hidden="true">›</span></button>
    {duePrompts.length>0 ? <button className="hs-row hs-rapid-entry" onClick={()=>setReviewRun({prompts:duePrompts,sample:false})}><span className="t"><strong>Due review</strong><small>{duePrompts.length} {duePrompts.length===1?'question':'questions'} to recall</small></span><span className="p" aria-hidden="true">›</span></button> : inviteOpen && completedForReview.length >= 3 ? <section className="hs-row hs-review-invite" aria-label="Optional sample review"><div className="hs-review-invite-copy"><strong>Try a sample review</strong><small>Two questions from modules you've finished. No change to your progress.</small></div><div className="hs-review-invite-actions"><button type="button" className="hs-btn" onClick={()=>{setInviteOpen(false);setReviewRun({prompts:samplePrompts(),sample:true});}}>Try it</button><button type="button" className="hs-link" onClick={dismissInvite}>Not now</button></div></section> : null}
    <div className="hs-eyebrow">For you</div>
    {forYou.length === 0 && (lsPlaces.length || lsAround.length) > 0 && <p className="hs-p">No recommendations for those choices yet. Start with the essentials or browse the library.</p>}
    {(forYou.length > 0 ? forYou : PLAYABLE.filter(m=>m.group==='Foundations')).map(m => <button key={m.id} className="hs-row hs-for-you" onClick={() => openModule(m)}><span className="n">{MODULES.indexOf(m) + 1}</span><span className="t"><strong>{m.title}</strong>{reasonFor(m.id, displayProfile) && <small className="hs-rec-note">{reasonFor(m.id, displayProfile)}</small>}</span><span className="p">{modulePercent(m)}%</span></button>)}
    <button className="hs-row hs-rapid-entry" data-tour-target="lessons" onClick={()=>{cue('navigate');setLibrary(true);}}><span className="t"><strong>Browse all training</strong><small>Open the lesson library</small></span><span className="p" aria-hidden="true">›</span></button>
    <button className="hs-row" data-tour-target="add" style={{ borderStyle: 'dashed', color: 'var(--mut)' }} onClick={() => setAdding(true)}><span className="n">+</span><span className="t">Add training</span></button>
    
  </div>;
  else if (tab === 'study' && studyMod) { const m = studyMod; body = <div className="hs-body" key={'study-' + m.id}>
    <h1 className="hs-h1">{m.title}</h1>
    <DraftLabel mod={m} country={country} />{!isDraft(m, country) && WHY[m.id] && <p className="hs-p">{WHY[m.id]}</p>}
    {modulesCases(m).map(({ card:c, id, setting }) => <div key={`${c.n}:${id}`} className="hs-row hs-part"><p className="hs-case-setting">{id === CORE_CASE ? 'Core lesson' : 'Extra practice'} · {setting}</p><b>{c.title}</b><ol>{c.steps.map((s, i) => <li key={i}>{practiceText(s, country)}<StudyArt card={c} i={i} /></li>)}</ol>{id!==CORE_CASE && <button className="hs-btn" onClick={()=>playVariant(m,{card:c,id,setting})}>Practise this case</button>}</div>)}
    <button className="hs-btn pri" onClick={() => { setTab('train'); startSession(m); }}>Train this module</button>
    <button className="hs-btn" onClick={() => setStudyMod(null)}>Back to Study</button></div>; }
  else if (tab === 'study') body = <div className="hs-body" key="study"><h1 className="hs-h1">Study</h1><p className="hs-p">Choose a topic to read through.</p>
    <div className="hs-seg hs-seg3">{GROUPS.map(g => <button key={g} aria-pressed={studyGroup === g} onClick={() => setStudyGroup(g)}>{g.split(' ')[0]}</button>)}</div>
    <div className="hs-eyebrow">{studyGroup}</div>
    {MODULES.filter(m => m.group === studyGroup).map(m => <button key={m.id} className="hs-row" onClick={() => canOpen(m.id,appAccess) ? setStudyMod(m) : setUpgrade(true)}><span className="n">{MODULES.indexOf(m) + 1}</span><span className="t">{m.title}</span><span className="p">{`${cardsOf(m, country).length} ${cardsOf(m, country).length === 1 ? 'part' : 'parts'}`}</span></button>)}</div>;
  else if (tab === 'progress') body = <div className="hs-body" key="progress"><h1 className="hs-h1">Progress</h1><CourseScore percent={course.percent} streak={streak} />
    <section className="hs-row hs-part hs-delayed-recall" aria-label="Delayed recall"><div><b>Delayed recall</b><p className="hs-p">{recall.attempts ? `${recall.correct} of ${recall.attempts} correct on the first try (${Math.round(100*recall.correct/recall.attempts)}%)` : 'No delayed answers yet. Complete a due review to start measuring recall.'}</p><small>Only due-review answers after at least 24 hours since you last answered that question count.</small></div></section>
    <table className="hs-tbl"><thead><tr>{['Module', 'Done', 'Runs', 'Best', 'Last'].map(h => <th key={h} className="hs-th">{h}</th>)}</tr></thead><tbody>{MODULES.map(m => { const s = stats[statsKey(m, country)]; return <tr key={m.id}><td style={{ textAlign: 'left' }}>{m.title}</td><td style={{ color: 'var(--acc2)' }}>{canOpen(m.id,appAccess) ? modulePercent(m) + '%' : '–'}</td><td>{s?.runs ?? 0}</td><td>{s ? s.best + '%' : '–'}</td><td style={{ fontSize: 12 }}>{s?.last || 'never'}</td></tr>; })}</tbody></table>
    <div className="hs-note" style={{ borderTop: 0 }}>Course completion counts questions in your current course. Done is the percentage answered correctly at least once in each module. Best is your highest first-try score in a completed run.</div></div>;
  else if (confirmReset) body = <div className="hs-body" key="reset"><h1 className="hs-h1">Start over?</h1><p className="hs-p">This clears your profile, training progress and scores on this device.</p><button className="hs-btn pri" onClick={() => setConfirmReset(false)}>Keep my progress</button><button className="hs-btn" onClick={startOver}>Clear and start over</button></div>;
  else body = <div className="hs-body" key="menu">
    <div className="hs-mast"><Logo size={56} /><h1 className="hs-h1" style={{ margin: '8px 0 2px' }}>Hesper</h1><p className="hs-p" style={{ margin: 0 }}>Calm in an emergency</p></div>
    <div className="hs-seg"><button aria-pressed={mtab === 'look'} onClick={() => setMtab('look')}>Theme</button><button aria-pressed={mtab === 'safety'} onClick={() => setMtab('safety')}>Safety</button></div>
    <button type="button" className="hs-row hs-haptics" role="switch" aria-label="Haptics" aria-checked={haptics===true} onClick={()=>{const next=haptics!==true;setHaptics(next);if(next)playHaptic('confirm',true);}}><span className="t">Haptics</span><span className="p" aria-hidden="true">{haptics===true?'On':'Off'}</span></button>
    <button type="button" className="hs-link hs-tour-menu" ref={tourReplay} onClick={replayTour}>Replay quick tour</button>
    {mtab === 'look' ? <>
      {FAMS.map(f => <button key={f.id} className="hs-row" aria-pressed={!amoled && fam === f.id} onClick={() => pickFam(f.id)}><span className="hs-dots3">{DOTS[f.id].map(c => <i key={c} style={{ background: c }} />)}</span><span className="t">{f.name}</span></button>)}
      <button className="hs-row" aria-pressed={amoled} onClick={pickAmoled}><span className="hs-dots3"><i style={{ background: '#1c1c1c' }} /><i style={{ background: '#fc8b78' }} /><i style={{ background: '#000' }} /></span><span className="t">Midnight</span></button>
      <button className="hs-btn" onClick={() => { setTab('train'); setLibrary(false); setAdding(true); }}>Add training</button>
      <button className="hs-btn hs-reset-entry" onClick={() => setConfirmReset(true)}>Start over with a new profile</button><Transfer /></> : <>
      {savedPlace===null && legacy.status==='ambiguous' && <p className="hs-p">Your previous location matches more than one place. Search for it again to choose the right one.</p>}
      <PlacePicker value={place} onChange={setPlace} />
      <EmergencyPanel code={place} area={area} setArea={setArea} clear={()=>setPlace('')} />
      {SHOW_REVIEW_CHROME && <><p className="hs-p">Hesper is for practice, not use in a live emergency. If someone needs help now, call the emergency number for the place you're in.</p>
      <details className="hs-review-list"><summary>Lessons currently under review</summary><p className="hs-p">These lessons are available as UK drafts. They have not been professionally reviewed.</p><ul>{MODULES.filter(m => HOLD[m.id]).map(m => <li key={m.id}><a href={HOLD[m.id]!.source} target="_blank" rel="noreferrer">{m.title} ↗</a></li>)}</ul></details></>} </>}
  </div>;

  const route = React.isValidElement(body) ? String(body.key ?? (typeof body.type === 'function' ? body.type.name : tab)) : tab;
  const motionShell = usePageEntrance(`${tab}:${route}`, tourLocked);
  return <div className="hs-stage"><div className="hs-app" data-welcome={welcome.moment ?? undefined} data-session={!!session || rapid || scenarioRuns || !!reviewRun} data-fam={fam} data-mode={dark ? 'dark' : 'light'} data-amoled={amoled} data-black={amoled && black}>
    <div className="hs-tour-shell" ref={node => { motionShell.current=node; node?.toggleAttribute('inert', tourLocked); }} aria-hidden={tourLocked || undefined}>
    <div className="hs-head"><div className="hs-logo"><Logo /></div>
      {setupDone && !session && !rapid && !scenarioRuns && !reviewRun && <nav className="hs-nav" data-tour-target="navigation" aria-label="Main navigation" style={{ '--active-tab': TABS.indexOf(tab) } as React.CSSProperties}><span className="hs-nav-pill" aria-hidden="true" />{TABS.map(t => <button key={t} aria-current={tab === t} onClick={() => go(t)}>{t[0].toUpperCase() + t.slice(1)}</button>)}</nav>}
      <button className="hs-tog" onClick={toggle} aria-label={dark ? 'Switch to light' : 'Switch to dark'}>{dark ? <Sun /> : <Moon />}</button></div>
    {body}
    {SHOW_REVIEW_CHROME && <div className="hs-note">Private prototype. Lesson content and illustrations have not been clinically reviewed. In an emergency, call the local emergency number.</div>}
    </div>
    {tourOpen && <QuickTour onFinish={finishTour} limited={appAccess !== 'subscriber'} />}
    {welcome.outgoing && <WelcomeExit key={welcome.outgoing.moment} outgoing={welcome.outgoing} complete={welcome.finishExit} mark={<Logo size={90} />} />}
  </div></div>;
}
