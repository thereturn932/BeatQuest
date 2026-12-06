# BeatQuest Kanban

This Markdown file is the primary board. GitHub issues are optional detailed task records.

| Backlog | Ready | In Progress | Testing | Done (verified) | Blocked |
|---|---|---|---|---|---|
| #4 Multi-bar arrangement | #3 Licensed libraries | | #1 Validate v0.2 and v0.2.1 | | |
| #5 MIDI/WAV export | #9 Automated tests | | #2 Guided lessons | | |
| #6 Career progression | | | Discovery Studio v0.3 — learning transfer | | |
| #7 Sampling/mixing | | | | | |
| #8 Genre campaigns | | | | | |

## Latest implementation: v0.2.1
- Melody guide highlights example notes and out-of-scale notes.
- Load example button populates a valid starting pattern for each contract.
- Piano roll beat labels and accidental shading.
- Four oscillator timbres and melody volume, persisted locally.
- Browser verification pending; check all ten example patterns and mobile layout.

## Workflow
- P0: critical learning/usability; P1: core; P2: expansion.
- Maximum two active implementation tasks.
- Done requires acceptance evidence. No browser tests have been run by the developer agent yet.
- Verify commercial redistribution rights and maintain third-party notices.

## v0.2.2 playtest fixes (Testing)
- User reported chord rejection with C E G A and apparently ineffective guide.
- Added exact missing/extra chord note feedback, C6 explanation, red extra-note outlines, guide legend and musical purpose for all ten lessons.
- Acceptance: contract 8 with C E G A must identify A4; guide on/off must toggle red outline; removing A4 must satisfy goal. Repeat for contract 9. Browser verification pending.

## P0 — Learning transfer redesign (Testing; highest priority)
Playtest: player completed all ten contracts but was unsure whether they learned anything. Completion is not evidence of mastery.
- Separate guided demonstrations from independent challenges; loading an example must not award mastery.
- Add audible A/B experiments with one musical variable changed at a time.
- Teach concepts through practical musical problems, then test transfer to unfamiliar patterns, roots and tempos.
- Add ear-training and delayed review; provide explanatory feedback rather than only pass/fail.
- Introduce open-ended creative contracts with multiple valid solutions.
- Acceptance: a beginner can explain and independently apply rhythm subdivisions, major/minor triads and tonal center in a new context without guides. Measure with playtests, not XP alone.
- Prioritize this redesign before expanding campaign content or career simulation.

## Learning assessment — first campaign playtest
- Campaign: 10/10 completed; post-campaign quiz: 1/5 correct. Single participant, no pretest; not a measured learning gain.
- Rhythm: subdivision versus tempo not demonstrated.
- Harmony: D minor mistaken for D major; major-to-minor transformation not demonstrated.
- Tonality: relative major/minor incorrectly believed to use different notes.
- Timing: quarter-note duration at 120 BPM correct.
- P0 redesign acceptance: audible controlled A/B comparisons, guided discovery, independent transfer exercises on unfamiliar roots and rhythms, tonal resolution examples, explanatory feedback, and separate mastery from mission completion. Include pre/post and delayed practical tests; do not equate quiz scores with composition ability.

## v0.3 Discovery Studio (Testing)
- Separate discovery.html campaign, linked from original DAW. Existing saves untouched; separate mastery data.
- Five skills: rhythm, pitch, triads, tonal center, ear training. Predict, compare two audio settings, solve independent tasks, explanatory feedback.
- Three distinct correct variants qualify a skill for a review after 24 hours; subsequent successful due review schedules seven days. This is a heuristic, not proof of mastery.
- 267 grading/review assertions executed in JS; 33 mock-DOM navigation and submission checks passed; script syntax parsed. Reproduce logic tests with `node tests/lab-core.test.mjs`.
- Still pending: real desktop/mobile browser audio, touch ergonomics, deployment check, measured learning transfer and open-ended creative contracts. Keep in Testing until verified.
