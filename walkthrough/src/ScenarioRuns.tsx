import {moveScreen} from './motion';
import {canOpen, type Access} from './access';
import { feedbackArt } from './question-art';
import {coreCase, practiceCases} from './context-catalog';
import { practiceCheckFor } from './practice-depth';
import type {Exposure} from './retention';
import type {TrainingContexts} from './training-context';
import type {HapticCue} from './haptics';
import { AnswerFeedback } from './AnswerFeedback';
import {englishQuestion,useEnglish} from './EnglishLanguage';
import {englishText} from './us-language';
import { practiceQuestion, practiceText } from './practice-locale';
import React, { useState } from 'react';
import {regionalCards,US_CHILD_CHECK,supportedModule} from './regional-training';
import { rotateQuestion } from './session-plan';
import {Paged} from './Paged';

const FREE_RUN = {title:'Adult CPR situations', description:'Recognise a collapse, get help and practise the Adult CPR decisions', cases:[['cpr-adult',1],['cpr-adult',2],['cpr-adult',3]]} as const;
const US_CHILD_RUN = {title:'Child CPR situations',description:'Recognize a child in cardiac arrest and practice decisions with a helper',cases:[['cpr-child',4]]} as const;
const COMMON_RECOVERY={title:'Recovery position situations',description:'Practise when to use the recovery position and what to do when breathing changes',cases:[['recovery',10]]} as const;
const COMMON_BLEEDING={title:'Severe bleeding situations',description:'Practise controlling a bleeding limb and getting help',cases:[['bleeding',8]]} as const;
const RUNS = [
  { title: 'When someone collapses', description: 'Recognition, adult CPR, AED and recovery position', cases: [['cpr-adult', 1], ['cpr-adult', 2], ['cpr-adult', 3], ['recovery', 10]] },
  { title: 'Baby and child CPR', description: 'Recognise when to start CPR and practise the different steps for babies and children', cases: [['cpr-child', 4], ['cpr-baby', 5]] },
  { title: 'Choking and breathing', description: 'Adult choking, baby choking, seizures, asthma and severe allergy', cases: [['choking', 6], ['choking-baby', 7], ['seizures', 14], ['asthma', 15], ['allergy', 17]] },
  { title: 'Heart attack and stroke', description: 'Recognise urgent warning signs and report what changed and when', cases: [['heart-stroke', 12], ['heart-stroke', 13]] },
  { title: 'Low blood sugar', description: 'Decide when fast-acting sugar is safe and when to get emergency help', cases: [['diabetic', 18]] },
  { title: 'Fractures and sprains', description: 'Support an injury and decide how urgently to get help', cases: [['fractures', 16]] },
  { title: 'Heat, cold and chemical exposure', description: 'Spot urgent symptoms and give first-aid while help is on the way', cases: [['heat-cold', 21], ['poisoning', 22]] },
  { title: 'Burns and scalds', description: 'Cool a burn, protect the skin and decide when to get help', cases: [['burns',24], ['burns',25]] },
  { title: 'Drowning and aftercare', description: 'Help safely from shore and practise what to do after rescue', cases: [['drowning', 23]] },
  { title: 'Injuries and emergencies', description: 'Severe bleeding, shock, head and spine injury, and electric shock', cases: [['bleeding', 8], ['shock', 11], ['head-spine', 19], ['electric', 20]] },
] as const;

type Run = typeof RUNS[number] | typeof FREE_RUN | typeof US_CHILD_RUN | typeof COMMON_RECOVERY | typeof COMMON_BLEEDING;
const questionsFor = (run: Run,country:string,contexts:TrainingContexts,tags:readonly string[],access:Access) => run.cases.flatMap(([mod, n], i) => {
  if (!canOpen(mod,access)||!supportedModule(mod,country)) return [];
  const base = regionalCards(mod,country).find(c => c.n === n);
  if (!base) return [];
  const practice = country==='Common'?undefined:country==='US'?(mod==='cpr-child'?US_CHILD_CHECK:undefined):practiceCheckFor(mod);
  const normal = practiceCases(base,mod,country,contexts,undefined,tags).map(({card,id,setting})=>({ moduleId:mod, card:n, id, setting, topic:card.topic, art:feedbackArt(card.sc), q:rotateQuestion(card.sc,i+Math.floor(Math.random()*card.sc.o.length)), kind:'sc' as const, track:true }));
  if (run.cases.length !== 1 || (!practice && (!['US','Common'].includes(country)||!base.x))) return normal;
  const {setting,id} = coreCase(base);
  return [
    {...normal[0]!,id,setting,kind:'tap' as const,art:feedbackArt(base.tap),q:rotateQuestion(base.tap,Math.floor(Math.random()*base.tap.o.length))},
    normal[0]!,
    ...(practice ? [{...normal[0]!,id:practice.id,setting:practice.setting,art:undefined,q:rotateQuestion(practice.prompt,Math.floor(Math.random()*practice.prompt.o.length)),track:false}] : [{...normal[0]!,id,setting,art:feedbackArt(base.x!),q:rotateQuestion(base.x!,Math.floor(Math.random()*base.x!.o.length)),track:false}]),
    ...normal.slice(1),
  ];
});

