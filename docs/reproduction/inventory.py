from pathlib import Path
import subprocess, hashlib, sys
if len(sys.argv) != 2:
 raise SystemExit('Usage: python3 inventory.py <clean-built-source-worktree>')
source=Path(sys.argv[1]).resolve(); out=Path(__file__).resolve().parent
roles={
'AnswerFeedback.tsx':'Correct and incorrect feedback copy, retry display, exact image and accessibility status',
'App.tsx':'State transitions, view text and markup, questionnaire, navigation, Train, Study, Menu, Safety, themes, Progress and session controls',
'CourseAccess.tsx':'Included and locked rows, lock icon, locked overviews, benefit lists and no-charge unlock UI',
'EmergencyPanel.tsx':'Safety contact display, routing notes, source links and area-specific prompts',
'LessonArtwork.tsx':'Shared accessible responsive Train, Study and feedback illustration renderer and loading priority',
'art-web.ts':'Exact content-hashed web illustration variant mapping',
'EnglishLanguage.tsx':'English style context, labels and question rendering',
'PartTransition.tsx':'Theme-aware timed lesson-only interlude and accessible skip button',
'PlacePicker.tsx':'Country search, browse, disambiguation and selected contact controls',
'QuickTour.tsx':'Seven-stop tour, exact copy, spotlight layout, controls, keyboard behaviour and card animation',
'RapidFire.tsx':'Full quiz UI, card selection, shuffling, scoring and question transitions',
'ReviewSession.tsx':'Due/sample review UI, choice rotation, feedback and schedule update hooks',
'ScenarioRuns.tsx':'Themed runs, eligible cases, randomized questions, feedback and scoring',
'TrainingContexts.tsx':'Optional structured situations, equipment and communication availability controls',
'Transfer.tsx':'Web storage explanation or native encrypted backup/restore surface, depending on tree',
'access.ts':'Access types, entitlement baseline and Adult CPR exception',
'art.ts':'Card artwork imports and exact art bindings',
'backup.ts':'Backup format, validation envelope and encryption/decryption',
'cards.ts':'Canonical module list, numbers, groups and base lesson steps and question bodies',
'clinical.ts':'Clinical baseline, parts, steps, cases, options, feedback and keyed revisions',
'common-training.ts':'Common course lesson catalog and fallback content',
'context-catalog.ts':'Authored context cases, compatibility rules, case identities and selection logic',
'course-access.css':'Access card geometry, labels, colors and compact-phone behaviour',
'course-progress.ts':'Unique answer accounting, completion denominators and rounded percentages',
'device-profile.ts':'Versioned storage keys, validation, import eligible fields and snapshot rules',
'dispatch.json':'Verbatim emergency contact dataset and source metadata',
'emergency.ts':'Emergency lookup defaults and fallback source routing',
'english-profile.ts':'Onboarding territory to English style, neutral fallback and style IDs',
'export-file.ts':'Browser download or native sharing adapter, depending on tree',
'haptics.ts':'Web no-op or native haptic adapter and cue mapping, depending on tree',
'lesson-dispatch.ts':'Country-qualified emergency number lookup, safe fallback and service-specific localisation',
'lesson-art.ts':'Exact authored step and card art mapping, alt text and regional aliases',
'main.tsx':'Web preview mount and reversible access switch, or native startup by source tree',
'module-plan.ts':'Core then matched Parts order, session item plan, answer and part identities',
'motion.css':'Reduced Motion and native view-transition handling in app CSS',
'motion.ts':'Screen motion commit order, duration, easing and interruption',
'nav-motion.ts':'Exact bounded spring solver, frame construction, geometry, clipping and interruption',
'on-device.ts':'Store context and React read/write adapter',
'ordering.ts':'Adult CPR first, recommendation sorting and fallback',
'persona.ts':'Questionnaire fields, weights, context adaptation and wording rules',
'practice-depth.ts':'Named follow-up checks, authored choices and feedback',
'practice-locale.ts':'Display copy cleanup, neutral setting language and common-course emergency wording',
'private-cloud.ts':'Cloud provider design contract and conflict policy, not live cloud account integration',
'private-store.ts':'Web memory store or native private/on-device persistence, depending on tree',
'question-art-registry.ts':'Feedback art identity and exact-match rules',
'question-art.ts':'Feedback artwork imports, alt text and exact question bindings',
'quick-tour.css':'Spotlight, mask, card, typography and show/hide/reduced-motion rules',
'regional-training.ts':'Course routing, supported modules, regional cards, instructions and source rules',
'retention.ts':'Delayed review keys, gaps, due selection, counts and history validation',
'review-invite.ts':'Sample review eligibility, counters, dismissal and timing rules',
'review.ts':'Clinical source links, source titles, review gates and draft metadata',
'session-plan.ts':'Exact decision ordering, starts, prompts, option rotation and shuffle rules',
'streak.ts':'Local-day ledger, legacy recovery and consecutive-day streak calculation',
'style.css':'All themes, color tokens, component layout, fonts, spacing, breakpoints and visual states',
 'territories.json':'Verbatim territory labels, codes, aliases and lookup input data',
 'territory.ts':'Territory match, list filtering, aliases and country selection rules',
 'training-context.ts':'Structured-context types, equipment/channel state and validation',
 'us-critical.ts':'Authored US critical-care lesson and decision data',
 'us-extra-cases.ts':'Authored US case facts, conditions, questions, answers and feedback',
 'us-first-aid.ts':'Authored US first-aid lesson and decision data',
 'us-language.ts':'Exact spelling, terms and locale-specific transforms',
}
fixed={'.gitattributes':'Checkout byte-normalization rules','.gitignore':'Local/build data exclusions','README.md':'Published overview and release notes at the reference source revision','capacitor.config.json':'Native app identity, web directory and WebView settings','index.html':'Native web entry markup and security policy','package.json':'Build/test entrypoints and dependency constraints','package-lock.json':'Complete locked npm dependency resolution and integrity','vite.config.mjs':'Native Vite configuration','walkthrough/README.md':'Web client usage and release procedure at the reference source revision','walkthrough/index.html':'Exact Pages entry HTML, metadata, favicon and app mount','walkthrough/vite.config.mjs':'Pages Vite configuration and relative asset base'}

