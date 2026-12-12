import {useLayoutEffect,useRef} from 'react';

type Shape={left:number;width:number};
const transform=({left,width}:Shape, base:number)=>`translateX(${left}px) scaleX(${width/base})`;

const lerp=(a:number,b:number,t:number)=>a+(b-a)*t;
const cubic=(t:number,p1:number,p2:number)=>3*(1-t)**2*t*p1+3*(1-t)*t*t*p2+t**3;
// The original .48s cubic-bezier(.34,.02,.32,1.23). Sample in time, not curve position.
const legacySpring=(time:number)=>{
  let low=0,high=1;
  for(let i=0;i<16;i++){
    const mid=(low+high)/2;
    if(cubic(mid,.34,.32)<time)low=mid;else high=mid;
  }
  return cubic((low+high)/2,.02,1.23);
};

export function useBoundedSelectionPill(index:number, visible=true, topLevel=false){
  const trackRef=useRef<HTMLElement>(null);
  const pill=useRef<HTMLSpanElement>(null);
  const animation=useRef<Animation|null>(null);
  const landed=useRef<Shape|null>(null);
  useLayoutEffect(()=>{
    const track=trackRef.current, mark=pill.current;
    if(!track||!mark){landed.current=null;return;}
    const buttons=Array.from(track.querySelectorAll('button'));
    const preference=matchMedia('(prefers-reduced-motion: reduce)');
    const place=(animate:boolean)=>{
      const box=track.getBoundingClientRect();
      const inner=box.left+track.clientLeft;
      const button=buttons[index].getBoundingClientRect();
      const min=topLevel?1:Math.max(1,buttons[0].getBoundingClientRect().left-inner);
      const max=topLevel?track.clientWidth-1:Math.min(track.clientWidth-1,buttons.at(-1)!.getBoundingClientRect().right-inner);
      const end={left:button.left-inner,width:button.width};
      const rendered=mark.getBoundingClientRect();
      const start={left:Math.max(min,rendered.left-inner),width:Math.min(rendered.width,max-Math.max(min,rendered.left-inner))};
      const previous=landed.current;
      animation.current?.cancel();
      landed.current=end;
      mark.style.width=`${end.width}px`;
      mark.style.transform=transform(end,end.width);
      if(!animate||!previous||preference.matches||!mark.animate||start.width<1||Math.abs(start.left-end.left)<.5)return;
      if(topLevel){
        // Keep the original overshoot and return at interior tabs. At the two
        // ends, soften only the outward edge into the existing padding; the
        // inside edge still springs back, without any clip or hold frame.
        const endpoint=index===0||index===buttons.length-1;
        const startCentre=start.left+start.width/2;
        const endCentre=end.left+end.width/2;
        const frames=Array.from({length:61},(_,i)=>{
          if(i===0||i===60)return {transform:transform(i===0?start:end,end.width)};
          const p=legacySpring(i/60), travel=Math.min(1,p);
          const width=lerp(start.width,end.width,travel);
          const centre=lerp(startCentre,endCentre,travel);
          const excursion=Math.sign(endCentre-startCentre)*26*Math.tanh(2.4*Math.abs(endCentre-startCentre)*Math.max(0,p-1)/26);
          let left=centre-width/2+excursion,right=centre+width/2+excursion;
          if(endpoint&&p>1){
            if(index===0){const room=Math.max(.1,end.left-1);left=end.left+room*Math.tanh(excursion/room);}
            else {const edge=end.left+end.width,room=Math.max(.1,track.clientWidth-1-edge);right=edge+room*Math.tanh(excursion/room);}
          }
          left=Math.max(1,left);right=Math.min(track.clientWidth-1,right);
          return {transform:transform({left,width:right-left},end.width)};
        });
        // Keep the end frame through WebKit's animation handoff. Otherwise
        // a pre-finish frame can briefly paint the original position.
        animation.current=mark.animate(frames,{duration:480,fill:'both'});
        return;
      }
      // A small, continuous flex as the pill travels. Its centre never overshoots,
      // there is no wall impact, and the moving edges remain inside the track.
      const distance=Math.abs(end.left-start.left);
      const flex=Math.min(8,distance*.17);
      const frames=Array.from({length:25},(_,i)=>{
        const t=i/24;
        const progress=1-Math.pow(1-t,2.2);
        const width=start.width+(end.width-start.width)*progress;
        const left=start.left+(end.left-start.left)*progress;
        const breathing=Math.min(flex*Math.sin(Math.PI*t)**2,Math.max(0,2*(left-min)),Math.max(0,2*(max-left-width)));
        return {transform:transform({left:left-breathing/2,width:width+breathing},end.width)};
      });
      animation.current=mark.animate(frames,{duration:235});
    };
    place(true);
    const changed=()=>place(false);
    let lastWidth=track.getBoundingClientRect().width;
    const ro=new ResizeObserver(()=>{
      const width=track.getBoundingClientRect().width;
      if(Math.abs(width-lastWidth)>.5){lastWidth=width;changed();}
    });
    ro.observe(track);
    preference.addEventListener('change',changed);
    return ()=>{ro.disconnect();preference.removeEventListener('change',changed);};
  },[index,visible,topLevel]);
  return {track:trackRef,pill};
}
