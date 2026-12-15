# Hesper

## 2026-12-15: locale/artwork regression guard

- Browser check: `tests/pages-poison-artwork-browser.mjs` uses the tester's country picker and exercises Study and Train at 320px and 390px with the US, UK, India and no location selected. It checks the full safety condition in the US lesson and SVG, checks that India and unset are text-only and the separate UK step shows no US number, and advances to the first decision. To run against a local build, use `npm run build:pages`, start `npm run preview:pages`, and run `node tests/pages-poison-artwork-browser.mjs` with `playwright-core` available (or set `HESPER_PLAYWRIGHT_MODULE` to its entry point). Set `CHROME_PATH` for a different Chrome executable, `HESPER_PAGES_URL` for a different tester URL, and `HESPER_CAPTURE_DIR` to save screenshots.

- Permanent test "country-specific numbers never render in artwork when localized text removes them": any lesson or feedback artwork whose alt or visible SVG text carries a country-specific number or service (911, 999, 112, NHS 111, Poison Control/Help, 1-800-222-1222) must carry the usNumber gate; the test then checks lessonArtForDisplay across unset/IN/GB/US/FR display localization, and asserts App.tsx renders only through lessonArtForDisplay in Train, Study and review steps. Audit of existing artwork found no other token-carrying art: phone images use neutral "phone with the speaker on" alts, the no-vomiting card is location-neutral by design, and the tourniquet equipment SVG has no text. Condensed cards keep their step's safety qualifiers.

## 2026-12-15: US poisoning, call Poison Control promptly (corrected)

- Re-released the US Poison Control call graphic with both fixes from the withdrawal: the visible card now carries the step's full safety qualifier ("if you can get it safely"), and a `usNumber` gate in lesson-art.ts renders it only where the displayed step text itself still carries the US number. Localized copies that intentionally neutralize the number to "a local poison information service" (unset, India and other non-US training locations via the deterministic US-edition fallback) stay text-only. Number verified against [poison.org](https://www.poison.org/how-to-get-help-from-poison-control): 1-800-222-1222, US only, call before symptoms. Lesson wording, scoring, quizzes and decisions unchanged. Clinical review remains a release gate.

## 2026-12-15: US Poison Control graphic withdrawn

- Withdrew the US Poison Control call graphic: its visible text dropped the step's safety qualifier ("if you can get it safely"), and because the tester falls back to the US edition for unset or non-UK training locations, the US number could appear on screens where the localized lesson text intentionally neutralizes it to "a local poison information service" (lesson-dispatch.ts). Lesson wording, scoring, quizzes and decisions unchanged. A corrected version must restore the full qualifier and only appear where the displayed step text itself still carries the US number.

## 2026-12-15: US poisoning, call Poison Control promptly

- Added a conceptual reminder to the exact US Poison Control step: call 1-800-222-1222 promptly, even before symptoms, with the container or product name ready. The number is the one already authored in the step; no new mechanism or procedure. Canonical web only; lesson wording, scoring, quizzes, native source and separate walkthrough unchanged. Clinical review remains a release gate.

## 2026-12-15: US seizure, stay with the person

- Added a conceptual after-care reminder to the exact final US seizure step. It puts staying with the person until awake/aware above the report to responders, and adds no procedure or mechanism. Canonical web only; lesson wording, scoring, quizzes, native source and separate walkthrough unchanged. Clinical review remains a release gate.

## 2026-12-15: US electrical injury, once the scene is safe

