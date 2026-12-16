import { WelcomeExit, WelcomeMoment, useWelcomeFlow, usePageEntrance } from '../../shared/welcome-motion';
import iconMark from './photos/icon-mark-128.png';
import {Paged} from './Paged';
import {useBoundedSelectionPill} from './nav-motion';
import {moveScreen} from './motion';
import { feedbackArt } from './question-art';
import { courseProgress } from './course-progress';
import { practiceCheckFor } from './practice-depth';
import { lessonArt, lessonArtForDisplay } from './lesson-art';
import { PartTransition, type PartMoment } from './PartTransition';
import { ArtworkImage } from './LessonArtwork';
import { CORE_CASE, practiceCases, type PracticeCase } from './context-catalog';
import { EquipmentCheck,EquipmentSettings,hasEquipmentDetails } from '../../shared/EquipmentCheck';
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
import { matchTerritory } from './territory';
import { HOLD, UK_ONLY_UPDATE } from './review';
import { currentStreak, localDay, recordTrainingDay, trainingDays } from './streak';
import { DRAFT_VERSION } from './clinical';
import { guidanceForPlace, regionalCards, supportedModule, trainingCountry, US_CHILD_CHECK, US_VERSION, type Guidance } from './regional-training';
import {COMMON, COMMON_VERSION} from './common-training';
import { MODULES, Card, Mod } from './cards';
import { personaliseDecision, Profile, priority, profileWithContexts } from './persona';
import { questionFor, rotateQuestion, shuffled } from './session-plan';
import { answerKey, moduleAnswerKeys, moduleItems, nextPartIndex, moduleParts, partKey } from './module-plan';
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
type Activity = 'scenarios' | 'quiz';
const tabNames = {train:'Train',study:'Study',progress:'Progress',menu:'Menu'} as const;
const activityTitles = {scenarios:'Scenario runs',quiz:'Rapid-fire quiz'} as const;
const activityBlurbs = {scenarios:'Realistic first-aid situations to practise, with the decisions you would need to make.',quiz:'Ten quick first-aid questions, with a short explanation after each answer.'} as const;

function Logo({ size = 46 }: { size?: number }) {
  return <img className="hs-mark" src={iconMark} width={size} height={size} alt="" aria-hidden="true" />;
}
const Sun = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden><circle cx="12" cy="12" r="4.2"/>{[0,45,90,135,180,225,270,315].map(a => <line key={a} x1="12" y1="2.8" x2="12" y2="5" transform={`rotate(${a} 12 12)`}/>)}</svg>;
const Moon = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.8 6.8 0 0 0 10.5 10.5Z"/></svg>;

// False only for private internal UX testing. Restore for the review build.
const SHOW_REVIEW_CHROME: boolean = false;

const isDraft = (m: Mod, country: string) => supportedModule(m.id,country);
const editionVersion=(country:string)=>country==='US'?US_VERSION:country===COMMON?COMMON_VERSION:DRAFT_VERSION;
const scorePrefix = (_m: Mod, country: string) => `${editionVersion(country)}:`;
const statsKey = (m: Mod, country: string) => `${scorePrefix(m, country)}${m.id}`;

const cardsOf = (m: Mod, country: string) => regionalCards(m.id,country);


function DraftLabel({ mod, country }: {mod: Mod; country: string}) {
  if (!SHOW_REVIEW_CHROME || !isDraft(mod, country)) return null;
  const ref = (HOLD[mod.id] ?? UK_ONLY_UPDATE[mod.id])!;
  return <details className="hs-draft"><summary>UK draft · Sources</summary><p>Awaiting review by a qualified first-aid professional.</p><a href={ref.source} target="_blank" rel="noreferrer">{ref.title} ↗</a>{ref.more?.map(link => <React.Fragment key={link.source}> · <a href={link.source} target="_blank" rel="noreferrer">{link.title} ↗</a></React.Fragment>)}</details>;
}

function CourseScore({percent, streak, tour=false}: {percent:number; streak:number; tour?:boolean}) {
 return <div className="hs-score" data-tour-target={tour ? 'score' : undefined}><b>{percent}%</b>questions completed<b>{streak}</b>day streak</div>;
}

function StudyArt({card,i,first,step}:{card:Card;i:number;first:boolean;step:string}){
 const art=lessonArtForDisplay(card,i,step);return art ? <ArtworkImage art={art} priority={first && i<=1 ? 'visible' : 'lazy'}/> : null;
}

const regionCheck = (id:string,country:string) => country===COMMON ? undefined : country==='US' ? (id==='cpr-child' ? US_CHILD_CHECK : undefined) : practiceCheckFor(id);

