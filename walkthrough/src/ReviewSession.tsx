import {moveScreen} from './motion';
import type { QuestionArt } from './question-art-registry';
import React, { useState } from 'react';
import type { Q } from './cards';
import { AnswerFeedback } from './AnswerFeedback';
import { rotateQuestion } from './session-plan';
import type { ReviewChoice } from './retention';
import {useEnglish} from './EnglishLanguage';
import {englishText} from './us-language';
import {Paged} from './Paged';
export type ReviewPrompt = ReviewChoice & { topic: string; setting:string; q: Q; art?: QuestionArt };
export function ReviewSession({ prompts, sample, onAnswer, onExit, returnLabel, cue }: { prompts: ReviewPrompt[]; sample: boolean; onAnswer: (key:string, correct:boolean)=>void; onExit:()=>void; returnLabel:string; cue?:(value:'correct'|'incorrect'|'continue')=>void }) {
  const style=useEnglish();
  const [index,setIndex] = useState(0);
  const [picked,setPicked] = useState<number|null>(null);
  const [right,setRight] = useState(0);
  const [offsets] = useState(() => prompts.map(p => Math.floor(Math.random()*p.q.o.length)));
  const item = prompts[index];
  const title = sample ? 'Try a sample review' : 'Due review';
  if (!item) return <div className="hs-body"><div className="hs-eyebrow">{sample ? 'Sample complete' : 'Review complete'}</div><h1 className="hs-h1">{right} of {prompts.length} on the first try</h1><p className="hs-p">{sample ? 'This sample does not change your schedule or your progress.' : 'Correct answers return after a longer gap. Missed questions return sooner.'}</p><button className="hs-btn pri" onClick={()=>moveScreen(onExit)}>{returnLabel}</button></div>;
  const q = rotateQuestion(item.q,offsets[index] ?? 0);
  return <Paged k={index}>
    <div className="hs-eyebrow">{title} · {index+1} of {prompts.length}</div>
    {sample && index === 0 && <p className="hs-p">Try the flow now. Sample answers do not count toward delayed recall.</p>}
    <p className="hs-case-setting">Practice setting: {englishText(item.setting,style)}.</p>
    <div className="hs-step" style={{fontSize:19,margin:'8px 0 12px'}}>{q.q}</div>
        <div className="hs-options" role="group" aria-label="Answer options">{q.o.map((option,i)=><button key={i} type="button" className={'hs-btn'+(picked===null?'':i===q.a?' ok':i===picked?' bad':'')} aria-disabled={picked!==null} onClick={()=>{
      if(picked!==null)return;
      const correct = i===q.a;
      setPicked(i); if(correct)setRight(right+1); cue?.(correct?'correct':'incorrect'); if(!sample)onAnswer(item.key,correct);
    }}>{option}</button>)}</div>
    {picked!==null && <><AnswerFeedback correct={picked===q.a} reason={q.why} topic={item.topic} art={item.art}/><button className="hs-btn pri hs-in" onClick={()=>moveScreen(()=>{cue?.('continue');setPicked(null);setIndex(index+1);})}>{index+1===prompts.length?'See results':'Next question'}</button></>}
    <button className="hs-link hs-exit" onClick={()=>moveScreen(onExit)}>Leave review</button>
  </Paged>;
}
