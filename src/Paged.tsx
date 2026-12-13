import React, { useRef } from 'react';

/**
 * Cross-fades training panels. The outgoing panel stays mounted for one render,
 * fading out over the incoming one, so step/decision changes never jump-cut.
 * Reduced motion is handled in CSS (animations disabled there).
 */
export function Paged({ k, className, children, ...rest }: { k: string | number; className?: string; children: React.ReactNode } & Record<string, unknown>) {
  const last = useRef<{ k: string | number; node: React.ReactElement } | null>(null);
  const prev = last.current;
  const swapping = prev !== null && prev.k !== k;
  const cls = 'hs-body hs-paged' + (className ? ' ' + className : '') + (swapping ? ' hs-swap-in' : '');
  const node = <div className={cls} key={k} {...rest}>{children}</div>;
  last.current = { k, node };
  if (!swapping) return node;
  const oldNode = React.cloneElement(prev!.node, {
    key: 'old-' + String(prev!.k),
    className: (prev!.node.props.className || '') + ' hs-swap-out',
    ref: undefined,
    tabIndex: undefined,
  });
  return <div className="hs-swap">{oldNode}{node}</div>;
}
