import { feedbackArt } from './question-art';
import {practiceCases} from './context-catalog';
import type {Exposure} from './retention';
import type {TrainingContexts} from './training-context';
import type {HapticCue} from './haptics';
import { AnswerFeedback } from './AnswerFeedback';
import { practiceQuestion } from './practice-locale';
import React, { useState } from 'react';
import { MODULES } from './cards';
import { CLINICAL_DRAFT } from './clinical';
import { cardDecisions, questionFor, rotateQuestion, shuffled } from './session-plan';
import {Paged} from './Paged';

const ROUND_SIZE = 10;
const questions = (country:string,contexts:TrainingContexts,tags:readonly string[]) => MODULES.flatMap(mod => (CLINICAL_DRAFT[mod.id] ?? []).flatMap(card =>
  practiceCases(card,mod.id,country,contexts,undefined,tags).flatMap(({card:c,id,setting}) => cardDecisions(c).map(decision => ({ decision, moduleId: mod.id, id, setting, art:feedbackArt(questionFor(decision)), topic: c === card ? mod.title : c.title })))));
const deck = (country:string,contexts:TrainingContexts,tags:readonly string[],exclude = new Set<string>()) => shuffled(questions(country,contexts,tags)).filter(({ decision,id }) => !exclude.has(`${decision.card.n}:${decision.kind}:${id}`)).map(item => ({ ...item, q: rotateQuestion(questionFor(item.decision), Math.floor(Math.random() * 3)) }));

export function RapidFire({ onExposure,contexts,tags,onLeave, country, cue }: { onExposure:Exposure; contexts:TrainingContexts; tags:readonly string[]; cue:(type:HapticCue)=>void; onLeave: () => void; country: string }) {
  const [questions, setQuestions] = useState(() => deck(country,contexts,tags));
  const [start, setStart] = useState(0);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correct, setCorrect] = useState(0);
  const size = Math.min(ROUND_SIZE, questions.length - start);
  const current = questions[start + index];
  if (index === size || !current) return <div className="hs-body" key="rapid-result">
    <div className="hs-eyebrow">Round complete</div><h1 className="hs-h1">Rapid-fire quiz</h1>
    <p className="hs-score hs-run-score"><b>{correct} / {size}</b></p>
    <button className="hs-btn pri" onClick={() => {
      const remaining = questions.slice(start + size);
      if (remaining.length < ROUND_SIZE) {
        const keys = new Set(remaining.map(({ decision,id }) => `${decision.card.n}:${decision.kind}:${id}`));
        setQuestions([...remaining, ...deck(country,contexts,tags,keys)]);
        setStart(0);
      } else setStart(start + size);
      setIndex(0); setCorrect(0); setPicked(null);
    }}>Play another round</button><button className="hs-link" onClick={onLeave}>Back to Train</button>
  </div>;
  const q = practiceQuestion(current.q, country);
  return <Paged k={start + index}>
    <div className="hs-prog" role="progressbar" aria-label="Quiz progress" aria-valuemin={0} aria-valuemax={size} aria-valuenow={index}>
      <i style={{ width: `${index / size * 100}%` }} />
    </div>
    <div className="hs-eyebrow">Rapid-fire quiz · Question {index + 1} of {size}</div>
    <p className="hs-case-setting">Practice setting: {current.setting}.</p>
    <div className="hs-step" style={{ fontSize: 19, margin: '4px 0 12px' }}>{q.q}</div>
        <div className="hs-options" role="group" aria-label="Answer options">{q.o.map((o, i) => <button key={i} className={'hs-btn' + (picked === null ? '' : i === q.a ? ' ok' : i === picked ? ' bad' : '')}
      aria-disabled={picked !== null} onClick={() => { if (picked === null) { onExposure(current.moduleId,current.decision.card.n,current.decision.kind,current.id); setPicked(i); cue(i===q.a?'correct':'incorrect'); if (i === q.a) setCorrect(correct + 1); } }}>{o}</button>)}</div>
    {picked !== null && <><AnswerFeedback correct={picked===q.a} reason={q.why} art={current.art} topic={current.topic} /><button className="hs-btn pri hs-in" onClick={() => { cue(index+1===size?'complete':'confirm'); setPicked(null); setIndex(index + 1); }}>{index + 1 === size ? 'See score' : 'Next question'}</button></>}
    <button className="hs-link hs-exit" onClick={onLeave}>Leave quiz</button>
  </Paged>;
}
