export type Q={q:string;o:string[];a:number;why:string};
export type Card={n:number;title:string;topic:string;who:string;steps:string[];tap:Q;sc:Q;x?:Q};
export type Mod={id:string;title:string;blurb:string;group:string;parts:number[]};
export const CARDS:Card[]=[
 {
  "n": 1,
  "title": "Check, shout, call",
  "topic": "CPR",
  "who": "Adult or child over 1",
  "steps": [
   "Check it is safe for you and for them.",
   "Tap their shoulders firmly and ask loudly, \"Are you OK?\"",
   "No reaction: shout for help. Put one hand on their forehead and lift the chin to open the airway.",
   "Look, listen and feel for normal breathing, for 10 seconds at most. Slow, noisy gasps are not normal breathing.",
   "Not breathing normally: call your local emergency number, put the phone on speaker, send someone for an AED and start CPR."
  ],
  "tap": {
   "q": "They do not react to your tap and shout. What next?  ",
   "o": [
    "Open the airway and check breathing  ",
    "Start chest compressions straight away  ",
    "Give them a sip of water  "
   ],
   "a": 0,
   "why": "Open the airway (forehead, chin) and look, listen and feel for up to 10 seconds. That decides whether you start CPR."
  },
  "sc": {
   "q": "A man collapses in a shop queue. Eyes closed, no answer. His chest barely moves and he makes a slow gasp every few seconds.  ",
   "o": [
    "Treat it as not breathing normally: call, then start CPR  ",
    "Roll him into the recovery position  ",
    "Wait to see if the gasping settles  "
   ],
   "a": 0,
   "why": "Occasional gasps are not normal breathing. Call the emergency number and start CPR."
  }
 },
 {
  "n": 2,
  "title": "Adult CPR: Push hard, push fast",
  "topic": "CPR",
  "who": "Adult",
  "steps": [
   "Kneel beside them. Put the heel of one hand on the centre of the chest (lower half of the breastbone). Put the other hand on top and interlock your fingers.",
   "Keep your arms straight and your shoulders directly over your hands.",
   "Push down 5 to 6 cm, 100 to 120 times a minute. Let the chest come fully back up each time.",
   "After 30 pushes, give 2 rescue breaths: tilt the head, lift the chin, pinch the nose, blow for about 1 second each and watch the chest rise.",
   "Not able or willing to give breaths? Keep pushing without stopping. Carry on until the ambulance team takes over, an AED tells you otherwise or they breathe normally."
  ],
  "tap": {
   "q": "How deep, and how fast?  ",
   "o": [
    "5 to 6 cm, 100 to 120 a minute  ",
    "2 cm, about 60 a minute  ",
    "10 cm, as fast as possible  "
   ],
   "a": 0,
   "why": "5 to 6 cm and 100 to 120 a minute, with full recoil between pushes."
  },
  "sc": {
   "q": "You are doing CPR on your grandmother. After two minutes your arms are tiring and a neighbour walks in.  ",
   "o": [
    "Ask the neighbour to take over pushes, swapping with as little pause as possible  ",
    "Stop until the ambulance arrives  ",
    "Slow down so you can last longer  "
   ],
   "a": 0,
   "why": "Tired pushing gets shallow. Swap with someone else quickly and keep the rate and depth."
  }
 },
 {
  "n": 3,
  "title": "Use an AED: Switch on and listen",
  "topic": "CPR",
  "who": "Adult, and child if no better option",
  "steps": [
   "Send someone to fetch the AED as soon as you call. Switch it on when it arrives.",
   "Keep pushing on the chest while the pads go on. Bare the chest and dry it if it is wet.",
   "Stick one pad below the right collarbone and one on the left side, below the armpit.",
   "Follow the spoken instructions. When it says it is analysing, nobody touches the person.",
   "If a shock is advised, check that everyone is clear, then press the button. Start CPR again straight away and leave the pads on."
  ],
  "tap": {
   "q": "The AED says \"shock advised\". What must you check before you press?  ",
   "o": [
    "Nobody is touching the person  ",
    "The person is lying on a soft surface  ",
    "The ambulance is outside  "
   ],
   "a": 0,
   "why": "Everyone stands clear so the shock goes through the person only."
  },
  "sc": {
   "q": "The AED arrives at a swimming pool. The person's chest is soaking wet.  ",
   "o": [
    "Dry the chest quickly, then apply the pads  ",
    "Skip the pads and keep doing CPR  ",
    "Wait for the ambulance to bring a dry one  "
   ],
   "a": 0,
   "why": "Water stops the pads sticking. Dry the chest fast, then apply the pads."
  }
 },
 {
  "n": 4,
  "title": "Child CPR: Breaths come first",
  "topic": "CPR",
  "who": "Child, 1 year to puberty",
  "steps": [
   "Check as in card",
   "Open the airway with a smaller head tilt than for an adult.",
   "Not breathing normally: call the emergency number on speaker, or shout for someone to call.",
   "Give 5 rescue breaths first, one breath at a time, watching the chest rise.",
   "Then 30 pushes on the lower half of the breastbone, with one or two hands, at least one third of the chest depth (about 5 cm), 100 to 120 a minute.",
   "Then 2 breaths, and keep going in 30 and",
   "Use an AED when it arrives and follow its voice."
  ],
  "tap": {
   "q": "Before the first chest compression on a child who is not breathing, what do you give?  ",
   "o": [
    "5 rescue breaths  ",
    "30 compressions only  ",
    "1 breath and a pulse check  "
   ],
   "a": 0,
   "why": "Children usually collapse from lack of oxygen, so 5 breaths come first, then 30 pushes and 2 breaths."
  },
  "sc": {
   "q": "A dad lifts a toddler out of the bath. She is limp and not breathing.  ",
   "o": [
    "Call on speaker, give 5 breaths, then 30 pushes and 2 breaths  ",
    "Hold her upside down to drain the water  ",
    "Push on the chest only, no breaths  "
   ],
   "a": 0,
   "why": "Breaths matter most for children. Start with 5, then 30:2."
  },
  "x": {
   "q": "The child you have been giving CPR to wakes up and starts breathing normally. What do you do?",
   "o": [
    "Place them in the recovery position and keep watching until help arrives",
    "Carry on with chest compressions to be safe",
    "Sit them upright and give them water"
   ],
   "a": 0,
   "why": "Breathing normally means stop CPR. Recovery position, keep watching, keep the call going."
  }
 },
 {
  "n": 5,
  "title": "Baby CPR: Two fingers, gentle puffs",
  "topic": "CPR",
  "who": "Baby under 1 year",
  "steps": [
   "Tap the foot and talk to them. No reaction: shout for help.",
   "Lay the baby on a firm surface. Keep the head in a neutral position, with a very slight tilt and your fingers under the chin bone, not the soft throat.",
   "Look, listen and feel for normal breathing. Not breathing normally: call the emergency number on speaker.",
   "Give 5 small rescue breaths, covering the baby's mouth and nose with your mouth.",
   "Push with two fingers on the lower half of the breastbone (or both thumbs with your hands around the chest), at least one third of the chest depth (about 4 cm), 100 to 120 a minute. Then 30 pushes, 2 breaths."
  ],
  "tap": {
   "q": "What do you press with on a baby's chest?  ",
   "o": [
    "Two fingers, or two thumbs with hands around the chest  ",
    "The heel of one hand  ",
    "A fist  "
   ],
   "a": 0,
   "why": "A baby's chest is small. Use two fingers, or two thumbs with your hands wrapped round the chest."
  },
  "sc": {
   "q": "You find your 3-month-old limp in the cot, not breathing. You are alone with your phone.  ",
   "o": [
    "Phone on speaker, 5 gentle breaths, then 30 pushes and 2 breaths  ",
    "Shake her to wake her  ",
    "Drive to hospital first  "
   ],
   "a": 0,
   "why": "Get the call going on speaker and start straight away. Do not move her or shake her."
  }
 },
 {
  "n": 6,
  "title": "Choking: Back blows, then thrusts",
  "topic": "Choking",
  "who": "Adult or child over 1",
  "steps": [
   "Ask, \"Are you choking?\" If they can cough, tell them to keep coughing and stay with them.",
   "Cannot cough, speak or breathe: lean them forward and give up to 5 sharp back blows between the shoulder blades with the heel of your hand.",
   "Still stuck: give up to 5 abdominal thrusts. Make a fist just above the navel, cover it with your other hand and pull sharply inward and upward.",
   "Keep alternating 5 back blows and 5 thrusts. Call the emergency number if it does not clear.",
   "If they become unresponsive, start CPR."
  ],
  "tap": {
   "q": "Five back blows did not clear it. What next?  ",
   "o": [
    "Up to 5 abdominal thrusts  ",
    "Give them water  ",
    "Hit harder, 20 more times  "
   ],
   "a": 0,
   "why": "Alternate up to 5 back blows with up to 5 abdominal thrusts."
  },
  "sc": {
   "q": "Your 6-year-old coughs loudly after a nut. She is red-faced and teary but can talk.  ",
   "o": [
    "Encourage her to keep coughing and stay close  ",
    "Give 5 abdominal thrusts now  ",
    "Give her water to wash it down  "
   ],
   "a": 0,
   "why": "A strong cough is working. Only step in with blows and thrusts when she cannot cough, speak or breathe."
  }
 },
 {
  "n": 7,
  "title": "Baby choking: Head low, no belly thrusts",
  "topic": "Choking",
  "who": "Baby under 1 year",
  "steps": [
   "A baby who cannot cry, cough or breathe is choking. Shout for help and have someone call the emergency number.",
   "Lay the baby face down along your forearm, head lower than the body, supporting the jaw (not the throat).",
   "Give up to 5 back blows between the shoulder blades.",
   "Not cleared: turn the baby face up, head still low, and give up to 5 chest thrusts with two fingers on the lower half of the breastbone. These are sharper and slower than CPR pushes.",
   "Repeat. If the baby becomes unresponsive, start baby CPR (card 5). No abdominal thrusts and no blind finger sweeps."
  ],
  "tap": {
   "q": "Which thrusts do you use on a choking baby?  ",
   "o": [
    "Chest thrusts with two fingers  ",
    "Abdominal thrusts  ",
    "None, just back blows  "
   ],
   "a": 0,
   "why": "Babies get chest thrusts after back blows, not abdominal thrusts."
  },
  "sc": {
   "q": "An 8-month-old chokes on a piece of apple. She is silent and her lips look blue.  ",
   "o": [
    "Face down along your arm, head low, 5 back blows  ",
    "Hold her upside down by the ankles  ",
    "Sweep her mouth with a finger  "
   ],
   "a": 0,
   "why": "Head low, back blows between the shoulder blades. Never sweep blind."
  }
 },
 {
  "n": 8,
  "title": "Severe bleeding: Press hard and keep pressing",
  "topic": "Severe bleeding",
  "who": "Anyone",
  "steps": [
   "Call the emergency number for heavy bleeding.",
   "Press firmly with your hands directly on the wound. Use gloves or a clean cloth if you have them.",
   "Put a dressing straight onto the wound and press on it. If the wound is deep, the dressing may need to be packed into it. Any clean material will do if there is no kit.",
   "If it soaks through, add more on top. Do not remove the first one.",
   "Once the bleeding is under control, bandage it firmly. Lay the person down and keep them warm."
  ],
  "tap": {
   "q": "Blood soaks through your pad. What do you do?  ",
   "o": [
    "Add another pad on top and keep pressing  ",
    "Take the pad off to look  ",
    "Rinse the wound with water  "
   ],
   "a": 0,
   "why": "Lifting it breaks the clot. Add more on top and keep pressing."
  },
  "sc": {
   "q": "A friend cuts his forearm on glass. Blood is spurting. There is no first-aid kit.  ",
   "o": [
    "Press hard with clean cloth or your hands and call for help  ",
    "Rinse it first  ",
    "Wait for someone to find a kit  "
   ],
   "a": 0,
   "why": "Stopping the bleeding comes first. Any clean material works."
  }
 },
 {
  "n": 9,
  "title": "Tourniquet: When pressure is not enough",
  "topic": "Severe bleeding",
  "who": "Arm or leg bleeding only",
  "steps": [
   "Use a tourniquet only for life-threatening bleeding from an arm or leg that hands and dressings are not controlling.",
   "Place it 5 to 7 cm above the wound, not over a joint.",
   "Tighten until the bleeding slows and stops. This can hurt, and that is expected.",
   "Write down the time you put it on.",
   "Do not loosen it. Only a healthcare professional should release it. A second one may be needed if bleeding carries on."
  ],
  "tap": {
   "q": "Where does a tourniquet go?  ",
   "o": [
    "5 to 7 cm above the wound, not over a joint  ",
    "Directly on the wound  ",
    "Over the nearest joint  "
   ],
   "a": 0,
   "why": "5 to 7 cm above the injury, never on a joint."
  },
  "sc": {
   "q": "A man's leg is crushed. Dressings and pressure are soaking through and he is getting pale.  ",
   "o": [
    "Apply a tourniquet above the wound and note the time  ",
    "Loosen it every few minutes once on  ",
    "Keep waiting and pressing  "
   ],
   "a": 0,
   "why": "Pressure is not working, so move to a tourniquet. Once on, leave it."
  },
  "x": {
   "q": "Bleeding has stopped after you applied a tourniquet. A bystander says to loosen it. What do you do?",
   "o": [
    "Leave it in place, note the time and tell the ambulance crew",
    "Loosen it every few minutes to let blood flow",
    "Take it off now the bleeding has stopped"
   ],
   "a": 0,
   "why": "Once applied, leave it on. Do not loosen it. Note the time it went on and hand over to the crew."
  }
 },
 {
  "n": 10,
  "title": "Recovery position: On their side",
  "topic": "Unresponsive but breathing",
  "who": "Adult or child",
  "steps": [
   "Use it only if they do not react, are breathing normally and do not need CPR. Gasping is not normal breathing.",
   "Kneel beside them. Straighten their legs. Place the arm nearest you out at a right angle.",
   "Bring the far arm across the chest and hold the back of that hand against their cheek nearest you.",
   "Bend the far knee up, then roll them toward you onto their side. Tilt the head back so the mouth angles down.",
   "Call the emergency number. Keep checking that they are breathing normally.",
   "If you suspect a spinal or other major injury, do not move them unless they are in danger."
  ],
  "tap": {
   "q": "The person is unresponsive and only gasping now and then. Recovery position?  ",
   "o": [
    "No, start CPR  ",
    "Yes, always  ",
    "Yes, then wait 10 minutes  "
   ],
   "a": 0,
   "why": "Gasping is not normal breathing. The recovery position is only for people breathing normally."
  },
  "sc": {
   "q": "A woman faints at a party, does not wake, but you can see her chest rising and falling normally.  ",
   "o": [
    "Recovery position, call, keep checking breathing  ",
    "Start CPR  ",
    "Sit her up and give her water  "
   ],
   "a": 0,
   "why": "She is breathing normally, so keep her airway open on her side and keep watching."
  }
 },
 {
  "n": 11,
  "title": "Shock: Lay them down, keep them warm",
  "topic": "Shock",
  "who": "Adult",
  "steps": [
   "Signs: pale, cold, clammy skin, fast weak pulse, fast breathing, feeling faint or confused.",
   "Call your local emergency number. Shock needs an ambulance.",
   "Treat any cause you can see, such as severe bleeding, first.",
   "Lay them down. Raise their legs if there is no injury to the legs, hips or spine.",
   "Cover them with a coat or blanket. Do not give food or drink. Keep checking breathing until help arrives."
  ],
  "tap": {
   "q": "Someone is pale, clammy and faint after a crash. What next?",
   "o": [
    "Walk them around to wake them up",
    "Call the emergency number and lay them down",
    "Give them a hot drink"
   ],
   "a": 1,
   "why": "Shock is life threatening. Get help coming first and lay them down."
  },
  "sc": {
   "q": "A man cuts his arm badly and turns grey and sweaty. He says he feels dizzy.",
   "o": [
    "Press on the wound, lay him down and call for help",
    "Sit him up and give him sweet tea",
    "Wait ten minutes and see how he is"
   ],
   "a": 0,
   "why": "Treat the bleeding, lay him down, keep him warm and call for an ambulance."
  }
 },
 {
  "n": 12,
  "title": "Heart attack: Rest, call, aspirin if advised",
  "topic": "Heart attack and stroke",
  "who": "Adult",
  "steps": [
   "Signs: pressure or pain in the chest that can spread to arm, jaw or back, sweating, feeling sick, breathlessness, grey skin.",
   "Call your local emergency number straight away.",
   "Help them sit in a comfortable position, such as leaning back with knees bent.",
   "If the ambulance service advises it and they are not allergic, they can chew one 300 mg aspirin.",
   "Stay with them. If they stop responding and are not breathing normally, start CPR."
  ],
  "tap": {
   "q": "A man has crushing chest pain and sweats. What first?",
   "o": [
    "Call the emergency number",
    "Ask him to walk it off",
    "Give him a large meal"
   ],
   "a": 0,
   "why": "Early help matters most. Call first."
  },
  "sc": {
   "q": "At work a colleague has chest pain spreading to her jaw. She says it is probably indigestion.",
   "o": [
    "Tell her to go back to work",
    "Drive her home",
    "Call for an ambulance and help her rest"
   ],
   "a": 2,
   "why": "Do not wait. These signs need emergency help even if they seem mild."
  }
 },
 {
  "n": 13,
  "title": "Stroke: Face, arms, speech, time",
  "topic": "Heart attack and stroke",
  "who": "Adult",
  "steps": [
   "Check Face: has one side of the face dropped? Can they smile?",
   "Check Arms: can they raise both arms and keep them up?",
   "Check Speech: is it slurred or confused?",
   "Time: if any one sign is present, call your local emergency number now.",
   "Note the time the signs started. Keep them comfortable and do not give food or drink."
  ],
  "tap": {
   "q": "Which sign means call for help straight away?",
   "o": [
    "A mild cough",
    "A sore knee",
    "One side of the face has dropped"
   ],
   "a": 2,
   "why": "Any one stroke sign needs a call now."
  },
  "sc": {
   "q": "Your grandfather suddenly speaks with slurred words, but his smile and arms look fine.",
   "o": [
    "Give him water and wait an hour",
    "Call the emergency number now and note the time",
    "Let him sleep it off"
   ],
   "a": 1,
   "why": "Slurred speech alone is a stroke sign. Time matters."
  }
 },
 {
  "n": 14,
  "title": "Seizure: Protect, time it, do not restrain",
  "topic": "Seizures",
  "who": "Adult",
  "steps": [
   "Stay calm and note the time it started.",
   "Clear the space of hard or sharp things. Cushion their head.",
   "Do not hold them down and do not put anything in their mouth.",
   "When the shaking stops, check breathing and place them in the recovery position.",
   "Call your local emergency number if it lasts over 5 minutes, repeats, they are injured or do not wake up."
  ],
  "tap": {
   "q": "During a seizure, what should you not do?",
   "o": [
    "Note the time",
    "Put something in their mouth",
    "Cushion their head"
   ],
   "a": 1,
   "why": "Nothing goes in the mouth. It can hurt them and you."
  },
  "sc": {
   "q": "A seizure starts at a bus stop. Ten minutes later it is still going.",
   "o": [
    "Call the emergency number",
    "Hold his arms still",
    "Throw water on his face"
   ],
   "a": 0,
   "why": "A seizure over 5 minutes is an emergency."
  }
 },
 {
  "n": 15,
  "title": "Asthma attack: Sit up, reliever, call",
  "topic": "Asthma attack",
  "who": "Adult or child",
  "steps": [
   "Help them sit upright and stay calm. Do not lay them down.",
   "Give their reliever inhaler: 1 puff every 30 to 60 seconds, up to 10 puffs, ideally with a spacer.",
   "If it is not helping after 5 to 10 minutes, or they are getting worse, call your local emergency number.",
   "Keep giving puffs while you wait.",
   "If they stop breathing normally, start CPR."
  ],
  "tap": {
   "q": "Someone is wheezing and cannot finish a sentence. What first?",
   "o": [
    "Sit them up and give their reliever",
    "Lay them flat",
    "Give them a drink of cold water"
   ],
   "a": 0,
   "why": "Upright and reliever first."
  },
  "sc": {
   "q": "A child is wheezing at football. The inhaler has not helped after 10 minutes.",
   "o": [
    "Send him back on the pitch",
    "Wait another half hour",
    "Call the emergency number and keep giving puffs"
   ],
   "a": 2,
   "why": "No improvement means call for an ambulance and keep treating."
  }
 },
 {
  "n": 16,
  "title": "Fracture or sprain: Support and rest",
  "topic": "Fractures and sprains",
  "who": "Adult",
  "steps": [
   "Help them stay still. Support the injured part in the position it is in.",
   "Do not try to straighten a bent limb.",
   "Use a cold pack wrapped in cloth for up to 20 minutes to reduce swelling.",
   "Support with padding or a sling if it is comfortable.",
   "Call the emergency number for severe injury, bone through skin, or numb or blue fingers or toes."
  ],
  "tap": {
   "q": "A wrist looks bent after a fall. What should you do?",
   "o": [
    "Pull it straight",
    "Rub it hard",
    "Support it as it is and get help"
   ],
   "a": 2,
   "why": "Never straighten it. Support and get help."
  },
  "sc": {
   "q": "A runner twists an ankle and cannot put weight on it.",
   "o": [
    "Put a hot water bottle on it",
    "Rest it, apply a wrapped cold pack and get it checked",
    "Tell them to run it off"
   ],
   "a": 1,
   "why": "Cold, rest and a medical check."
  }
 },
 {
  "n": 17,
  "title": "Anaphylaxis: Adrenaline, lie down, call",
  "topic": "Severe allergy (anaphylaxis)",
  "who": "Adult or child",
  "steps": [
   "Signs after an allergen: swelling of lips or throat, wheeze, trouble breathing, hives, feeling faint.",
   "Use their adrenaline auto-injector straight away, into the outer thigh. Follow the device instructions.",
   "Call your local emergency number and say anaphylaxis.",
   "Lie them flat with legs raised. If breathing is hard, let them sit up. Do not stand them up.",
   "If there is no improvement after 5 minutes and they have a second injector, give it. Start CPR if they stop breathing normally."
  ],
  "tap": {
   "q": "Someone with a nut allergy has swollen lips and wheezes. What first?",
   "o": [
    "Ask them to drink water",
    "Give their adrenaline auto-injector",
    "Give an antihistamine and wait"
   ],
   "a": 1,
   "why": "Adrenaline is the first treatment. Do not wait."
  },
  "sc": {
   "q": "At a party a girl with a known allergy goes pale and struggles to breathe. Her injector is in her bag.",
   "o": [
    "Inject into her outer thigh, call for an ambulance, lay her down",
    "Wait to see if hives fade",
    "Take her outside for fresh air"
   ],
   "a": 0,
   "why": "Adrenaline first, then call and position."
  }
 },
 {
  "n": 18,
  "title": "Low blood sugar: Sugar, rest, recheck",
  "topic": "Diabetic emergencies",
  "who": "Adult",
  "steps": [
   "Signs of low blood sugar: shaky, sweaty, hungry, confused, pale, behaving oddly.",
   "If they can swallow safely, give fast sugar: 15 to 20 g, such as glucose tablets, a sugary drink or sweets.",
   "Let them rest. Recheck after 10 to 15 minutes and repeat if still unwell.",
   "Once better, give a snack such as a sandwich or biscuits.",
   "If they become drowsy and cannot swallow, or are unresponsive, call your local emergency number. Do not put food in their mouth."
  ],
  "tap": {
   "q": "A diabetic friend is sweaty, shaky and confused. What first?",
   "o": [
    "Give fast sugar if they can swallow",
    "Give them insulin",
    "Ask them to lie flat and wait"
   ],
   "a": 0,
   "why": "Low sugar needs sugar quickly."
  },
  "sc": {
   "q": "A diabetic man at a bus stop is drowsy and does not respond to you.",
   "o": [
    "Pour a sweet drink into his mouth",
    "Leave him to sleep",
    "Call the emergency number and do not feed him"
   ],
   "a": 2,
   "why": "If he cannot swallow safely, call for help."
  }
 },
 {
  "n": 19,
  "title": "Head and spine: Keep them still",
  "topic": "Head and spine",
  "who": "Adult",
  "steps": [
   "Suspect a spine injury after a fall from height, a crash or a diving accident, or if they have neck pain or tingling.",
   "Tell them not to move their head. Do not move them unless they are in danger.",
   "Call your local emergency number.",
   "Hold their head still with both hands until help arrives, if you can do so safely.",
   "If they are unresponsive and not breathing normally, you must start CPR, which takes priority."
  ],
  "tap": {
   "q": "A cyclist falls and complains of neck pain. What do you do?",
   "o": [
    "Help them sit up",
    "Turn their head to check",
    "Keep their head still and call for help"
   ],
   "a": 2,
   "why": "Avoid movement and call."
  },
  "sc": {
   "q": "Someone is knocked out briefly after a fall, now awake but sleepy and sick.",
   "o": [
    "Give them painkillers",
    "Call the emergency number, keep them still",
    "Let them go home and sleep"
   ],
   "a": 1,
   "why": "Head injury with drowsiness and vomiting needs urgent care."
  }
 },
 {
  "n": 20,
  "title": "Electric shock: Switch off, then help",
  "topic": "Electric shock",
  "who": "Adult",
  "steps": [
   "Do not touch them until the power is off. Switch it off at the mains or unplug it.",
   "If you cannot switch it off, push the source away with a dry non-metal object such as a wooden broom, standing on something dry.",
   "Call your local emergency number.",
   "Check responsiveness and breathing. Start CPR if needed.",
   "Cool any burns with cool running water for 20 minutes. Cover with cling film or a clean non-fluffy cloth."
  ],
  "tap": {
   "q": "A person is stuck to a faulty appliance. What first?",
   "o": [
    "Throw water on them",
    "Switch off the power",
    "Pull them away by the arm"
   ],
   "a": 1,
   "why": "Cut the power first so you do not become a casualty."
  },
  "sc": {
   "q": "A child touches a bare cable in the garage and falls. The switch is nearby.",
   "o": [
    "Turn off the power, then check them and call for help",
    "Grab him straight away",
    "Spray him with a hose"
   ],
   "a": 0,
   "why": "Power off first, then help."
  }
 },
 {
  "n": 21,
  "title": "Heat and cold: Cool or warm gently",
  "topic": "Heat and cold",
  "who": "Adult",
  "steps": [
   "Heat exhaustion: heavy sweating, pale skin, headache, cramps. Move them to a cool place, loosen clothes and give water.",
   "Heatstroke: very hot, confused, may collapse. Call your local emergency number and cool them quickly with wet cloths or cold water.",
   "Hypothermia: shivering, slurred speech, cold skin. Move them out of the cold and remove wet clothes.",
   "Wrap them in blankets and give a warm drink if awake. Do not use direct heat.",
   "Call your local emergency number if they are very confused, drowsy or stop shivering."
  ],
  "tap": {
   "q": "A runner in a heatwave is confused and very hot. What next?",
   "o": [
    "Call for help and cool them quickly",
    "Give them a hot drink",
    "Ask them to keep running"
   ],
   "a": 0,
   "why": "Heatstroke is an emergency. Cool and call."
  },
  "sc": {
   "q": "A hiker is shivering, slurring and has wet clothes.",
   "o": [
    "Rub their arms and legs hard",
    "Give them alcohol",
    "Get them out of the wind, remove wet clothes and wrap them"
   ],
   "a": 2,
   "why": "Warm gently and stop heat loss."
  }
 },
 {
  "n": 22,
  "title": "Poisoning: Check, call, do not make them sick",
  "topic": "Poisoning and chemicals",
  "who": "Adult or child",
  "steps": [
   "Check it is safe for you. Remove the person from fumes if you can do so safely.",
   "Find out what they took, how much and when. Keep the packet or container.",
   "Call your local emergency number or poison advice line and follow their advice.",
   "Do not make them vomit. Do not give anything to drink unless told to.",
   "If chemicals are on skin or in eyes, rinse with plenty of running water for at least 20 minutes. If unresponsive, check breathing and start CPR."
  ],
  "tap": {
   "q": "A toddler has swallowed cleaning fluid. What first?",
   "o": [
    "Make her vomit",
    "Give her milk and wait",
    "Call the emergency or poison line"
   ],
   "a": 2,
   "why": "Get expert advice. Do not make them sick."
  },
  "sc": {
   "q": "A worker gets chemical splash in his eye.",
   "o": [
    "Put eye drops in",
    "Rinse with running water for 20 minutes and call for advice",
    "Wipe it with a tissue and carry on"
   ],
   "a": 1,
   "why": "Dilute and rinse for a long time."
  }
 },
 {
  "n": 23,
  "title": "Drowning: Get help, rescue breaths first",
  "topic": "Drowning and aftercare",
  "who": "Adult or child",
  "steps": [
   "Do not put yourself in danger. Reach or throw something rather than going in.",
   "Call your local emergency number as soon as possible.",
   "When they are out, check for breathing. If not breathing normally, give 5 rescue breaths first.",
   "Then do 30 chest compressions and 2 breaths, and keep going.",
   "Even if they seem fine, anyone rescued from drowning needs medical checking. Keep them warm and watched."
  ],
  "tap": {
   "q": "A drowning person is out and not breathing. What first?",
   "o": [
    "Wait for them to cough",
    "Give 5 rescue breaths",
    "Press on the stomach to remove water"
   ],
   "a": 1,
   "why": "Drowning is a lack of oxygen. Start with breaths."
  },
  "sc": {
   "q": "A swimmer is rescued, coughing and says she is fine.",
   "o": [
    "Keep her warm and get her checked medically",
    "Let her go home and rest",
    "Send her back in the pool"
   ],
   "a": 0,
   "why": "Delayed lung problems can follow, so get a check."
  }
 }
];
export const MODULES:Mod[]=[
 {
  "id": "cpr-adult",
  "title": "CPR: Adult",
  "blurb": "Check, shout, call, then push hard and fast, and the AED",
  "group": "Foundations",
  "parts": [
   1,
   2,
   3
  ]
 },
 {
  "id": "recovery",
  "title": "Recovery position",
  "blurb": "Keep an unresponsive, breathing person safe on their side",
  "group": "Foundations",
  "parts": [
   10
  ]
 },
 {
  "id": "choking",
  "title": "Choking: Adult and Child",
  "blurb": "Back blows first, then abdominal thrusts",
  "group": "Foundations",
  "parts": [
   6
  ]
 },
 {
  "id": "bleeding",
  "title": "Severe bleeding",
  "blurb": "Press hard, keep pressing, and know when a tourniquet is needed",
  "group": "Foundations",
  "parts": [
   8,
   9
  ]
 },
 {
  "id": "cpr-child",
  "title": "CPR: Child",
  "blurb": "Breaths come first for children",
  "group": "Foundations",
  "parts": [
   4
  ]
 },
 {
  "id": "cpr-baby",
  "title": "CPR: Baby",
  "blurb": "Two fingers and gentle puffs",
  "group": "Foundations",
  "parts": [
   5
  ]
 },
 {
  "id": "choking-baby",
  "title": "Choking: Baby",
  "blurb": "Head low, back blows, no belly thrusts",
  "group": "Foundations",
  "parts": [
   7
  ]
 },
 {
  "id": "shock",
  "title": "Shock",
  "blurb": "Lay them down, keep them warm, and call",
  "group": "Common emergencies",
  "parts": [
   11
  ]
 },
 {
  "id": "heart-stroke",
  "title": "Heart attack and stroke",
  "blurb": "Know the signs and act fast",
  "group": "Common emergencies",
  "parts": [
   12,
   13,
   61
  ]
 },
 {
  "id": "seizures",
  "title": "Seizures",
  "blurb": "Protect, time it and do not restrain",
  "group": "Common emergencies",
  "parts": [
   14,
   37
  ]
 },
 {
  "id": "asthma",
  "title": "Asthma attack",
  "blurb": "Sit up, reliever, call if no better",
  "group": "Common emergencies",
  "parts": [
   15
  ]
 },
 {
  "id": "allergy",
  "title": "Severe allergy (anaphylaxis)",
  "blurb": "Adrenaline first, then call",
  "group": "Common emergencies",
  "parts": [
   17
  ]
 },
 {
  "id": "diabetic",
  "title": "Diabetic emergencies",
  "blurb": "Sugar if they can swallow, call if not",
  "group": "Common emergencies",
  "parts": [
   18
  ]
 },
 {
  "id": "fractures",
  "title": "Fractures and sprains",
  "blurb": "Support the injury and get help",
  "group": "Injuries and environment",
  "parts": [
   16,
   52,
   57,
   59
  ]
 },
 {
  "id": "head-spine",
  "title": "Head and spine",
  "blurb": "Keep still, spot risks after a fall and get help",
  "group": "Injuries and environment",
  "parts": [
   19,
   38,
   51
  ]
 },
 {
  "id": "electric",
  "title": "Electric shock",
  "blurb": "Switch off before you touch",
  "group": "Injuries and environment",
  "parts": [
   20
  ]
 },
 {
  "id": "heat-cold",
  "title": "Heat and cold",
  "blurb": "Recognise heatstroke, hypothermia and frostbite",
  "group": "Injuries and environment",
  "parts": [
   21,
   48,
   58
  ]
 },
 {
  "id": "poisoning",
  "title": "Poisoning and chemicals",
  "blurb": "Get advice, do not make them sick",
  "group": "Injuries and environment",
  "parts": [
   22,
   54,
   55
  ]
 },
 {
  "id": "drowning",
  "title": "Drowning and aftercare",
  "blurb": "Breaths first, then check them over",
  "group": "Injuries and environment",
  "parts": [
   23
  ]
 },
 {id:'burns',title:'Burns and scalds',blurb:'Cool the burn and know when to get help',group:'Injuries and environment',parts:[24,25,62]},
 {id:'first-aider',title:'First-aider basics',blurb:'Approach safely, check for urgent needs and tell responders what happened',group:'Foundations',parts:[26,27,28,49,60]},
 {id:'opioid-overdose',title:'Suspected opioid overdose',blurb:'Recognise dangerous breathing changes, get help and keep checking',group:'Common emergencies',parts:[29,30]},
 {id:'fainting',title:'Fainting',blurb:'Help someone before and after a faint, and know when to call',group:'Common emergencies',parts:[31,32]},
 {id:'minor-injuries',title:'Cuts, grazes and bruises',blurb:'Clean and cover small wounds, and spot the ones that need help',group:'Injuries and environment',parts:[33,34]},
 {id:'bites-stings',title:'Bites and stings',blurb:'Remove stingers and ticks safely, treat bites and spot a serious reaction',group:'Injuries and environment',parts:[35,36,41,53,56]},
 {id:'child-illness',title:'Unwell baby or young child',blurb:'Spot serious illness, fever and dehydration, and know when to get help',group:'Common emergencies',parts:[39,40]},
 {id:'face-injury',title:'Nosebleeds and knocked-out teeth',blurb:'Stop an ordinary nosebleed and protect a knocked-out tooth',group:'Injuries and environment',parts:[42,43,50]},
 {id:'eye-injury',title:'Eye injuries',blurb:'Tell loose grit from an eye injury that needs emergency help',group:'Injuries and environment',parts:[44,45]},
 {id:'major-injury',title:'Major injuries',blurb:'Spot internal bleeding and prioritise care after an amputation',group:'Injuries and environment',parts:[46,47]},
 {id:'pets',title:'Pet first-aid',blurb:'Keep yourself safe, recognise an emergency and get them to a vet',group:'Pets',parts:[63,64,65,66,67,68]}
];
