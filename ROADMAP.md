# BeatQuest

A browser-based music production learning game. Learn by creating music for fictional clients.

## 0.1 — Rhythm prototype
- Four-track 16-step sequencer, synthesized instruments, tempo, volume, four contracts and local progress.
- Serve the repository root with GitHub Pages or a local HTTP server.
- No dependencies or external audio assets.

## Next milestones
- 0.2: pitched piano roll, note preview, intervals and scales, harmony contracts.
- 0.3: chords, multi-bar arrangement, MIDI and WAV export.
- 0.4: sampling, effects, mixer and sound design puzzles.
- 0.5: career progression, clients, studio upgrades and genre campaigns.

## Acceptance tests for 0.1
- Play/stop repeatedly; verify audio and playhead stop together.
- Change tempo and volume during playback.
- Submit incomplete and complete mission patterns; verify feedback and no duplicate XP.
- Reload and verify pattern, tempo, volumes and progress persist.
- Test touch interaction and audio activation on iOS Safari, Android Chrome and desktop browsers.

Browser acceptance tests are pending. The current prototype uses native JavaScript and Web Audio rather than a build pipeline; modularize as complexity grows.
