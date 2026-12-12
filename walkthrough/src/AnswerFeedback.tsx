import type { QuestionArt } from './question-art-registry';
import {useEnglish} from './EnglishLanguage';
import {englishText} from './us-language';
import React from 'react';
import {ArtworkImage} from './LessonArtwork';
export function AnswerFeedback({correct,reason,retry,topic,art}:{correct:boolean;reason:string;retry?:boolean;topic?:string;art?:QuestionArt}) {
 const style=useEnglish();
 return <div role="status" className={'hs-answer-feedback '+(correct?'is-correct':'is-incorrect')+(art?' has-art':'')}>
   <span aria-hidden="true" className="hs-answer-mark">{correct?'✓':'×'}</span>
   <div className="hs-answer-copy">
     <strong className="hs-answer-heading">{correct?'Correct':'Not quite'}</strong>
     <p>{reason}</p>
     {retry && <small className="hs-answer-retry"><span aria-hidden="true">↻</span>Try this again later in this run</small>}
   </div>
   {topic && <small className="hs-answer-topic">{englishText(topic,style)}</small>}
   {art && <div className="hs-feedback-art">
     <ArtworkImage art={art} priority="visible" feedback/>
   </div>}
 </div>;
}
