import React from 'react';
import {useEnglish} from './EnglishLanguage';
import {englishText} from './us-language';

export type LessonArtwork = {src:string; high?:string; dark?:string; alt:string};
export function ArtworkImage({art,priority,feedback=false}:{art:LessonArtwork;feedback?:boolean;priority:'visible'|'lazy'}) {
 const style=useEnglish();
 return <img className={feedback ? "hs-lesson-art" : "hs-art hs-lesson-art"} src={art.src}
  srcSet={art.high ? `${art.src} 1x, ${art.high} 2x` : undefined}
  alt={englishText(art.alt,style)} decoding="async"
  loading={priority==='visible'?'eager':'lazy'} fetchPriority={priority==='visible'?'high':'auto'}/>;
}
