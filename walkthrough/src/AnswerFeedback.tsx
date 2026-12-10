import type { QuestionArt } from './question-art-registry';
import React from 'react';
export function AnswerFeedback({correct,reason,retry,topic,art}:{correct:boolean;reason:string;retry?:boolean;topic?:string;art?:QuestionArt}) {
 return <div role="status" className={'hs-answer-feedback '+(correct?'is-correct':'is-incorrect')+(art?' has-art':'')}>
   <span aria-hidden="true" className="hs-answer-mark">{correct?'✓':'×'}</span>
   <div className="hs-answer-copy">
     <strong className="hs-answer-heading">{correct?'Correct':'Not quite'}</strong>
     <p>{reason}</p>
     {retry && <small className="hs-answer-retry"><span aria-hidden="true">↻</span>Try this again later in this run</small>}
   </div>
   {topic && <small className="hs-answer-topic">{topic}</small>}
   {art && <div className="hs-feedback-art">
     {art.dark ? <span className="hs-themed-lesson-art"><img className="hs-lesson-art hs-art-light" src={art.src} alt={art.alt}/><img className="hs-lesson-art hs-art-ink" src={art.dark} alt={art.alt}/></span> : <img className="hs-lesson-art" src={art.src} alt={art.alt}/>}
   </div>}
 </div>;
}
