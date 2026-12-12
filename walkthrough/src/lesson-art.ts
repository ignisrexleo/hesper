import foundationsHandover from './art/foundations-handover.png';
import burnAdultCooling from './art/burn-adult-cooling.png';
import burnChildCooling from './art/burn-child-cooling.png';
import cprHands from './art/cpr-hands.png';
import cprRate from './art/adult-cpr-rate.png';
import seizureMouth from './art/seizure-nothing-mouth.png';
import shockCall from './art/shock-emergency-call.png';
import directPressure from './art/wound-direct-pressure.png';
import standClear from './art/aed-stand-clear.png';
import recoveryPose from './art/recovery-final-pose.png';
import recoveryArm from './art/recovery-arm-position.png';
import recoveryCheek from './art/recovery-hand-cheek.png';
import recoveryRoll from './art/recovery-roll-knee.png';
import anaphylaxisPosition from './art/anaphylaxis-position.png';
import asthmaReliever from './art/asthma-reliever.png';
import asthmaCall from './art/asthma-call.png';
import shockKeepWarm from './art/shock-keep-warm.png';
import recoveryMonitor from './art/recovery-monitor.png';
import adultBackBlows from './art/adult-back-blows.png';
import childAirway from './art/child-airway-check.png';
import childCompressions from './art/child-compressions.png';
import babyThumbs from './art/baby-thumb-compressions.png';
import babyAirway from './art/baby-airway-check.png';
import babyBreaths from './art/baby-breaths.png';
import injectorSite from './art/injector-outer-thigh.png';
import tourniquetPlace from './art/tourniquet-placement.png';
import infantBackBlows from './art/infant-back-blows.png';
import infantChestThrusts from './art/infant-chest-thrusts.png';
import aedPads from './art/aed-pad-placement.png';
import heartRest from './art/heart-rest.png';
import strokeFace from './art/stroke-face.png';
import strokeArms from './art/stroke-arms.png';
import seizureCushion from './art/seizure-cushion.png';
import seizureStay from './art/seizure-stay.png';
import diabeticSugar from './art/diabetic-sugar.png';
import diabeticRecheck from './art/diabetic-recheck.png';
import fractureSupport from './art/fracture-support.png';
import sprainColdpack from './art/sprain-coldpack.png';
import headspineCall from './art/headspine-call.png';
import headspineAirway from './art/headspine-airway.png';
import shockNeckStill from './art/shock-neck-still.png';
import electricMainsOff from './art/electric-mains-off.png';
import electricStayBack from './art/electric-stay-back.png';
import electricCheck from './art/electric-check.png';
import heatstrokeCool from './art/heatstroke-cool.png';
import hypothermiaWrap from './art/hypothermia-wrap.png';
import warmDrink from './art/warm-drink.png';
import poisonCall from './art/poison-call.png';
import chemicalEyeRinse from './art/chemical-eye-rinse.png';
import chemicalRinse from './art/chemical-rinse.png';
import drowningThrow from './art/drowning-throw.png';
import drowningAftercare from './art/drowning-aftercare.png';
import cprCheckResponse from './art/cpr-check-response.png';
import cprArmsStraight from './art/cpr-arms-straight.png';
import type {Card} from './cards';
import {originalUSArtStep} from './regional-training';
import call from './art/call-help.svg';
import aed from './art/aed-power.svg';
import cough from './art/c06-sc.png';
import abdominalThrusts from './art/abdominal-thrusts.png';
import childAed from './art/child-aed.png';
import childCheckResponse from './art/child-check-response.png';
import babyCheckResponse from './art/baby-check-response.png';
import infantRecovers from './art/infant-recovers.png';
import chokingCall from './art/choking-call.png';
import speech from './art/c13-sc.png';
import lowSugar from './art/no-food-drink.png';
import embeddedObject from './art/embedded-object.png';
import pressureDressing from './art/pressure-dressing.png';
import tourniquetApply from './art/tourniquet-apply.png';
import tourniquetTighten from './art/tourniquet-tighten.png';
import tourniquetSecond from './art/tourniquet-second.png';
import shockPressureCall from './art/shock-pressure-call.png';
import alertCabin from './art/alert-cabin-crew.png';
import alertVesselCrew from './art/alert-vessel-crew.png';
import vhfDistress from './art/vhf-distress-call.png';
import siteEmergency from './art/site-emergency-call.png';
import remotePlan from './art/remote-plan-activation.png';
import petNoseBreaths from './art/pet-nose-breaths.png';
import petMuzzle from './art/pet-muzzle.png';
type Art={src:string;dark?:string;alt:string};
// Exact current action, not old step position; revised steps fall back to text unless mapped again.
const burnAdultArt={src:burnAdultCooling,alt:'Cool running water from a tap lands on a small burned patch of an adult’s bare forearm and drains into the sink.'};
const burnChildArt={src:burnChildCooling,alt:'An adult steadies a seated child. Running water cools the injured arm over the sink while a dry blanket covers the child’s body and lap.'};
const foundationsHandoverArt={src:foundationsHandover,alt:'A first-aider points to a watch while explaining what happened to an arriving responder. The person who needs help is seated nearby.'};
const patterns:ReadonlyArray<[number,string,Art]>=[
 [28,'Tell the dispatcher or arriving responders exactly where you are, what happened, what changed, and what care you gave. Give times you actually know, and say if a time is an estimate or unknown.',foundationsHandoverArt],
 [28,'Tell the call handler or arriving responders exactly where you are, what happened, what changed, and what care you gave. Give times you actually know, and say if a time is an estimate or unknown.',foundationsHandoverArt],

 [24,'Cool the burn promptly under clean, cool running water for 5 to 20 minutes. If clean running water is not available, use a clean, cool compress. Do not use ice.',burnAdultArt],
 [24,'Cool the burn under cool running water for 20 minutes. Start as soon as possible. If running water is not available, use cool bottled water or a wet towel. Do not use ice.',burnAdultArt],
 [25,'With a child, cool only the affected skin and keep the rest of their body warm. Watch for signs that they are getting too cold. Do not put the child in a cold bath.',burnChildArt],
 [25,'Cool only the injured area on a baby or child. Keep the rest of their body warm. Do not put the whole child into a cold shower or bath.',burnChildArt],
 [1,'If they do not respond, call 999 immediately. Put the phone on speaker. If someone else is with you, ask them to call.',{src:call,alt:'A phone with the speaker on.'}],
 [3,'Use an AED as soon as one is available. Turn it on and follow its prompts.',{src:aed,alt:'An AED with the power button highlighted.'}],
 [6,'If someone is choking but can cough effectively, encourage them to cough. Stay with them and watch for the cough becoming ineffective.',{src:cough,alt:'An adult stays beside a child who is able to cough.'}],
 [13,'If known, tell the call handler when symptoms started. Stay with them and follow the call handler.',{src:speech,alt:'A helper notes the time and calls for help.'}],
 [18,'If they cannot swallow safely or are unresponsive, give nothing by mouth. If you are a bystander without glucagon or you do not know how to use it, call 999. Follow the call handler and check whether they are breathing normally.',{src:lowSugar,alt:'A symbol for no food or drink by mouth.'}],
 [3,'Make sure nobody touches the person while the AED analyses the rhythm or delivers a shock. Some AEDs deliver a shock automatically; others tell you to press a button.',{src:standClear,alt:'A crossed-out symbol shows hands staying off the person.'}],
 [8,'Call 999 for life-threatening bleeding. Ask someone else to make the call if they can.',{src:shockCall,alt:'A helper calls for an ambulance.'}],
 [8,'Apply firm, direct pressure to the bleeding site. Use a dressing if you have one or clean material if you do not.',{src:directPressure,alt:'A helper presses a folded dressing directly onto a bleeding thigh wound.'}],
 [8,'If something is stuck in the wound, do not pull it out. Apply pressure either side of it.',{src:embeddedObject,alt:'A first-aider kneels beside a seated casualty and presses firmly with both hands on either side of an object embedded in the casualty\'s forearm wound, keeping pressure around it without touching it.'}],
 [8,'Once the bleeding is controlled, apply a pressure dressing. If life-threatening bleeding from an arm or leg is not controlled by direct pressure, follow the call handler and see the tourniquet guidance.',{src:pressureDressing,alt:'A first-aider wraps a roller bandage firmly around a casualty\'s forearm over a wound dressing, spiralling it to secure a pressure dressing while the casualty supports the arm.'}],
 [9,'For life-threatening arm or leg bleeding not controlled by direct pressure, use a tourniquet as soon as possible if one is available. Make sure 999 has been called and follow the call handler.',{src:tourniquetApply,alt:'A kneeling helper applies a windlass tourniquet around a seated casualty\'s thigh above a bleeding shin wound, clear of the knee.'}],
 [9,'Tighten it until bleeding stops. It may hurt. Note the time it was applied and tell the ambulance crew.',{src:tourniquetTighten,alt:'A helper kneels and tightens a windlass tourniquet on a casualty\'s upper arm while the casualty winces.'}],
 [9,'Do not loosen it. Only a healthcare professional should release it. A second tourniquet may be needed above the first.',{src:tourniquetSecond,alt:'Close view of a casualty\'s thigh with two windlass tourniquets applied one above the other on the upper leg while a helper holds the second tourniquet\'s strap.'}],
 [8,'If someone is bleeding heavily, ask a helper to call the local emergency number while you help the injured person.',{src:shockCall,alt:'A helper calls for an ambulance.'}],
 [8,'Apply firm, direct pressure to the bleeding site. Use a first-aid dressing if there is one, or clean material if there is not.',{src:directPressure,alt:'A helper presses a folded dressing directly onto a bleeding thigh wound.'}],
 [9,'If direct pressure is controlling heavy bleeding, keep pressing on the wound while you get emergency help.',{src:directPressure,alt:'A helper presses a folded dressing directly onto a bleeding thigh wound.'}],
 [9,'If a dressing is available once the bleeding is controlled, apply a pressure dressing.',{src:pressureDressing,alt:'A first-aider wraps a roller bandage firmly around a casualty\'s forearm over a wound dressing, spiralling it to secure a pressure dressing while the casualty supports the arm.'}],
 [9,'Keep the emergency call handler updated and follow their instructions. Tell them if the bleeding starts again.',{src:shockCall,alt:'A helper calls for an ambulance.'}],
 [8,'You are a passenger on a commercial flight in the air. Someone is bleeding heavily. Alert cabin crew immediately.',{src:alertCabin,alt:'A seated airliner passenger raises one hand to alert a cabin crew member who leans toward them in the aisle.'}],
 [8,'Follow the cabin crew\u2019s instructions and tell them if the bleeding changes.',{src:alertCabin,alt:'A seated airliner passenger raises one hand to alert a cabin crew member who leans toward them in the aisle.'}],
 [8,'You are a passenger on a crewed vessel at sea. Someone is bleeding heavily. Alert the vessel\u2019s crew immediately.',{src:alertVesselCrew,alt:'A passenger on a boat deck waves an arm to alert a uniformed crew member who hurries toward them.'}],
 [8,'Follow the crew\u2019s instructions and tell them if the bleeding changes.',{src:alertVesselCrew,alt:'A passenger on a boat deck waves an arm to alert a uniformed crew member who hurries toward them.'}],
 [8,'You are operating a boat in UK waters. The boat has a working marine VHF radio. Someone is bleeding heavily. Use the marine VHF distress procedure to alert the Coastguard on Channel 16.',{src:vhfDistress,alt:'A boat operator at the helm speaks into a marine VHF radio handset, the fixed radio unit mounted at the console.'}],
 [8,'Follow Coastguard instructions.',{src:vhfDistress,alt:'A boat operator at the helm speaks into a marine VHF radio handset, the fixed radio unit mounted at the console.'}],
 [8,'You are on a UK offshore installation with a site emergency plan. Someone is bleeding heavily. Activate the site emergency plan to reach the medic or first-aider.',{src:siteEmergency,alt:'A worker in a hard hat on an offshore installation speaks into a wall-mounted emergency telephone at a call point.'}],
 [8,'Follow the site emergency team\u2019s instructions.',{src:siteEmergency,alt:'A worker in a hard hat on an offshore installation speaks into a wall-mounted emergency telephone at a call point.'}],
 [8,'You are in a remote area with no phone signal. Your group has an agreed emergency plan and a working way to use it. Someone is bleeding heavily. Activate the agreed emergency plan now.',{src:remotePlan,alt:'A hiker kneels on open hillside operating a small handheld satellite communicator with an antenna, a backpack beside them.'}],
 [8,'Use the group\u2019s agreed procedure to report your location, what happened and what help you need.',{src:remotePlan,alt:'A hiker kneels on open hillside operating a small handheld satellite communicator with an antenna, a backpack beside them.'}],
 [11,'Call 999 and describe what happened. If a helper is present, have them call while you treat an obvious cause, such as severe bleeding.',{src:shockCall,alt:'A helper calls for an ambulance.'}],
 [4,'Check it is safe. Speak to the child and gently touch them to check for a response.',{src:childCheckResponse,alt:'A child lies on their back while an adult kneels beside them, leans over and speaks to them, gently touching their shoulder to check for a response.'}],
 [4,'If they do not respond, call 999 immediately on speaker and follow the call handler.',{src:call,alt:'A phone with the speaker on.'}],
 [5,'Check it is safe. Speak to and gently touch the baby to check for a response.',{src:babyCheckResponse,alt:'A baby lies on their back on a firm surface while an adult kneels beside them, leans over and speaks to the baby, gently touching the baby’s shoulder to check for a response.'}],
 [5,'If there is no response, call 999 immediately on speaker and follow the call handler.',{src:call,alt:'A phone with the speaker on.'}],
 [10,'If you find someone who does not respond, call 999 on speaker and check their breathing. Follow the call handler.',{src:call,alt:'A phone with the speaker on.'}],
 [10,'Tilt their head gently back and lift the chin to keep the airway open. Use the hand beneath their cheek for support.',{src:recoveryPose,alt:'An adult lies on their side in the recovery position: head tilted back with the cheek resting on the back of the hand, the other arm out in front, and the upper knee bent to brace them.'}],
 [4,'Open the airway by tilting the head and lifting the chin. Check for normal breathing for no more than 10 seconds.',{src:childAirway,alt:'A child lies on their back while a rescuer kneels at their head, one hand on the forehead tilting the head back and fingertips lifting the chin, cheek close to the child’s mouth to look, listen and feel for breathing.'}],
 [4,'Immediately start compressions with one or two hands over the lower half of the breastbone. Press at least one third of the chest depth at 100 to 120 a minute, allowing full recoil.',{src:childCompressions,alt:'A child lies on their back on a firm floor while a rescuer kneels beside their chest and presses with the heel of one hand on the lower half of the breastbone, arm straight and shoulder over the hand.'}],
 [5,'Encircle the chest with both hands. Press with both thumbs over the lower half of the breastbone. Use a firm surface if immediately available.',{src:babyThumbs,alt:'A baby lies on their back on a firm surface while a rescuer encircles the baby’s chest with both hands and presses with both thumbs side by side on the lower half of the breastbone.'}],
 [5,'Keep their head in a neutral position. Lift the chin gently from the chin bone and check for normal breathing for no more than 10 seconds.',{src:babyAirway,alt:'A baby lies on their back with the head in a neutral position while a rescuer rests one hand lightly on the forehead, lifts the chin gently from the chin bone with two fingertips, and holds their cheek close to the baby’s mouth and nose to look, listen and feel for breathing.'}],
 [10,'Stay with them and keep checking breathing. If breathing becomes abnormal, start CPR and follow the call handler.',{src:recoveryMonitor,alt:'A rescuer kneels calmly beside an adult lying on their side in the full recovery position, watching their face and chest to keep checking their breathing.'}],
 [5,'If they are not breathing normally, give 5 initial breaths. Cover the mouth and nose with your mouth. Give each over about 1 second, just enough to make the chest rise.',{src:babyBreaths,alt:'A rescuer leans over a baby lying on their back with the head in a neutral position and seals their mouth over both the baby’s mouth and nose to give a breath, one hand cradling the back of the baby’s head and the other resting on the baby’s chest.'}],
 [7,'If the baby becomes unresponsive, make sure help is on the way, follow the call handler and start baby CPR with 5 rescue breaths.',{src:babyBreaths,alt:'A rescuer leans over a baby lying on their back with the head in a neutral position and seals their mouth over both the baby’s mouth and nose to give a breath, one hand cradling the back of the baby’s head and the other resting on the baby’s chest.'}],
 [17,'If you think someone is having anaphylaxis, help them use their adrenaline auto-injector straight away if available. Follow the instructions on the device. It goes into the outer thigh.',{src:injectorSite,alt:'Close-up of an injector held against the side of the thigh, between the hip and knee. Injector designs vary; follow the instructions on the device.'}],
 [17,'Call 999 and say you think they are having anaphylaxis.',{src:shockCall,alt:'A helper calls for an ambulance.'}],
 [17,'Help them lie down. If they struggle to breathe, let them raise their shoulders or sit up slowly with their legs extended. If pregnant, lie on the left side. Do not let them stand or walk.',{src:anaphylaxisPosition,alt:'A person who is struggling to breathe sits on the floor with their upper body propped up on their arms behind them, shoulders raised and legs stretched out flat in front, while a helper supports their shoulder.'}],
 [15,'Help them use their own reliever and follow their personal asthma action plan, including any different maximum dose.',{src:asthmaReliever,alt:'A person sits upright in a chair during an asthma attack while a helper beside them holds their own reliever inhaler ready, an arm around their shoulder.'}],
 [15,'Call 999 if they get worse at any time, are no better after the maximum dose, or have no inhaler.',{src:asthmaCall,alt:'A person sits upright in a chair struggling to breathe while a helper kneels beside them making an emergency call on a phone, a hand on their shoulder. There is no inhaler in the scene.'}],
 [11,'Keep them warm and keep checking that they respond and breathe normally. Follow the call handler if they stop responding or breathing normally.',{src:shockKeepWarm,alt:'A casualty lies covered with a blanket while a helper kneels beside them, keeping pressure on a bleeding forearm wound and checking on them.'}],
 [12,'Call 999 immediately. Help them rest in a comfortable supported sitting position.',{src:heartRest,alt:'A casualty sits propped half-sitting against a wall with a cushion, knees bent and one hand on their chest, looking sweaty, while a helper kneels beside them with a reassuring hand on their shoulder and makes an emergency phone call.'}],
 [13,'If you suspect a stroke, check the person’s face: can they smile? Is one side drooping?',{src:strokeFace,alt:'A seated adult tries to smile but one side of their mouth droops down while the other side lifts, showing one-sided facial weakness, while a helper leans in and watches their face closely.'}],
 [13,'Arms: can they raise both arms and keep them up?',{src:strokeArms,alt:'A seated adult holds one arm out level with the palm up while the other arm drifts down across their body, showing one-sided arm weakness, while a helper watches.'}],
 [14,'If someone has a seizure, note when it starts. Move hazards away and cushion their head if they are on the ground. Only move the person if they are in danger.',{src:seizureCushion,alt:'An adult lies on the ground having a seizure while a helper kneels and slides a folded jacket under their head to cushion it, with a chair and bag moved away from them.'}],
 [14,'When the convulsions stop, check breathing. If unresponsive but breathing normally and there is no suspected trauma, put them on their side. If they are not breathing normally, call 999 if not already connected, start CPR and follow the call handler.',{src:recoveryPose,alt:'An adult lies on their side in the recovery position: head tilted back with the cheek resting on the back of the hand, the other arm out in front, and the upper knee bent to brace them.'}],
 [14,'Call 999 for a first seizure; a seizure longer than usual, or over 5 minutes if you do not know what is usual; repeated seizures without regaining consciousness; no full recovery; serious injury; or difficulty breathing afterwards.',{src:shockCall,alt:'A helper calls for an ambulance.'}],
 [14,'Stay with them and note when it ends. If they have a known care plan and you are trained to follow it, follow that plan.',{src:seizureStay,alt:'An adult lies on their side recovering after a seizure while a helper kneels beside them with a reassuring hand near their shoulder, checking their wristwatch to note the time.'}],
 [18,'If they are fully awake and can swallow safely, give a fast source of sugar, such as a small glass of fruit juice, and follow their usual treatment plan.',{src:diabeticSugar,alt:'A sweaty, trembling man sits looking confused while a woman beside him offers fast sugar, holding out glucose tablets with a small glass of juice on the table.'}],
 [18,'If they can test their blood sugar, recheck it after 10 to 15 minutes. If it is still below 4 mmol/L, follow the plan or NHS guidance to repeat treatment. Once it is above 4 mmol/L and they feel better, give a longer-lasting carbohydrate or a meal if due.',{src:diabeticRecheck,alt:'A seated adult, awake and calm, checks their blood sugar with a small glucose meter and a test strip on their fingertip, a small glass of juice on the table beside them.'}],
 [16,'If someone may have a fracture or sprain, keep the injured part still and support it in the position you found it. Do not try to straighten it.',{src:fractureSupport,alt:'A seated casualty holds their injured wrist still while a helper crouches beside them, gently supporting their hand and calling for medical help on the phone.'}],
 [16,'Call 999 for a bone through the skin, suspected long-bone, back, neck or pelvis fracture, heavy bleeding, or if the injured person cannot be moved safely.',{src:shockCall,alt:'A helper calls for an ambulance.'}],
 [16,'For a milder sprain, protect and rest the area. If suitable, wrap a cold pack in a cloth and use it for up to 20 minutes. Seek urgent NHS advice if pain is severe or they cannot bear weight.',{src:sprainColdpack,alt:'A seated runner with one shoe off rests while a helper kneels and holds a cloth-wrapped cold pack against their ankle.'}],
 [19,'If someone has had a serious fall, crash, dive or similar injury, suspect a neck or spine injury and call 999.',{src:headspineCall,alt:'A cyclist wearing a helmet lies still after a fall, their bicycle on the ground nearby, while a helper kneels at their head, keeps it steady and calls for an ambulance.'}],
 [19,'If they are awake and alert, encourage them to keep their neck still in a comfortable, stable position. Do not force a position.',{src:shockNeckStill,alt:'A casualty lies still on their back while a helper kneels at their head and holds it steady with both hands, one on each side, keeping the neck straight. A phone on speaker lies nearby.'}],
 [19,'If they do not respond, follow the call handler and check their breathing. Opening the airway takes priority over keeping the neck still.',{src:headspineAirway,alt:'A helper kneels at the head of an unresponsive adult lying on their back and gently opens their airway, fingertips under the chin and one hand at the forehead, moving the head as little as possible.'}],
 [19,'If they are unresponsive and not breathing normally, start CPR and follow the call handler.',{src:cprHands,alt:'A rescuer kneels beside an adult on their back, the heel of one hand on the centre of the chest with the other hand on top and fingers interlocked, arms straight and shoulders over the hands.'}],
 [20,'Do not touch anyone still in contact with electricity. Call 999 and report the electrical hazard.',{src:shockCall,alt:'A helper calls for an ambulance.'}],
 [20,'For a household electrical source, switch it off only if you can safely reach the mains or switch without approaching the hazard.',{src:electricMainsOff,alt:'A person is still in contact with a sparking household appliance while a helper stands well away from them and switches off the power at the mains breaker panel.'}],
 [20,'Do not approach an active high-voltage or unknown source, including a fallen power line. Keep others away. If you cannot safely switch off the power, stay back and follow directions from the emergency services.',{src:electricStayBack,alt:'A fallen power line lies on the ground while an adult stands well back at a safe distance, one hand raised to keep another person away and a phone held to their ear.'}],
 [20,'Only when it is safe, check response and breathing and follow the call handler.',{src:electricCheck,alt:'A helper kneels beside an adult lying on their back, one hand on their shoulder, leaning their head close to the casualty\'s face to look, listen and feel for breathing.'}],
 [21,'If someone has heat exhaustion, move them somewhere cool, remove unnecessary clothing and cool their skin. Offer water or a rehydration drink only if they are alert and able to swallow.',{src:heatstrokeCool,alt:'A helper cools an overheated runner sitting on the ground, pressing a wet cloth to their forehead with water bottles ready, while another helper phones for help.'}],
 [21,'Call 999 for suspected heatstroke, such as overheating with confusion and poor coordination, or if they are still unwell after 30 minutes of active cooling. Keep cooling and follow the call handler.',{src:shockCall,alt:'A helper calls for an ambulance.'}],
 [21,'If someone may have hypothermia, call 999. Get that person to shelter if possible, remove wet clothing and insulate them with dry layers or blankets, including their head.',{src:hypothermiaWrap,alt:'A helper kneels beside a seated hiker and wraps them snugly in a dry blanket that also covers their head, a pile of removed wet clothing lying to one side.'}],
 [21,'Offer a warm non-alcoholic drink only if they are fully awake and can swallow. Do not rub their limbs or use direct heat.',{src:warmDrink,alt:'A person wrapped in a warm blanket, fully awake, sips from a warm mug held in both hands while a helper sits nearby watching them.'}],
 [23,'If someone is in trouble in the water, do not enter unless you are trained in water rescue. Call 999 for professional help. From land, reach or throw something that floats if you can do so safely.',{src:drowningThrow,alt:'A rescuer stands safely on a riverbank, one foot braced, throwing a ring-shaped life buoy on a rope toward a person in the water who reaches for it.'}],
 [23,'If an AED is available, dry the chest quickly and follow its prompts. Ask a helper to get the AED so you can continue CPR.',{src:aedPads,alt:'An adult bare chest with one AED pad below the right collarbone and the other pad on the left side of the chest below the armpit.'}],
 [23,'If they are breathing normally, keep them warm and watch for any change. Seek medical advice after drowning, even if they seem well.',{src:drowningAftercare,alt:'A person rescued from the water sits wrapped in a warm blanket at the water\'s edge while a lifeguard supports them and a paramedic kneels nearby with a medical bag.'}],
 [1,'If an adult collapses, check that it is safe to approach. Speak loudly and gently touch their shoulder to check if they respond.',{src:cprCheckResponse,alt:'A rescuer kneels beside a collapsed adult lying on their back, one hand gently tapping their shoulder, mouth open as they speak loudly to them.'}],
 [1,'Check their breathing while the call connects. Occasional gasps, slow or laboured breathing, and panting are not normal. Follow the call handler.',{src:electricCheck,alt:'A helper kneels beside an adult lying on their back, one hand on their shoulder, leaning their head close to the casualty\'s face to look, listen and feel for breathing.'}],
 [1,'If they are not breathing normally, start CPR immediately. Ask another person to get an AED if one is available.',{src:cprHands,alt:'A rescuer kneels beside an adult on their back, the heel of one hand on the centre of the chest with the other hand on top and fingers interlocked, arms straight and shoulders over the hands.'}],
 [2,'Keep your arms straight with your shoulders directly over your hands.',{src:cprArmsStraight,alt:'A rescuer kneels beside an adult lying on their back and presses on the centre of their chest with both hands, arms straight and vertical, shoulders directly over their hands.'}],
 [2,'If you are not trained to give breaths, keep giving compressions. Follow the 999 call handler and any AED prompts.',{src:cprHands,alt:'A rescuer kneels beside an adult on their back, the heel of one hand on the centre of the chest with the other hand on top and fingers interlocked, arms straight and shoulders over the hands.'}],
 [3,'Restart chest compressions immediately after a shock, or if no shock is indicated. Continue to follow the AED prompts.',{src:cprHands,alt:'A rescuer kneels beside an adult on their back, the heel of one hand on the centre of the chest with the other hand on top and fingers interlocked, arms straight and shoulders over the hands.'}],
 [10,'If they breathe normally, do not need CPR, and there is no suspected trauma, use the recovery position.',{src:recoveryPose,alt:'An adult lies on their side in the recovery position: head tilted back with the cheek resting on the back of the hand, the other arm out in front, and the upper knee bent to brace them.'}],
 [10,'Do not use routine recovery positioning if they are only gasping or if you suspect trauma. Follow the call handler.',{src:electricCheck,alt:'A helper kneels beside an adult lying on their back, one hand on their shoulder, leaning their head close to the casualty\'s face to look, listen and feel for breathing.'}],
 [6,'Do not use abdominal thrusts if the person is pregnant. If pregnant or you cannot get your arms around them, call 999 and follow the call handler.',{src:shockCall,alt:'A helper calls for an ambulance.'}],
 [6,'For an adult who can receive abdominal thrusts, call 999 if the first round of abdominal thrusts does not clear the blockage. For a child, call or ask someone to call as soon as possible.',{src:chokingCall,alt:'A rescuer stands behind a choking adult who leans forward with a hand at their throat, supporting their chest, while a second helper nearby phones for help.'}],
 [6,'While they respond and the blockage remains, alternate up to 5 back blows and up to 5 thrusts. Stop once it clears. Do not sweep inside the mouth blindly.',{src:abdominalThrusts,alt:'A rescuer stands behind a choking adult who leans forward, arms around the waist, one fist placed between the navel and the end of the breastbone with the other hand clasping it to pull inwards and upwards.'}],
 [6,'If they become unresponsive, make sure emergency help is on the way and start age-appropriate CPR. Adults treated with abdominal thrusts or chest compressions for choking should be assessed by a healthcare professional.',{src:cprHands,alt:'A rescuer kneels beside an adult on their back, the heel of one hand on the centre of the chest with the other hand on top and fingers interlocked, arms straight and shoulders over the hands.'}],
 [4,'Follow the call handler. If giving breaths and not specifically trained in paediatric basic life support, use 30 compressions to 2 breaths. If specifically trained, use 15 to 2. If you cannot give breaths, follow the call handler and give chest compressions.',{src:childCompressions,alt:'A child lies on their back on a firm floor while a rescuer kneels beside their chest and presses with the heel of one hand on the lower half of the breastbone, arm straight and shoulder over the hand.'}],
 [4,'Ask another person to fetch an AED if available. Turn it on and follow its prompts. If the child weighs under 25 kg (about 8 years), use child mode if available; otherwise use standard mode. If you are alone, calling and starting CPR come first.',{src:childAed,alt:'A child lies on their back with AED pads attached while one rescuer gives a rescue breath and a second rescuer kneels at an open AED, following its prompts.'}],
 [5,'Press at least one third of the chest depth at 100 to 120 a minute and let the chest rise fully. Follow the call handler for cycles of compressions and breaths and for AED use.',{src:babyThumbs,alt:'A baby lies on their back on a firm surface while a rescuer encircles the baby’s chest with both hands and presses with both thumbs side by side on the lower half of the breastbone.'}],
 [7,'While they respond and the blockage remains, alternate the blows and thrusts. Stop if effective coughing, loud breathing or crying returns. Never use abdominal thrusts or sweep inside the mouth blindly.',{src:infantRecovers,alt:'A seated adult supports a baby face down along the forearm with the head supported below the chest, pausing to watch as the baby coughs and cries, recovering.'}],
 [6,'If the cough is ineffective or they cannot cough, lean them forward and give up to 5 sharp back blows between the shoulder blades. If the blockage remains and abdominal thrusts are suitable, give up to 5. Stand behind them and lean them forward. Put your fist between the navel and the end of the breastbone, hold it with your other hand, and pull sharply inwards and upwards.',{src:adultBackBlows,alt:'A choking adult leans well forward while a rescuer stands beside them and gives a sharp back blow with the heel of one hand between the shoulder blades, the other hand supporting the casualty’s chest.'}],
 [10,'Kneel beside them and straighten their legs. Place their nearer arm at a right angle to their body, with elbow bent and palm up.',{src:recoveryArm,alt:'A casualty lies on their back while a rescuer kneels beside them, placing the nearer arm out at a right angle with the elbow bent and the palm facing up.'}],
 [10,'Bring their farther arm across their chest. Hold the back of that hand against the cheek nearest you.',{src:recoveryCheek,alt:'A rescuer brings the casualty’s farther arm across their chest and holds the back of that hand against the cheek nearest the rescuer.'}],
 [10,'With your free hand, bend their farther knee until their foot is flat. Keeping their hand against their cheek, pull the knee gently towards you to roll them onto their side. Adjust their top leg to a right angle.',{src:recoveryRoll,alt:'A rescuer bends the casualty’s farther knee until the foot is flat, keeps the hand against the cheek and pulls the knee towards themselves to roll the casualty onto their side.'}],
 [13,"Time: call 999 if you suspect a stroke, even if only one sign is present or the symptoms improve.",{src:shockCall,alt:"A helper calls for an ambulance."}],
 [14,"Do not hold them down or put anything in their mouth. Do not give food or drink until fully recovered.",{src:seizureMouth,alt:"A crossed-out symbol shows that nothing should be put in the person’s mouth."}],
 [22,'Do not enter unsafe fumes or put yourself at risk. If someone may have been exposed to a harmful substance, call 999. Call NHS 111 if you are unsure whether the substance is harmful.',{src:shockCall,alt:'A helper calls for an ambulance.'}],
 [22,"Keep any container or information about the substance if safe, but do not delay the call. Do not make them vomit or give them food or drink.",{src:lowSugar,alt:"A symbol for no food or drink by mouth."}],
 [22,'If they do not respond, follow the call handler and check breathing. Start CPR if they are not breathing normally.',{src:electricCheck,alt:'A helper kneels beside an adult lying on their back, one hand on their shoulder, leaning their head close to the casualty\'s face to look, listen and feel for breathing.'}],
 [22,'For a strong chemical in the eye, get emergency help and rinse immediately with plenty of clean water. NHS eye guidance says at least 20 minutes and to keep rinsing while waiting for help.',{src:chemicalEyeRinse,alt:'A worker leans over an emergency basin rinsing their eye under a steady stream of clean water while a colleague stands nearby phoning for emergency help.'}],
 [22,'For suspected chemical burns on the skin, call 999 and follow the call handler. NHS chemical-burn guidance covers protecting yourself, removing contamination and prolonged rinsing.',{src:chemicalRinse,alt:'A person holds their forearm and hand under a stream of running tap water at a sink, sleeve rolled up, rinsing their skin thoroughly.'}],
 [2,'To start chest compressions, kneel beside the adult. Put the heel of one hand on the lower half of the breastbone, in the centre of the chest. Put the other hand on top and interlock your fingers.',{src:cprHands,alt:'A rescuer kneels beside an adult on their back, the heel of one hand on the centre of the chest with the other hand on top and fingers interlocked, arms straight and shoulders over the hands.'}],
 [7,'If the baby suddenly cannot cry, cough effectively or breathe, call 999 or ask someone to call as soon as possible.',{src:shockCall,alt:'A helper calls for an ambulance.'}],
 [7,'Give up to 5 sharp blows between the shoulder blades.',{src:infantBackBlows,alt:'A seated adult supports a baby face down along the forearm with the head held lower than the chest while giving a sharp blow between the shoulder blades.'}],
 [7,'If the blockage remains, turn the baby onto their back on your knees. Encircle their chest with your hands and use both thumbs to give up to 5 sharp chest thrusts over the lower half of the breastbone.',{src:infantChestThrusts,alt:'A baby lies on its back across a carer’s knees while both hands encircle its chest and both thumbs press the lower half of the breastbone.'}],
 [9,'Place the tourniquet 5 to 7 cm above the wound, not over a joint.',{src:tourniquetPlace,alt:'A leg with a bleeding wound on the shin and a windlass tourniquet wrapped above the wound, clear of the knee joint.'}],
 [3,'Put the pads on the bare chest in the positions shown on the pads or device. If another rescuer is present, they can continue compressions while you attach the pads.',{src:aedPads,alt:'An adult bare chest with one AED pad below the right collarbone and the other pad on the left side of the chest below the armpit.'}],
 [65,'If they are not breathing normally, start CPR now. Lay them on their side, or on their back if they are barrel-chested. Give 30 chest compressions at 100 to 120 a minute, then 2 gentle breaths into their nose with their mouth held closed and their head and neck in line with the spine. Keep cycling 30 compressions to 2 breaths without stopping to look for a heartbeat.',{src:petNoseBreaths,alt:'A person kneels beside a dog lying on its side, one hand holding the dog’s mouth closed at the muzzle while their mouth seals over the dog’s nose to give a breath, the other hand resting on the dog’s chest to feel it rise.'}],
 [63,'If a dog may bite, put on a soft muzzle before you touch them. Loop a strip of cloth, gauze or a lead around their muzzle, tie it under the chin, then behind the ears. Never muzzle a pet that is vomiting, struggling to breathe or having a seizure.',{src:petMuzzle,alt:'A person kneels beside a seated dog and ties a soft cloth strip around the dog’s muzzle: the cloth loops around the snout with a knot under the chin, and the ends tie behind the dog’s ears.'}],
 [2,'Press down 5 to 6 cm at 100 to 120 compressions a minute. Let the chest come all the way back up each time.',{src:cprRate,alt:'A stopwatch reads 100 to 120 a minute.'}],
];
export function lessonArt(card:Card,i:number){return patterns.find(([n,text])=>n===card.n&&(originalUSArtStep(card,i)??card.steps[i])===text)?.[2];}
