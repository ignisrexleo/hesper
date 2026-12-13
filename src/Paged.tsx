import React, { useLayoutEffect, useRef, useState, type ComponentPropsWithRef } from 'react';

type Props = ComponentPropsWithRef<'div'> & { k: string | number };
type Panel = Pick<Props, 'k' | 'className' | 'children'>;

/** Keep the current panel mounted while a short, inert visual overlay fades out. */
export function Paged({ k, className, children, onScroll, ...rest }: Props) {
  const committed = useRef<Panel | null>(null);
  const scroll = useRef(0);
  const overlay = useRef<HTMLDivElement>(null);
  const [outgoing, setOutgoing] = useState<(Panel & { top: number }) | null>(null);

  useLayoutEffect(() => {
    const previous = committed.current;
    committed.current = { k, className, children };
    if (!previous || previous.k === k) return;
    const top = scroll.current;
    scroll.current = 0;
    setOutgoing(window.matchMedia('(prefers-reduced-motion: reduce)').matches ? null : { ...previous, top });
  });

  useLayoutEffect(() => {
    if (!outgoing) return;
    if (overlay.current) overlay.current.scrollTop = outgoing.top;
    const clear = () => setOutgoing(current => current === outgoing ? null : current);
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handlePreference = (event: MediaQueryListEvent) => { if (event.matches) clear(); };
    preference.addEventListener('change', handlePreference);
    const timeout = window.setTimeout(clear, 240);
    return () => {
      preference.removeEventListener('change', handlePreference);
      window.clearTimeout(timeout);
    };
  }, [outgoing]);

  const panelClass = 'hs-body hs-paged';
  return <div className="hs-swap">
    <div key={k} {...rest} className={`${panelClass}${className ? ' ' + className : ''}`} onScroll={event => {
      scroll.current = event.currentTarget.scrollTop;
      onScroll?.(event);
    }}>{children}</div>
    {outgoing && <div key={`out-${outgoing.k}`} ref={overlay} inert aria-hidden="true"
      className={`${panelClass} hs-swap-out${outgoing.className ? ' ' + outgoing.className : ''}`}
      onAnimationEnd={event => {
        if (event.target === event.currentTarget && event.animationName === 'hs-swap-out') {
          setOutgoing(current => current === outgoing ? null : current);
        }
      }}>{outgoing.children}</div>}
  </div>;
}
