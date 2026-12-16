import React from 'react';
import './welcome-motion.css';

type Moment = 'welcome' | 'arrival';
export function WelcomeMoment({ moment, mark }: {moment: Moment; mark: React.ReactNode}) {
  return <main className="hs-body hs-welcome" data-welcome={moment} aria-labelledby="hs-welcome-title">
    <div className="hs-welcome-panel">
      {mark}
      <div className="hs-eyebrow">{moment === 'welcome' ? 'First aid training' : 'Your training'}</div>
      <h1 id="hs-welcome-title">{moment === 'welcome' ? 'Welcome to Hesper' : 'Ready to practise'}</h1>
      <p>{moment === 'welcome' ? 'Calm, practical first aid.' : 'Take a quick look around before your first lesson.'}</p>
    </div>
  </main>;
}

export function useWelcomeFlow(setupDone: boolean, enter: () => void) {
  const [moment, setMoment] = React.useState<Moment | null>(() => setupDone ? null : 'welcome');
  const finish = React.useRef(enter);
  React.useLayoutEffect(() => { finish.current = enter; });
  React.useEffect(() => {
    if (!moment) return;
    const dwell = moment === 'welcome' ? 1250 : 1000;
    let timer: ReturnType<typeof setTimeout> | undefined;
    function plan() {
      clearTimeout(timer);
      if (document.visibilityState === 'visible') timer = setTimeout(() => {
        if (moment === 'arrival') finish.current();
        setMoment(null);
      }, dwell);
    }
    plan();
    document.addEventListener('visibilitychange', plan);
    return () => { clearTimeout(timer); document.removeEventListener('visibilitychange', plan); };
  }, [moment]);
  const arrive = () => setMoment(value => value ?? 'arrival');
  const reset = () => setMoment('welcome');
  return {moment, arrive, reset};
}

// Keep the live scroll container mounted unless the route itself replaces it.
// Animate only on page identity changes, not on answers, live search, or rerenders.
export function usePageEntrance(page: string, tourOpen: boolean) {
  const shell = React.useRef<HTMLDivElement>(null);
  const last = React.useRef(page);
  React.useLayoutEffect(() => {
    if (page === last.current) return;
    last.current = page;
    const pane = shell.current?.querySelector<HTMLElement>('.hs-body');
    if (!pane || tourOpen || matchMedia('(prefers-reduced-motion: reduce)').matches || !pane.animate) return;
    // On paged sessions the card already has purpose-built entrance motion.
    if (pane.classList.contains('hs-paged') || pane.classList.contains('hs-setup-screen')) return;
    const motion = pane.animate([
      {opacity: .65, transform: 'translateY(6px)'},
      {opacity: 1, transform: 'none'},
    ], {duration: 235, easing: 'cubic-bezier(.2,.74,.3,1)', id: 'hesper-route'});
    return () => motion.cancel();
  }, [page, tourOpen]);
  return shell;
}
