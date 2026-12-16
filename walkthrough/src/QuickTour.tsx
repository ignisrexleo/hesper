import React from 'react';
import {QuickTour as SharedQuickTour} from '../../shared/QuickTour';
import {useEnglish} from './EnglishLanguage';
import {englishSpelling} from './us-language';

export function QuickTour({ onFinish, freeCourse }: { onFinish: () => void; freeCourse: boolean }) {
  const style = useEnglish();
  return <SharedQuickTour onFinish={onFinish} limited={freeCourse} addBeforeLibrary text={s => englishSpelling(s, style)} />;
}