function Session({ mod, country, trainingPlace, parts, onDone, onLeave, onResult, onExposure, cue, leaveTo, onCancelSwitch, onConfirmSwitch }: { leaveTo:Tab|null; onCancelSwitch:()=>void; onConfirmSwitch:()=>void; parts:PracticeCase[]; cue:(type:HapticCue)=>void; mod: Mod; country: string; trainingPlace:string; onDone: (score: number) => void; onLeave: () => void; onResult: (k: string) => void; onExposure: Exposure }) {
  const style=useEnglish();
  const wording=(text:string)=>englishText(practiceText(text,country,trainingPlace),style);
  const initial = useMemo(() => moduleItems(parts,regionCheck(mod.id,country)), [parts,mod.id,country]);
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
  React.useEffect(()=>{if(leaveTo && moment)setMoment(null);},[leaveTo,moment]);
  const sessionView=(content:React.ReactNode)=><><span className="hs-part-announcement" role="status" aria-live="polite" aria-atomic="true">{announcement}</span>{content}</>;
  const [pos, setPos] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [missed, setMissed] = useState<string[]>([]);
  const [missedCards,setMissedCards] = useState<string[]>([]);
  const [reviewSteps,setReviewSteps] = useState(false);
  const [confirmLeave, setConfirmLeave] = useState(false);
  const totalDecisions = initial.filter(item=>item.kind!=='step').length;
  const firstTry = totalDecisions - missed.length;
  const score = Math.round(100 * firstTry / Math.max(1,totalDecisions));
  const leave = <button className="hs-link hs-exit" onClick={() => moveScreen(() => setConfirmLeave(true))}>Leave session</button>;
  if (confirmLeave || leaveTo) return <div className="hs-body"><h1 className="hs-h1">Leave this session?</h1><p className="hs-p">Correct answers count towards your progress. Next time, this module starts from the beginning.</p><button className="hs-btn pri" onClick={() => moveScreen(() => {setConfirmLeave(false);onCancelSwitch();})}>Keep training</button><button className="hs-btn" onClick={() => moveScreen(leaveTo ? onConfirmSwitch : onLeave)}>{leaveTo ? `Leave and go to ${tabNames[leaveTo]}` : 'Leave session'}</button></div>;
  if (reviewSteps) {
    const cards = [...parts.filter(p=>missedCards.includes(partKey(p))),...parts.filter(p=>!missedCards.includes(partKey(p)))];
    return <div className="hs-body" key="run-review"><h1 className="hs-h1">Review the steps</h1><p className="hs-p">{mod.title}{missedCards.length ? ' · Missed topics first' : ''}</p>
      {cards.map((p, index)=><div key={partKey(p)} className="hs-row hs-part">{missedCards.includes(partKey(p)) && <div className="hs-missed-topic">From a question you missed</div>}<b>{wording(p.card.title)}</b><ol>{p.card.steps.map((step,i)=><li key={i}>{wording(step)}<StudyArt card={p.card} i={i} first={index===0} step={wording(step)}/></li>)}</ol></div>)}
      <button className="hs-btn pri" onClick={()=>moveScreen(()=>setReviewSteps(false))}>Back to results</button></div>;
  }
  const item = queue[pos];
  if (!item) return <div className="hs-body"><div className="hs-eyebrow">Module complete</div><h1 className="hs-h1">{mod.title}</h1><DraftLabel mod={mod} country={country} /><p className="hs-score hs-run-score"><b>{firstTry} / {totalDecisions}</b></p><p className="hs-p">{missed.length ? 'Correct on the first try. You got every question right by the end.' : 'Every question right on the first try.'}</p><button className="hs-btn pri" onClick={()=>moveScreen(()=>{cue('navigate');setReviewSteps(true);})}>{missedCards.length ? 'Review missed steps' : 'Review the steps'}</button><button className="hs-btn" onClick={() => moveScreen(() => onDone(score))}>Back to Train</button></div>;
  const setting = item.part.setting;
  const bar = <div className="hs-prog" role="progressbar" aria-label="Session progress" aria-valuemin={0} aria-valuemax={queue.length} aria-valuenow={pos}><i style={{ width: `${pos / queue.length * 100}%` }} /></div>;
  const next = () => {
    const part=nextPartIndex(parts,initial,pos);
    const advance=()=>{cue(pos+1>=queue.length ? 'complete' : 'confirm');setPick(null);setPos(pos+1);};
    if(part===undefined){moveScreen(advance);return;}
    const title=wording(parts[part]!.card.title);
    setAnnouncement(`Starting Part ${part+1}: ${title}`);
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches){setMoment({part:part+1,title});advance();}
    else moveScreen(advance);
  };
  if(moment)return sessionView(<div className="hs-body hs-paged hs-part-transition-screen" key={pos}>{bar}<PartTransition moment={moment} onFinish={closeMoment}/></div>);
  if (item.kind === 'step') {
    const c = item.card, total = c.steps.length;
    const art = lessonArtForDisplay(c,item.i!,wording(c.steps[item.i!]));
    return sessionView(<Paged k={pos} ref={stepBody} tabIndex={-1}>
    {bar}<DraftLabel mod={mod} country={country} />
      <div className="hs-eyebrow">{wording(c.title)}</div>
      <div className="hs-dots">{c.steps.map((_, j) => <i key={j} className={j <= item.i! ? 'on' : ''} />)}</div>
      <p className="hs-case-setting">Practice setting: {wording(setting)}.</p>
      <div className="hs-p">Step {item.i! + 1} of {total}</div>
      <div className="hs-step">{wording(c.steps[item.i!])}</div>
      {art && <ArtworkImage art={art} priority="visible"/>}
      <button className="hs-btn pri" onClick={next}>{item.i! + 1 < total ? 'Next step' : 'Continue to decision'}</button>
      {leave}
    </Paged>);
  }
  const core = questionFor(item);
  const pz = item.practice || item.part.id!==CORE_CASE || isDraft(mod, country) ? {q: core, w: null} : personaliseDecision(item.card.n, item.kind, core, profile);
  const offset = isDraft(mod, country) ? (item.card.n + (item.kind === 'tap' ? 0 : item.kind === 'sc' ? 1 : 2)) % 3 : 0;
  const q = rotateQuestion(englishQuestion(practiceQuestion(pz.q, country, trainingPlace),style), offset + (pos >= initial.length ? pos - initial.length + 1 : 0));
  const key = item.practice?.id ?? answerKey(editionVersion(country),item.part,item.kind);
  const answered = pick !== null;
  const choose = (i: number) => {
    if (answered) return; if (!item.practice) onExposure(mod.id,item.card.n,item.kind,item.part.id); setPick(i); cue(i===q.a ? 'correct' : 'incorrect');
    if (i === q.a) { if (!item.practice) onResult(key); return; }
    setMissed(prev => prev.includes(key) ? prev : [...prev, key]);
    const part = partKey(item.part);
    setMissedCards(prev=>prev.includes(part)?prev:[...prev,part]);
    setQueue(prev=>[...prev,item]);
  };
  return sessionView(<Paged k={pos} ref={stepBody} tabIndex={-1}>
    {bar}<DraftLabel mod={mod} country={country} />
    <div className="hs-eyebrow">{pos >= initial.length ? 'Try again' : wording(item.card.title)} · {item.kind === 'tap' ? 'What next?' : item.kind === 'x' ? 'Keep going' : 'Scenario'}</div>
    <p className="hs-case-setting">Practice setting: {wording(item.practice?.setting ?? setting)}.</p>
    <div className="hs-step" style={{ fontSize: 19, margin: '4px 0 12px' }}>{q.q}</div>
    <div className="hs-options" role="group" aria-label="Answer options">{q.o.map((o, i) => <button key={i} className={'hs-btn' + (answered ? (i === q.a ? ' ok' : i === pick ? ' bad' : '') : '')} aria-disabled={answered} onClick={() => choose(i)}>{o}</button>)}</div>
    {answered && <><AnswerFeedback correct={pick===q.a} reason={q.why} art={item.practice ? undefined : feedbackArt(pz.q)} retry={pick!==q.a} /><button className="hs-btn pri hs-in" onClick={next}>Continue</button></>}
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
      {step !== 2 && <p className="hs-p">{step < 4 ? 'Pick any that fit. Skip if you like.' : 'Optional. Add your location to look up emergency contacts and show local lessons where available. You can skip this.'}</p>}
      {step === 2 ? <EquipmentCheck value={contexts} onChange={setContexts} places={places} /> : step < 4 ? <div className="hs-grid">{(step === 1 ? PLACES : AROUND).map(x => <button key={x} className="hs-row" aria-pressed={sel.includes(x)} onClick={() => step === 1 ? toggle(places, setPlaces, x) : toggle(around, setAround, x)}><span className="t" style={{ textAlign: 'center' }}>{<EnglishLabel id={x}/>}</span></button>)}</div> : <>
        <PlacePicker value={place} onChange={setPlace} />
        {place && <EmergencyPanel code={place} area={area} setArea={setArea} clear={()=>setPlace('')}/>}
        <button className="hs-btn pri" onClick={next}>{place ? 'Start training' : 'Start training without a location'}</button>
      </>}
      {step < 4 && <button className="hs-btn pri" onClick={next}>{(step === 2 ? hasEquipmentDetails(contexts) : sel.length > 0) ? 'Continue' : 'Skip'}</button>}
      <button className="hs-link" onClick={() => setStep(step - 1)}>Back</button>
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
  const [trainingOverride,setTrainingOverride]=useLocalState(deviceKeys.trainingPlace,'');
  const trainingPlace=trainingOverride || onboardingCountry;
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
  const welcome = useWelcomeFlow(setupDone, () => { setGuidance(courseChoice);setSetupDone(true); });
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
  const GROUPS = ['Foundations', 'Common emergencies', 'Injuries and environment', 'Pets'];
  const [studyGroup, setStudyGroup] = useState(GROUPS[0]);
  const [studyMod, setStudyMod] = useState<Mod | null>(null);
  const [sessionTabTarget,setSessionTabTarget]=useState<Tab|null>(null);
  const [mtab, setMtab] = useState<'look' | 'safety'>('look');
  const [trainingLocationOpen,setTrainingLocationOpen]=useState(false);
  const [trainingLocation,setTrainingLocation]=useState('');
  const [unavailable,setUnavailable] = useState<Mod|null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [lockedActivity,setLockedActivity] = useState<Activity|null>(null);
  const [rapid, setRapid] = useState(false);
  const [scenarioRuns, setScenarioRuns] = useState(false);
  const [upgrade, setUpgrade] = useState(false);
  const [locked, setLocked] = useState<Mod | null>(null);
  const freeCourse = appAccess === 'free';
  const openActivity = (activity:Activity) => {
    if (freeCourse) { setLockedActivity(activity); return; }
    if (activity === 'quiz') setRapid(true); else setScenarioRuns(true);
  };
  const [active, setActive] = useState<Mod | null>(null);
  const [session, setSession] = useState<{ mod: Mod; parts:PracticeCase[] } | null>(null);
  const tags = useMemo(() => [...lsPlaces,...lsAround], [lsPlaces,lsAround]);
  const plans = useMemo(() => new Map(MODULES.map(mod => [mod.id,moduleParts(cardsOf(mod,country),mod.id,country,contexts,tags)])),[country,contexts,tags]);
  const modulePlan = (mod:Mod) => plans.get(mod.id) ?? [];
  const startSession = (mod: Mod) => {
    cue('confirm');
    if (!supportedModule(mod.id,country)) { setUnavailable(mod); return; }
    if (!canOpen(mod.id,appAccess)) { setLocked(mod); return; }
    setSession({ mod, parts:modulePlan(mod) });
  };
  const openModule = (mod: Mod) => {
    if (!supportedModule(mod.id,country)) { setUnavailable(mod); return; }
    if (!canOpen(mod.id,appAccess)) { setLocked(mod); return; }
    setActive(mod);
  };
  const [stats, setStats] = useLocalState<Record<string, { runs: number; best: number; last: string }>>('hs.stats.v1', {});

  const dark = mode === 'dark' || amoled;
  const toggle = () => { cue('navigate'); if (amoled) { setAmoled(false); setMode('light'); setRemember(true); } else if (mode === 'light') { setMode('dark'); setAmoled(remember); setBlack(remember); } else { setMode('light'); } };
  const pickFam = (id: string) => { cue('navigate'); setFam(id); setAmoled(false); setRemember(false); setBlack(false); };
  const pickAmoled = () => { setMode('dark'); setAmoled(true); setBlack(false); setRemember(true); };
  const startOver = () => { setTrainingLocationOpen(false); setGuidance(''); setOnboardingCountry(''); setTrainingOverride(''); setUnavailable(null); setLocked(null); setUpgrade(false); setScenarioRuns(false); setRapid(false); setConfirmReset(false); setProg({}); setTrainingDays(null); setReviewHistory({}); setReviewRun(null); setInviteOpen(false); setInviteState(EMPTY_INVITE); setStats({}); setLsPlaces([]); setLsAround([]); setContexts([]); setLegacyCountry(''); setSavedPlace(''); setArea(''); setSetupDone(false); welcome.reset(); setTourDone(false); setReplayingTour(false); setTab('train'); setActive(null); setSession(null); setLibrary(false); };
  const availableModules = MODULES.filter(m => supportedModule(m.id, country));
  const PLAYABLE = availableModules.filter(m => canOpen(m.id, appAccess));
  const { course, byModule } = courseProgress(PLAYABLE, m => moduleAnswerKeys(editionVersion(country),modulePlan(m)), prog);
  const modulePercent = (m: Mod) => byModule.get(m.id)?.percent ?? 0;
  const streak=currentStreak(days,new Date());
  const keyFor = (moduleId:string,n:number,kind:string,id:string) => retentionKey(editionVersion(country),country,moduleId,n,kind,id);
  const onExposure:Exposure = (moduleId,n,kind,id) => {
    if (kind==='x' || !PLAYABLE.some(m=>m.id===moduleId) || !regionalCards(moduleId,country).some(c=>c.n===n)) return;
    setReviewHistory(recordExposure(reviewHistory,keyFor(moduleId,n,kind,id),Date.now()));
  };
  const matchedCases = (mod:Mod) => modulePlan(mod).filter(c=>c.id!==CORE_CASE);
  const reviewPrompts: ReviewPrompt[] = PLAYABLE.flatMap(mod => cardsOf(mod,country).flatMap(base=>
    practiceCases(base,mod.id,country,contexts,id=>['tap','sc'].some(kind=>!!reviewHistory[keyFor(mod.id,base.n,kind,id)]),tags)
    .flatMap(({card,id,setting})=>(['tap','sc'] as const).map(kind=>({ key:keyFor(mod.id,card.n,kind,id), moduleId:mod.id, setting:practiceText(setting,country,trainingPlace), priority:['cpr-adult','choking','bleeding','cpr-child','cpr-baby','choking-baby'].includes(mod.id), topic:card.title, q:englishQuestion(practiceQuestion(card[kind],country,trainingPlace),style), art:feedbackArt(card[kind]) })))));
  const now=Date.now();
  const duePrompts = reviewDue(reviewPrompts,reviewHistory,now);
  const nextReviewAt=reviewPrompts.reduce((soon,p)=>{const r=reviewHistory[p.key];return r&&r.due>now?Math.min(soon,r.due):soon;},Infinity);
  const nextReviewLabel=(at:number)=>new Intl.DateTimeFormat(style,{weekday:'long',day:'numeric',month:'short'}).format(at);
  const recall = delayedTotals(reviewPrompts,reviewHistory);
  const profile: Profile = { places: lsPlaces, around: lsAround };
  const displayProfile = profileWithContexts(profile, contexts);
  const open = PLAYABLE.filter(m => modulePercent(m) < 100);
  const upNext = PLAYABLE.length ? recommendModule(open, displayProfile, PLAYABLE[0]!) : undefined;
  const forYou = availableModules.filter(m => priority(m.id, displayProfile) > 0 || matchedCases(m).length > 0);
  const go = (t: Tab) => { setSessionTabTarget(null);setTrainingLocationOpen(false); if(t!==tab)cue('navigate'); setUpgrade(false); setLockedActivity(null); setUnavailable(null); setLocked(null); setScenarioRuns(false); setRapid(false); setReviewRun(null); setConfirmReset(false); setAdding(false); setLibrary(false); setTab(t); setActive(null); setSession(null); setStudyMod(null); };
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
    setLocked(null);setLockedActivity(null);setUpgrade(false);
    if(active && !canOpen(active.id,appAccess))setActive(null);
    if(studyMod && !canOpen(studyMod.id,appAccess))setStudyMod(null);
    if(session && !canOpen(session.mod.id,appAccess))setSession(null);
    setReviewRun(null);setScenarioRuns(false);setRapid(false);
  },[appAccess,active,studyMod,session]);

  const changeTab = (t: Tab) => {
    if(session){if(t!==sessionTabTarget)moveScreen(()=>setSessionTabTarget(t));return;}
    if (t !== tab || active || adding || library || studyMod || locked || lockedActivity || upgrade || unavailable || trainingLocationOpen || confirmReset) go(t);
  };
  const trainHome = setupDone && !welcome.moment && tab === 'train' && !session && !active && !adding && !library && !rapid && !scenarioRuns && !reviewRun && !locked && !lockedActivity && !upgrade && !unavailable && !trainingLocationOpen && !!country;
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

  const completeSession=(score:number)=>{
    if(!session)return;
    setLibrary(false);
    const key=statsKey(session.mod,country);
    const previous=stats[key]??{runs:0,best:0,last:''};
    setStats({...stats,[key]:{runs:previous.runs+1,best:Math.max(previous.best,score),last:new Date().toLocaleDateString(style,{day:'numeric',month:'short'})}});
    setSession(null);setActive(null);
  };
  const common = country===COMMON;
  const studyGroups=GROUPS.filter(g=>availableModules.some(m=>m.group===g));
  const studyIndex=Math.max(0,studyGroups.indexOf(studyGroup));
  const selectedStudyGroup=studyGroups[studyIndex];
  const openTrainingLocation=()=>{go('menu');setTrainingLocation(trainingPlace);setTrainingLocationOpen(true);};
  const locationLink=<button className="hs-link hs-course-location-link" onClick={()=>moveScreen(openTrainingLocation)}>Update training location</button>;
  const pastModules=MODULES.flatMap(m=>[DRAFT_VERSION,US_VERSION,COMMON_VERSION].filter(v=>v!==editionVersion(country)).flatMap(v=>{const scores=Object.keys(prog).filter(k=>regionalCards(m.id,v===DRAFT_VERSION?'United Kingdom':v===US_VERSION?'US':COMMON).some(c=>['tap','sc','x'].some(q=>k===`${v}:${c.n}-${q}`||k.startsWith(`${v}:${c.n}-${q}:`)))).length;const record=stats[`${v}:${m.id}`];return scores||record?[{m,v,scores,record}]:[];}));
  let body: React.ReactNode;
  if (welcome.moment) body = <WelcomeMoment key={welcome.moment} moment={welcome.moment} active={welcome.active} mark={<Logo size={90} />} />;
  else if (!setupDone) body = <Setup contexts={contexts} setContexts={setContexts} places={lsPlaces} setPlaces={setLsPlaces} around={lsAround} setAround={setLsAround} place={place} setPlace={setSetupPlace} area={area} setArea={setArea} finish={welcome.arrive} skip={welcome.arrive} />;
  else if(trainingLocationOpen) body=<div className="hs-body" key="training-location"><h1 className="hs-h1">Training location</h1><p className="hs-p">Optional. Set the country where you want to learn first-aid. This won’t change your Safety lookup.</p><PlacePicker value={trainingLocation} onChange={setTrainingLocation}/><button className="hs-btn pri" disabled={!trainingLocation} onClick={()=>{setTrainingOverride(trainingLocation);setGuidance(guidanceForPlace(trainingLocation));go('train');}}>Use this location</button><button className="hs-link" onClick={()=>go('train')}>Continue without changing the location</button><button className="hs-link" onClick={()=>moveScreen(()=>setTrainingLocationOpen(false))}>Cancel</button></div>;
  else if (unavailable) body=<div className="hs-body hs-access-body"><h1 className="hs-h1">{unavailable.title}</h1><p className="hs-p">This module isn’t available right now.</p><button className="hs-btn" onClick={()=>setUnavailable(null)}>Back</button></div>;
  else if (upgrade && (locked || lockedActivity)) body=<UnlockCourse country={country} onBack={()=>setUpgrade(false)} onKeep={()=>go(tab)} returnLabel={`Back to ${tabNames[tab]}`} overviewLabel={lockedActivity ? 'Back to activity overview' : 'Back to module overview'} onUnlock={onUnlockCourse} />;
  else if (freeCourse && lockedActivity) body = <div className="hs-body hs-access-body" key={lockedActivity}>
    <div className="hs-access-heading"><AccessBadge/><h1 className="hs-h1">{activityTitles[lockedActivity]}</h1><p className="hs-p">{activityBlurbs[lockedActivity]}</p></div>
    <div className="hs-access-actions"><button className="hs-btn pri" onClick={()=>moveScreen(()=>setUpgrade(true))}>Unlock</button><button className="hs-btn" onClick={()=>moveScreen(()=>setLockedActivity(null))}>{`Back to ${tabNames[tab]}`}</button></div>
  </div>;
  else if (locked) body=<LockedModule country={country} mod={locked} backLabel={tab === 'train' && library ? 'Back to training library' : `Back to ${tabNames[tab]}`} onBack={()=>setLocked(null)} onUnlock={()=>setUpgrade(true)} />;
  else if (reviewRun) body = <ReviewSession prompts={reviewRun.prompts} sample={reviewRun.sample} onAnswer={(key,correct)=>setReviewHistory(recordDelayedAnswer(reviewHistory,key,correct,Date.now()))} onExit={()=>setReviewRun(null)} returnLabel={tab==='progress'?'Back to Progress':'Back to Train'} cue={value=>cue(value==='continue'?'confirm':value)} />;
  else if (!freeCourse && scenarioRuns) body = <ScenarioRuns onExposure={onExposure} access={appAccess} contexts={contexts} tags={tags} cue={cue} country={country} trainingPlace={trainingPlace} onLeave={() => setScenarioRuns(false)} />;
  else if (!freeCourse && rapid) body = <RapidFire onExposure={onExposure} access={appAccess} contexts={contexts} tags={tags} cue={cue} country={country} trainingPlace={trainingPlace} onLeave={() => setRapid(false)} />;
  else if (session) body = <Session leaveTo={sessionTabTarget} onCancelSwitch={()=>setSessionTabTarget(null)} onConfirmSwitch={()=>{if(sessionTabTarget)go(sessionTabTarget);}} onExposure={onExposure} parts={session.parts} cue={cue} mod={session.mod} country={country} trainingPlace={trainingPlace} onLeave={() => { setSessionTabTarget(null);setSession(null); }} onDone={completeSession} onResult={(k) => { const now=new Date();if(!savedTrainingDays||!days.includes(localDay(now)))setTrainingDays(recordTrainingDay(days,now));setProg({ ...prog, [k]: now.toISOString() }); }} />;
  else if (tab === 'train' && adding) { const tg = (l: string[], s: (v: string[]) => void, x: string) => s(l.includes(x) ? l.filter(y => y !== x) : [...l, x]); body = <div className="hs-body" key="add">
    <h1 className="hs-h1">Add training</h1><p className="hs-p">Add anything that is part of your life and your training will fit around it.</p>
    <div className="hs-eyebrow">Where you spend time</div>
    <div className="hs-grid">{PLACES.map(x => <button key={x} className="hs-row" aria-pressed={lsPlaces.includes(x)} onClick={() => tg(lsPlaces, setLsPlaces, x)}><span className="t" style={{ textAlign: 'center' }}>{<EnglishLabel id={x}/>}</span></button>)}</div>
    <div className="hs-eyebrow">Who is around you</div>
    <div className="hs-grid">{AROUND.map(x => <button key={x} className="hs-row" aria-pressed={lsAround.includes(x)} onClick={() => tg(lsAround, setLsAround, x)}><span className="t" style={{ textAlign: 'center' }}>{<EnglishLabel id={x}/>}</span></button>)}</div>
    <EquipmentSettings value={contexts} onChange={setContexts} places={lsPlaces} />
    <button className="hs-btn pri" style={{ marginTop: 14 }} onClick={()=>moveScreen(()=>setAdding(false))}>Done</button></div>; }
  else if (tab === 'train' && active) body = <div className="hs-body" key={active.id}>
    <h1 className="hs-h1">{active.title}</h1>{(!isDraft(active, country) || SHOW_REVIEW_CHROME) && <p className="hs-p">{isDraft(active, country) ? "Training sources" : active.blurb}</p>}<DraftLabel mod={active} country={country} />{!isDraft(active, country) && WHY[active.id] && <><div className="hs-eyebrow">Why it matters</div><p className="hs-p">{WHY[active.id]}</p></>}
    <div className="hs-eyebrow">Parts</div>
    {modulePlan(active).map((part,i) => <div className="hs-row" key={partKey(part)} style={{ cursor:'default' }}><span className="n">{i + 1}</span><span className="t">{local(practiceText(part.card.title,country,trainingPlace))}</span></div>)}
    <button className="hs-btn pri" style={{ marginTop: 14 }} onClick={()=>moveScreen(()=>startSession(active))}>Start training</button>
    <button className="hs-btn" onClick={()=>moveScreen(()=>setActive(null))}>Back</button></div>;
  else if (tab === 'train' && library && freeCourse) body = <div className="hs-body hs-access-body" key="free-library">
    <div className="hs-access-heading"><div className="hs-eyebrow" style={{margin:0}}>Train</div><h1 className="hs-h1">Training library</h1><p className="hs-p">Adult CPR is included. Tap any module to see what it covers.</p></div>
    {GROUPS.filter(g=>availableModules.some(m=>m.group===g)).map(g=><section key={g} aria-label={g}><h2 className="hs-eyebrow hs-access-subtitle">{g}</h2>{availableModules.filter(m=>m.group===g).map(m=><AccessModuleRow key={m.id} mod={m} included={canOpen(m.id,appAccess)} onOpen={()=>moveScreen(()=>openModule(m))}/>)}</section>)}
    <button className="hs-btn" onClick={()=>moveScreen(()=>setLibrary(false))}>Back to Train</button></div>;
  else if (tab === 'train' && library) body = <div className="hs-body" key="train-library"><h1 className="hs-h1">Training library</h1><p className="hs-p">{'Choose a first-aid topic to practise.'}</p>
    <div>{GROUPS.filter(g=>availableModules.some(m=>m.group===g)).map(g=><div key={g}><div className="hs-eyebrow">{g}</div>{availableModules.filter(m=>m.group===g).map(m=><button key={m.id} className="hs-row" onClick={()=>openModule(m)}><span className="n">{MODULES.indexOf(m)+1}</span><span className="t">{m.title}</span><span className="p">{!supportedModule(m.id,country)?'Unavailable':canOpen(m.id,appAccess)?modulePercent(m)+'%':'Locked'}</span></button>)}</div>)}</div>
    <button className="hs-btn" onClick={()=>moveScreen(()=>setLibrary(false))}>Back to Train</button></div>;
  else if (tab === 'train') body = <div className="hs-body" key="train">
    {showUnlock&&<p className="hs-unlock-banner" role="status">All training unlocked — every module is now open.</p>}<div className={showUnlock?'hs-unlock-in':undefined}>
    <CourseScore percent={course.percent} streak={streak} tour />
    {(()=>{const heroMod=freeCourse?PLAYABLE.find(m=>m.id===FREE_MODULE)!:upNext!;return <button className="hs-hero" ref={tourLesson} data-tour-target="next" onClick={()=>moveScreen(()=>openModule(heroMod))}><div className="hs-eyebrow">{freeCourse?(modulePercent(heroMod)>0?local('Keep practising'):local('Start here')):Object.values(prog).some(v => v) ? 'Up next' : 'Up first'}{!freeCourse&&` · Stage ${stageOf(heroMod.id)} of 4`}{freeCourse&&' · Included'}</div><h2>{heroMod.title}</h2>{(!isDraft(heroMod, country) || SHOW_REVIEW_CHROME) && <p>{isDraft(heroMod, country) ? "Training sources" : heroMod.blurb}</p>}</button>;})()}
    <button className="hs-row hs-rapid-entry" data-tour-target="scenarios" onClick={()=>moveScreen(()=>openActivity('scenarios'))}><span className="t"><strong>Scenario runs</strong><small>{local('Practise realistic first-aid situations')}</small></span>{freeCourse ? <AccessBadge /> : <span className="p" aria-hidden="true">›</span>}</button>
    <button ref={rapidEntry} className="hs-row hs-rapid-entry" data-tour-target="quiz" onClick={()=>moveScreen(()=>openActivity('quiz'))}><span className="t"><strong>Rapid-fire quiz</strong><small>{local('Ten first-aid questions')}</small></span>{freeCourse ? <AccessBadge /> : <span className="p" aria-hidden="true">›</span>}</button>
    {duePrompts.length>0 ? <button className="hs-row hs-rapid-entry" onClick={()=>moveScreen(()=>setReviewRun({prompts:duePrompts,sample:false}))}><span className="t"><strong>Due review</strong><small>{duePrompts.length} {duePrompts.length===1?'question':'questions'} to recall</small></span><span className="p" aria-hidden="true">›</span></button> : inviteOpen && completedForReview.length >= 3 ? <section className="hs-row hs-review-invite" aria-label="Optional sample review"><div className="hs-review-invite-copy"><strong>Try a sample review</strong><small>Two questions from modules you've finished. No change to your progress.</small></div><div className="hs-review-invite-actions"><button type="button" className="hs-btn" onClick={()=>{setInviteOpen(false);setReviewRun({prompts:samplePrompts(),sample:true});}}>Try it</button><button type="button" className="hs-link" onClick={dismissInvite}>Not now</button></div></section> : null}
    <div className="hs-eyebrow">Personalised for you</div>
    {forYou.length === 0 && (lsPlaces.length || lsAround.length) > 0 && <p className="hs-p">No recommendations for those choices yet. Start with the essentials or browse the library.</p>}
    {(forYou.length > 0 ? forYou : PLAYABLE.filter(m => m.group === 'Foundations')).map(m => <button key={m.id} className="hs-row hs-for-you" onClick={()=>moveScreen(()=>openModule(m))}><span className="n">{MODULES.indexOf(m) + 1}</span><span className="t"><strong>{m.title}</strong></span>{canOpen(m.id, appAccess) ? <span className="p">{modulePercent(m)}%</span> : <AccessBadge />}</button>)}
    <button className="hs-row" data-tour-target="add" style={{ borderStyle: 'dashed', color: 'var(--mut)' }} onClick={()=>moveScreen(()=>setAdding(true))}><span className="n">+</span><span className="t">Add training</span></button>
    <button className="hs-row hs-rapid-entry" data-tour-target="lessons" onClick={()=>moveScreen(()=>{cue('navigate');setLibrary(true);})}><span className="t"><strong>Browse all training</strong><small>Open the lesson library</small></span><span className="p" aria-hidden="true">›</span></button>
    </div>
  </div>;
  else if (tab === 'study' && studyMod) { const m = studyMod; body = <div className="hs-body" key={'study-' + m.id}>
    <h1 className="hs-h1">{m.title}</h1>
    <DraftLabel mod={m} country={country} />{!isDraft(m, country) && WHY[m.id] && <p className="hs-p">{WHY[m.id]}</p>}
    {modulePlan(m).map(({ card:c, id }, partIndex) => <div key={`${c.n}:${id}`} className="hs-row hs-part"><p className="hs-case-setting">Part {partIndex+1}</p><b>{local(practiceText(c.title,country,trainingPlace))}</b><ol>{c.steps.map((s, i) => <li key={i}>{local(practiceText(s,country,trainingPlace))}<StudyArt card={c} i={i} first={partIndex===0} step={local(practiceText(s,country,trainingPlace))}/></li>)}</ol></div>)}
    <button className="hs-btn pri" onClick={() => moveScreen(() => { setTab('train'); startSession(m); })}>Start training</button>
    <button className="hs-btn" onClick={()=>moveScreen(()=>setStudyMod(null))}>Back to Study</button></div>; }
  else if (tab === 'study') body = <div className="hs-body hs-study-library" key="study"><h1 className="hs-h1">Study</h1><p className="hs-p">Choose a topic to read through.</p>
    <StudyCategories groups={studyGroups} index={studyIndex} onSelect={setStudyGroup} />
    <div className="hs-eyebrow">{selectedStudyGroup}</div>
    {availableModules.filter(m => m.group === selectedStudyGroup).map(m => freeCourse ? <AccessModuleRow key={m.id} mod={m} included={canOpen(m.id,appAccess)} onOpen={()=>moveScreen(()=>canOpen(m.id,appAccess) ? setStudyMod(m) : setLocked(m))}/> : <button key={m.id} className="hs-row" onClick={() => moveScreen(() => supportedModule(m.id,country) ? setStudyMod(m) : setUnavailable(m))}><span className="n">{MODULES.indexOf(m) + 1}</span><span className="t">{m.title}</span><span className="p">{!supportedModule(m.id,country)?'Unavailable':`${modulePlan(m).length} ${modulePlan(m).length === 1 ? 'part' : 'parts'}`}</span></button>)}</div>;
  else if (tab === 'progress') body = <div className="hs-body" key="progress"><h1 className="hs-h1">Progress</h1><CourseScore percent={course.percent} streak={streak} />
    <section className="hs-row hs-part hs-progress-review" aria-label="Review"><div><b>Review</b>
      <p className="hs-p">{duePrompts.length?'Review ready':Number.isFinite(nextReviewAt)?`Next review ${nextReviewLabel(nextReviewAt)}`:local('Practise a lesson to get review questions tomorrow.')}</p>
      {(duePrompts.length>0||Number.isFinite(nextReviewAt)) && <small>Check what you remember without rereading the lesson.</small>}
      {recall.attempts>0 && <p className="hs-p">Correct on the first try: {recall.correct} of {recall.attempts}</p>}
    </div>{duePrompts.length>0?<button className="hs-btn" onClick={()=>moveScreen(()=>setReviewRun({prompts:duePrompts,sample:false}))}>Start review</button>:!Number.isFinite(nextReviewAt)?<button className="hs-btn hs-review-go-train" onClick={()=>go('train')}>Go to Train</button>:null}</section>
    {earlierReviews.questions>0 && <section className="hs-row hs-part" aria-label="Earlier reviews"><div><b>Earlier reviews</b><p className="hs-p">Some earlier reviews were tied to your Safety location. They’re kept on this device, but won’t appear in your current review schedule.</p>{earlierReviews.attempts>0 && <small>Earlier results: {earlierReviews.correct} of {earlierReviews.attempts} correct on the first try.</small>}</div></section>}
    {(pastModules.length>0||inactiveEditionReviews.questions>0) && <details className="hs-row hs-part"><summary>Earlier course progress</summary><p className="hs-p">Previous course results are kept separately from the lessons you’re using now.</p>{inactiveEditionReviews.questions>0&&<p className="hs-p">Earlier course reviews: {inactiveEditionReviews.correct} of {inactiveEditionReviews.attempts} correct on the first try. Due questions stay with their original course.</p>}<ul>{pastModules.map(({m,v,scores,record})=><li key={v+m.id}>{m.title}: {scores} correct decisions{record?`, ${record.runs} ${record.runs===1?'run':'runs'}, best ${record.best}%`:''}</li>)}</ul></details>}
    <table className="hs-tbl"><thead><tr>{['Module', 'Done', 'Runs', 'Best', 'Last'].map(h => <th key={h} className="hs-th">{h}</th>)}</tr></thead><tbody>{PLAYABLE.map(m => { const s = stats[statsKey(m, country)]; return <tr key={m.id}><td style={{ textAlign: 'left' }}>{m.title}</td><td style={{ color: 'var(--acc2)' }}>{canOpen(m.id,appAccess) ? modulePercent(m) + '%' : '–'}</td><td>{s?.runs ?? 0}</td><td>{s ? s.best + '%' : '–'}</td><td style={{ fontSize: 12 }}>{s?.last || 'never'}</td></tr>; })}</tbody></table>
    <div className="hs-note" style={{ borderTop: 0 }}>Course completion counts questions in your current course. Done is the percentage answered correctly at least once in each module. Best is your highest first-try score in a completed run.</div></div>;
  else if (confirmReset) body = <div className="hs-body" key="reset"><h1 className="hs-h1">Start over?</h1><p className="hs-p">This clears your profile, training progress and scores on this device.</p><button className="hs-btn pri" onClick={()=>moveScreen(()=>setConfirmReset(false))}>Keep my progress</button><button className="hs-btn" onClick={()=>moveScreen(startOver)}>Clear and start over</button></div>;
  else body = <div className="hs-body" key="menu">
    <div className="hs-mast" aria-label="About Hesper"><Logo size={56} /><h1 className="hs-h1" style={{ margin: '8px 0 2px' }}>Hesper</h1><p className="hs-p" style={{ margin: 0 }}>Calm in an emergency</p></div>
    <div className="hs-seg hs-regional-menu"><button aria-pressed={mtab === 'look'} onClick={() => setMtab('look')}>Theme</button><button aria-pressed={mtab === 'safety'} onClick={() => setMtab('safety')}>Safety</button></div>
    <button type="button" className="hs-link hs-tour-menu" ref={tourReplay} onClick={replayTour}>Replay quick tour</button>
    {mtab === 'look' ? <>
    <button type="button" className="hs-row hs-haptics" role="switch" aria-label="Haptics" aria-checked={haptics===true} onClick={()=>{const next=haptics!==true;setHaptics(next);if(next)playHaptic('confirm',true);}}><span className="t">Haptics</span><span className="p" aria-hidden="true">{haptics===true?'On':'Off'}</span></button>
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

  const navVisible = setupDone && !rapid && !scenarioRuns && !reviewRun;
  const navigation = useBoundedSelectionPill(TABS.indexOf(tab), navVisible, true);
  const route = React.isValidElement(body) ? String(body.key ?? (typeof body.type === 'function' ? body.type.name : tab)) : tab;
  const motionShell = usePageEntrance(`${tab}:${route}`, tourLocked);
  return <EnglishContext.Provider value={style}><div className="hs-stage" lang={style}><div className="hs-app" data-welcome={welcome.moment ?? undefined} data-session={!!session || rapid || scenarioRuns || !!reviewRun} data-fam={fam} data-mode={dark ? 'dark' : 'light'} data-amoled={amoled} data-black={amoled && black}>
    <div className="hs-tour-shell" ref={node => { motionShell.current=node; node?.toggleAttribute('inert', tourLocked); }} aria-hidden={tourLocked || undefined}>
    <div className="hs-head"><div className="hs-logo"><Logo /></div>
      {navVisible && <nav ref={navigation.track} className="hs-nav" data-tour-target="navigation" aria-label="Main navigation"><span ref={navigation.pill} className="hs-nav-pill" aria-hidden="true" />{TABS.map(t => <button key={t} aria-current={tab === t} onClick={() => changeTab(t)}>{t[0].toUpperCase() + t.slice(1)}</button>)}</nav>}
      <button className="hs-tog" onClick={toggle} aria-label={dark ? 'Switch to light' : 'Switch to dark'}>{dark ? <Sun /> : <Moon />}</button></div>
    {storageNotice && <p className="hs-storage-status" role="status">{storageNotice}</p>}
    {body}
    </div>
    {tourOpen && <QuickTour onFinish={finishTour} freeCourse={freeCourse} />}
    {welcome.outgoing && <WelcomeExit key={welcome.outgoing.moment} outgoing={welcome.outgoing} complete={welcome.finishExit} mark={<Logo size={90} />} />}
  </div></div></EnglishContext.Provider>;
}
