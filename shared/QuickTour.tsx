import React, { useLayoutEffect, useRef, useState } from 'react';
import './quick-tour.css';

const steps = {
  next: { title: 'Your next lesson', detail: 'This card shows the next lesson on your learning path.' },
  scenarios: { title: 'Scenario runs', detail: "Choose a theme and practise the decisions you'd face.", limited: 'Themed practice runs are included in the full course.' },
  quiz: { title: 'Rapid-fire quiz', detail: 'Try ten quick questions, with feedback after each answer.', limited: 'Ten quick questions per round, available in the full course.' },
  lessons: { title: 'Browse all training', detail: 'Open the library to find a first-aid topic to practise.', limited: 'Browse the topics and see which lessons are included.' },
  add: { title: 'Add training', detail: "Update where you spend time and who you're around to make practice more relevant." },
  score: { title: 'Track your practice', detail: "See your question completion and streak. Check Progress for lesson results and reviews that are due." },
  navigation: { title: 'Find your way around', detail: 'Train to practise. Study for steps. Progress for results. Find settings, Safety and this tour in Menu.' },
};
const EASE = 'cubic-bezier(.22,.72,.28,1)';
const REDUCED = '(prefers-reduced-motion: reduce)';
const GAP = 12;
const EDGE = 8;
const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(n, max));
const between = (value: number, from: number, to: number) => value >= from - 1 && value <= to + 1;
const identity = (s: string) => s;

type Props = { onFinish: () => void; limited: boolean; addBeforeLibrary?: boolean; text?: (s: string) => string };

