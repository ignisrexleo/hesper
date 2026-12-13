import type { Q } from './cards';
import recoveryPose from './art/recovery-final-pose.png';
import { matchFeedbackArt, type FeedbackMatch } from './question-art-registry';
import cough from './art/c06-sc.png';
import standClear from './art/aed-stand-clear.png';
import seizureMouth from './art/seizure-nothing-mouth.png';
import tourniquetPlace from './art/tourniquet-placement.png';
import infantBackBlows from './art/infant-back-blows.png';
import abdominalThrusts from './art/abdominal-thrusts.png';
import babyThumbs from './art/baby-thumb-compressions.png';
import anaphylaxisPosition from './art/anaphylaxis-position.png';
import asthmaCall from './art/asthma-call.png';
import shockNeckStill from './art/shock-neck-still.png';
import shockPressureCall from './art/shock-pressure-call.png';
import heartRest from './art/heart-rest.png';
import strokeDroopCall from './art/stroke-droop-call.png';
import speech from './art/c13-sc.png';
import seizureCall from './art/seizure-call.png';
import cprHands from './art/cpr-hands.png';
import diabeticSugar from './art/diabetic-sugar.png';
import diabeticCall from './art/diabetic-call.png';
import fractureSupport from './art/fracture-support.png';
import sprainColdpack from './art/sprain-coldpack.png';
import headspineCall from './art/headspine-call.png';
import headspineAirway from './art/headspine-airway.png';
import electricMainsOff from './art/electric-mains-off.png';
import electricStayBack from './art/electric-stay-back.png';
import heatstrokeCool from './art/heatstroke-cool.png';
import hypothermiaWrap from './art/hypothermia-wrap.png';
import poisonCall from './art/poison-call.png';
import chemicalEyeRinse from './art/chemical-eye-rinse.png';
import drowningAftercare from './art/drowning-aftercare.png';
import shockCall from './art/shock-emergency-call.png';
import cprRate from './art/adult-cpr-rate.png';
import embeddedObject from './art/embedded-object.png';
import tourniquetApply from './art/tourniquet-apply.png';
import tourniquetHandover from './art/tourniquet-handover.png';
import directPressure from './art/wound-direct-pressure.png';
import shockKeepWarm from './art/shock-keep-warm.png';
import alertCabin from './art/alert-cabin-crew.png';
import alertVesselCrew from './art/alert-vessel-crew.png';
import vhfDistress from './art/vhf-distress-call.png';
import siteEmergency from './art/site-emergency-call.png';
import remotePlan from './art/remote-plan-activation.png';

