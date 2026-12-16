import {flushSync} from 'react-dom';

const easing='cubic-bezier(.18,.76,.25,1)';
let active:Animation|null=null;

// Animate the real destination, never a snapshot or a second copy of the page.
// Commit before starting motion so a fast tap updates selection and content together.
export function moveScreen(update:()=>void, kind:'screen'|'tour'='screen') {
  const selector=kind==='screen'?'.hs-app .hs-body':'.hs-app .hs-tour-card';
  const previous=active;
  const carried=previous?.effect instanceof KeyframeEffect && previous.effect.target instanceof HTMLElement
    ? Math.max(0, new DOMMatrixReadOnly(getComputedStyle(previous.effect.target).transform).m42) : 0;
  previous?.cancel();
  active=null;
  flushSync(update);
  if(matchMedia('(prefers-reduced-motion: reduce)').matches || document.visibilityState!=='visible')return;
  const target=document.querySelector<HTMLElement>(selector);
  if(!target?.animate || (kind==='screen' && (target.closest('[inert]') || target.getAnimations().some(a=>a.id==='hesper-route'))))return;
  const offset=kind==='tour'?8:Math.max(6,Math.min(10,carried+3));
  const next=target.animate([
    {transform:`translateY(${offset}px)`},
    {transform:'translateY(0)'},
  ], {duration:kind==='tour'?230:285,easing});
  active=next;
  void next.finished.catch(()=>{}).finally(()=>{if(active===next)active=null;});
}