export function QuickTour({ onFinish, limited, addBeforeLibrary, text = identity }: Props) {
  const order = ['next', 'scenarios', 'quiz', ...(addBeforeLibrary ? ['add', 'lessons'] : ['lessons', 'add']), 'score', 'navigation'] as (keyof typeof steps)[];
  const [index, setIndex] = useState(0);
  const key = order[index];
  const step = steps[key];
  const last = index === order.length - 1;
  const layer = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const previous = useRef(-1);
  const closing = useRef(false);
  const cancelExit = useRef<(() => void) | undefined>(undefined);

  useLayoutEffect(() => () => cancelExit.current?.(), []);
  useLayoutEffect(() => {
    const overlay = layer.current, card = panel.current, outline = ring.current;
    const app = overlay?.parentElement;
    const target = app?.querySelector<HTMLElement>(`[data-tour-target="${key}"]`);
    const pane = app?.querySelector<HTMLElement>('.hs-tour-shell .hs-body');
    if (!overlay || !app || !card || !outline) return;
    const viewport = window.visualViewport;
    const reduce = matchMedia(REDUCED);
    const changed = previous.current !== index;
    const first = previous.current === -1;
    previous.current = index;
    let raf = 0;
    let animation: Animation | undefined;

    const view = () => {
      const frame = overlay.getBoundingClientRect();
      const offset = viewport?.offsetTop ?? 0;
      const floor = offset + (viewport?.height ?? window.innerHeight);
      return { frame, start: Math.max(EDGE, offset - frame.top + EDGE), end: Math.min(frame.height, floor - frame.top) - EDGE };
    };
    const measure = (animate: boolean) => {
      if (closing.current) return;
      cancelAnimationFrame(raf);
      let { frame, start, end } = view();
      // The access preview above the hosted app can occupy a lot of a short screen.
      // Prefer leaving it in view; align the app only when it prevents fitting the tour.
      if (end - start < Math.min(frame.height - 2 * EDGE, 490) && frame.top > EDGE) {
        app.scrollIntoView({ block: 'start', inline: 'nearest', behavior: 'instant' });
        ({ frame, start, end } = view());
      }
      const r = target?.getBoundingClientRect();
      const pos = pane?.getBoundingClientRect();
      const scroll = pane?.scrollTop ?? 0;
      const move = !!(pane && target && pane.contains(target));
      const maxScroll = pane ? Math.max(0, pane.scrollHeight - pane.clientHeight) : 0;
      // On cramped / zoomed viewports, keep the controls fixed in the card and let
      // only its copy scroll. For ordinary phones the full card is visible.
      const budget = Math.max(105, end - start - (r?.height ?? 0) - GAP - 12);
      card.style.maxHeight = `${budget}px`;
      const height = card.offsetHeight;
      const targetY = r ? r.top - frame.top - 4 : 0;
      const targetHeight = r ? r.height + 8 : 0;
      const paneStart = move && pos ? Math.max(start, pos.top - frame.top) : start;
      const paneEnd = move && pos ? Math.min(end, pos.bottom - frame.top) : end;
      function fit(side: 'below' | 'above') {
        const lo = side === 'above' ? Math.max(paneStart, start + height + GAP) : paneStart;
        const hi = (side === 'below' ? Math.min(paneEnd, end - height - GAP) : paneEnd) - targetHeight;
        const min = move ? Math.max(0, scroll + targetY - hi) : scroll;
        const max = move ? Math.min(maxScroll, scroll + targetY - lo) : scroll;
        if (lo > hi || min > max || (!move && !between(targetY, lo, hi))) return;
        const dest = clamp(scroll, min, max);
        const y = targetY + (move ? scroll - dest : 0);
        return { dest, top: side === 'below' ? y + targetHeight + GAP : y - height - GAP };
      }
      const below = r && fit('below'), above = r && fit('above');
      const best = below && above ? (Math.abs(below.dest - scroll) <= Math.abs(above.dest - scroll) ? below : above) : below || above;
      const dest = best ? (key === 'navigation' ? 0 : best.dest) : scroll;
      const top = best?.top ?? clamp(end - height, start, end);
      card.style.top = `${top}px`;
      const radius = target ? (parseFloat(getComputedStyle(target).borderTopLeftRadius) || 9) + 3 : 0;
      const paint = (nextScroll: number) => {
        if (pane && pane.scrollTop !== nextScroll) pane.scrollTop = nextScroll;
        const y = targetY + (move ? scroll - (pane?.scrollTop ?? 0) : 0);
        const show = !!(r && best && y >= paneStart - 1 && y + targetHeight <= paneEnd + 1 && (y + targetHeight <= top - 6 || y >= top + height + 6));
        overlay.dataset.spotlight = String(show);
        if (!r) return;
        const x = Math.max(3, r.left - frame.left - 4);
        const width = Math.max(0, Math.min(frame.width - 3, r.right - frame.left + 4) - x);
        Object.assign(outline.style, { left: `${x}px`, top: `${y}px`, width: `${width}px`, height: `${targetHeight}px`, borderRadius: `${Math.min(radius, width / 2, targetHeight / 2)}px` });
      };
      const travel = Math.abs(dest - scroll);
      if (animate && !reduce.matches && travel > 1 && travel <= 380) {
        const duration = Math.min(195, 130 + travel * .22);
        const began = performance.now();
        paint(scroll);
        const tick = (now: number) => {
          if (closing.current) return;
          const fraction = clamp((now - began) / duration, 0, 1);
          paint(scroll + (dest - scroll) * (1 - (1 - fraction) ** 3));
          if (fraction < 1) raf = requestAnimationFrame(tick);
          else raf = 0;
        };
        raf = requestAnimationFrame(tick);
      } else paint(dest);
    };
    measure(changed && !first);
    if (changed) {
      title.current?.focus({ preventScroll: true });
      if (!first && !reduce.matches) animation = copy.current?.animate([{ opacity: .74 }, { opacity: 1 }], { duration: 155, easing: EASE });
    }
    const refresh = () => { if (!raf) measure(false); };
    const changeMotion = () => { if (reduce.matches) { animation?.cancel(); measure(false); } };
    const resize = new ResizeObserver(refresh);
    for (const item of [app, pane, card, target]) if (item) resize.observe(item);
    viewport?.addEventListener('resize', refresh);
    reduce.addEventListener('change', changeMotion);
    return () => { cancelAnimationFrame(raf); animation?.cancel(); resize.disconnect(); viewport?.removeEventListener('resize', refresh); reduce.removeEventListener('change', changeMotion); };
  }, [index, key]);

  function dismiss() {
    if (closing.current) return;
    const overlay = layer.current;
    closing.current = true;
    if (!overlay?.animate || matchMedia(REDUCED).matches) { onFinish(); return; }
    overlay.dataset.closing = 'true';
    const exit = overlay.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 145, easing: EASE, fill: 'forwards' });
    const finish = () => { cancelExit.current = undefined; onFinish(); };
    exit.addEventListener('finish', finish, { once: true });
    cancelExit.current = () => { exit.removeEventListener('finish', finish); exit.cancel(); };
  }

  const detail = limited && 'limited' in step ? step.limited : step.detail;
  return <div className="hs-tour" data-target={key} ref={layer} role="dialog" aria-modal="true" aria-labelledby="hs-tour-title" aria-describedby="hs-tour-detail"
    onPointerDown={e => { if (e.target === e.currentTarget) e.preventDefault(); }}
    onKeyDown={e => {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); dismiss(); return; }
      if (e.key !== 'Tab') return;
      const buttons = panel.current?.querySelectorAll<HTMLButtonElement>('button');
      if (!buttons?.length) return;
      const first = buttons[0], end = buttons[buttons.length - 1], active = document.activeElement;
      if (e.shiftKey && (active === first || active === title.current)) { e.preventDefault(); end.focus(); }
      else if (!e.shiftKey && active === end) { e.preventDefault(); first.focus(); }
    }}>
    <div className="hs-tour-shade" aria-hidden="true" />
    <div className="hs-tour-ring" aria-hidden="true" ref={ring} />
    <section className="hs-tour-card" ref={panel}>
      <div className="hs-tour-meta"><span>Quick tour</span><span>{index + 1} of {order.length}</span></div>
      <div className="hs-tour-progress" aria-hidden="true">{order.map((item, i) => <i key={item} data-seen={i <= index} data-current={i === index} />)}</div>
      <div className="hs-tour-copy" key={key} ref={copy}>
        <h2 id="hs-tour-title" ref={title} tabIndex={-1}>{text(step.title)}</h2>
        <p id="hs-tour-detail">{text(detail)}</p>
      </div>
      <div className="hs-tour-controls">
        <button type="button" className="hs-tour-back hs-tour-skip" onClick={dismiss}>Skip tour</button>
        {index > 0 && <button type="button" className="hs-tour-back" onClick={() => { if (!closing.current) setIndex(i => Math.max(0, i - 1)); }}>Back</button>}
        <button type="button" className="hs-tour-next" onClick={() => { if (!closing.current) last ? dismiss() : setIndex(i => Math.min(order.length - 1, i + 1)); }}>{last ? 'Finish tour' : <>Next <span aria-hidden="true">→</span></>}</button>
      </div>
    </section>
  </div>;
}
