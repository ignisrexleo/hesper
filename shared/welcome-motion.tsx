import React from 'react';
import './welcome-motion.css';

type Moment = 'welcome' | 'arrival';
type Outgoing = { moment: Moment; top: number; height: number; scrollTop: number };
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
function MomentContent({moment,mark,titleId}:{moment:Moment;mark:React.ReactNode;titleId?:string}) {
  return <div className="hs-welcome-panel">
    {mark}
    <div className="hs-eyebrow">{moment === 'welcome' ? 'First aid training' : 'Your training'}</div>
    <h1 id={titleId}>{moment === 'welcome' ? 'Welcome to Hesper' : "You're ready!"}</h1>
    <p>{moment === 'welcome' ? 'Calm, practical first aid.' : 'Take a quick look around before your first lesson.'}</p>
  </div>;
}
export function WelcomeMoment({moment,mark,active}:{moment:Moment;mark:React.ReactNode;active?:React.Ref<HTMLDivElement>}) {
  return <div ref={active} role="main" className="hs-body hs-welcome" data-welcome={moment} aria-labelledby="hs-welcome-title">
    <MomentContent moment={moment} mark={mark} titleId="hs-welcome-title" />
  </div>;
}

// The outgoing layer is only paint. The next interactive screen is already mounted.
export function WelcomeExit({outgoing,mark,complete}:{outgoing:Outgoing;mark:React.ReactNode;complete:()=>void}) {
  const panel=React.useRef<HTMLDivElement>(null);
  React.useLayoutEffect(() => { if(panel.current)panel.current.scrollTop=outgoing.scrollTop; },[outgoing]);
  return <div className="hs-welcome-exit" inert aria-hidden="true" data-welcome-exit={outgoing.moment} onAnimationEnd={event=>{if(event.target===event.currentTarget)complete();}}>
    <div ref={panel} className="hs-welcome" style={{top:outgoing.top,height:outgoing.height}}>
      <MomentContent moment={outgoing.moment} mark={mark}/>
    </div>
  </div>;
}

export function useWelcomeFlow(setupDone: boolean, enter: () => void) {
  const [moment, setMoment] = React.useState<Moment | null>(() => setupDone ? null : 'welcome');
  const active = React.useRef<HTMLDivElement>(null);
  const [outgoing,setOutgoing]=React.useState<Outgoing|null>(null);
  const finish = React.useRef(enter);
  React.useLayoutEffect(() => { finish.current = enter; });
  React.useEffect(() => {
    if (!moment) return;
    const dwell = moment === 'welcome' ? 1250 : 1000;
    let timer: ReturnType<typeof setTimeout> | undefined;
    function plan() {
      clearTimeout(timer);
      if (document.visibilityState === 'visible') timer = setTimeout(() => {
        const live=active.current;
        const root=live?.closest('.hs-app');
        if(live&&root&&!reduced()){
          const box=live.getBoundingClientRect();
          setOutgoing({moment,top:box.top-root.getBoundingClientRect().top,height:box.height,scrollTop:live.scrollTop});
        }
        if (moment === 'arrival') finish.current();
        setMoment(null);
      }, dwell);
    }
    plan();
    document.addEventListener('visibilitychange', plan);
    return () => { clearTimeout(timer); document.removeEventListener('visibilitychange', plan); };
  }, [moment]);
  React.useEffect(()=>{
    if(!outgoing)return;
    const complete=()=>setOutgoing(old=>old===outgoing?null:old);
    const media=matchMedia('(prefers-reduced-motion: reduce)');
    const preference=()=>{if(media.matches)complete();};
    const fallback=setTimeout(complete,420);
    media.addEventListener('change',preference);
    return ()=>{clearTimeout(fallback);media.removeEventListener('change',preference);};
  },[outgoing]);
  const arrive = () => {setMoment(value => value ?? 'arrival');};
  const reset = () => {setOutgoing(null);setMoment('welcome');};
  const finishExit=()=>setOutgoing(old=>old===outgoing?null:old);
  return {moment, active, outgoing, finishExit, arrive, reset};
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
