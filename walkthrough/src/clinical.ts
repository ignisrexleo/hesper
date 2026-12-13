import {petBasics} from './pets-training.ts';
import {ukChemicalBurn} from './chemical-burn-training.ts';
import {ukStrokeDepth} from './stroke-depth-training.ts';
import {ukCarePlan} from './care-plan-training.ts';
import {ukChildFracture} from './child-fracture-training.ts';
import {ukHeatColdAge} from './heat-cold-age-training.ts';
import {ukFractureDepth} from './fracture-depth-training.ts';
import {ukMarineSting} from './marine-sting-training.ts';
import {ukCarbonMonoxide,ukButtonBattery} from './poisoning-depth-training.ts';
import {ukSnakebite} from './snakebite-training.ts';
import {ukHipFracture} from './hip-fracture-training.ts';
import {ukChildConcussion} from './child-concussion-training.ts';
import {ukMouthBleeding} from './mouth-bleeding-training.ts';
import {ukFrostbite} from './frostbite-training.ts';
import {ukMajorInjury} from './major-injury-training.ts';
import {ukEyeInjury} from './eye-injury-training.ts';
import {ukFaceInjury} from './face-injury-training.ts';
import {ukHumanAnimalBite} from './human-animal-bite-training.ts';
import {ukChildIllness} from './child-illness-training.ts';
import {ukOlderAdultHeadInjury} from './older-adult-head-injury-training.ts';
import {ukChildSeizure} from './child-seizure-training.ts';
import {ukBitesStings} from './bites-stings-training.ts';
import {ukMinorInjuries} from './minor-injuries-training.ts';
import {ukFainting} from './fainting-training.ts';
import {ukOverdose} from './overdose-training.ts';
import {ukFoundations} from './foundations-training.ts';
import {ukBurns} from './burns-training.ts';
import type { Card, Q } from './cards';
export const DRAFT_VERSION = 'uk-draft-v1';
const q = (q: string, right: string, wrong1: string, wrong2: string, why: string): Q => ({ q, o: [right, wrong1, wrong2], a: 0, why });
const card = (n: number, title: string, topic: string, who: string, steps: string[], tap: Q, sc: Q, x?: Q): Card => ({ n, title, topic, who, steps, tap, sc, ...(x ? {x} : {}) });
export const CLINICAL_DRAFT: Partial<Record<string, Card[]>> = {pets:petBasics,'major-injury':ukMajorInjury,'eye-injury':ukEyeInjury,'face-injury':[...ukFaceInjury,ukMouthBleeding],'child-illness':ukChildIllness,burns:[...ukBurns,ukChemicalBurn],'opioid-overdose':ukOverdose,fainting:ukFainting,'minor-injuries':ukMinorInjuries,'bites-stings':[...ukBitesStings,ukHumanAnimalBite,ukSnakebite,ukMarineSting],'first-aider':[...ukFoundations,ukCarePlan],seizures: [
  {
    n: 14, title: 'Seizure: Protect, time and check breathing', topic: 'Seizures', who: 'Adult',
    steps: [
      'If someone has a seizure, note when it starts. Move hazards away and cushion their head if they are on the ground. Only move the person if they are in danger.',
      'Do not hold them down or put anything in their mouth. Do not give food or drink until fully recovered.',
      'When the convulsions stop, check breathing. If unresponsive but breathing normally and there is no suspected trauma, put them on their side. If they are not breathing normally, call 999 if not already connected, start CPR and follow the call handler.',
      'Call 999 for a first seizure; a seizure longer than usual, or over 5 minutes if you do not know what is usual; repeated seizures without regaining consciousness; no full recovery; serious injury; or difficulty breathing afterwards.',
      'Stay with them and note when it ends. If they have a known care plan and you are trained to follow it, follow that plan.',
    ],
    tap: {q:'Someone is having a seizure. What should you avoid?',o:['Putting anything in their mouth','Noting when the seizure starts','Cushioning their head on the ground'],a:0,why:'Do not put anything in their mouth or try to restrain them.'},
    sc: {q:'An adult has been having a seizure for more than five minutes. You do not know how long their seizures usually last. What next?',o:['Call 999, keep them safe and follow the call handler','Hold their arms and legs still','Call 999 and give them a drink'],a:0,why:'When their usual seizure length is unknown, a seizure lasting more than five minutes needs emergency help.'},
    x: {q:'A person’s seizure stops. They do not respond and are only gasping. 999 is on speaker. What now?',o:['Start CPR and follow the call handler','Put them on their side and wait','Give them a drink'],a:0,why:'Gasping is not normal breathing. Start CPR.'},
  },
  ukChildSeizure,
],
'head-spine': [
card(19, 'Head and spine: Keep still and prioritise the airway', 'Head and spine', 'Adult', [
  'If someone has had a serious fall, crash, dive or similar injury, suspect a neck or spine injury and call 999.',
  'If they are awake and alert, encourage them to keep their neck still in a comfortable, stable position. Do not force a position.',
  'If they do not respond, follow the call handler and check their breathing. Opening the airway takes priority over keeping the neck still.',
  'If they are unresponsive and not breathing normally, start CPR and follow the call handler.',
], q('A cyclist is fully awake after a fall but has neck pain. What next?', 'Encourage them to stay still in a comfortable position and call 999', 'Turn their head to check the pain', 'Help them sit up straight and call 999 only if the pain worsens', 'Minimise neck movement. Never force the person into a position.'), q('A person is unresponsive after a crash. You suspect a neck injury and 999 is on the line. What takes priority?', 'Follow the call handler and make sure the airway is open', 'Keep their head motionless even if their airway is blocked', 'Give them a drink', 'Opening the airway takes priority over limiting neck movement.')),
ukOlderAdultHeadInjury,
ukChildConcussion
],
'electric': [
card(20, 'Electric shock: Keep back until safe', 'Electric shock', 'Adult', [
  'Do not touch anyone still in contact with electricity. Call 999 and report the electrical hazard.',
  'For a household electrical source, switch it off only if you can safely reach the mains or switch without approaching the hazard.',
  'Do not approach an active high-voltage or unknown source, including a fallen power line. Keep others away. If you cannot safely switch off the power, stay back and follow directions from the emergency services.',
  'Only when it is safe, check response and breathing and follow the call handler.',
], q('A person is in contact with a faulty household appliance. The mains switch is safely reachable away from the danger. What can you do?', 'Switch it off without touching the person or appliance and get emergency help', 'Pull the person away from it by their arm', 'Pour a bucket of water over the appliance', 'Cut household power only if you can reach the switch safely. Do not touch them until safe.'), q('Someone has collapsed next to a fallen power line. What next?', 'Stay clear, keep others back and call 999', 'Move the line with a dry wooden object', 'Stay clear and call NHS 111 for advice first', 'Do not approach an active or unknown source. Report the electrical danger to emergency services.'))
],
'heat-cold': [
card(21, 'Heat and cold: Recognise when to call', 'Heat and cold', 'Adult', [
  'If someone has heat exhaustion, move them somewhere cool, remove unnecessary clothing and cool their skin. Offer water or a rehydration drink only if they are alert and able to swallow.',
  'Call 999 for suspected heatstroke, such as overheating with confusion and poor coordination, or if they are still unwell after 30 minutes of active cooling. Keep cooling and follow the call handler.',
  'If someone may have hypothermia, call 999. Get that person to shelter if possible, remove wet clothing and insulate them with dry layers or blankets, including their head.',
  'Offer a warm non-alcoholic drink only if they are fully awake and can swallow. Do not rub their limbs or use direct heat.',
], q('A runner is very hot, confused and stumbling. What next?', 'Call 999 now and start cooling', 'Call 999 and wait for help before starting any cooling', 'Wait 30 minutes before calling', 'Confusion with overheating can mean heatstroke. Call now and cool them.'), q('A hiker has wet clothes, is shivering and slurring their words. What next?', 'Call for emergency help, shelter them and wrap them in dry layers', 'Call a family member to bring dry clothes before helping', 'Rub their arms and legs or give alcohol', 'Suspected hypothermia needs immediate medical help. Keep them warm while help is on the way.')),
ukFrostbite,ukHeatColdAge
],
'cpr-adult': [
card(1, 'Check, call, check breathing', 'CPR', 'Adult', [
  'If an adult collapses, check that it is safe to approach. Speak loudly and gently touch their shoulder to check if they respond.',
  'If they do not respond, call 999 immediately. Put the phone on speaker. If someone else is with you, ask them to call.',
  'Check their breathing while the call connects. Occasional gasps, slow or laboured breathing, and panting are not normal. Follow the call handler.',
  'If they are not breathing normally, start CPR immediately. Ask another person to get an AED if one is available.',
], q('It is safe to approach an adult who has collapsed, but they do not respond. What next?', 'Call 999 immediately and check breathing while the call connects', 'Check breathing first and call only if it is abnormal', 'Call 999 and wait outside to guide the ambulance in', 'Call as soon as you find they do not respond. Check breathing as the call connects.'), q('An adult collapses in a shop. They do not respond and only gasp every few seconds. Emergency help has not been called. What next?', 'Call 999 on speaker and start CPR', 'Put them on their side and wait', 'Call 999 on speaker and wait to see if the gasping settles', 'Gasping is not normal breathing. Call immediately and start CPR.')),
card(2, 'Adult CPR: Push hard and fast', 'CPR', 'Adult', [
  'To start chest compressions, kneel beside the adult. Put the heel of one hand on the lower half of the breastbone, in the centre of the chest. Put the other hand on top and interlock your fingers.',
  'Keep your arms straight with your shoulders directly over your hands.',
  'Press down 5 to 6 cm at 100 to 120 compressions a minute. Let the chest come all the way back up each time.',
  'If you are trained to give rescue breaths, alternate 30 compressions with 2 breaths. Give just enough air for their chest to start rising.',
  'If you are not trained to give breaths, keep giving compressions. Follow the 999 call handler and any AED prompts.',
], q('How deep and how fast are adult compressions?', '5 to 6 cm, 100 to 120 a minute', '2 cm, about 60 a minute', '10 cm, as fast as possible', 'Use 5 to 6 cm and 100 to 120 a minute and let the chest rise fully.'), q('The 999 call handler asks you to do CPR, but you have not been trained to give rescue breaths. What do you do?', 'Give continuous chest compressions, following the call handler', 'Wait for someone who knows how to give breaths', 'Stop every 30 compressions to try giving breaths', 'If you are not trained to give breaths, keep giving chest compressions.')),
card(3, 'Use an AED: Switch on and follow its prompts', 'CPR', 'Adult', [
  'Use an AED as soon as one is available. Turn it on and follow its prompts.',
  'Put the pads on the bare chest in the positions shown on the pads or device. If another rescuer is present, they can continue compressions while you attach the pads.',
  'Make sure nobody touches the person while the AED analyses the rhythm or delivers a shock. Some AEDs deliver a shock automatically; others tell you to press a button.',
  'Restart chest compressions immediately after a shock, or if no shock is indicated. Continue to follow the AED prompts.',
], q('The AED is about to analyse the heart rhythm. What should you check?', 'Nobody is touching the person', 'The person is on a soft surface', 'The ambulance is outside', 'Everyone stands clear during analysis and during a shock.'), q('The AED says no shock is needed. What next?', 'Restart chest compressions immediately', 'Take off the pads and wrap them up', 'Wait for the next rhythm analysis before you resume', 'Whether or not a shock was given, restart chest compressions immediately.'))
],
'recovery': [
card(10, 'Recovery position: When to use it', 'Unresponsive but breathing', 'Adult or child; separate child review needed', [
  'If you find someone who does not respond, call 999 on speaker and check their breathing. Follow the call handler.',
  'If they breathe normally, do not need CPR, and there is no suspected trauma, use the recovery position.',
  'Kneel beside them and straighten their legs. Place their nearer arm at a right angle to their body, with elbow bent and palm up.',
  'Bring their farther arm across their chest. Hold the back of that hand against the cheek nearest you.',
  'With your free hand, bend their farther knee until their foot is flat. Keeping their hand against their cheek, pull the knee gently towards you to roll them onto their side. Adjust their top leg to a right angle.',
  'Tilt their head gently back and lift the chin to keep the airway open. Use the hand beneath their cheek for support.',
  'Stay with them and keep checking breathing. If breathing becomes abnormal, start CPR and follow the call handler.',
  'Do not use routine recovery positioning if they are only gasping or if you suspect trauma. Follow the call handler.',
], q('You find someone who does not respond and is only gasping. Should you put them in the recovery position?', 'No. Call 999 if not already connected and start CPR', 'Yes. Put them on their side first', 'Yes. Then wait 10 minutes', 'Gasping is not normal breathing. Call and start CPR.'), q('An adult becomes unresponsive without a fall or injury. They are breathing normally. What next?', 'Call 999, put them on their side and keep checking breathing', 'Start CPR straight away', 'Call 999 and wait with them without moving them', 'With normal breathing and no suspected trauma, use the recovery position and keep checking.'))
],
'cpr-child': [
card(4, 'Child CPR: Call, check breathing, give five breaths', 'CPR', 'Child aged 1 year and older; this lesson is not for infants', [
  'Check it is safe. Speak to the child and gently touch them to check for a response.',
  'If they do not respond, call 999 immediately on speaker and follow the call handler.',
  'Open the airway by tilting the head and lifting the chin. Check for normal breathing for no more than 10 seconds.',
  'If they are not breathing normally, give 5 initial rescue breaths. Give each over about 1 second, with just enough air to make the chest rise.',
  'Immediately start compressions with one or two hands over the lower half of the breastbone. Press at least one third of the chest depth at 100 to 120 a minute, allowing full recoil.',
  'Follow the call handler. If giving breaths and not specifically trained in paediatric basic life support, use 30 compressions to 2 breaths. If specifically trained, use 15 to 2. If you cannot give breaths, follow the call handler and give chest compressions.',
  'Ask another person to fetch an AED if available. Turn it on and follow its prompts. If the child weighs under 25 kg (about 8 years), use child mode if available; otherwise use standard mode. If you are alone, calling and starting CPR come first.',
], q('A child is unresponsive and not breathing normally. 999 is on speaker. What comes before chest compressions?', '5 initial rescue breaths', 'A sip of water', 'A pulse check and 1 breath', 'Paediatric CPR starts with five rescue breaths, then compressions.'), q('A child collapses in the sitting room and does not respond. You have your phone. What next?', 'Call 999 immediately on speaker, then check breathing while the call connects', 'Call NHS 111 and describe what happened', 'Leave straight away to look for an AED', 'Call at no response. The call handler can guide you through breathing checks and CPR.'))
],
'cpr-baby': [
card(5, 'Baby CPR: Two thumbs and gentle breaths', 'CPR', 'Baby under 1 year', [
  'Check it is safe. Speak to and gently touch the baby to check for a response.',
  'If there is no response, call 999 immediately on speaker and follow the call handler.',
  'Keep their head in a neutral position. Lift the chin gently from the chin bone and check for normal breathing for no more than 10 seconds.',
  'If they are not breathing normally, give 5 initial breaths. Cover the mouth and nose with your mouth. Give each over about 1 second, just enough to make the chest rise.',
  'Encircle the chest with both hands. Press with both thumbs over the lower half of the breastbone. Use a firm surface if immediately available.',
  'Press at least one third of the chest depth at 100 to 120 a minute and let the chest rise fully. Follow the call handler for cycles of compressions and breaths and for AED use.',
], q('Which hand position do you use for baby CPR?', 'Both thumbs on the lower half of the breastbone, hands around the chest', 'The heel of one hand on the chest', 'A fist in the centre of the chest', 'Use both thumbs with your hands encircling the chest.'), q('A 3-month-old is limp in their cot and does not respond. You are alone with your phone. What next?', 'Call 999 immediately on speaker and check breathing while the call connects', 'Shake the baby gently to wake them first', 'Call 999 and wait for help before starting CPR', 'Call at no response. If they are not breathing normally, begin with five breaths before compressions.'))
],
'choking-baby': [
card(7, 'Baby choking: Back blows and chest thrusts', 'Choking', 'Baby under 1 year', [
  'If the baby suddenly cannot cry, cough effectively or breathe, call 999 or ask someone to call as soon as possible.',
  'Support the baby face down along your forearm. Rest your forearm on your leg, support their head and keep it below their chest.',
  'Give up to 5 sharp blows between the shoulder blades.',
  'If the blockage remains, turn the baby onto their back on your knees. Encircle their chest with your hands and use both thumbs to give up to 5 sharp chest thrusts over the lower half of the breastbone.',
  'While they respond and the blockage remains, alternate the blows and thrusts. Stop if effective coughing, loud breathing or crying returns. Never use abdominal thrusts or sweep inside the mouth blindly.',
  'If the baby becomes unresponsive, make sure help is on the way, follow the call handler and start baby CPR with 5 rescue breaths.',
], q('A choking baby still cannot breathe, cry or cough effectively after back blows. What next?', 'Up to five chest thrusts with two thumbs and your hands around the chest', 'Give up to five abdominal thrusts instead', 'Sweep a finger around the mouth to clear it', 'In babies, use two-thumb encircling chest thrusts instead of abdominal thrusts.'), q('A baby suddenly cannot cry or cough effectively after taking a bite. Another adult is there. What next?', 'Ask the other adult to call 999 while you support the baby for up to five back blows', 'Call NHS 111 while you give the baby sips of water', 'Wait to call for help until the baby stops responding', 'Call as soon as possible. Give back blows with the baby supported, head lower than the chest.'))
],
'choking': [
card(6, 'Choking: Back blows, thrusts and when to call', 'Choking', 'Adult or child aged 1 or older; not for pregnancy', [
  'If someone is choking but can cough effectively, encourage them to cough. Stay with them and watch for the cough becoming ineffective.',
  'If the cough is ineffective or they cannot cough, lean them forward and give up to 5 sharp back blows between the shoulder blades. If the blockage remains and abdominal thrusts are suitable, give up to 5. Stand behind them and lean them forward. Put your fist between the navel and the end of the breastbone, hold it with your other hand, and pull sharply inwards and upwards.',
  'Do not use abdominal thrusts if the person is pregnant. If pregnant or you cannot get your arms around them, call 999 and follow the call handler.',
  'For an adult who can receive abdominal thrusts, call 999 if the first round of abdominal thrusts does not clear the blockage. For a child, call or ask someone to call as soon as possible.',
  'While they respond and the blockage remains, alternate up to 5 back blows and up to 5 thrusts. Stop once it clears. Do not sweep inside the mouth blindly.',
  'If they become unresponsive, make sure emergency help is on the way and start age-appropriate CPR. Adults treated with abdominal thrusts or chest compressions for choking should be assessed by a healthcare professional.',
], q('A child cannot cough effectively. A colleague is beside you. What should the colleague do?', 'Call 999 now while you start first-aid', 'Wait until after the first round of abdominal thrusts', 'Call 999 and wait for instructions before starting', 'For a child, call as soon as possible. A helper can call while you begin first-aid.'), q('An adult who is not pregnant has severe choking. Five back blows and five abdominal thrusts have not cleared it. What next?', 'Call 999 and continue alternating blows and thrusts while they remain conscious', 'Try to sweep the blockage out with your fingers', 'Call 999 and stop first-aid until they arrive', 'If adult choking has not cleared after five abdominal thrusts, call 999 and continue until it clears or they become unresponsive.'), q('A child coughs loudly and can still talk after a bite of food. What next?', 'Encourage coughing and stay with them', 'Start abdominal thrusts immediately', 'Give them a drink', 'An effective cough is the first response. Watch for the cough becoming ineffective.'))
],
'bleeding': [
card(8, 'Severe bleeding: Call and apply direct pressure', 'Severe bleeding', 'Anyone', [
  'Call 999 for life-threatening bleeding. Ask someone else to make the call if they can.',
  'Apply firm, direct pressure to the bleeding site. Use a dressing if you have one or clean material if you do not.',
  'If something is stuck in the wound, do not pull it out. Apply pressure either side of it.',
  'Once the bleeding is controlled, apply a pressure dressing. If life-threatening bleeding from an arm or leg is not controlled by direct pressure, follow the call handler and see the tourniquet guidance.',
], q('A large piece of glass is stuck in a bleeding wound. What should you do?', 'Leave it in place and apply pressure either side', 'Pull it out so you can press directly on the wound', 'Push the glass into the wound', 'Do not pull an embedded object out. Press on either side while arranging emergency help.'), q('A person’s forearm is bleeding heavily. There is no first-aid kit, but someone else is there. What next?', 'Ask the other person to call 999 while you apply firm direct pressure with clean material if available', 'Ask the other person to call NHS 111 while you apply pressure', 'Wash the wound first, then apply pressure and call for help', 'Call and apply firm direct pressure right away. Use clean material if there is no dressing.')),
card(9, 'Tourniquet: Life-threatening limb bleeding', 'Severe bleeding', 'Arm or leg only', [
  'For life-threatening arm or leg bleeding not controlled by direct pressure, use a tourniquet as soon as possible if one is available. Make sure 999 has been called and follow the call handler.',
  'Place the tourniquet 5 to 7 cm above the wound, not over a joint.',
  'Tighten it until bleeding stops. It may hurt. Note the time it was applied and tell the ambulance crew.',
  'Do not loosen it. Only a healthcare professional should release it. A second tourniquet may be needed above the first.',
], q('Where do you put a tourniquet?', '5 to 7 cm above the wound, not over a joint', 'Directly over the wound, with padding underneath', '5 to 7 cm below the wound', 'Place it above the injury and never over a joint.'), q('A leg is bleeding heavily even with firm direct pressure. Someone is on the 999 call and a tourniquet is available. What next?', 'Use the tourniquet above the wound and record the time', 'Wait until emergency help arrives without changing anything', 'Wrap the tourniquet around the hip', 'When direct pressure does not stop life-threatening limb bleeding, use a tourniquet as soon as possible.'), q('Bleeding has stopped after the tourniquet went on. What next?', 'Leave it on and tell the ambulance crew when it went on', 'Loosen it briefly every few minutes to check the limb', 'Remove it now that the bleeding has stopped', 'Only a healthcare professional should release a tourniquet.'))
],
'shock': [
{
    n: 11, title: 'Shock: Call, treat the cause and keep warm', topic: 'Shock', who: 'Adult',
    steps: [
      'Shock is a medical emergency. A person in shock may have pale or grey clammy skin, fast breathing, dizziness or confusion.',
      'Call 999 and describe what happened. If a helper is present, have them call while you treat an obvious cause, such as severe bleeding.',
      'If there is no suspected trauma or breathing difficulty, help them lie down. If you suspect a neck or spine injury, encourage them to stay still; opening the airway takes priority. Follow the call handler’s positioning advice.',
      'Keep them warm and keep checking that they respond and breathe normally. Follow the call handler if they stop responding or breathing normally.',
    ],
    tap: {q:'After a crash, someone is pale and clammy but alert. They say their neck hurts. What next?',o:['Call 999, encourage them to keep their neck still and check for severe bleeding','Move them onto their back and lift their legs','Call 999 and wait to see whether the neck pain eases'],a:0,why:'Suspect a neck injury. Avoid unnecessary movement, call 999 and treat an obvious cause such as severe bleeding.'},
    sc: {q:'An adult loses a lot of blood from a cut and feels faint. There is a bystander with a phone. What next?',o:['Have the bystander call 999 while you apply firm direct pressure','Sit them up and give sweet tea','Call 999 and wait to see if they feel better'],a:0,why:'Get help coming and treat the cause of shock without waiting.'},
  }
],
'allergy': [
card(17, 'Anaphylaxis: Adrenaline, call and position', 'Anaphylaxis', 'Adult or child', [
  'If you think someone is having anaphylaxis, help them use their adrenaline auto-injector straight away if available. Follow the instructions on the device. It goes into the outer thigh.',
  'Call 999 and say you think they are having anaphylaxis.',
  'Help them lie down. If they struggle to breathe, let them raise their shoulders or sit up slowly with their legs extended. If pregnant, lie on the left side. Do not let them stand or walk.',
  'If symptoms have not improved after 5 minutes, use a second auto-injector if available. Follow the call handler, including if they stop responding.',
], q('Someone has swollen lips and wheezes after eating a known allergen. What is the first treatment if their prescribed injector is available?', 'Use their adrenaline auto-injector immediately', 'Give an antihistamine and wait', 'Have them walk outside for fresh air', 'Use their adrenaline auto-injector promptly and call 999.'), q('Someone still has trouble breathing after using an adrenaline auto-injector for anaphylaxis. A helper has called 999. How should you position the person?', 'Let them raise their shoulders or sit up slowly with their legs extended', 'Make them lie flat regardless of how hard breathing is', 'Walk them around until they feel better', 'Breathlessness is an exception to lying flat. Do not let them stand or walk.'))
],
'asthma': [
card(15, 'Asthma attack: Use the reliever and know when to call', 'Asthma attack', 'Use the person’s own reliever and asthma action plan', [
  'Help the person having an asthma attack sit upright and stay calm.',
  'Help them use their own reliever and follow their personal asthma action plan, including any different maximum dose.',
  'For a blue reliever, NHS guidance is 1 puff every 30 to 60 seconds up to 10. Shake between puffs and use a spacer if available.',
  'For AIR or MART, NHS guidance is 1 puff every 1 to 3 minutes up to 6.',
  'Call 999 if they get worse at any time, are no better after the maximum dose, or have no inhaler.',
  'If they are still no better after 10 minutes and the ambulance has not arrived, NHS guidance says to repeat up to the same maximum dose. Follow the call handler.',
], q('Someone having an asthma attack is getting worse before reaching their inhaler’s maximum dose. What next?', 'Call 999 now', 'Call a family member and ask them to bring a spare inhaler', 'Call NHS 111 and follow their advice while waiting', 'Getting worse at any time is a reason to call 999 immediately.'), q('Someone has an asthma attack and does not have their inhaler. What next?', 'Help them sit up and call 999', 'Wait for someone to bring a drink', 'Wait to see how they feel in 10 minutes', 'An asthma attack with no inhaler needs emergency help.'))
],
'poisoning': [
card(22, 'Poisoning and chemicals: Get the right help', 'Poisoning and chemicals', 'Adult or child', [
  'Do not enter unsafe fumes or put yourself at risk. If someone may have been exposed to a harmful substance, call 999. Call NHS 111 if you are unsure whether the substance is harmful.',
  'Keep any container or information about the substance if safe, but do not delay the call. Do not make them vomit or give them food or drink.',
  'If they do not respond, follow the call handler and check breathing. Start CPR if they are not breathing normally.',
  'For a strong chemical in the eye, get emergency help and rinse immediately with plenty of clean water. NHS eye guidance says at least 20 minutes and to keep rinsing while waiting for help.',
  'For suspected chemical burns on the skin, call 999 and follow the call handler. NHS chemical-burn guidance covers protecting yourself, removing contamination and prolonged rinsing.',
], q('A toddler has swallowed a household cleaning chemical that may be harmful. What next?', 'Call 999 and do not make them vomit or give them anything to drink', 'Call NHS 111 and read the label to them', 'Make them vomit straight away', 'Get emergency help for a suspected harmful substance. Do not make them sick or give them food or drink.'), q('A strong cleaning chemical splashes straight into someone’s eye. What next?', 'Get emergency help and start rinsing the eye with plenty of clean water', 'Wait for symptoms before rinsing', 'Put eye drops in and go back to work', 'Rinse immediately and keep rinsing while waiting for emergency help.'))
,
ukCarbonMonoxide,ukButtonBattery],
'heart-stroke': [
  {
    n: 12,title:'Heart attack: Call and help them rest',topic:'Heart attack and stroke',who:'Adult',
    steps:[
      'If someone has chest tightness or pressure, suspect a heart attack, especially if pain spreads to an arm, the jaw, back or neck. They may feel sick, sweaty or short of breath.',
      'Call 999 immediately. Help them rest in a comfortable supported sitting position.',
      'Follow the call handler, including on whether aspirin is suitable. Never give aspirin if they are allergic to it.',
      'Stay and keep checking whether they respond and breathe normally. If they stop responding and do not breathe normally, start CPR and follow the call handler.',
    ],
    tap:q('Someone has crushing chest pain, feels sick and is sweating. What next?','Call 999 now','Call 999 and wait to see if the pain passes','Call a family member and ask them to drive them to hospital','Get emergency help straight away for suspected heart attack.'),
    sc:q('A colleague has chest pressure that spreads to their jaw. They think it is indigestion. What next?','Call 999 and help them rest','Tell them to go back to work','Call 999 and then drive them to the hospital yourself','Do not wait. Chest pressure spreading to the jaw may mean a heart attack.'),
  },
  {
    n:13,title:'Stroke: Face, arms, speech, time',topic:'Heart attack and stroke',who:'Adult',
    steps:[
      'If you suspect a stroke, check the person’s face: can they smile? Is one side drooping?',
      'Arms: can they raise both arms and keep them up?',
      'Speech: is it suddenly slurred or confused?',
      'Time: call 999 if you suspect a stroke, even if only one sign is present or the symptoms improve.',
      'If known, tell the call handler when symptoms started. Stay with them and follow the call handler.',
    ],
    tap:q('One side of an adult’s face suddenly droops. What next?','Call 999 immediately','Call 999 only if an arm symptom appears too','Call a family member and ask if this has happened before','One FAST sign is enough to call.'),
    sc:q('Your grandparent’s speech suddenly becomes slurred, then returns to normal. What next?','Call 999 and tell the call handler when the speech changes started','Call 999 and wait to see whether the speech changes again','Call their own doctor and describe the speech change','Stroke symptoms can improve and still need emergency help. Waiting, checking at home or a doctor appointment all delay that help.'),
  },
ukStrokeDepth
],
'diabetic': [
  {
    n:18,title:'Low blood sugar: Check swallowing and act',topic:'Diabetic emergencies',who:'Adult',
    steps:[
      'Low blood sugar can cause sweating, shaking, hunger, confusion or unusual behaviour in someone with diabetes.',
      'If they are fully awake and can swallow safely, give a fast source of sugar, such as a small glass of fruit juice, and follow their usual treatment plan.',
      'If they can test their blood sugar, recheck it after 10 to 15 minutes. If it is still below 4 mmol/L, follow the plan or NHS guidance to repeat treatment. Once it is above 4 mmol/L and they feel better, give a longer-lasting carbohydrate or a meal if due.',
      'If they cannot swallow safely or are unresponsive, give nothing by mouth. If you are a bystander without glucagon or you do not know how to use it, call 999. Follow the call handler and check whether they are breathing normally.',
      'If you have been trained to give their glucagon, follow their care plan and NHS guidance. Do not delay an emergency call if they are not breathing normally.',
    ],
    tap:q('Your friend with diabetes feels shaky and hungry but is fully awake and can swallow. What should you offer?','A fast source of sugar','Insulin','Nothing for at least half an hour','Fast sugar can help someone with low blood sugar who can swallow safely.'),
    sc:q('A person with diabetes does not respond at a bus stop. There is no glucagon and no one trained in its use. What next?','Call 999 and give nothing by mouth','Pour a sweet drink into their mouth','Call NHS 111 and describe what you see','Without glucagon or training, call 999. Someone who does not respond cannot swallow safely.'),
  }
],
'fractures': [
  {
    n:16,title:'Possible fracture or sprain: Support and get help',topic:'Fractures and sprains',who:'Adult',
    steps:[
      'If someone may have a fracture or sprain, keep the injured part still and support it in the position you found it. Do not try to straighten it.',
      'Call 999 for a bone through the skin, suspected long-bone, back, neck or pelvis fracture, heavy bleeding, or if the injured person cannot be moved safely.',
      'An injured part that has changed shape or colour, feels numb, or is cold to touch needs immediate medical care. Follow NHS guidance and do not drive yourself.',
      'For a milder sprain, protect and rest the area. If suitable, wrap a cold pack in a cloth and use it for up to 20 minutes. Seek urgent NHS advice if pain is severe or they cannot bear weight.',
    ],
    tap:q('A wrist is visibly bent after a fall. What next?','Support it as it is and get immediate medical help','Pull it straight back into line','Rub it hard until it feels warmer','Do not straighten an injured limb. An odd angle needs immediate medical care.'),
    sc:q('A runner hurts their ankle and cannot put weight on it. There is no visible deformity. What next?','Protect it from further injury and get urgent NHS advice','Tell them to try running it off','Use a hot water bottle','Being unable to bear weight after the injury is a reason to get urgent advice.'),
  },
 ukHipFracture,ukFractureDepth,ukChildFracture
],
'drowning': [
  {
    n:23,title:'Drowning: Stay safe, call and follow the call handler',topic:'Drowning and aftercare',who:'Adult or child; use age-specific CPR',
    steps:[
      'If someone is in trouble in the water, do not enter unless you are trained in water rescue. Call 999 for professional help. From land, reach or throw something that floats if you can do so safely.',
      'Once the person is out, check response and breathing. If they are not responding and not breathing normally, give five initial rescue breaths, then start age-appropriate CPR. Follow the call handler.',
      'If an AED is available, dry the chest quickly and follow its prompts. Ask a helper to get the AED so you can continue CPR.',
      'If they are breathing normally, keep them warm and watch for any change. Seek medical advice after drowning, even if they seem well.',
    ],
    tap:q('A person is out of the water and unresponsive, with abnormal breathing. 999 is on the line. What begins CPR after drowning?','Five initial rescue breaths','Pressure on the stomach to remove water','Waiting for them to cough','Give five initial breaths, then age-appropriate CPR, following the call handler.'),
    sc:q('A person is helped out after drowning and is coughing, but says they feel fine. What next?','Keep them warm, monitor breathing and get medical advice','Let them go home alone','Send them back into the water','Medical advice is needed even if they seem well after a drowning incident.'),
  }
],
};