const matches: readonly FeedbackMatch[] = [
  {
    stem: 'An adult becomes unresponsive without a fall or injury. They are breathing normally. What next?',
    correct: 'Call 999, put them on their side and keep checking breathing',
    feedback: 'With normal breathing and no suspected trauma, use the recovery position and keep checking.',
    art: {src: recoveryPose, alt: 'An adult lies on their side in the recovery position: head tilted back with the cheek resting on the hand beneath it, the free arm resting across the body, and the upper knee bent to brace them.'},
  },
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
    stem: 'A large piece of glass is stuck in a bleeding wound. What should you do?',
    correct: 'Leave it in place and apply pressure either side',
    feedback: 'Do not pull an embedded object out. Press on either side while arranging emergency help.',
    art: {src: embeddedObject, alt: 'A first-aider kneels beside a seated casualty and presses firmly with both hands on either side of an object embedded in the casualty’s forearm wound, keeping pressure around it without touching it.'},
  },
  {
    stem: 'A person’s forearm is bleeding heavily. There is no first-aid kit, but someone else is there. What next?',
    correct: 'Ask the other person to call 999 while you apply firm direct pressure with clean material if available',
    feedback: 'Call and apply firm direct pressure right away. Use clean material if there is no dressing.',
    art: {src: shockPressureCall, alt: 'A helper kneels and presses both hands firmly on a bleeding forearm wound through a dressing while a bystander behind them makes an emergency phone call.'},
  },
  {
    stem: 'A leg is bleeding heavily even with firm direct pressure. Someone is on the 999 call and a tourniquet is available. What next?',
    correct: 'Use the tourniquet above the wound and record the time',
    feedback: 'When direct pressure does not stop life-threatening limb bleeding, use a tourniquet as soon as possible.',
    art: {src: tourniquetApply, alt: 'A kneeling helper applies a windlass tourniquet around a seated casualty’s thigh above a bleeding shin wound, clear of the knee.'},
  },
  {
    stem: 'Bleeding has stopped after the tourniquet went on. What next?',
    correct: 'Leave it on and tell the ambulance crew when it went on',
    feedback: 'Only a healthcare professional should release a tourniquet.',
    art: {src: tourniquetHandover, alt: 'A paramedic kneels beside a seated casualty with a windlass tourniquet left secured on the thigh and notes the time, while a bystander makes an emergency phone call nearby.'},
  },
  {
    stem: 'You have no tourniquet. Direct pressure is controlling the bleeding and help is on the way. What should you do?',
    correct: 'Keep pressure on the wound and follow the call handler',
    feedback: 'Pressure is already controlling the bleeding. Keep pressure on the wound and follow the call handler.',
    art: {src: directPressure, alt: 'A helper presses a folded dressing directly onto a bleeding thigh wound.'},
  },
  {
    stem: 'Someone is bleeding heavily at home. You have no tourniquet, but firm pressure with clean material is controlling their bleeding and help is coming. What next?',
    correct: 'Keep pressure on the wound and follow the call handler',
    feedback: 'An improvised tie is not a replacement for pressure that is controlling the bleeding.',
    art: {src: shockKeepWarm, alt: 'A casualty lies covered with a blanket while a helper kneels beside them, keeping pressure on a bleeding forearm wound and checking on them.'},
  },
  {
    stem: 'Someone’s bleeding gets heavier while you are giving first-aid. A helper is on the emergency call. What should the helper do?',
    correct: 'Tell the emergency call handler immediately and follow their instructions',
    feedback: 'An important change in bleeding should be reported to the emergency call handler straight away.',
    art: {src: shockCall, alt: 'A helper calls for an ambulance.'},
  },
  {
    stem: 'You are a passenger on a commercial flight in the air. Someone is bleeding heavily. How should you first alert help?',
    correct: 'Alert cabin crew immediately',
    feedback: 'The cabin crew can get onboard support and coordinate with the pilot and ground medical help.',
    art: {src: alertCabin, alt: 'A seated airliner passenger raises one hand to alert a cabin crew member who leans toward them in the aisle.'},
  },
  {
    stem: 'You are a passenger on a commercial flight in the air. There is life-threatening bleeding. Another person is able to apply firm pressure. What should you do while they give first-aid?',
    correct: 'Alert cabin crew immediately',
    feedback: 'The cabin crew can get onboard support and coordinate with the pilot and ground medical help.',
    art: {src: alertCabin, alt: 'A seated airliner passenger raises one hand to alert a cabin crew member who leans toward them in the aisle.'},
  },
  {
    stem: 'You are a passenger on a crewed vessel at sea. Someone is bleeding heavily. How should you first alert help?',
    correct: 'Alert the vessel’s crew immediately',
    feedback: 'The vessel’s crew can start the ship’s emergency response and contact shore assistance.',
    art: {src: alertVesselCrew, alt: 'A passenger on a boat deck waves an arm to alert a uniformed crew member who hurries toward them.'},
  },
  {
    stem: 'You are a passenger on a crewed vessel at sea. There is life-threatening bleeding. Another person is able to apply firm pressure. What should you do while they give first-aid?',
    correct: 'Alert the vessel’s crew immediately',
    feedback: 'The vessel’s crew can start the ship’s emergency response and contact shore assistance.',
    art: {src: alertVesselCrew, alt: 'A passenger on a boat deck waves an arm to alert a uniformed crew member who hurries toward them.'},
  },
  {
    stem: 'You are operating a boat in UK waters. The boat has a working marine VHF radio. Someone is bleeding heavily. How should you first alert help?',
    correct: 'Use the marine VHF distress procedure to alert the Coastguard on Channel 16',
    feedback: 'UK Coastguard guidance uses marine VHF Channel 16 for distress. The situation has a working radio and a life-threatening emergency.',
    art: {src: vhfDistress, alt: 'A boat operator at the helm speaks into a marine VHF radio handset, the fixed radio unit mounted at the console.'},
  },
  {
    stem: 'You are operating a boat in UK waters. The boat has a working marine VHF radio. There is life-threatening bleeding. Another person is able to apply firm pressure. What should you do while they give first-aid?',
    correct: 'Use the marine VHF distress procedure to alert the Coastguard on Channel 16',
    feedback: 'UK Coastguard guidance uses marine VHF Channel 16 for distress. The situation has a working radio and a life-threatening emergency.',
    art: {src: vhfDistress, alt: 'A boat operator at the helm speaks into a marine VHF radio handset, the fixed radio unit mounted at the console.'},
  },
  {
    stem: 'You are on a UK offshore installation with a site emergency plan. Someone is bleeding heavily. How should you first alert help?',
    correct: 'Activate the site emergency plan to reach the medic or first-aider',
    feedback: 'The installation has an emergency procedure and designated first-aid or medical support.',
    art: {src: siteEmergency, alt: 'A worker in a hard hat on an offshore installation speaks into a wall-mounted emergency telephone at a call point.'},
  },
  {
    stem: 'You are on a UK offshore installation with a site emergency plan. There is life-threatening bleeding. Another person is able to apply firm pressure. What should you do while they give first-aid?',
    correct: 'Activate the site emergency plan to reach the medic or first-aider',
    feedback: 'The installation has an emergency procedure and designated first-aid or medical support.',
    art: {src: siteEmergency, alt: 'A worker in a hard hat on an offshore installation speaks into a wall-mounted emergency telephone at a call point.'},
  },
  {
    stem: 'You are in a remote area with no phone signal. Your group has an agreed emergency plan and a working way to use it. Someone is bleeding heavily. How should you first alert help?',
    correct: 'Activate the agreed emergency plan now',
    feedback: 'The case gives you a working way to summon help when there is no phone signal.',
    art: {src: remotePlan, alt: 'A hiker kneels on open hillside operating a small handheld satellite communicator with an antenna, a backpack beside them.'},
  },
  {
    stem: 'You are in a remote area with no phone signal. Your group has an agreed emergency plan and a working way to use it. There is life-threatening bleeding. Another person is able to apply firm pressure. What should you do while they give first-aid?',
    correct: 'Activate the agreed emergency plan now',
    feedback: 'The case gives you a working way to summon help when there is no phone signal.',
    art: {src: remotePlan, alt: 'A hiker kneels on open hillside operating a small handheld satellite communicator with an antenna, a backpack beside them.'},
  },
  {
    stem: 'Where do you put a tourniquet?',
    correct: '5 to 7 cm above the wound, not over a joint',
    feedback: 'Place it above the injury and never over a joint.',
    art: {src: tourniquetPlace, alt: 'A leg with a bleeding wound on the shin and a windlass tourniquet wrapped above the wound, clear of the knee joint.'},
  },
  {
    stem: 'A baby suddenly cannot cry or cough effectively after taking a bite. Another adult is there. What next?',
    correct: 'Ask the other adult to call 999 while you support the baby for up to five back blows',
    feedback: 'Call as soon as possible. Give back blows with the baby supported, head lower than the chest.',
    art: {src: infantBackBlows, alt: 'A seated adult supports a baby face down along the forearm with the head held lower than the chest while giving a sharp blow between the shoulder blades.'},
  },
  {
    stem: 'An adult who is not pregnant has severe choking. Five back blows and five abdominal thrusts have not cleared it. What next?',
    correct: 'Call 999 and continue alternating blows and thrusts while they remain conscious',
    feedback: 'If adult choking has not cleared after five abdominal thrusts, call 999 and continue until it clears or they become unresponsive.',
    art: {src: abdominalThrusts, alt: 'A rescuer stands behind a choking adult who leans forward, arms around the waist, one fist placed between the navel and the end of the breastbone with the other hand clasping it to pull inwards and upwards.'},
  },
  {
    stem: 'Which hand position do you use for baby CPR?',
    correct: 'Both thumbs on the lower half of the breastbone, hands around the chest',
    feedback: 'Use both thumbs with your hands encircling the chest.',
    art: {src: babyThumbs, alt: 'A baby lies on their back on a firm surface while a rescuer encircles the baby’s chest with both hands and presses with both thumbs side by side on the lower half of the breastbone.'},
  },
  {
    stem: 'Someone still has trouble breathing after using an adrenaline auto-injector for anaphylaxis. A helper has called 999. How should you position the person?',
    correct: 'Let them raise their shoulders or sit up slowly with their legs extended',
    feedback: 'Breathlessness is an exception to lying flat. Do not let them stand or walk.',
    art: {src: anaphylaxisPosition, alt: 'A person who is struggling to breathe sits on the floor with their upper body propped up on their arms behind them, shoulders raised and legs stretched out flat in front, while a helper supports their shoulder.'},
  },
  {
    stem: 'Someone having an asthma attack is getting worse before reaching their inhaler’s maximum dose. What next?',
    correct: 'Call 999 now',
    feedback: 'Getting worse at any time is a reason to call 999 immediately.',
    art: {src: asthmaCall, alt: 'A person sits upright in a chair struggling to breathe while a helper kneels beside them making an emergency call on a phone, a hand on their shoulder. There is no inhaler in the scene.'},
  },
  {
    stem: 'Someone has an asthma attack and does not have their inhaler. What next?',
    correct: 'Help them sit up and call 999',
    feedback: 'An asthma attack with no inhaler needs emergency help.',
    art: {src: asthmaCall, alt: 'A person sits upright in a chair struggling to breathe while a helper kneels beside them making an emergency call on a phone, a hand on their shoulder. There is no inhaler in the scene.'},
  },
  {
    stem: 'After a crash, someone is pale and clammy but alert. They say their neck hurts. What next?',
    correct: 'Call 999, encourage them to keep their neck still and check for severe bleeding',
    feedback: 'Suspect a neck injury. Avoid unnecessary movement, call 999 and treat an obvious cause such as severe bleeding.',
    art: {src: shockNeckStill, alt: 'A casualty lies still on their back while a helper kneels at their head and holds it steady with both hands, one on each side, keeping the neck straight. A phone on speaker lies nearby.'},
  },
  {
    stem: 'An adult loses a lot of blood from a cut and feels faint. There is a bystander with a phone. What next?',
    correct: 'Have the bystander call 999 while you apply firm direct pressure',
    feedback: 'Get help coming and treat the cause of shock without waiting.',
    art: {src: shockPressureCall, alt: 'A helper kneels and presses both hands firmly on a bleeding forearm wound through a dressing while a bystander behind them makes an emergency phone call.'},
  },
  {
    stem: 'Someone has crushing chest pain, feels sick and is sweating. What next?',
    correct: 'Call 999 now',
    feedback: 'Get emergency help straight away for suspected heart attack.',
    art: {src: heartRest, alt: 'A casualty sits propped half-sitting against a wall with a cushion, knees bent and one hand on their chest, looking sweaty, while a helper kneels beside them with a reassuring hand on their shoulder and makes an emergency phone call.'},
  },
  {
    stem: 'A colleague has chest pressure that spreads to their jaw. They think it is indigestion. What next?',
    correct: 'Call 999 and help them rest',
    feedback: 'Do not wait. Chest pressure spreading to the jaw may mean a heart attack.',
    art: {src: heartRest, alt: 'A casualty sits propped half-sitting against a wall with a cushion, knees bent and one hand on their chest, looking sweaty, while a helper kneels beside them with a reassuring hand on their shoulder and makes an emergency phone call.'},
  },
  {
    stem: 'One side of an adult’s face suddenly droops. What next?',
    correct: 'Call 999 immediately',
    feedback: 'One FAST sign is enough to call.',
    art: {src: strokeDroopCall, alt: 'An adult’s face shows one-sided drooping, with an inset close-up of the uneven mouth, while a helper beside them makes an emergency phone call.'},
  },
  {
    stem: 'Your grandparent’s speech suddenly becomes slurred, then returns to normal. What next?',
    correct: 'Call 999 and tell the call handler when the speech changes started',
    feedback: 'Stroke symptoms can improve and still need emergency help.',
    art: {src: speech, alt: 'A helper notes the time and calls for help.'},
  },
  {
    stem: 'An adult has been having a seizure for more than five minutes. You do not know how long their seizures usually last. What next?',
    correct: 'Call 999, keep them safe and follow the call handler',
    feedback: 'When their usual seizure length is unknown, a seizure lasting more than five minutes needs emergency help.',
    art: {src: seizureCall, alt: 'An adult lies on the ground with a folded jacket cushioning their head, limbs moving in an ongoing seizure, while a helper kneels nearby making an emergency phone call.'},
  },
  {
    stem: 'A person’s seizure stops. They do not respond and are only gasping. 999 is on speaker. What now?',
    correct: 'Start CPR and follow the call handler',
    feedback: 'Gasping is not normal breathing. Start CPR.',
    art: {src: cprHands, alt: 'A rescuer kneels beside an adult on their back, the heel of one hand on the centre of the chest with the other hand on top and fingers interlocked, arms straight and shoulders over the hands.'},
  },
  {
    stem: 'Your friend with diabetes feels shaky and hungry but is fully awake and can swallow. What should you offer?',
    correct: 'A fast source of sugar',
    feedback: 'Fast sugar can help someone with low blood sugar who can swallow safely.',
    art: {src: diabeticSugar, alt: 'A sweaty, trembling man sits looking confused while a woman beside him offers fast sugar, holding out glucose tablets with a small glass of juice on the table.'},
  },
  {
    stem: 'A person with diabetes does not respond at a bus stop. There is no glucagon and no one trained in its use. What next?',
    correct: 'Call 999 and give nothing by mouth',
    feedback: 'Without glucagon or training, call 999. Someone who does not respond cannot swallow safely.',
    art: {src: diabeticCall, alt: 'An unresponsive man sits slumped on a bus stop bench while a woman kneels beside him making an emergency phone call, with a crossed-out food and drink symbol showing nothing should be given by mouth.'},
  },
  {
    stem: 'A wrist is visibly bent after a fall. What next?',
    correct: 'Support it as it is and get immediate medical help',
    feedback: 'Do not straighten an injured limb. An odd angle needs immediate medical care.',
    art: {src: fractureSupport, alt: 'A seated casualty holds their injured wrist still while a helper crouches beside them, gently supporting their hand and calling for medical help on the phone.'},
  },
  {
    stem: 'A runner hurts their ankle and cannot put weight on it. There is no visible deformity. What next?',
    correct: 'Protect it from further injury and get urgent NHS advice',
    feedback: 'Being unable to bear weight after the injury is a reason to get urgent advice.',
    art: {src: sprainColdpack, alt: 'A seated runner with one shoe off rests while a helper kneels and holds a cloth-wrapped cold pack against their ankle.'},
  },
  {
    stem: 'A cyclist is fully awake after a fall but has neck pain. What next?',
    correct: 'Encourage them to stay still in a comfortable position and call 999',
    feedback: 'Minimise neck movement. Never force the person into a position.',
    art: {src: headspineCall, alt: 'A cyclist wearing a helmet lies still after a fall, their bicycle on the ground nearby, while a helper kneels at their head, keeps it steady and calls for an ambulance.'},
  },
  {
    stem: 'A person is unresponsive after a crash. You suspect a neck injury and 999 is on the line. What takes priority?',
    correct: 'Follow the call handler and make sure the airway is open',
    feedback: 'Opening the airway takes priority over limiting neck movement.',
    art: {src: headspineAirway, alt: 'A helper kneels at the head of an unresponsive adult lying on their back and gently opens their airway, fingertips under the chin and one hand at the forehead, moving the head as little as possible.'},
  },
  {
    stem: 'A person is in contact with a faulty household appliance. The mains switch is safely reachable away from the danger. What can you do?',
    correct: 'Switch it off without touching the person or appliance and get emergency help',
    feedback: 'Cut household power only if you can reach the switch safely. Do not touch them until safe.',
    art: {src: electricMainsOff, alt: 'A person is still in contact with a sparking household appliance while a helper stands well away from them and switches off the power at the mains breaker panel.'},
  },
  {
    stem: 'Someone has collapsed next to a fallen power line. What next?',
    correct: 'Stay clear, keep others back and call 999',
    feedback: 'Do not approach an active or unknown source. Report the electrical danger to emergency services.',
    art: {src: electricStayBack, alt: 'A fallen power line lies on the ground while an adult stands well back at a safe distance, one hand raised to keep another person away and a phone held to their ear.'},
  },
  {
    stem: 'A runner is very hot, confused and stumbling. What next?',
    correct: 'Call 999 now and start cooling',
    feedback: 'Confusion with overheating can mean heatstroke. Call now and cool them.',
    art: {src: heatstrokeCool, alt: 'A helper cools an overheated runner sitting on the ground, pressing a wet cloth to their forehead with water bottles ready, while another helper phones for help.'},
  },
  {
    stem: 'A hiker has wet clothes, is shivering and slurring their words. What next?',
    correct: 'Call for emergency help, shelter them and wrap them in dry layers',
    feedback: 'Suspected hypothermia needs immediate medical help. Keep them warm while help is on the way.',
    art: {src: hypothermiaWrap, alt: 'A helper kneels beside a seated hiker and wraps them snugly in a dry blanket that also covers their head, a pile of removed wet clothing lying to one side.'},
  },
  {
    stem: 'A toddler has swallowed a household cleaning chemical that may be harmful. What next?',
    correct: 'Call 999 and do not make them vomit or give them anything to drink',
    feedback: 'Get emergency help for a suspected harmful substance. Do not make them sick or give them food or drink.',
    art: {src: poisonCall, alt: 'A worried parent kneels beside a toddler, phone held to their ear calling for help, a household cleaning bottle standing nearby.'},
  },
  {
    stem: 'A strong cleaning chemical splashes straight into someone’s eye. What next?',
    correct: 'Get emergency help and start rinsing the eye with plenty of clean water',
    feedback: 'Rinse immediately and keep rinsing while waiting for emergency help.',
    art: {src: chemicalEyeRinse, alt: 'A worker leans over an emergency basin rinsing their eye under a steady stream of clean water while a colleague stands nearby phoning for emergency help.'},
  },
  {
    stem: 'A person is helped out after drowning and is coughing, but says they feel fine. What next?',
    correct: 'Keep them warm, monitor breathing and get medical advice',
    feedback: 'Medical advice is needed even if they seem well after a drowning incident.',
    art: {src: drowningAftercare, alt: 'A person rescued from the water sits wrapped in a warm blanket at the water\'s edge while a lifeguard supports them and a paramedic kneels nearby with a medical bag.'},
  },
  {
    stem: 'It is safe to approach an adult who has collapsed, but they do not respond. What next?',
    correct: 'Call 999 immediately and check breathing while the call connects',
    feedback: 'Call as soon as you find they do not respond. Check breathing as the call connects.',
    art: {src: shockCall, alt: 'A helper calls for an ambulance.'},
  },
  {
    stem: 'An adult collapses in a shop. They do not respond and only gasp every few seconds. Emergency help has not been called. What next?',
    correct: 'Call 999 on speaker and start CPR',
    feedback: 'Gasping is not normal breathing. Call immediately and start CPR.',
    art: {src: cprHands, alt: 'A rescuer kneels beside an adult on their back, the heel of one hand on the centre of the chest with the other hand on top and fingers interlocked, arms straight and shoulders over the hands.'},
  },
  {
    stem: 'How deep and how fast are adult compressions?',
    correct: '5 to 6 cm, 100 to 120 a minute',
    feedback: 'Use 5 to 6 cm and 100 to 120 a minute and let the chest rise fully.',
    art: {src: cprRate, alt: 'A stopwatch reads 100 to 120 a minute.'},
  },
  {
    stem: 'The 999 call handler asks you to do CPR, but you have not been trained to give rescue breaths. What do you do?',
    correct: 'Give continuous chest compressions, following the call handler',
    feedback: 'If you are not trained to give breaths, keep giving chest compressions.',
    art: {src: cprHands, alt: 'A rescuer kneels beside an adult on their back, the heel of one hand on the centre of the chest with the other hand on top and fingers interlocked, arms straight and shoulders over the hands.'},
  },
  {
    stem: 'The AED says no shock is needed. What next?',
    correct: 'Restart chest compressions immediately',
    feedback: 'Whether or not a shock was given, restart chest compressions immediately.',
    art: {src: cprHands, alt: 'A rescuer kneels beside an adult on their back, the heel of one hand on the centre of the chest with the other hand on top and fingers interlocked, arms straight and shoulders over the hands.'},
  },
  {
    stem: 'You find someone who does not respond and is only gasping. Should you put them in the recovery position?',
    correct: 'No. Call 999 if not already connected and start CPR',
    feedback: 'Gasping is not normal breathing. Call and start CPR.',
    art: {src: cprHands, alt: 'A rescuer kneels beside an adult on their back, the heel of one hand on the centre of the chest with the other hand on top and fingers interlocked, arms straight and shoulders over the hands.'},
  },
  {
    stem: 'A child cannot cough effectively. A colleague is beside you. What should the colleague do?',
    correct: 'Call 999 now while you start first-aid',
    feedback: 'For a child, call as soon as possible. A helper can call while you begin first-aid.',
    art: {src: shockCall, alt: 'A helper calls for an ambulance.'},
  },
  {
    stem: 'A child coughs loudly and can still talk after a bite of food. What next?',
    correct: 'Encourage coughing and stay with them',
    feedback: 'An effective cough is the first response. Watch for the cough becoming ineffective.',
    art: {src: cough, alt: 'An adult stays beside a child who is able to cough.'},
  },
  {
    stem: 'A child collapses in the sitting room and does not respond. You have your phone. What next?',
    correct: 'Call 999 immediately on speaker, then check breathing while the call connects',
    feedback: 'Call at no response. The call handler can guide you through breathing checks and CPR.',
    art: {src: shockCall, alt: 'A helper calls for an ambulance.'},
  },
  {
    stem: 'A 3-month-old is limp in their cot and does not respond. You are alone with your phone. What next?',
    correct: 'Call 999 immediately on speaker and check breathing while the call connects',
    feedback: 'Call at no response. If they are not breathing normally, begin with five breaths before compressions.',
    art: {src: shockCall, alt: 'A helper calls for an ambulance.'},
  },
  // US variants of exact matches above, produced by the same 999→911 and call handler→dispatcher
  // locale substitution as the US cards. The drawings show no numbers, services or other locale text.
  {
    stem: 'After a crash, someone is pale and clammy but alert. They say their neck hurts. What next?',
    correct: 'Call 911, encourage them to keep their neck still and check for severe bleeding',
    feedback: 'Suspect a neck injury. Avoid unnecessary movement, call 911 and treat an obvious cause such as severe bleeding.',
    art: {src: shockNeckStill, alt: 'A casualty lies still on their back while a helper kneels at their head and holds it steady with both hands, one on each side, keeping the neck straight. A phone on speaker lies nearby.'},
  },
  {
    stem: 'An adult loses a lot of blood from a cut and feels faint. There is a bystander with a phone. What next?',
    correct: 'Have the bystander call 911 while you apply firm direct pressure',
    feedback: 'Get help coming and treat the cause of shock without waiting.',
    art: {src: shockPressureCall, alt: 'A helper kneels and presses both hands firmly on a bleeding forearm wound through a dressing while a bystander behind them makes an emergency phone call.'},
  },
  {
    stem: 'Someone has crushing chest pain, feels sick and is sweating. What next?',
    correct: 'Call 911 now',
    feedback: 'Get emergency help straight away for suspected heart attack.',
    art: {src: heartRest, alt: 'A casualty sits propped half-sitting against a wall with a cushion, knees bent and one hand on their chest, looking sweaty, while a helper kneels beside them with a reassuring hand on their shoulder and makes an emergency phone call.'},
  },
  {
    stem: 'A colleague has chest pressure that spreads to their jaw. They think it is indigestion. What next?',
    correct: 'Call 911 and help them rest',
    feedback: 'Do not wait. Chest pressure spreading to the jaw may mean a heart attack.',
    art: {src: heartRest, alt: 'A casualty sits propped half-sitting against a wall with a cushion, knees bent and one hand on their chest, looking sweaty, while a helper kneels beside them with a reassuring hand on their shoulder and makes an emergency phone call.'},
  },
  {
    stem: 'One side of an adult’s face suddenly droops. What next?',
    correct: 'Call 911 immediately',
    feedback: 'One FAST sign is enough to call.',
    art: {src: strokeDroopCall, alt: 'An adult’s face shows one-sided drooping, with an inset close-up of the uneven mouth, while a helper beside them makes an emergency phone call.'},
  },
  {
    stem: 'Your grandparent’s speech suddenly becomes slurred, then returns to normal. What next?',
    correct: 'Call 911 and tell the dispatcher when the speech changes started',
    feedback: 'Stroke symptoms can improve and still need emergency help.',
    art: {src: speech, alt: 'A helper notes the time and calls for help.'},
  },
  {
    stem: 'A cyclist is fully awake after a fall but has neck pain. What next?',
    correct: 'Encourage them to stay still in a comfortable position and call 911',
    feedback: 'Minimise neck movement. Never force the person into a position.',
    art: {src: headspineCall, alt: 'A cyclist wearing a helmet lies still after a fall, their bicycle on the ground nearby, while a helper kneels at their head, keeps it steady and calls for an ambulance.'},
  },
  {
    stem: 'A person is unresponsive after a crash. You suspect a neck injury and 911 is on the line. What takes priority?',
    correct: 'Follow the dispatcher and make sure the airway is open',
    feedback: 'Opening the airway takes priority over limiting neck movement.',
    art: {src: headspineAirway, alt: 'A helper kneels at the head of an unresponsive adult lying on their back and gently opens their airway, fingertips under the chin and one hand at the forehead, moving the head as little as possible.'},
  },
];
export const feedbackArt = (q: Q) => matchFeedbackArt(matches, q);
