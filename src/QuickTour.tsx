import React, { useLayoutEffect, useRef, useState } from 'react';
import './quick-tour.css';

const STEPS = [
  { target: 'next', title: 'Start with this lesson', detail: 'The large card picks up where you are in your training.' },
  { target: 'scenarios', title: 'Scenario runs', detail: 'Practise situations around one theme, with extra cases for your settings.' },
  { target: 'quiz', title: 'Rapid-fire quiz', detail: 'Try ten random questions to see what you remember.' },
  { target: 'lessons', title: 'Browse all lessons', detail: 'Your recommendations are above. Browse all training opens the lesson library.' },
  { target: 'add', title: 'Add to your training', detail: 'Use Add training to tailor your course to the situations you want to practise.' },
  { target: 'score', title: 'Track your practice', detail: 'See completion and streak here. Progress keeps delayed recall separate from completed questions.' },
  { target: 'navigation', title: 'Find your way around', detail: 'Read lessons in Study. Find Safety, settings and this tour in Menu.' },
];

type Box = { x: number; y: number; w: number; h: number; r: number };
const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(value, max));

export function QuickTour({ onFinish, demo = false }: { onFinish: () => void; demo?: boolean }) {
  const [index, setIndex] = useState(0);
  const [panning, setPanning] = useState(false);
  const prevStep = useRef(-1);
  const [position, setPosition] = useState<{ index: number; box: Box; top: number } | null>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLElement>(null);
  const reveal = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const step = STEPS[index];
  const last = index === STEPS.length - 1;

  useLayoutEffect(() => {
    const layer = overlay.current;
    const panel = card.current;
    const app = layer?.parentElement;
    const target = app?.querySelector<HTMLElement>(`[data-tour-target="${step.target}"]`);
    const body = app?.querySelector<HTMLElement>('.hs-body');
    if (!layer || !app || !panel || !target) return;
    let frame = 0;
    let panEnd = 0;
    const firstMeasure = prevStep.current !== index;
    prevStep.current = index;
    function measure(animate = false) {
      if (!layer || !app || !panel || !target) return;
      const bounds = layer.getBoundingClientRect();
      // A fixed frame height can be greater than the visible phone view.
      const available = Math.min(bounds.height, 530, (window.visualViewport?.height ?? bounds.height) - Math.max(0, bounds.top));
      const rect = target.getBoundingClientRect();
      const start = body?.scrollTop ?? 0;
      const insideBody = !!body?.contains(target);
      const contentBottom = rect.bottom - bounds.top + (insideBody ? start : 0);
      const desiredBottom = Math.max(140, available - panel.offsetHeight - 22);
      const maxScroll = body ? body.scrollHeight - body.clientHeight : 0;
      const dest = step.target === 'add' ? maxScroll : insideBody ? clamp(contentBottom - desiredBottom, 0, maxScroll) : 0;
      const shift = insideBody ? start - dest : 0;
      const radius = parseFloat(getComputedStyle(target).borderTopLeftRadius) || 9;
      const x = Math.max(3, rect.left - bounds.left - 4);
      const y = Math.max(3, rect.top - bounds.top + shift - 4);
      const w = Math.min(bounds.width - x - 3, rect.right - bounds.left + 4 - x);
      const h = rect.bottom - bounds.top + shift + 4 - y;
      const box = { x, y, w, h, r: Math.min(radius + 3, w / 2, h / 2) };
      const below = box.y + box.h + 13;
      const above = box.y - panel.offsetHeight - 13;
      const top = (step.target !== 'add' && below + panel.offsetHeight <= available - 6) || above < 10
        ? clamp(below, 10, Math.max(10, available - panel.offsetHeight - 6)) : above;
      setPosition(prev => prev?.index === index && prev.top === top && Object.keys(box).every(k => prev.box[k as keyof Box] === box[k as keyof Box]) ? prev : { index, box, top });
      if (!body || Math.abs(dest-start)<1) return;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce || !animate) { body.scrollTop=dest; return; }
      cancelAnimationFrame(frame);
      const travel = Math.abs(dest-start);
      const longPan = travel > 240;
      const duration = longPan ? 480 : 340;
      const began = performance.now();
      panEnd = began + duration;
      if (longPan) setPanning(true);
      function tick(now: number) {
        if (!body) return;
        const t = clamp((now-began)/duration, 0, 1);
        const progress = 1-Math.pow(1-t,3);
        body.scrollTop = start + (dest-start)*progress;
        if (t < 1) frame=requestAnimationFrame(tick);
        else { panEnd=0; setPanning(false); }
      }
      frame=requestAnimationFrame(tick);
    }
    setPanning(false);
    measure(firstMeasure && index !== 0 || firstMeasure && (body?.scrollTop ?? 0)>0);
    const refresh = () => { if (performance.now() >= panEnd) measure(); };
    const ro = new ResizeObserver(refresh);
    ro.observe(app); ro.observe(panel); ro.observe(target);
    window.visualViewport?.addEventListener('resize', refresh);
    return () => { cancelAnimationFrame(frame); ro.disconnect(); window.visualViewport?.removeEventListener('resize', refresh); };
  }, [index, step.target]);

  useLayoutEffect(() => {
    if (position?.index === index) title.current?.focus({ preventScroll: true });
  }, [position?.index, index]);

  // On a hosted walkthrough, the outer page may also need to scroll to show both elements.
  useLayoutEffect(() => {
    if (!position || position.index !== index || panning || index < 4) return;
    const frame = requestAnimationFrame(() => reveal.current?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' }));
    return () => cancelAnimationFrame(frame);
  }, [index, position, panning]);

  const b = position?.box;
  const detail = demo && (step.target === 'scenarios' || step.target === 'quiz') ? `${step.detail} Included with the full course.` : step.detail;

  return <div className="hs-tour" ref={overlay} data-panning={panning} role="dialog" aria-modal="true" aria-labelledby="hs-tour-title" aria-describedby="hs-tour-detail"
    onKeyDown={e => {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); }
      if (e.key !== 'Tab') return;
      const buttons = card.current?.querySelectorAll<HTMLButtonElement>('button');
      if (!buttons?.length) return;
      const first = buttons[0], end = buttons[buttons.length - 1], active = document.activeElement;
      if (e.shiftKey && (active === first || active === title.current)) { e.preventDefault(); end.focus(); }
      else if (!e.shiftKey && active === end) { e.preventDefault(); first.focus(); }
    }}>
    {b && <div className="hs-tour-ring" aria-hidden="true" style={{ left:b.x, top:b.y, width:b.w, height:b.h, borderRadius:b.r }} />}
    {b && position && index >= 4 && <div className="hs-tour-reveal" aria-hidden="true" ref={reveal} style={{ top: Math.max(0, Math.min(position.top, b.y) - 12), height: Math.max(position.top + (card.current?.offsetHeight ?? 190), b.y+b.h) - Math.min(position.top,b.y) + 24 }} />}
    <div className="hs-tour-shade" data-visible={!b || panning} aria-hidden="true" />
    <section className="hs-tour-card" ref={card} style={{ top: position?.top ?? 18, visibility: position ? 'visible' : 'hidden' }}>
      <div className="hs-tour-meta"><span>Quick tour</span><span>{index + 1} of {STEPS.length}</span></div>
      <div className="hs-tour-progress" aria-hidden="true">{STEPS.map((s, i) => <i key={s.target} data-seen={i <= index} data-current={i === index} />)}</div>
      <div className="hs-tour-copy" key={step.target}>
        <h2 id="hs-tour-title" ref={title} tabIndex={-1}>{step.title}</h2>
        <p id="hs-tour-detail">{detail}</p>
      </div>
      <div className="hs-tour-controls">
        {index > 0 && <button type="button" className="hs-tour-back" aria-disabled={panning} onClick={() => { if (!panning) setIndex(index - 1); }}>Back</button>}
        <button type="button" className="hs-tour-next" aria-disabled={panning} onClick={() => { if (!panning) last ? onFinish() : setIndex(index + 1); }}>{last ? 'Finish tour' : 'Next'} <span aria-hidden="true">{last ? '✓' : '→'}</span></button>
      </div>
    </section>
  </div>;
}