export function ScenarioRuns({ onExposure,access,contexts,tags,onLeave, country, trainingPlace, cue }: { onExposure:Exposure; access:Access; contexts:TrainingContexts; tags:readonly string[]; cue:(type:HapticCue)=>void; onLeave: () => void; country: string; trainingPlace:string }) {
  const style=useEnglish();
  const [run, setRun] = useState<Run | null>(null);
  const [questions, setQuestions] = useState<ReturnType<typeof questionsFor>>([]);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correct, setCorrect] = useState(0);
  const start = (next: Run) => { setQuestions(questionsFor(next,country,contexts,tags,access)); setIndex(0); setPicked(null); setCorrect(0); setRun(next); };
  if (!run) return <div className="hs-body"><h1 className="hs-h1">Scenario runs</h1>
    <p className="hs-p">{englishText('Practise situations grouped by theme. The number of questions varies by run.',style)}</p>
    {(access === 'free' ? [FREE_RUN] : country==='Common'?[FREE_RUN,COMMON_RECOVERY,COMMON_BLEEDING] : country==='US'?[FREE_RUN,US_CHILD_RUN,...RUNS.filter(r=>r.cases.some(([id])=>supportedModule(id,country)))]:RUNS).map(r => <button className="hs-row hs-rapid-entry" key={r.title} onClick={() => moveScreen(()=>start(r))}><span className="t"><strong>{r.title}</strong><small>{englishText(r.description,style)}</small></span><span className="p" aria-hidden="true">›</span></button>)}
    <button className="hs-link" onClick={()=>moveScreen(onLeave)}>Back to Train</button></div>;
  const current = questions[index];
  const total = questions.length;
  if (!current) return <div className="hs-body"><div className="hs-eyebrow">Run complete</div><h1 className="hs-h1">{run.title}</h1>
    <p className="hs-score hs-run-score"><b>{correct} / {total}</b></p><p className="hs-p">Correct on the first try.</p>
    <button className="hs-btn pri" onClick={() => moveScreen(()=>setRun(null))}>Choose another run</button><button className="hs-link" onClick={()=>moveScreen(onLeave)}>Back to Train</button></div>;
  const q = englishQuestion(practiceQuestion(current.q, country, trainingPlace),style);
  return <Paged k={index}>
    <div className="hs-prog" role="progressbar" aria-label="Run progress" aria-valuemin={0} aria-valuemax={total} aria-valuenow={index}><i style={{ width: `${index / total * 100}%` }} /></div>
    <div className="hs-eyebrow">Case {index + 1} of {total}</div>
    <p className="hs-case-setting">Practice setting: {englishText(practiceText(current.setting,country,trainingPlace),style)}.</p>
    <div className="hs-step" style={{ fontSize: 19, margin: '4px 0 12px' }}>{q.q}</div>
        <div className="hs-options" role="group" aria-label="Answer options">{q.o.map((o, i) => <button key={i} className={'hs-btn' + (picked === null ? '' : i === q.a ? ' ok' : i === picked ? ' bad' : '')} aria-disabled={picked !== null}
      onClick={() => { if (picked === null) { if (current.track) onExposure(current.moduleId,current.card,current.kind,current.id); setPicked(i); cue(i===q.a?'correct':'incorrect'); if (i === q.a) setCorrect(correct + 1); } }}>{o}</button>)}</div>
    {picked !== null && <><AnswerFeedback correct={picked===q.a} reason={q.why} art={current.art} topic={current.topic} />
      <button className="hs-btn pri hs-in" onClick={() => moveScreen(() => { cue(index+1===total?'complete':'confirm'); setPicked(null); setIndex(index + 1); })}>{index + 1 === total ? 'See score' : 'Next situation'}</button></>}
    <button className="hs-link hs-exit" onClick={()=>moveScreen(onLeave)}>Leave run</button>
  </Paged>;
}
