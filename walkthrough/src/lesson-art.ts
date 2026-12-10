import type {Card} from './cards';
import cprPosture from './art/adult-cpr-posture.jpg';
import call from './art/call-help.svg';
import aed from './art/aed-power.svg';
import cough from './art/c06-sc.jpg';
import chestPain from './art/c12-tap.jpg';
import speech from './art/c13-sc.jpg';
import asthma from './art/c15-tap.jpg';
import lowSugar from './art/c18-sc.jpg';
import poison from './art/c22-tap.jpg';
import afterWater from './art/c23-sc.jpg';
type Art={src:string;alt:string};
// Exact current action, not old step position; revised steps fall back to text unless mapped again.
const patterns:ReadonlyArray<[number,string,Art]>=[
 [1,'If they do not respond, call 999 immediately. Put the phone on speaker. If someone else is with you, ask them to call.',{src:call,alt:'A phone with the speaker on.'}],
 [2,'Keep your arms straight with your shoulders directly over your hands.',{src:cprPosture,alt:'A rescuer leans over with straight arms and shoulders above their hands.'}],
 [3,'Use an AED as soon as one is available. Turn it on and follow its prompts.',{src:aed,alt:'An AED with the power button highlighted.'}],
 [6,'If they can cough effectively, encourage coughing. Stay with them and watch for the cough becoming ineffective.',{src:cough,alt:'An adult stays beside a child who is able to cough.'}],
 [12,'Call 999 immediately. Help them rest in a comfortable supported sitting position.',{src:chestPain,alt:'A helper makes a call while staying near the person with chest pain.'}],
 [13,'If known, tell the call handler when symptoms started. Stay with them and follow the call handler.',{src:speech,alt:'A helper notes the time and calls for help.'}],
 [15,'Help them sit upright and stay calm.',{src:asthma,alt:'A person with breathing difficulty sits upright with a helper.'}],
 [18,'If they cannot swallow safely or are unresponsive, give nothing by mouth. If you are a bystander without glucagon or you do not know how to use it, call 999. Follow the call handler and check whether they are breathing normally.',{src:lowSugar,alt:'A person at a bus stop calls for help. An icon shows not to give food or drink.'}],
 [22,'Keep any container or information about the substance if safe, but do not delay the call. Do not make them vomit or give them food or drink.',{src:poison,alt:'A helper calls while keeping the chemical container nearby.'}],
 [23,'If they are breathing normally, keep them warm and watch for any change. Seek medical advice after drowning, even if they seem well.',{src:afterWater,alt:'A person out of the water is wrapped in a blanket and receives medical help.'}],
];
export function lessonArt(card:Card,i:number){return patterns.find(([n,text])=>n===card.n&&card.steps[i]===text)?.[2];}
