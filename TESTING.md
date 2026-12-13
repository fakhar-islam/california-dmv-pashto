# Validation report

Date: December 13, 2026.

## Automated results

**36 checks passed** using Node.js 24 and the included dependency-free test runner. Tests execute the real application code through minimal DOM and service-worker adapters. They are functional simulations, not a browser rendering engine or a physical iPhone test.

Checked:

- All 224 questions have English and Pashto prompts and choices, a valid answer index, Pashto explanation, stable ID, and official handbook section URL.
- All 433 source driving-question groups have a disposition, with continuous coverage of translation segments 1–1778. Audit replacement IDs resolve to questions that exist.
- California corrections for left-on-red, curb distance, minor supervision, scanning time, and following gap.
- Full-bank randomization without a practice cap; stable saved choice order.
- Practice red/green answer classes, explanation gating, answer lock, and first-attempt statistics.
- Exact question-position/session restoration after simulated reload.
- Incorrect, unseen, and bookmark filters, including empty states.
- Pashto-only question mode.
- Exam answer changes before submission and hidden feedback until submission.
- Exam denominator includes unanswered questions; practice denominator includes only attempted questions.
- Submission records history once; answer review reveals Pashto explanations.
- Progress export handler, valid backup restore, malformed-backup rejection, and reset.
- Timer expiration during a session and expiration while the app was closed.
- Saving failure produces a warning while practice still works.
- Every question was answered through the app handlers in a complete full-bank practice run; result was 224/224.
- Service-worker install asset list, per-path old-cache cleanup, offline app/data responses at a GitHub Pages-style subpath, and no interception of external DMV pages.
- Offline-ready messaging checks all required cached assets.
- Manifest relative start/scope and actual 192/512 PNG dimensions.

All three application JavaScript files also passed `node --check`. A local HTTP check was attempted, but the environment blocked socket access (WinError 10013), so HTTP delivery was not verified. The required asset paths and bytes were checked through the service-worker adapter and ZIP validation. The `.nojekyll` file exists.

## Content review scope

Source audit: 95 retained groups, 73 rewritten groups, 166 merged variants, and 99 excluded groups. The bank contains 168 source concepts plus 56 additional California questions. Exclusions include unsupported technical/statistical/medical curriculum assertions, Michigan-only rules, and unsuitable source material. Testing-interface/webcam segments 1779–1815 are omitted.

Answer review used the official California Driver's Handbook sections linked in README and in every question. A linked section is the basis for the rule or safety explanation; the questions and Pashto explanations are independent paraphrases, not official DMV questions or certified translations. The source audit explains changes rather than carrying Michigan answer markers into the California app.

## Device acceptance checks still required

Browser access could not be completed in this environment: the preview connection failed and access to the local browser timed out. Therefore, no claim is made that visual layout, real browser service-worker lifecycle, VoiceOver, download handling in Safari, or installation on an iPhone has been observed working.

After hosting, use the intended iPhone 16 Pro Max:

1. Open the HTTPS link in Safari. Verify all 224 questions load.
2. Confirm portrait and landscape layouts, Pashto shaping, large text, scrolling, and no horizontal overflow. Try Safari text zoom and the phone's larger-text setting.
3. Start practice. Before selecting an answer, no explanation should appear. Select a wrong answer: selected wrong is red, correct is green, and Pashto explanation appears. Verify labels as well as colors.
4. Go Home and resume. Close/reopen Safari and confirm the same question, answer, and option order.
5. Take a short mock exam. Verify choices can change, answers stay hidden until submission, and unanswered questions lower the score.
6. Export a backup in Safari, then restore it through the file picker. Confirm scores and bookmarks.
7. Share → Add to Home Screen. Open the icon online and wait for Offline files ready. Turn on Airplane Mode, close/reopen the icon, and test practice, exam, and score saving. Restore connectivity afterward.
8. Optionally test VoiceOver navigation and color contrast in the phone's light/dark modes.

## Re-run checks

From this folder, with Node.js installed:

```sh
node tests/run.cjs
```

No npm packages, account, or network access are needed for these tests.

## Laptop file-opening fix

The desktop single-file edition embeds the question bank, CSS, and application scripts. An additional test executes the actual generated HTML scripts in order with all fetch calls forced to fail, then starts practice and answers a question successfully. The multi-file version now also loads questions.js directly rather than requiring a JSON fetch. This resolves the file:// question-loading dependency. Physical browser validation remains separate.