def role(p):
 if p in fixed:return fixed[p]
 x=Path(p);b=x.name
 if p.startswith(('src/','walkthrough/src/')):
  if any(part in {'art','art-web','fonts','photos'} for part in x.parts[:-1]):return 'Exact tracked asset bytes; referenced by the adjacent client assets or catalogs'
  if b in roles:return roles[b]
  if b.endswith('-training.ts'):return f'Authored {b[:-12].replace("-"," ")} content; exact steps, choices, answer indices, scenarios and feedback where present'
  raise SystemExit('Unclassified application source: '+p)
 if p.startswith('docs/reproduction/'):
  return 'Release reproduction documentation, tool or SHA-256 manifest'
 if p.startswith('tests/'):return 'Executable regression or bundle contract: '+b.split('.')[0].replace('-',' ')
 if p.startswith('android/'):
  if '/res/' in p:return 'Exact Android resource, layout, theme, name or image used by the native wrapper'
  if b.endswith('.java'):return 'Exact Android entry point or native test Java source'
  if b=='AndroidManifest.xml':return 'Exact Android package capabilities, app settings and exported components'
  return 'Exact Android project, wrapper, build or dependency configuration'
 if p.startswith('ios/'):
  if b.endswith('.swift'):return 'Exact Swift app lifecycle, package or bridge source'
  if '/Assets.' in p or b.endswith(('.storyboard','.png')):return 'Exact iOS visual assets and layout resources'
  if b.endswith('.xcprivacy'):return 'Exact native privacy manifest'
  return 'Exact iOS project/target configuration, app metadata, build settings or dependencies'
 raise SystemExit('Unclassified tracked file: '+p)
# Record checked-out file bytes, including Git attributes such as CRLF for .bat.
sha=lambda b:hashlib.sha256(b).hexdigest()
tracked=subprocess.check_output(['git','-C',str(source),'ls-files','-z']).decode().strip('\0').split('\0')
with (out/'source-files.tsv').open('w') as f:
 f.write('sha256\tbytes\tpath\trole\n')
 for p in tracked:
  b=(source/p).read_bytes();f.write(f'{sha(b)}\t{len(b)}\t{p}\t{role(p)}\n')
for name,d in [('pages',source/'walkthrough/dist'),('native-web',source/'dist')]:
 with (out/(name+'-sha256.tsv')).open('w') as f:
  f.write('sha256\tbytes\tpath\n')
  for p in sorted(d.rglob('*')):
   if p.is_file():
    b=p.read_bytes();f.write(f'{sha(b)}\t{len(b)}\t{p.relative_to(d)}\n')
