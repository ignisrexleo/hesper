import type { Q } from './cards';
import { matchFeedbackArt, type FeedbackMatch } from './question-art-registry';
import standClear from './art/aed-stand-clear.jpg';
import seizureMouth from './art/seizure-nothing-mouth.jpg';

const matches: readonly FeedbackMatch[] = [
  {
    stem: 'The AED is about to analyse the heart rhythm. What should you check?',
    correct: 'Nobody is touching the person',
    feedback: 'Everyone stands clear during analysis and during a shock.',
    art: {src: standClear, alt: 'A prohibition symbol shows that nobody should touch the person.'},
  },
  {
    stem: 'Someone is having a seizure. What should you avoid?',
    correct: 'Putting anything in their mouth',
    feedback: 'Do not put anything in their mouth or try to restrain them.',
    art: {src: seizureMouth, alt: 'A prohibition symbol shows that nothing should be put in the person’s mouth.'},
  },
];
export const feedbackArt = (q: Q) => matchFeedbackArt(matches, q);
