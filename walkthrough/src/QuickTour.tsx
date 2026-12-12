import {moveScreen} from './motion';
import React, { useLayoutEffect, useRef, useState } from 'react';
import './quick-tour.css';
import {useEnglish} from './EnglishLanguage';
import {englishSpelling} from './us-language';

const STEPS = [
  { target: 'next', title: 'Your next lesson', detail: 'Open the large card to start the lesson recommended for you.' },
  { target: 'scenarios', title: 'Scenario runs', detail: 'Work through realistic situations grouped by theme. Decide what you would do in each one.' },
  { target: 'quiz', title: 'Rapid-fire quiz', detail: 'Answer quick questions from your available lessons to see what you remember.' },
  { target: 'lessons', title: 'Browse all training', detail: 'Find a topic in the library and open it to practise.' },
  { target: 'add', title: 'Make training relevant', detail: 'Open Add training to choose where you spend time and who is around you. Hesper uses this to suggest what to practise.' },
  { target: 'score', title: 'Track your practice', detail: 'See your course completion and streak here. Open Progress for module scores and reviews that are due.' },
  { target: 'navigation', title: 'Find your way around', detail: 'Train to practise, Study to read the steps, and Progress to see your results. Menu holds settings, Safety and this tour.' },
];

type Box = { x: number; y: number; w: number; h: number; r: number };
const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(value, max));

