import React from 'react';
export function AnswerFeedback({correct,reason,retry,topic}:{correct:boolean;reason:string;retry?:boolean;topic?:string}) {
 return <div role="status" className={'hs-answer-feedback '+(correct?'is-correct':'is-incorrect')}>
   <span aria-hidden="true" className="hs-answer-mark">{correct?'✓':'×'}</span>
   <div className="hs-answer-copy">
     <strong className="hs-answer-heading">{correct?'Correct':'Not quite'}</strong>
     <p>{reason}</p>
     {retry && <small className="hs-answer-retry"><span aria-hidden="true">↻</span>Try this again later in this run</small>}
     {topic && <small>{topic}</small>}
   </div>
 </div>;
}
