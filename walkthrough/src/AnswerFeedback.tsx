import React from 'react';
export function AnswerFeedback({correct,reason,retry,topic}:{correct:boolean;reason:string;retry?:boolean;topic?:string}) {
 return <div role="status" className={'hs-answer-feedback '+(correct?'is-correct':'is-incorrect')}>
   <div className="hs-answer-heading"><span aria-hidden="true" className="hs-answer-mark">{correct?'✓':'×'}</span><strong>{correct?'Correct':'Not quite'}</strong></div>
   <p>{reason}</p>{retry && <small>This one comes back.</small>}{topic && <small>{topic}</small>}
 </div>;
}
