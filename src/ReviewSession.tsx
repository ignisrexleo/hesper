import type { QuestionArt } from './question-art-registry';
import React, { useState } from 'react';
import type { Q } from './cards';
import { AnswerFeedback } from './AnswerFeedback';
import { rotateQuestion } from './session-plan';
import type { ReviewChoice } from './retention';
export type ReviewPrompt = ReviewChoice & { topic: string; q: Q; art?: QuestionArt };
export function ReviewSession({ prompts, sample, onAnswer, onExit, cue }: { prompts: ReviewPrompt[]; sample: boolean; onAnswer: (key:string, correct:boolean)=>void; onExit:()=>void; cue?:(value:'correct'|'incorrect'|'continue')=>void }) {
  const [index,setIndex] = useState(0);
  const [picked,setPicked] = useState<number|null>(null);
  const [right,setRight] = useState(0);
  const [offsets] = useState(() => prompts.map(p => Math.floor(Math.random()*p.q.o.length)));
  const item = prompts[index];
  const title = sample ? 'Try a sample review' : 'Due review';
  if (!item) return <div className="hs-body"><div className="hs-eyebrow">{sample ? 'Sample complete' : 'Review complete'}</div><h1 className="hs-h1">{right} of {prompts.length} on the first try</h1><p className="hs-p">{sample ? 'This sample does not change your schedule or your progress.' : 'Correct answers return after a longer gap. Missed questions return sooner.'}</p><button className="hs-btn pri" onClick={onExit}>Back to Train</button></div>;
  const q = rotateQuestion(item.q,offsets[index] ?? 0);
  return <div className="hs-body hs-paged" key={index}>
    <div className="hs-eyebrow">{title} · {index+1} of {prompts.length}</div>
    {sample && index === 0 && <p className="hs-p">Try the flow now. Sample answers do not count toward delayed recall.</p>}
    <div className="hs-step" style={{fontSize:19,margin:'8px 0 12px'}}>{q.q}</div>
    {item.art && <div className="hs-prompt-art">{item.art.dark ? <span className="hs-themed-lesson-art"><img className="hs-lesson-art hs-art-light" src={item.art.src} alt={item.art.alt}/><img className="hs-lesson-art hs-art-ink" src={item.art.dark} alt={item.art.alt}/></span> : <img className="hs-lesson-art" src={item.art.src} alt={item.art.alt}/>}</div>}
    {q.o.map((option,i)=><button key={i} type="button" className={'hs-btn'+(picked===null?'':i===q.a?' ok':i===picked?' bad':'')} aria-disabled={picked!==null} onClick={()=>{
      if(picked!==null)return;
      const correct = i===q.a;
      setPicked(i); if(correct)setRight(right+1); cue?.(correct?'correct':'incorrect'); if(!sample)onAnswer(item.key,correct);
    }}>{option}</button>)}
    {picked!==null && <><AnswerFeedback correct={picked===q.a} reason={q.why} topic={item.topic}/><button className="hs-btn pri" onClick={()=>{cue?.('continue');setPicked(null);setIndex(index+1);}}>{index+1===prompts.length?'See results':'Next question'}</button></>}
    <button className="hs-link hs-exit" onClick={onExit}>Leave review</button>
  </div>;
}