export function QuickTour({ onFinish, onStartLesson, freeCourse = false }: { onFinish: () => void; onStartLesson: () => void; freeCourse?: boolean }) {
  const style=useEnglish();
  const [index, setIndex] = useState(0);
  const [position, setPosition] = useState<{ index: number; box: Box; top: number } | null>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLElement>(null);
  const reveal = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const step = STEPS[index];
  const last = index === STEPS.length - 1;
  const shownIndex = useRef(0);
  const cardMotion = useRef<Animation | null>(null);

  useLayoutEffect(() => {
    const layer = overlay.current;
    const panel = card.current;
    const app = layer?.parentElement;
    const target = app?.querySelector<HTMLElement>(`[data-tour-target="${step.target}"]`);
    const body = app?.querySelector<HTMLElement>('.hs-body');
    if (!layer || !app || !panel || !target) return;
    function measure() {
      const bounds = layer.getBoundingClientRect();
      // A fixed frame height can be greater than the visible phone view.
      const available = Math.min(bounds.height, 530, (window.visualViewport?.height ?? bounds.height) - Math.max(0, bounds.top));
      const rect = target.getBoundingClientRect();
      const start = body?.scrollTop ?? 0;
      const insideBody = !!body?.contains(target);
      // Position internal highlights near the pane's start. Spare space below
      // Train lets the last row reach the same usable area as the first row.
      const maxScroll = body ? body.scrollHeight - body.clientHeight : 0;
      const focusTop = (body?.getBoundingClientRect().top ?? bounds.top) + 8;
      const dest = insideBody ? clamp(start + rect.top - focusTop, 0, maxScroll) : 0;
      const shift = insideBody ? start - dest : 0;
      const radius = parseFloat(getComputedStyle(target).borderTopLeftRadius) || 9;
      const x = Math.max(3, rect.left - bounds.left - 4);
      const y = Math.max(3, rect.top - bounds.top + shift - 4);
      const w = Math.min(bounds.width - x - 3, rect.right - bounds.left + 4 - x);
      const h = rect.bottom - bounds.top + shift + 4 - y;
      const box = { x, y, w, h, r: Math.min(radius + 3, w / 2, h / 2) };
      const below = box.y + box.h + 13;
      const above = box.y - panel.offsetHeight - 13;
      const topInset = parseFloat(getComputedStyle(layer).getPropertyValue('--hs-tour-min-top')) || 10;
      const top = (below + panel.offsetHeight <= available - 6) || above < topInset
        ? clamp(below, topInset, Math.max(topInset, available - panel.offsetHeight - 6)) : above;
      setPosition(prev => prev?.index === index && prev.top === top && Object.keys(box).every(k => prev.box[k as keyof Box] === box[k as keyof Box]) ? prev : { index, box, top });
      if (!body || Math.abs(dest-start)<1) return;
      // The cutout and its target must move on the same frame.
      body.scrollTop=dest;
    }
    measure();
    const refresh = () => measure();
    const ro = new ResizeObserver(refresh);
    ro.observe(app); ro.observe(panel); ro.observe(target);
    window.visualViewport?.addEventListener('resize', refresh);
    return () => { ro.disconnect(); window.visualViewport?.removeEventListener('resize', refresh); };
  }, [index, step.target]);

  useLayoutEffect(() => {
    if (position?.index !== index) return;
    title.current?.focus({ preventScroll: true });
    const previous=shownIndex.current;
    if(previous===index)return;
    shownIndex.current=index;
    cardMotion.current?.cancel();
    const panel=card.current;
    if(!panel?.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    // Animate only the new, already positioned card. It grows gently into its
    // own bounds, so neither direction crosses the cutout or the frame edge.
    cardMotion.current=panel.animate([
      {transform:`translateX(${index>previous?4:-4}px) scale(.965)`,opacity:.78},
      {transform:'translateX(0) scale(1)',opacity:1},
    ],{duration:275,easing:'cubic-bezier(.22,.78,.27,1)'});
  }, [position?.index, index]);

  // On a hosted walkthrough, the outer page may also need to scroll to show both elements.
  useLayoutEffect(() => {
    if (!position || position.index !== index) return;
    const frame = requestAnimationFrame(() => reveal.current?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' }));
    return () => cancelAnimationFrame(frame);
  }, [index, position, step.target]);

  const b = position?.box;
  const detail = englishSpelling(
    step.detail + (freeCourse && step.target === 'lessons' ? ' Open locked topics to see what Full includes.' : freeCourse && (step.target === 'quiz' || step.target === 'scenarios') ? ' Available with the full course.' : ''),
    style,
  );


  return <div className="hs-tour" data-target={step.target} ref={overlay} role="dialog" aria-modal="true" aria-labelledby="hs-tour-title" aria-describedby="hs-tour-detail"
    onKeyDown={e => {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); moveScreen(onFinish,'tour'); }
      if (e.key !== 'Tab') return;
      const buttons = overlay.current?.querySelectorAll<HTMLButtonElement>('button');
      if (!buttons?.length) return;
      const first = buttons[0], end = buttons[buttons.length - 1], active = document.activeElement;
      if (e.shiftKey && (active === first || active === title.current)) { e.preventDefault(); end.focus(); }
      else if (!e.shiftKey && active === end) { e.preventDefault(); first.focus(); }
    }}>
    {b && <div className="hs-tour-ring" aria-hidden="true" style={{ left:b.x, top:b.y, width:b.w, height:b.h, borderRadius:b.r }} />}
    {b && index===0 && <button className="hs-tour-target-action" style={{left:b.x,top:b.y,width:b.w,height:b.h,borderRadius:b.r}} type="button" aria-label="Open highlighted lesson" onClick={()=>moveScreen(onStartLesson)} />}
    {b && position && index >= 4 && <div className="hs-tour-reveal" aria-hidden="true" ref={reveal} style={{ top: Math.max(0, Math.min(position.top, b.y) - 12), height: Math.max(position.top + (card.current?.offsetHeight ?? 190), b.y+b.h) - Math.min(position.top,b.y) + 24 }} />}
    <div className="hs-tour-shade" data-visible={!b} aria-hidden="true" />
    <section className="hs-tour-card" ref={card} style={{ top: position?.top ?? 18, visibility: position ? 'visible' : 'hidden' }}>
      <div className="hs-tour-meta"><span>Quick tour</span><span>{index + 1} of {STEPS.length}</span></div>
      <div className="hs-tour-progress" aria-hidden="true">{STEPS.map((s, i) => <i key={s.target} data-seen={i <= index} data-current={i === index} />)}</div>
      <div className="hs-tour-copy" key={step.target}>
        <h2 id="hs-tour-title" ref={title} tabIndex={-1}>{step.title}</h2>
        <p id="hs-tour-detail">{detail}</p>
      </div>
      <div className="hs-tour-controls">
        <button type="button" className="hs-tour-back hs-tour-skip" onClick={()=>moveScreen(onFinish,'tour')}>Skip tour</button>
        {index > 0 && <button type="button" className="hs-tour-back" onClick={()=>setIndex(index-1)}>Back</button>}
        <button type="button" className="hs-tour-next" onClick={()=>last ? onFinish() : setIndex(index+1)}>{last ? 'Finish tour' : 'Next'} <span aria-hidden="true">{last ? '✓' : '→'}</span></button>
      </div>
    </section>
  </div>;
}