- Added a decision reminder to the exact final US electrical injury step, with the safety condition above both the response/breathing check and abnormal-breathing action. No intervention or equipment technique is depicted. Checked the scene-safety sequence against [CDC electrical hazard guidance](https://www.cdc.gov/natural-disasters/response/what-to-do-protect-yourself-from-electrical-hazards.html) and lay-rescuer recognition separately against [AHA basic life support](https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-basic-life-support). Canonical web only; lesson wording, scoring, quizzes, native source and separate walkthrough unchanged. Clinical review remains a release gate.

## 2026-12-15: US electrical scene safety

- Added a graphic to the exact second US electrical injury step: stay back from fallen lines, unknown sources and high voltage; keep others away; use a breaker only if safe without approaching the hazard. No distance, phone number or technique is shown. Checked [Mayo Clinic electrical shock first aid](https://www.mayoclinic.org/first-aid/first-aid-electrical-shock/basics/art-20056695) and [Idaho Power downed-line guidance](https://www.idahopower.com/community-safety/safety/downed-power-line-safety/). Canonical web only; lesson text, quizzes, native source and separate walkthrough unchanged. Clinical review remains a release gate.

## 2026-12-14: US electrical injury warning

- Added a warning graphic to the exact opening U.S. step for electrical injury. It repeats the contact hazard and reminds the learner to call for help and describe the hazard without adding a phone number, procedure or position. Checked against [CDC electrical hazard guidance](https://www.cdc.gov/natural-disasters/response/what-to-do-protect-yourself-from-electrical-hazards.html). Canonical web only; lesson copy, quizzes, native source and the separate walkthrough unchanged. Clinical review remains a release gate.

## 2026-12-14: Seizure in a child with a fever

- Added a reminder graphic to the opening step shared by the UK and US editions. It preserves the stay, time, protect and clear-hazards advice and both prohibitions, without depicting a physical technique or adding timings, emergency numbers or treatment. Checked independently against [CDC seizure first aid](https://www.cdc.gov/epilepsy/first-aid-for-seizures/) and [NHS febrile seizure guidance](https://www.nhs.uk/conditions/febrile-seizures/). Canonical web only; lesson copy, quizzes, native source and the separate walkthrough unchanged. Clinical review remains a release gate.

## 2026-12-14: US carbon monoxide detector

- Added an equipment reminder to the exact US carbon monoxide prevention step. It shows a generic detector, repeats the sleeping-area and manufacturer guidance, and does not show an installation position, an emergency action or a number. Checked against [CDC carbon monoxide guidance](https://www.cdc.gov/carbon-monoxide/about/). Canonical web only; lesson wording, quizzes, native source and the separate walkthrough unchanged. Clinical review remains a release gate.

## 2026-12-14: US poisoning, do not induce vomiting

- Added a reminder graphic to the exact US Poisoning step. It repeats the warning not to induce vomiting and to follow the local poison service or emergency dispatcher, including when US guidance is shown outside the US. No treatment method or phone number is depicted. Checked against [Poison Control first aid](https://www.poison.org/first-aid-for-poisonings). Canonical web only; wording, quizzes, UK, native source and the separate walkthrough unchanged. Clinical review remains a release gate.

## 2026-12-14: US adult and child choking, when to substitute chest thrusts

- Added a decision graphic to the exact US adult/child choking step. It explicitly substitutes chest thrusts for abdominal thrusts in the authored circumstances, keeps the cycle limits and stop conditions visible, and depicts no hand placement or technique. Checked against [American Red Cross adult and child choking guidance](https://www.redcross.org/take-a-class/resources/learn-first-aid/adult-child-choking). Canonical web only; written lesson, quizzes, UK, native source and separate walkthrough unchanged. Clinical review remains a release gate.

## 2026-12-14: US adult and child choking, if the person becomes unresponsive

- Added a decision graphic to the exact US adult/child choking step: begin CPR with compressions on a firm, flat surface, remove only a visible object when opening the airway, and never sweep blindly. No technique or anatomy depicted. Checked against [AHA Adult Basic Life Support](https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-basic-life-support) and [AHA Pediatric Basic Life Support](https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/pediatric-basic-life-support). Canonical web only; wording, quiz, UK, native source and separate walkthrough unchanged. Clinical review remains a release gate.

## 2026-12-14: US child CPR, repeating the cycle

- Added a decision graphic to the exact US child CPR alternating step. It keeps 30 compressions followed by 2 breaths as the repeating sequence, separates the inability-to-give-breaths fallback, and shows no technique. Checked against [American Red Cross child and baby CPR](https://www.redcross.org/take-a-class/cpr/performing-cpr/child-baby-cpr) and [AHA Pediatric Basic Life Support](https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/pediatric-basic-life-support). Canonical web only. Authored steps, quiz content, UK, native source and separate walkthrough unchanged. Clinical review remains a release gate.

## 2026-12-14: US recovery position, when to use side positioning

- Added a decision graphic to the exact US recovery-position step. It joins all three authored conditions: unresponsive, breathing normally, and no suspected head, neck or spine injury. It does not depict the positioning technique or give an alternative instruction for injury. Checked against [2024 AHA and Red Cross First Aid Guidelines](https://cpr.heart.org/en/resuscitation-science/2024-first-aid-guidelines) and [American Red Cross lay guidance](https://www.redcross.org/take-a-class/resources/learn-first-aid/unresponsive-and-breathing-person). Canonical web only; wording, quizzes, UK, native source and separate walkthrough unchanged. Clinical review remains a release gate.

## 2026-12-14: US recovery position, breathing changes

- Added a decision graphic to the exact US monitoring step. It keeps checking breathing as the default and only shows the turn and CPR direction when breathing stops or becomes gasping. The graphic shows no positioning or CPR technique. Checked against the [American Red Cross](https://www.redcross.org/take-a-class/resources/learn-first-aid/unresponsive-and-breathing-person) and [2024 AHA and Red Cross First Aid Guidelines](https://cpr.heart.org/en/resuscitation-science/2024-first-aid-guidelines). Canonical web only. Authored wording, quizzes, UK, native source and the separate walkthrough are unchanged. Clinical review remains a release gate.

## 2026-12-14: US adult CPR, cardiac arrest recognition

- Added a decision graphic to the exact US lay-rescuer recognition step. It keeps the two conditions joined, treats gasping as abnormal breathing, and repeats the instruction not to stop to check a pulse. It does not depict a breathing or pulse check. Checked against [AHA Adult Basic Life Support](https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-basic-life-support). Canonical web only; authored steps, quiz, UK and native source, and the separate walkthrough are unchanged. Clinical review remains a release gate.

## 2026-12-14: US adult CPR, compressions-only fallback

- Added a conditional reminder to the exact US adult CPR fallback step. It pairs continuing chest compressions with following the dispatcher and AED prompts, without showing anatomy, altering the instructions or applying the fallback to other lessons. Checked against [AHA Adult Basic Life Support](https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-basic-life-support). Canonical web only; UK, native source, the separate walkthrough and quiz content are unchanged. Clinical review remains a release gate.

## 2026-12-14: US adult CPR, compressions and breaths sequence

- Added a two-box graphic to the exact US adult CPR step for learners trained and able to give breaths. It restates the authored order and counts without depicting anatomy, hand placement or a breathing technique. The original qualification and breath timing remain in the step text. This binding applies to the canonical web lesson only; UK, native source and the older walkthrough are unchanged.
- Checked the 30:2 sequence against [American Red Cross CPR steps](https://www.redcross.org/take-a-class/cpr/performing-cpr/cpr-steps) and the distinction between trained and untrained rescuers against [AHA Adult Basic Life Support](https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-basic-life-support). No clinical sign-off implied.

## 2026-12-14: US recovery position, getting emergency help

- Bound the existing caller and ambulance illustration to the exact first US recovery-position step. It shows only the emergency call. It does not show positioning or imply that someone who is only gasping belongs in the recovery position; that decision remains in the unchanged lesson text. Canonical web only because the native lesson tree does not include the exact US step. UK, scores, quiz and the older walkthrough are unchanged.
- Checked the cue against [American Red Cross guidance for an unresponsive person](https://www.redcross.org/take-a-class/resources/learn-first-aid/unresponsive-and-breathing-person), which distinguishes getting emergency help from deciding whether CPR or the recovery position is appropriate. No clinical sign-off implied.

## 2026-12-14: US child CPR, emergency-call illustration

- The exact US child CPR emergency-call step now shows the existing caller and ambulance illustration. It depicts the call alone: a phone held to the ear and an ambulance in a speech bubble. No child, rescue technique, pulse check, or emergency number is shown. The existing text covers breathing, when to call and how to get an AED. Canonical web only; the current native lesson tree lacks the exact US step. No change to wording, scoring or the older walkthrough.
- Checked the emergency-call cue against [American Red Cross child and baby CPR](https://www.redcross.org/take-a-class/cpr/performing-cpr/child-baby-cpr), which calls for getting help and equipment when a child is unresponsive and not breathing or only gasping. No clinical sign-off implied.

## 2026-12-14: US child CPR, AED readiness graphic

- The US child CPR AED step now uses the existing AED power illustration as an equipment cue. No child, pads, or placement appear in the graphic, so it does not imply a pad layout or teach a device-specific child-mode control. The complete authored instruction remains in text. Canonical web only: this exact US step is not in the current native lesson tree. UK lessons and quiz content are unchanged.
- Checked the existing AED readiness cue against [American Red Cross child and baby CPR](https://www.redcross.org/take-a-class/cpr/performing-cpr/child-baby-cpr) and the recommendation to apply an AED as soon as possible against [AHA and AAP pediatric basic life support](https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/pediatric-basic-life-support). This is not clinical sign-off.

## 2026-12-14: US adult and child choking, speakerphone graphic

- The existing phone and sound-wave graphic now illustrates the exact US choking step about getting emergency help. It shows only the speakerphone cue and no rescue technique, emergency number or on-screen controls. The UK lesson and original US step wording are unchanged. This is a canonical web binding; the current native lesson tree does not contain that US step.
- Source check: [American Red Cross adult and child choking](https://www.redcross.org/take-a-class/resources/learn-first-aid/adult-child-choking) calls for emergency help when severe signs are present; [Check, Call, Care](https://www.redcross.org/take-a-class/resources/articles/the-three-cs-of-first-aid-check-call-care) explains using speakerphone with the dispatcher. This source check is not clinical sign-off.

## 2026-12-14: Withdraw UK tourniquet placement binding under the same learner-size standard

- The same tourniquet placement image fails the learner-size standard for the UK caption: at the size learners see, the wound, strap and knee cannot be clearly distinguished relative to each other, so the above-the-wound, clear-of-the-joint teaching point does not survive. The UK binding (“Place the tourniquet 5 to 7 cm above the wound, not over a joint.”) is withdrawn on web and native and the step is verified text-only live. Lesson wording unchanged. The image is held for all placement captions pending a redesign with landmark separation readable at 320px.

## 2026-12-14: Withdraw US infant breaths panel and US tourniquet placement binding after learner-size recheck

- Recheck against the exact steps at learner size found both new technique panels ambiguous on their decisive details, so their US bindings are withdrawn on web and native and both steps are verified text-only live. Wording, scoring and quiz content unchanged; coverage counts drop accordingly.
- US infant CPR breaths step: at 342px and 272px the mouth seal cannot be distinguished as covering both the infant’s mouth AND nose versus contact with only part of the face, and even the full-size crop leaves the infant’s own nose hidden behind the seal, so inclusion of the nose is not demonstrable. The panel is held unbound (draft kept at src/art/us-infant-rescue-breaths.png).
- US tourniquet placement step: at learner size the wound, strap and knee cannot be clearly distinguished relative to each other, so the above-the-wound, clear-of-the-joint teaching point does not survive at the size learners see. Prior review for the UK “5 to 7 cm” caption did not establish the US “2 to 3 inches” caption fits this image. The US binding is withdrawn; the UK binding is unchanged pending the same recheck there.
- The manufactured-tourniquet equipment graphic (equipment only, no person) stays bound on the tourniquet-decision steps.

## 2026-12-14: US severe bleeding, tourniquet steps reuse reviewed art

- Two US severe-bleeding gaps closed by binding artwork that already passed its anatomy review, no new generation: the tourniquet placement panel (a leg with a bleeding wound on the shin and a windlass tourniquet wrapped above the wound, clear of the knee joint) now binds the exact US step “Place the tourniquet 2 to 3 inches above the wound, between the wound and the heart. Do not place it on the wound or over a joint.” on web and native, and the manufactured windlass tourniquet equipment graphic (equipment only, no person) binds the exact US step “For life-threatening bleeding from an arm or leg that pressure does not stop, use a manufactured tourniquet if available and you know how to apply it. For a wound that cannot take a tourniquet, pack it only if you have been trained to do so and follow the dispatcher.” on web, matching the existing web-only equipment binding on the following card. The withdrawn tourniquet-apply artwork remains held and unbound.
- The placement panel’s full-size anatomy review stands from its UK binding: one leg, a wound on the shin, the tourniquet strap above the wound and clear of the knee joint, plausible digits; at learner size the above-the-wound, clear-of-the-joint placement reads without the audit. The equipment graphic carries no anatomy. Step wording, scoring and quiz content unchanged.

## 2026-12-14: US infant CPR, breaths step illustration

- New generated panel (draft D of four) bound to the exact US infant CPR step “After the first 30 compressions, bring the head to a neutral position. Cover the infant’s mouth and nose with your mouth and give 2 breaths, about 1 second each, enough to make the chest rise.” Web and native. Step wording, scoring and quiz content unchanged.
- Gate 1, full-size anatomy review (separate pass after generation, every limb counted): woman leans over the infant, two arms, two hands with plausible digit counts (right hand cradles the side and back of the head, thumb and four fingers with visible nails; left hand rests open and flat on the chest, no heel or stacked-hands posture so it cannot read as compressions). Infant supine on a clearly drawn firm flat table: two legs with both feet and toes, one arm visible with the far arm plausibly occluded, face up. The seal: her mouth covers the infant’s lower face over the mouth and nose together; the head is neutral, neither tilted back nor flexed; the chest reads slightly raised. No motion lines, no arrows, no text, no extra props; style, line weight and people match the infant panel series.
- Gate 2, learner-size render check at 342px and 272px before deployment: supine infant, firm flat surface, head-neutral and the mouth-over-face seal all read without this audit; the open chest hand does not read as compressions at learner size. Drafts A and B failed on an ambiguous seal (mouth coverage of the nose not readable), draft C failed on distracting surface geometry and an incomplete visible limb count.
- Not clinical sign-off. American Red Cross infant CPR gives 2 breaths after the first 30 compressions, each over about 1 second, enough to make the chest rise, with the head in a neutral position and the rescuer’s mouth covering the infant’s mouth and nose.

## 2026-12-14: US infant choking, chest-thrust step illustration

- New generated panel (draft D of four) bound to the exact US infant choking step “If they are still choking, turn them face up with the head supported and lower than the chest. Give up to 5 quick chest thrusts on the breastbone with the heel of one hand. Never give an infant abdominal thrusts.” Web and native. Step wording, scoring and quiz content unchanged.
- Gate 1, full-size anatomy review (separate pass after generation, every limb counted): woman two arms (right arm descends to the thrusting hand; left forearm runs under the infant with the hand cupping the back of the head, fingernails visible, fingers clear of the mouth and throat), two hands, two legs seated. Infant face up along the forearm: two arms (one across the belly, one along the side, both hands visible), two legs with both feet on her lap. Awake: eyes open, mouth closed and empty. Head supported, angled down, unmistakably lower than the chest. The thrusting hand: palm heel on the breastbone (high-centre), wrist bent back, four fingers and thumb lifted clear of the chest; one hand only touches the chest. No hover, no motion lines, no extra digits; occlusions plausible; style, line weight and people match the infant panel series.
- Gate 2, learner-size render check at 342px and 272px before deployment: face-up orientation, head-low angle, one hand on the chest and one supporting the head all read without this audit. Drafts A and B failed anatomy (thrusting hand hovering), draft C failed placement (flat hand high near the throat).
- Not clinical sign-off. [American Red Cross infant choking](https://www.redcross.org/take-a-class/resources/learn-first-aid/infant-choking) describes chest thrusts for an infant who is still choking after back blows.

## 2026-12-13: US infant choking back-blow panel withdrawn after mobile-size recheck

- Rechecked the shipped back-blow panel at the sizes learners see (342px and 272px rendered). Three teaching points from the step did not read without the written audit: the infant’s head did not read unmistakably lower than the chest, the torso could read as turned toward the viewer rather than face down, and the jaw-supporting hand merged into the chin and neck lines. An illustration that needs its audit to explain it fails the teaching bar, so the binding is removed on web and native and the step is text-only again. Lesson wording, quiz content and the other infant choking bindings are unchanged.
- The draft stays on disk as a held candidate (not imported, not bound), alongside the other held infant panels. A future regeneration needs a composition that reads head-down and face-down at 300px: a steeper head-down angle and a clearer silhouette before any new audit.

## 2026-12-13: US infant choking, back-blow step illustration

- New generated panel (draft C of three) bound to the exact US infant choking step “Support the infant face down along your forearm or thigh, with the head lower than the chest. Support the head and neck. Give up to 5 firm back blows between the shoulder blades with the heel of your hand.” Web and native. Step wording, scoring and quiz content unchanged.
- Cold audit (separate inspection pass after the generation pass, every limb counted full-size): woman seated, two arms (left hand cradling the infant’s jaw and neck from below, fingers clear of the mouth; right hand at the upper back) and two legs, feet cropped by the frame edge. Infant prone along the forearm, two arms hanging free with visible hands clear of its mouth, two legs across her lap with both feet visible. Head unmistakably lower than the chest, face sideways, mouth open and empty. The right palm heel meets the back between the shoulder blades with fingers lifted and separated; no hovering gap and no motion lines. No extra fingers, hands or limbs; occlusions plausible; style, line weight and people match the infant panel series. Draft A failed (flat palm, placement too high toward the neck); draft B failed (striking hand hovering clear of the back).
- Not clinical sign-off. [American Red Cross infant choking](https://www.redcross.org/take-a-class/resources/learn-first-aid/infant-choking) describes back blows with the infant face down along the forearm, head lower than the chest.

## 2026-12-13: Native quiz distractor parity removes unique-digit answer cues

- In the native source, 27 practice questions had a correct option that was the only choice containing a digit, so the answer could be pattern-matched without reading. Each now adopts the existing Pages distractors verbatim at the same positions: stems, answer keys, correct options and feedback are untouched, and no new wording or numbers were invented. UK core unique-digit cues drop from 22 to 0 (US and unset core from 1 to 0), with no duplicate or empty options after locale rendering.
- Exact native-to-web question parity rises from 25/49 to 49/49 UK core and from 109/114 to 114/114 UK context variants. The final two core gaps (heatstroke and hypothermia cards) closed the same way, each adopting the existing Pages distractor verbatim with no other text changed.
- The 20 remaining UK context cues (for example marine VHF Channel 16 alerts and 999-cued workplace variants) are identical between native and web, so they have no safe copy fix. They stay flagged in this release gate rather than gaining a plausible emergency number; `tests/quiz-parity.test.ts` pins the flagged set so any new cue fails the suite.

## 2026-12-13: US infant choking, unresponsive feedback illustration

- Reuse the already-inspected two-thumb infant CPR manikin illustration after the exact US question “An infant becomes unresponsive while you are helping them.” The feedback says to start CPR with chest compressions, which is what the picture shows. The “only remove an object you can see” clause is not depicted; the image illustrates the primary action, consistent with the existing lesson binding on the same step text. This is not clinical sign-off.
- Feedback only; no image before answering and no core lesson coverage or wording changes. The chest-thrust candidate stays unbound: at full size it shows both hands on the chest while the step prescribes the heel of one hand, and the infant reads unresponsive rather than actively choking.

## 2026-12-13: US severe bleeding, embedded-object feedback

- Reuse the existing forearm illustration after the exact US embedded-glass question. The full-size check shows the two hands pressing through separate dressings, with the glass visible between them and neither hand touching it. Both people have two traceable arms and two legs; one of the kneeling helper’s feet is occluded by the body. [American Red Cross](https://www.redcross.org/take-a-class/resources/learn-first-aid/bleeding-life-threatening-external) supports pressure around the embedded object. This is not clinical sign-off.
- Feedback only; no image before answering and no core lesson coverage or wording changes.

## 2026-12-13: US severe bleeding, application time handover

- Add a device-only clock and speech pictogram on the final US tourniquet step, for telling responders when it was applied. The [Los Angeles Fire Department training page](https://lafd.org/stop-the-bleed-tourniquet) supports sharing the time. The pictogram shows no numeric time, no anatomy and no placement, tightening or removal technique. No learner wording, scoring or native changes.

## 2026-12-13: Regression check for localized quiz options

- Every test run checks the UK and US web lesson and browsable-context questions through the production emergency-number and English wording transforms. The matrix crosses all current place-picker choices (and no place) with the English styles available through onboarding. That also covers changing Training location independently of onboarding.
- The check fails on duplicate or empty rendered choices, unresolved number placeholders, or a changed answer index. It does not assess clinical correctness or require adding numbers to distractors. No learner-facing copy or deployment changes.

## 2026-12-13: US infant CPR compression rate illustration

- Reuse the stopwatch pictogram on the exact US infant CPR compression-rate step. The face reads 100 to 120 a minute, matching the lesson and [AHA pediatric basic life support](https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/pediatric-basic-life-support). The pictogram has no anatomy and depicts the rate only, not depth, hand position or breathing. No text, scoring or native changes.

## 2026-12-13: Native Child CPR quiz typography

- Match the existing web distractor typography in the native Child CPR question by changing the written quantity `one breath` to `1 breath`. The action and number are identical; the stem, correct option, key and feedback are unchanged.
- This narrow source change does not give the native curriculum US-edition parity. No change to the web build, native package or store. Keep emergency-routing, clinical timing and tourniquet distractor rewrites in the public-release review queue.

## 2026-12-13: US severe bleeding, tourniquet identification

- Add a device-only sketch of a manufactured windlass tourniquet to the opening step of the US tourniquet section. It illustrates the equipment, not when to start, where to place it, how to tighten it, or when to use wound packing. No anatomy is depicted. The strap, buckle, windlass rod and retaining clip were checked against the [American Red Cross equipment description](https://www.redcross.org/take-a-class/resources/articles/how-to-apply-a-tourniquet). The silhouettes of the rod, clip and buckle were cross-checked against a [manufacturer detail photo](https://tacmedsolutions.com/products/sof-tourniquet). This is not clinical sign-off.
- Exact step binding only. The removed UK application image remains unbound. Lesson wording, scoring and native package unchanged.

## 2026-12-13: US infant choking, CPR step illustration

- Reuse the inspected infant CPR manikin illustration on the exact final step of US infant choking, which calls for starting CPR with compressions if the infant becomes unresponsive. The picture shows only compressions on a flat training mat, not how to move the infant, open the airway, or remove an object. Both infant arms and legs and the two adult forearms are distinct; the adult fingers wrap behind the chest, leaving the face unobstructed.
- [American Red Cross infant choking](https://www.redcross.org/take-a-class/resources/learn-first-aid/infant-choking) and [AHA pediatric basic life support](https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/pediatric-basic-life-support) support the indicated transition. This is not clinical sign-off. The active back-blow and chest-thrust diagrams are still held; the two-thumb CPR illustration is not a chest-thrust illustration.
- Web tester only. No text, scoring or native package change.

## 2026-12-13: US infant CPR response-check illustration

- The US web lesson now illustrates a gentle tap to the sole on its exact response-check step, using a training manikin. It does not illustrate the breathing check, the emergency call or compression technique. Source check: [American Red Cross child and baby CPR](https://www.redcross.org/take-a-class/cpr/performing-cpr/child-baby-cpr).
- Visual audit of draft 3: two separate manikin arms with distinct hands, two legs with separate feet, clear mouth and nose, and a flat mat. The cropped instructor has two traceable arms, one hand resting on a thigh and the other meeting the plantar surface below the toes. The previous draft did not clearly show either that contact or the far arm and remains unpublished. Clinical release review still applies.
- Web tester only; no lesson wording, native package or store release changed.

## 2026-12-13: Remove misleading tourniquet artwork

- Removed the UK tourniquet application illustration from the lesson and its matching feedback in the web tester and native source. The image placed the strap on the knee side of the pictured wound, contrary to the lesson, and the alt text misidentified the wound. The step and feedback are text-only; their wording and scoring are unchanged.
- Held the new US infant CPR response-check draft. It showed contact too close to the toes and the far manikin arm was not clear enough to approve.
- Only the web tester was deployed. No changes to native packages or stores.

## Public release gate: Clinical review of quiz choices

The live web tester is for testing. Before public release, a clinician should review these questions with their stems, all options, scoring and feedback in each applicable edition. Check the rendered local wording, not only the source strings. The native curriculum is older and UK-based; it needs its own review rather than assuming web parity.

- **Held for review:** UK older-adult head injury on blood thinners (avoid making an emergency call categorically wrong); swallowed button battery in both editions (avoid a plausible but wrong dosing instruction).
- **Changed distractors:** UK and US tourniquet placement, US tetanus timing for a dirty wound, and options that combine the right emergency number with a delay, the wrong service, or an unsafe action. Check that each distractor is unambiguously wrong for the stated case and that feedback corrects the misconception.
- **Role clarity:** US heavy-bleeding practice case with a coworker and clean cloth. Check the correct option and feedback make clear who calls and who presses on the wound.
- **Open number cues:** Do not add an emergency number, dosage, threshold, route, or procedure to make a choice look like the correct one. Leave the cue flagged when no safe copy edit preserves the action, timing and service facts. This includes the poison-collapse item where the US poison service becomes a generic service after localization.

## 2026-12-13: AED illustration in US infant CPR

- Reuse the existing AED power illustration on the exact final US infant CPR step. The image shows a device only, with its power control highlighted. It does not show pad placement, anatomy, CPR technique or when to interrupt compressions. The lesson text is unchanged. No native app package change.

## 2026-12-13: Context quiz typography

- Converted four already-authored quantities in UK context distractors to digits, without changing the timing, rationale, answer key, or clinical action. The four cases are child CPR at school, seizures at school and at a station, and suspected stroke at home. This removes four cases where only the correct option contains a digit. The other context candidates still need review.
- The same four text-only changes are in the native source for the matching context cases. This does not bring the older native curriculum into full parity with the regional web editions and is not an iOS or Android release.

## 2026-12-13: Quiz wording and specialist number fix

- Restored the previous distractors on the UK blood-thinner head-injury question and the UK/US button-battery question. Answer keys, correct options and feedback are unchanged. Keep both questions in the clinical review queue rather than add numbers to the distractors.
- Preserve the complete UK National Gas Helpline number when rendering location-specific emergency contacts. Standalone emergency numbers still follow the selected training location.
- Web tester only. Native app packages have not changed.

## 2026-12-13: Quiz distractor batch 7 - number tell cleared (28 items)

- **What**: Third number-tell batch: 28 source edits clearing every remaining core question whose correct option was the only one carrying a digit (audit tally now: core 0 UK, 0 US; 38 altered-context variants remain, a separate class). Patterns: real service-number discriminations (NHS 111 wrong-priority on UK lanes, 999/911 delay or conditional-call variants), same-number wrong-dimension (tourniquet below the wound), typography-only conversions ("ten minutes" to "10 minutes", "an hour" to "60 minutes", "one breath" to "1 breath"), and one real threshold discrimination (tetanus 10-year clean-wound form as the wrong answer for a dirty wound). Correct options, keys, stems and feedback verbatim throughout. Lane-checked per item: NHS 111 appears only in UK branches of us? ternaries or UK-only lanes; clinical.ts shared cards use transform-safe 999 forms that render as 911 in US lanes. One length-parity fix inside the batch (gas-helpline distractor lengthened to hold the 2.0x ratchet).
- **Source commit**: (this commit) - **Pages commit**: (paired below)
- **Verification**: npm test 69/69 green (includes the option-length and lane guards); both builds clean.

## 2026-12-13: US choking and bleeding call illustrations

- US infant choking now uses the existing emergency-call diagram on its exact call-for-help step. Held all four back-blow drafts: the heel contact, support arm or space around the airway is not consistently clear. The heel-of-hand chest-thrust step remains text-only; the UK chest-thrust illustration does not match it.
- US severe bleeding now uses the emergency-call diagram and the existing direct-pressure illustration on the matching generic limb-wound step. The pressure picture shows two gloved hands stacked on one dressing, directly on the wound; the injured leg is supported on the ground. No embedded object is pictured. Reviewed against the American Red Cross life-threatening external bleeding page. This is an illustration of one branch of the step, not a picture of applying pressure over an embedded object.
- No lesson or quiz text changed.

## 2026-12-13: US infant CPR technique artwork and quiz typography

- US infant CPR: a dedicated demonstration diagram is tied to the exact two-thumb step, not to the order or cadence of CPR. Audited separately: one infant manikin on a flat backing, two arms and legs, two adult forearms and hands wrapping around the chest, side-by-side thumb pads below the nipple line. No extra hands; the wrapping fingers are partly occluded by the torso. The previous UK image did not clearly put the thumb pads below that line. The image illustrates only the two-thumb method, not the alternate one-hand option. Checked against the 2025 AHA/AAP Pediatric Basic Life Support guideline and the American Red Cross child and baby CPR page; this is not external clinical sign-off.
- Held the previous breath and choking art from US reuse. The breath view doesn't clearly show the airway manoeuvre; the available back-blow views don't clearly show the heel-of-hand striking point. US infant choking remains next, then US severe bleeding.
- Matched numeric typography on two quiz items without changing any values, timing, correct answers, triggers, or explanations. These are three core locale variants because the nosebleed item is shared.

## 2026-12-13: Child fracture sling illustrated

- Card 59, step 2: draft 2 illustrates supporting an injured arm without pulling it into position. The child’s left forearm is supported by the cloth with the fingers visible and slightly above the elbow. The knot sits to the side above the collarbone. The helper supports the elbow from below, with the other hand at the shoulder. No pressure across the front of the neck.
- Separate visual audit: two arms and two legs per figure. Child’s free hand rests on the bench; the sling hand emerges naturally from the opening. The helper’s lower hand cradles the supported elbow; the other hand is partly occluded by the shoulder and cloth. No duplicated or anatomically implausible digits visible. Style and clothing match the illustrations in this module. Checked against St John Ambulance and MedlinePlus arm sling guidance. This check is not external clinical sign-off on the course.
- Exact authored step binding, no changes to lesson text or quiz answers.

## 2026-12-13: Training screen overlay cleanup and quiz localization fix

- Training now removes its outgoing visual layer promptly, excludes it from keyboard and screen-reader navigation, and never creates it in Reduce Motion. The outgoing layer keeps its scroll position during the fade. Applies to shared lesson and quiz panels in both sources.
- Fixed four quiz distractors that could show a literal number placeholder instead of the configured emergency number. Stems, answer keys, correct options and feedback are unchanged.
- Artwork audit: child sling draft 1 held. The knot appeared too close to the throat and the injured fingertips were not clearly exposed. No artwork change in this build.

Hesper is a first-aid training prototype for iOS, Android and the web. It is not a store release or medically reviewed training.

## 2026-12-13 — Release: fractures hip keep-warm panel (cold-audit pass)

- **What**: New illustration for Fractures and sprains, card 52 (After a fall: possible hip fracture), step 2. The step text carries `${us?'911':'999'}`, so three bindings cover every rendered variant: "Call 999. …", "Call 911. …", and the common-edition "Call the local emergency number. …" (rest of step identical: keep them still, keep them warm with a coat or blanket, do not move the leg, nothing to eat or drink).
- **Cold audit (separate inspection pass after generation)**: casualty (older woman, grey bun, cardigan) on her back — left arm extended at her side, right arm bent across her torso over the blanket, two legs extended and unmoved (2 arms / 2 hands / 2 legs, digits normal). Helper (man, t-shirt) kneeling on one knee at her side — left hand gripping the blanket edge at her shoulder, right hand tucking the blanket over her torso, two legs folded (2 arms / 2 hands / 2 legs). 4/4/4 total, occlusions plausible, series style and palette match. Medical check: depicts exactly the taught care — casualty unmoved in the position found, helper keeping her warm; nobody touches or moves the leg; no food or drink. PASS.
- **Source commit**: (this commit) — **Pages commit**: (paired below)
- **Verification**: npm test 69/69 green; both builds clean; live step screenshot in the fractures lesson (part 2, step 2) at 390px.

## 2026-12-13 — Release: quiz distractor batch 6 — number tell (17 items)

- **What**: Second number-tell batch: 17 more questions gained digit-bearing distractors (NHS 111 wrong-priority on UK-only cards, ternary/template number forms on dual-lane cards, 911 delay variants and the real Poison Control number on US cards). Correct options, keys, stems, feedback verbatim. Lane-checked per item: US-only files (911/Poison Control), UK-only cards (NHS 111), common()-path cards (999 wording that transforms to 911), dual-lane templates (${number} / us? ternaries). One stale CSV row turned out already fixed in an earlier batch. Number-tell remaining: ~53 by strict scan. Clarification for the count discrepancy: the "35" figure was the audit CSV's narrow number class (clinical-parameter numbers like "20 minutes"); the strict scan of 83 was wider (any digit in the correct option, including emergency numbers and ${number} templates). The tail did not grow — the ruler changed.
- **Source commit**: (this commit) — **Pages commit**: (paired below)
- **Verification**: npm test 69/69 green; both builds clean.

## 2026-12-13 — Release: quiz distractor batch 5 — number tell (13 items)

- **What**: First number-tell batch: 13 questions whose correct option was the only one containing digits gained digit-bearing distractors. UK-lane items use the real 999-vs-111 discrimination (wrong-priority "Call NHS 111…") where the card is UK-only; items on the build-time common() path into US lanes (heart-stroke, shock, head-spine card 0) got transform-safe digit distractors instead ("Call 999 and wait to see whether the speech changes again" → renders as 911 in the US lane), so no UK-only service leaks. US items use 911 delay variants and the real Poison Control number as wrong-priority where clinically right. Correct options, keys, stems, feedback verbatim. Number-tell items remaining: 70 (strict scan: digit or template number in correct, none in distractors).
- **Source commit**: (this commit) — **Pages commit**: (paired below)
- **Verification**: npm test 69/69 green (parity ratchet + short-distractor guard); both builds clean; lane check: no NHS 111 on any common() path.

## 2026-12-13 — Release: fractures circulation-check panel (cold-audit pass)

- **What**: New illustration for Fractures and sprains, card 57 (Open fractures and circulation checks), step 3, bound to the verbatim step: "Check the hand or foot beyond the injury: its colour, warmth, feeling and whether the person can move it. Numbness, tingling, cold skin or a blue or pale colour beyond the injury can mean the blood supply is affected. Tell the emergency call handler what you find." (identical text in both lanes; one binding covers both).
- **Cold audit (separate inspection pass after generation)**: casualty seated, exactly 2 arms (right resting on lap, left extended with forearm wrapped in a clean dressing, hand palm-up), 2 legs on the chair. Helper kneeling on one knee, exactly 2 arms/2 hands: left cradling the casualty's bandaged hand palm-up, right touching a fingertip with one finger. 4 arms / 4 hands / 4 legs total; digits normal where visible; occlusions plausible; style and muted palette match the series; recurring helper/casualty figures consistent. Medical check: depicts exactly the taught action — inspecting and touching the hand BEYOND the dressed injury for colour/warmth/feeling/movement; no pressure on the injury, no straightening, no gore. PASS.
- **Source commit**: (this commit) — **Pages commit**: (paired below)
- **Verification**: npm test 69/69 green; both builds clean; live step screenshot in the fractures lesson at 390px.

## 2026-12-13 — Release: cross-fade between training panels (snapping fix v2)

- **What**: Step, decision, scenario, rapid-fire and review panels now cross-fade: the outgoing panel stays mounted for one render and fades out (160ms) over the incoming one (240ms fade-rise), so content never jump-cuts when text length or artwork changes. Implemented as a shared `Paged` wrapper used by every training session surface (module lessons, decisions, scenario runs, rapid-fire quiz, review sessions) in both the web tester and native app source. Post-answer Continue buttons keep their own enter animation; `prefers-reduced-motion` disables all of it. Follows the first transitions release (240ms fade-in only), which removed layout jank but kept a jump-cut as the old panel vanished instantly — the residual snapping Agni reported in adult CPR.
- **Source commit**: (this commit) — **Pages commit**: (paired below)
- **Verification**: npm test 69/69 green; both builds clean; frame-by-frame recording of a full module walk shows blended cross-fade frames with no content-vanish frames; per-frame pixel-diff analysis shows no spikes through the training segment. Live recordings across every module follow before this is called done.

## 2026-12-13 — Release: gentle step/decision/feedback transitions app-wide

- **What**: Lesson steps, quiz decisions, scenario runs, rapid-fire and review sessions no longer snap when content length or artwork changes. Every `.hs-body.hs-paged` panel (the keyed container all training views share, in both the web tester and the native app source) now enters with a quick 240ms fade-and-rise; the post-answer Continue/Next buttons (which appear without a panel remount) get the same motion. Answer-state colour changes and the existing feedback animation are unchanged; `prefers-reduced-motion` still disables all of it. Agni's requirement: quick but gentle, no snapping around the page.
- **Source commit**: (this commit) — **Pages commit**: (paired below)
- **Verification**: npm test 69/69 green; both builds clean; frame-by-frame recording inspection shows the fade-rise playing through transitions (no jump cut). Multi-module live recordings follow in the next pass.

## 2026-12-13 — Release: quiz distractor batch 4 — Call-opener tell cleared (UK + dual lanes, 31 items)

- **What**: Finished the Call-opener class: 31 more questions (UK lane, dual-lane and context-scenario items) gained "Call…"-opening wrong-priority distractors, so no scored question in the bank now has the correct answer as the only option starting with "Call…" (verified by re-scan: 0 remaining). Dual-lane items use the `${number}` / `${us?'911':'999'}` templates; transform-path items (clinical.ts → US via common()) use only wording that converts cleanly (999→911, call handler→dispatcher); UK-only scenario wraps kept UK services (NHS 111). Correct options, keys, stems and feedback verbatim; no new mechanisms, dosages, timing or dangerous procedures.
- **Source commit**: (this commit) — **Pages commit**: (paired below)
- **Verification**: npm test 69/69 green (parity ratchet + short-distractor guard); both builds clean; post-edit scan 0 remaining Call-opener tells (was 45 at batch start, 14 fixed in batch 3).

## 2026-12-13 — Release: quiz distractor batch 3 — Call-opener tell (US lane, 14 items)

- **What**: Added "Call 911 …"-opening distractors to 14 US-lane questions whose correct answer was the only option starting with "Call…", so the opener no longer telegraphs the answer. Correct options, keys, stems and feedback are verbatim; one distractor per item was replaced (usually a "Wait…"-opener or short throwaway) with a plausible wrong-priority "Call…" action (calling a family member, their own doctor, the pharmacy, or calling 911 and then delaying care). No new mechanisms, dosages, timing or dangerous procedures; locale-checked (all US-lane files, no UK strings). Files: us-first-aid.ts (8), us-extra-cases.ts (4), us-critical.ts (2).
- **Why**: Audit found options starting "Call…" are correct 97% of the time — a learnable tell. UK-lane and dual-lane items follow in later batches.
- **Source commit**: (this commit) — **Pages commit**: (paired below)
- **Verification**: npm test 69/69 green (incl. the 2x length-parity ratchet and the short-distractor guard); both builds clean.

## 2026-12-13 — Release: Train helper sentence removed under Personalised for you

- **What**: Removed the "Start with the essentials, or add training to get recommendations for your settings." helper sentence beneath the Personalised for you heading (Agni's 02:01 note). Heading and training list unchanged. The separate "No recommendations for those choices yet..." line, shown only after the user picks places/activities that have no matches, is kept — it is state feedback, not helper copy.
- **Source commit**: (this commit) — **Pages commit**: (paired below)
- **Verification**: npm test 69/69 green; both builds clean; removed sentence absent from both built bundles; Train screen visually verified at 390px (heading directly above the list).

## 2026-12-13 — Release: Recovery position step 5 roll-knee panel replaced (cold-audit pass)

- **What**: Replaced the step-5 recovery-position panel (early crude outline: headless rescuer, ambiguous limbs) with the cold-audited redraw. **Binding**: Recovery Position card 10, verbatim step "With your free hand, bend their farther knee until their foot is flat. Keeping their hand against their cheek, pull the knee gently towards you to roll them onto their side. Adjust their top leg to a right angle." No quiz feedback binding. Alt text unchanged; it still describes the new panel accurately.
- **Cold audit (separate inspection pass, counts every limb/hand)**: casualty on his back, head left, matching the series — right arm extended to lower-left with an open palm; left arm bent across the chest with the hand held at the right cheek; right leg extended straight; left leg bent with foot flat (2 arms / 2 hands / 2 legs). Rescuer kneeling at the casualty's waist, matching the series — left hand holding the casualty's hand to the cheek, right hand gripping the casualty's bent knee mid-pull, legs folded beneath (2 arms / 2 hands / 2 legs). Total 4 arms / 4 legs, no extras; occlusions plausible; style and clothing match the other recovery panels. The pose reads as the authored step: bending the farther knee while keeping the hand at the cheek to roll the casualty.
- **Why**: The previous panel predated the anatomy QA standard; the redraw brings step 5 to the series standard alongside hand-cheek and final pose.
- **Source commit**: f201ddd — **Pages commit**: 9023aa5 (this entry landed one commit later)
- **Verification**: npm test 69/69 green; both builds clean; new panel visually verified in the step-5 lesson view at 390px.

## 2026-12-13 — Release: purchase screen carries no preview language

- **Source commit**: (this commit) — removes the "Preview only. No payment is taken..." line from the unlock page. The screen is now: What's included panel, "Unlock for [price]" button, "One-time purchase. Lifetime access." No learner-facing copy anywhere references a preview, prototype or incomplete state (audited both src and walkthrough; remaining matches are clinical content, internal identifiers, and input placeholders). The dormant "Purchases are turned off" notice is unreachable in the live build (the tester always passes onUnlock) and the native app has no unlock screen yet. Web payments remain unenabled.
- **Pages commit**: (paired below)
- **Verification**: 69/69 tests; both builds clean. Visual check at 390px: clean purchase screen, unlock flow completes as before.

## 2026-12-13 — Release: purchase button reads "Unlock for [price]"

- **Source commit**: (this commit) — the unlock page primary button now reads "Unlock for $9.99" / "Unlock for £7.99" (confirmed anchors keyed to the training location as a web sample), with "One-time purchase. Lifetime access." beneath and the preview-only line kept. Countries without a confirmed price keep the unpriced "Unlock all training" button. Native StoreKit/Play Billing localizedPrice remains unwired; the native label must come from the customer's store product lookup, never the training location, and no guessed price should display while the store price is unavailable.
- **Pages commit**: (paired below)
- **Verification**: 69/69 tests; both builds clean. Visual check at 390px: US lane "Unlock for $9.99", UK lane "Unlock for £7.99" (via training location), unlock flow completes as before.

## 2026-12-13 — Release: Quick Tour no longer directs users to open locked items

- **Source commit**: (this commit) — removes the free-flow Quick Tour suffixes "Open it to see how to unlock it." (Scenario runs, Rapid-fire quiz) and "Open a locked topic to see what it covers." (lesson library). Every tour card now shows only its feature description. The locked screens' own Unlock button and the unlock flow are unchanged.
- **Pages commit**: (paired below)
- **Verification**: 69/69 tests; both builds clean. Walked all 7 tour steps in the built app at 390px in the limited view: zero cards carry an unlock instruction (screenshots of steps 2 and 3).

## 2026-12-13 — Release: Browse all training moves below Personalised for you

- **Source commit**: (this commit) — the Train screen now orders hero, Scenario runs, Rapid-fire quiz, then the full Personalised for you section (list plus Add training), with the Browse all training card at the very bottom so it appears only after scrolling through the personalised picks. Card behaviour unchanged (opens the Training library).
- **Pages commit**: (paired below)
- **Verification**: 69/69 tests; both builds clean. Visual check at 390px: card absent above the personalised section, present at the bottom, and tapping it opens the Training library.

## 2026-12-13 — Release: unlock flow with price button and lifetime line

- **Source commit**: (this commit) — locked screens now lead with an "Unlock" button (was "See how to unlock"). The unlock page's primary button shows the confirmed storefront price for the training location (£7.99 UK, $9.99 US; other countries fall back to an unpriced "Unlock all training" until their store price is configured), with "One-time purchase. Lifetime access." beneath it. The web tester marks the price as a preview: "Preview only. No payment is taken; the app store confirms the exact price for your country." Native store-localized pricing (StoreKit / Play Billing localizedPrice) is not yet wired; these are the confirmed anchor prices.
- **Pages commit**: (paired below)
- **Verification**: 69/69 tests; both builds clean. Visual check at 390px: US lane button $9.99, UK lane button £7.99 (via training location), locked quiz screen, post-unlock content opens as before.

## 2026-12-13 — Release: locked screens describe the content instead of saying "locked"

- **Source commit**: (this commit) — in the limited view, an opened locked activity or module now shows a brief description of what it contains (quiz: "Ten quick first-aid questions, with a short explanation after each answer."; scenarios: "Realistic first-aid situations to practise, with the decisions you would need to make."; modules: the module's own blurb) in place of "This activity is locked." / "This module is locked." Locked badges and "See how to unlock" are unchanged; post-unlock content opens as before.
- **Pages commit**: (paired below)
- **Verification**: 69/69 tests; both builds clean. Visual check at 390px: locked quiz, locked module, and post-unlock Train all render as described; zero residual "is locked" copy.

## 2026-12-13 — Release: Recovery position final pose art (step 6, draft 2)

- **Source commit**: (this commit) — binds the new recovery-final-pose illustration (draft 2, generated under the limb-by-limb prompt rules) to its three verbatim lesson steps (recovery "Tilt their head gently back...", seizure "When the convulsions stop...", electric "If they breathe normally...") and the exact unresponsive-breathing quiz feedback triple. Alt text rewritten to match draft 2 (free arm across the body, not out in front).
- **Cold inspection audit (written)**: one person, side-lying recovery position. Two arms (one resting across the body to the hip, fingers visible; one bent beneath the head, supporting fist under the cheek), two hands total, two legs (upper knee bent and drawn up, lower extended), two feet, two trainers. Head tilted back, eyes closed. Occlusions plausible, clothing matches the panel series. No extra limbs. PASS.
- **Pages commit**: (paired below)
- **Verification**: 69/69 tests; both builds clean.

## 2026-12-13 — Release: diagonal glass-plaster icon (store/app split)

- **Source commit**: (this commit) — replaces every icon asset with the approved diagonal glass-plaster masters: iOS AppIcon-512@2x, walkthrough + src photos/icon.png (512) and icon-mark-128.png (transparent), Android ic_launcher/round/foreground per-dpi, launcher background #081338. In-app tile follows the theme: `background:var(--ink)` light, `background:var(--s2)` dark, radius 23%, no added padding (the 256 mark carries its own), no gloss.
- **Pages commit**: (paired below)
- **Verification**: 69/69 tests; both builds clean. Visual check of welcome, home (light+dark), menu (light+dark) at 390px: mark renders at correct size in the header tile, welcome tile and menu masthead after theme switches.

## GitHub Pages preview

Use the **Access view** switch (Adult CPR only / All training) to try the limited and full views in either order. Both use the same training progress while the page is open. Refreshing or closing the page starts a fresh test session. There is no sign-in, payment or transfer of old progress.

**[Open the current preview](https://ignisrexleo.github.io/hesper/)**

### Current web behaviour

- The limited view includes Adult CPR and Safety. Scenario runs and Rapid-fire quiz are visible but marked Locked until the course is unlocked. Personalised for you shows the same questionnaire picks in number order in both views, with a Locked badge on everything except Adult CPR in the limited view. The test unlock does not charge. Lock and upgrade screens name the actual destination: Back to Train, Back to Study, or the training library as appropriate. Learner-facing copy never names the internal Free/Full access tiers: locked items say Locked, locked overviews offer "See how to unlock", and the unlock flow is "Unlock all training".
- Each module has one Start training path. Its Parts list shows the core first and then the scenarios that match the questionnaire. Train and Study use the same list. Correct answers to matched scenarios count toward progress; changing the questionnaire changes which questions count, without erasing answers. Country selects the underlying material without adding labels like “US warehouse”; emergency numbers use the selected training location, not the origin of the lesson material.
- The seven-stop Quick Tour uses fade and scale. Main tabs and Study categories use bounded spring motion; both selectors suppress Safari’s duplicate tap highlight and keep keyboard focus visible. Reduced Motion switches instantly. The Study track has an outline in both themes, and Progress has an outlined Go to Train button.

- Train, Study and answer feedback use smaller browser-selected artwork. The CPR speakerphone, cabin and vessel alerts, and AED practice illustrations appear where the exact authored actions match. Steps and feedback without a matched drawing still use text, including the UK infant choking chest-thrust step and its answer feedback.

- At forward part boundaries, the next part name appears briefly inside the lesson area only. The same theme, header and progress bar stay in place. The arrow can skip the 1.75-second pause; Reduced Motion bypasses it. The main tabs stay visible through module training; choosing one asks before leaving.

### Rebuild Hesper exactly

Use the [1:1 regeneration spec](docs/reproduction/README.md). It pins the exact source, assets and toolchain, maps every tracked file, and verifies the compiled web preview and native web bundle byte for byte. Keep this spec with each release.

### Shipped 13 Dec 2026 (web)

The entries below shipped to the Pages tester as source `e95b958` / Pages `a9ae5f9` on 13 Dec 2026. Native bundles for distribution were not rebuilt; the pinned byte manifests in the regeneration spec are regenerated at release verification.

| Date | Source | What changed |
| --- | --- | --- |
| 13 Dec 2026 | `f15c8cf` | Bound eight existing feedback illustrations to the matching US questions where the text is only the mechanical locale transform and the drawing carries no numbers or locale detail. US core feedback art coverage 2/196 to 10/196. No new art, no near-matches. |
| 13 Dec 2026 | `6a3cb9e` | Quarantined two defective Recovery Position illustrations (step 4 arm placement, step 6 finished pose) from every surface in both clients, including the seizure and recovery steps and one feedback question that reused the finished pose. Steps 4 and 6 are text-only; lesson wording unchanged; neighbouring panels unchanged. Replacements pending anatomy and style validation. |
| 13 Dec 2026 | `3cc59da` | Quiz choices now carry equal at-a-glance weight (standing rule): a shared options wrapper equalises card heights within each question with identical pre-answer styling on every scored surface in both clients. First distractor batch: 23 highest-cue items revised with realistic misconception choices; correct answers, keys and locale transforms unchanged. Added quiz-parity regression tests and the standing rule in the maintainer guide. |
| 13 Dec 2026 | `15b0282` | Distractor batch 2: 20 more flagged items revised across both apps. No question now has a correct option more than twice the length of its distractors (was 46 at audit). |
| 13 Dec 2026 | `5206740` | Ratcheted the automated quiz length-parity guard to 2x for all questions. |
| 13 Dec 2026 | `ad788e6` | Onboarding: the tourniquet question left the time-spent page; a new optional page, "What do you usually have?", carries the existing equipment and help-access controls with the practice-setting picker. The three-option selectors use the established sliding pill in both clients, and Add training's equipment section shares the same rows. Reduced Motion stays instant. |
| 13 Dec 2026 | `962d68b` | Learner-facing copy no longer names the internal Free/Full tiers: the tester switch is Adult CPR only / All training, badges read Locked/Included, locked overviews and activities say the item is locked with "See how to unlock", and the unlock flow is "Unlock all training". Access rules are unchanged: the limited web view still opens only Adult CPR, and the native demo still opens adult CPR and choking. |

### Web release log

Record every shipped change here as part of its release. Update the current-behaviour summary and [maintainer guide](walkthrough/README.md) as needed. Include the source and Pages commits so the next maintainer can reproduce what testers saw.

| Date | Source / Pages | What shipped |
| --- | --- | --- |
| 13 Dec 2026 | `034501a` / `99fc19e` | Approved glass-plaster app icon adopted everywhere: header mark and welcome mark in both clients, web favicon, iOS AppIcon (1024 master, OS applies rounding), Android launcher + round + adaptive foreground with navy `#051140` background. The drawn SVG mark is retired. Web only for the deploy; store bundles unchanged. |
| 13 Dec 2026 | `261b506` / `7cfe538` | Broke the emergency-number tell on 13 questions: wrong options now sometimes contain 999/911 or a call in a wrong-priority or wrong-service package, so the number alone no longer gives the answer away. Correct answers, keys and locale transforms unchanged. Web only. |
| 13 Dec 2026 | `9ad509d` / `d9b4d3b` | Urgent: reverted the regenerated Recovery Position finished pose after a three-arm anatomy defect was caught on the live tester; step 6 and its three reuse points are text-only again pending a correct regeneration. Restored the validated step 4 hand-to-cheek replacement (web and native). Web only. | Cold-audit addendum: the step 4 panel passed the mandatory two-pass limb inspection after shipping - rescuer two arms/two hands, casualty near arm extended palm-up, farther arm crossing chest to cheek, two legs, natural fingers, people and clothing match the approved sequence panels. The reverted step 6 panel failed it (three arms visible).
| 13 Dec 2026 | `b91f602` / `42ffcbc` | Recovery Position finished pose restored with a regenerated illustration matched to the sequence style and people (unresponsive casualty, eyes closed), validated full-size and at 320px in light and dark. Step 4 stays text-only pending its own replacement; step 5 redraw queued. Web only. |
| 13 Dec 2026 | `e95b958` / `a9ae5f9` | Consolidated revision live: equal-weight quiz choices on every scored surface with parity regression checks, two distractor batches (43 items, no correct option over 2x distractor length), new optional onboarding equipment page, plain tier-free copy, eight US feedback illustrations, and Recovery Position steps 4 and 6 text-only after the malformed-panel quarantine. Web only; native bundles unchanged. |
| 12 Dec 2026 | `ff14be7` / `361c1bc` | Removed the fixed wait from dog and cat heatstroke first aid. The Pets lesson and feedback now pair immediate cooling with prompt vet advice and urgent transport. No native change. |
| 12 Dec 2026 | `1622a4a` / `01516f8` | Applied the same UK infant choking illustration removal to native source and rebuilt the native web bundle. No store release or Pages redeploy. The separate hosted walkthrough was similarly patched in place (generation 158), with no storage or access changes. |
| 12 Dec 2026 | `e63db3f` / `01516f8` | Removed a mismatched illustration from the UK infant choking chest-thrust step in Train and Study and its answer feedback. The written instructions, answers and nearby illustrations are unchanged. Pages only. |
| 12 Dec 2026 | `4de638d` / `57d444d` | Timestamped restore point for the version emailed to Pratham: tags `handoff-2026-12-12-pratham` (full source) and `handoff-2026-12-12-pratham-pages` (deployed preview). No app change. |
| 12 Dec 2026 | `ecdc26a` / `57d444d` | Kept the four main tabs visible through module training and part transitions. Switching tabs prompts first; cancel keeps the current step or answer. Standalone activities are unchanged. |
| 12 Dec 2026 | `fcc3859` / `9381726` | Removed Safari’s duplicate grey tap highlight from Study categories and added a keyboard focus outline. The existing bounded spring, track and labels are unchanged. |
| 12 Dec 2026 | `1b0c143` / `c51cc75` | Extended the native transition to forward part boundaries in scenario-first module sessions without changing the rotated opener, review or separate practice-case flows. The deployed Pages files are unchanged. |
| 12 Dec 2026 | `e057e63` / `c51cc75` | Added the theme-responsive lesson-only part transition in Pages (core and matched parts) and native standard module runs. A forward arrow skips the 1.75-second transition. The on-screen skip caption is omitted; Reduced Motion bypasses the visual. |
| 12 Dec 2026 | `cbf538b` / `707f7a3` | Switched to responsive lossless web illustrations and prioritized visible images. Restored five exact step bindings and one AED feedback binding where matching art already existed. Native bundle unchanged. |
| 12 Dec 2026 | `799df71` / `25436ae` | Localised emergency instructions throughout training, study, scenario runs, quiz and review. India uses 112; when a single country-level number cannot be confirmed, lessons use local emergency wording. |
| 12 Dec 2026 | `313dcc6` / `c56d485` | Named the actual return destination on locked module and activity screens and the unlock page. Preserved direct Train/Study return and module/activity overview links. |
| 12 Dec 2026 | Docs only | Added the 1:1 regeneration spec, complete source inventory, and byte verification for both web bundles. The live preview did not change. |
| 12 Dec 2026 | `2f3f42c` / `a0edd6b` | Removed the second iOS Safari tap highlight on the main tabs and prevented an occasional last-frame snap-back. Kept the bounded spring and keyboard focus. |
| 12 Dec 2026 | `c444546` / `110de22` | Locked Scenario runs and Rapid-fire quiz in Free without hiding them. Switching to Free closes either activity, and the tour explains the lock. |
| 12 Dec 2026 | `cd8b947` / `7fdd98c` | Combined core and questionnaire-matched scenarios in one Parts list and one Start training flow. Study mirrors that list, matched answers count toward completion, and country-specific material no longer gets unnecessary location labels. |
| 12 Dec 2026 | `a9d6a8a` / `89e7a09` | Added the Study category track outline. Fixed Free so questionnaire picks remain visible in number order, with only Adult CPR open. |
| 12 Dec 2026 | `6bf1ae6` / `697e8f6` | Removed the session-only storage notice strip without changing how progress is kept. |
| 12 Dec 2026 | `039ed0f` / `1ecb9bf` | Moved the tester preview to GitHub Pages. Added the reversible Free/Full switch with shared session progress, and carried over the Quick Tour, Study spring and rounded cards, Progress outline, and sorted recommendations without explanation lines. Added the maintainer guide. |

Start with [`walkthrough/README.md`](walkthrough/README.md) for the preview source map, local build, QA checklist, and GitHub Pages release steps. The repository root is the native app; changes to one client do not automatically update the other.

## Getting started

Use Node 22 or newer. Run `npm ci`, `npm test`, `npm run build`, and `npx cap sync`. Then open the iOS project in Xcode or the Android project in Android Studio. The generated app bundle is not tracked.

## What can be exercised now

- A seven-card tour runs on first arrival to Train. Menu → Replay quick tour starts it again. The fifth card highlights Add training at the natural bottom of the lesson list. The rest of the app is unavailable until the tour completes.

- Source-backed Safety directory, location aliases and disambiguation, 250 place states. The contact text is part of the app bundle; source links need internet when a person chooses to open them.
- The iOS and Android project shells use bundled files (front end, fonts, art, lessons and dispatch); no runtime download is required before using the demo. No location permission; place is chosen manually. Source links are not required for app navigation.
- Local questionnaire and progress are read from private app storage. On iOS the file uses the Filesystem plugin's LibraryNoCloud directory; on Android it uses internal app files with general app backup disabled. The browser harness uses browser local storage. The core view blocks network connections via `connect-src 'none'`; no Hesper server, external assets, telemetry, a developer viewer, or profile accounts exist in this build. Android has no ordinary Internet permission in this baseline; audit the merged manifest on device once integrations are added.
- Questionnaire responses influence local module prioritisation after adult CPR, never treatment steps or correct answers. Local progress and questionnaire data are independent of payment.
- Menu → Data and storage → Move data to another phone holds voluntary cross-platform transfer. The versioned Hesper file is encrypted on-device with AES‑256‑GCM, a random nonce and a fresh PBKDF2 salt (600,000 SHA‑256 iterations). The passphrase is not saved. Backups contain allowlisted profile/progress/settings, never receipts or subscription access. Wrong passwords, tampering and unsupported files fail closed. Restore requires confirmation and replaces the local data. Only the encrypted file is passed to the system share sheet or browser download, when requested. Save the file and its password separately.
- Draft demo: adult CPR and choking. Other cards and both cross-module practice modes show the full-training gate; Safety stays free. The draft entitlement defaults to demo. Do not use a local editable setting, cloud backup or import as proof of purchase.

## What is not wired to production

- Real cloud accounts are not connected and no cloud upload is active. `private-cloud.ts` specifies the native port and tests the safe reconciliation plan. The private iCloud container and Google Drive app-data folder should hold the same validated snapshot (questionnaire answers and progress included) when authorised by the user. Implement conditional writes, separate the last-seen cloud revision by account, and test multi-device conflict, account change, offline/retry, clearing local data and clearing cloud data independently. Keep a local copy when auth, cloud, or connectivity is unavailable. Consider client-side encryption for the provider copy with a user-held or OS-protected recovery mechanism; do not treat the developer dashboard alone as proof of this property. iCloud and Drive do not sync to one another. Manual transfer is the cross-platform path.
- Real StoreKit and Play Billing integration, account restore and offline entitlement grace are not enabled. Use verified store entitlements, recheck revocations on reconnection, and don't put receipts, purchase history or IDs into any Hesper profile or logs. Store subscriptions do not automatically qualify a privacy label. Verify final SDKs, provider flows, diagnostics and package behaviour against https://developer.apple.com/app-store/app-privacy-details/ and https://support.google.com/googleplay/android-developer/answer/10787469?hl=en .
- Signed iOS/Android apps, physical-device cold starts in airplane mode, native file sharing/picking, and actual cloud restoration are not tested. Native builds require Xcode and an Apple team, and the Android SDK/Gradle environment. The package ID is a local placeholder. App-store setup, pricing and public release were intentionally not started. Clinical content is unchanged; do not ship it as medically reviewed.

## Reproduce

Use Node 22+, run `npm ci`, `npm test`, `npm run build`, and `npx cap sync`. Then open the native shells with the appropriate platform tools. Sources are included; the bundle is regenerated before copying to the platform shells. Changes to Android backup and sharing configuration should be kept when regenerating shells. Provider documentation: https://developer.apple.com/documentation/cloudkit/enabling-cloudkit-in-your-app.md and https://developers.google.com/workspace/drive/api/guides/appdata .
