import shockCall from './art/shock-emergency-call.jpg';
import directPressure from './art/wound-direct-pressure.jpg';
import standClear from './art/aed-stand-clear.jpg';
import type {Card} from './cards';
import call from './art/call-help.svg';
import aed from './art/aed-power.svg';
import cough from './art/c06-sc.jpg';
import speech from './art/c13-sc.jpg';
import lowSugar from './art/no-food-drink.jpg';
type Art={src:string;alt:string};
// Exact current action, not old step position; revised steps fall back to text unless mapped again.
const patterns:ReadonlyArray<[number,string,Art]>=[
 [1,'If they do not respond, call 999 immediately. Put the phone on speaker. If someone else is with you, ask them to call.',{src:call,alt:'A phone with the speaker on.'}],
 [3,'Use an AED as soon as one is available. Turn it on and follow its prompts.',{src:aed,alt:'An AED with the power button highlighted.'}],
 [6,'If they can cough effectively, encourage coughing. Stay with them and watch for the cough becoming ineffective.',{src:cough,alt:'An adult stays beside a child who is able to cough.'}],
 [13,'If known, tell the call handler when symptoms started. Stay with them and follow the call handler.',{src:speech,alt:'A helper notes the time and calls for help.'}],
 [18,'If they cannot swallow safely or are unresponsive, give nothing by mouth. If you are a bystander without glucagon or you do not know how to use it, call 999. Follow the call handler and check whether they are breathing normally.',{src:lowSugar,alt:'A symbol for no food or drink by mouth.'}],
 [3,'Make sure nobody touches the person while the AED analyses the rhythm or delivers a shock. Some AEDs deliver a shock automatically; others tell you to press a button.',{src:standClear,alt:'A crossed-out symbol shows hands staying off the person.'}],
 [8,'Apply firm, direct pressure to the bleeding site. Use a dressing if you have one or clean material if you do not.',{src:directPressure,alt:'A helper presses a folded dressing directly onto a bleeding thigh wound.'}],
 [11,'Call 999 and describe what happened. If a helper is present, have them call while you treat an obvious cause, such as severe bleeding.',{src:shockCall,alt:'A helper calls for an ambulance.'}],
 [4,'If they do not respond, call 999 immediately on speaker and follow the call handler.',{src:call,alt:'A phone with the speaker on.'}],
 [5,'If there is no response, call 999 immediately on speaker and follow the call handler.',{src:call,alt:'A phone with the speaker on.'}],
 [10,'If they do not respond, call 999 on speaker and check breathing. Follow the call handler.',{src:call,alt:'A phone with the speaker on.'}],
];
export function lessonArt(card:Card,i:number){return patterns.find(([n,text])=>n===card.n&&card.steps[i]===text)?.[2];}
