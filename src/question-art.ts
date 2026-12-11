import type { Q } from './cards';
import { matchFeedbackArt, type FeedbackMatch } from './question-art-registry';
import standClear from './art/aed-stand-clear.jpg';
import seizureMouth from './art/seizure-nothing-mouth.jpg';
import recoveryPose from './art/recovery-final-pose.jpg';
import tourniquetPlace from './art/tourniquet-placement.jpg';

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
  {
    stem: 'An adult becomes unresponsive without a fall or injury. They are breathing normally. What next?',
    correct: 'Call 999, put them on their side and keep checking breathing',
    feedback: 'With normal breathing and no suspected trauma, use the recovery position and keep checking.',
    art: {src: recoveryPose, alt: 'An adult lies on their side in the recovery position: head tilted back with the cheek resting on the back of the hand, the other arm out in front, and the upper knee bent to brace them.'},
  },
  {
    stem: 'Where do you put a tourniquet?',
    correct: '5 to 7 cm above the wound, not over a joint',
    feedback: 'Place it above the injury and never over a joint.',
    art: {src: tourniquetPlace, alt: 'A leg with a bleeding wound on the shin and a windlass tourniquet wrapped above the wound, clear of the knee joint.'},
  },
];
export const feedbackArt = (q: Q) => matchFeedbackArt(matches, q);
