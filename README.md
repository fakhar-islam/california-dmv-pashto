# California Class C practice • English & پښتو

Free static PWA. No build step, paid API, account, subscription, ads, analytics, or external font downloads. Everything needed for practice is included. Study questions are independent practice material, not actual DMV exam questions.

## Publish free on GitHub Pages

1. Unzip this package on your computer.
2. Sign in to [GitHub](https://github.com/) and create a **public** repository, for example `california-dmv-pashto`. A public repository supports Pages on GitHub Free. No credit card, custom domain, or paid plan is required.
3. Upload the **contents** of this folder to the repository root. `index.html`, `app.js`, `questions.json`, and `sw.js` must be at the top level, alongside the `icons` folder. Do not upload just the ZIP. Do not accidentally nest the entire project in another folder.
4. Commit the upload to `main`. Include the empty `.nojekyll` file. If your upload dialog hides it, create a file named `.nojekyll` using GitHub's Add file → Create new file.
5. Open **Settings → Pages → Build and deployment → Source → Deploy from a branch**. Select **main** and **/(root)**, then **Save**.
6. Wait for the Pages deployment to finish. Open the HTTPS address shown in Pages settings, usually `https://YOUR-USERNAME.github.io/california-dmv-pashto/`.
7. Send that website link to your wife. The site is public; scores stay on her device. The supplied document itself is not included in this package. The source audit contains source question wording; omit the audit from a public copy only if you also remove its links and precache entry.

Official GitHub instructions: [publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Install on iPhone 16 Pro Max

1. Open the **published HTTPS link in Safari**. A downloaded HTML file in Files, Mail, or WhatsApp is not the installed app.
2. Tap **Share → Add to Home Screen**. Scroll the share sheet if necessary. If Safari shows **Open as Web App**, leave it enabled. Tap **Add**.
3. Open the new home-screen icon **while online once**. Wait for **Offline files ready** on the home screen.
4. Turn on Airplane Mode temporarily, reopen the icon, and answer a practice question. Scores, questions, explanations, and history work offline. Links to the official DMV website need internet.

پښتو: لینک په Safari کې خلاص کړئ، Share او بیا Add to Home Screen ووهئ. نوی نښان یو ځل آنلاین خلاص کړئ. د بې انټرنېټه چمتووالي پیغام ته انتظار وکړئ، بیا یې بې انټرنېټه وازمویئ.

Designed for the phone's portrait width, safe-area insets, large touch targets, RTL Pashto, screen zoom, keyboard focus, and light/dark appearance. Physical iPhone/Safari installation and rendering still need the device acceptance check described in TESTING.md.

## Learning and scores

- **Practice:** topic filters; all questions, unseen, last incorrect, or bookmarked. No session cap. The first selection locks, correct answers turn green, a selected wrong answer turns red, and the Pashto explanation appears below it. Text labels accompany colors.
- **Mock exam:** shuffled questions and shuffled choices; 18, 36, 46, or the full bank. Change answers before submission. Feedback and explanations are hidden until submission. The optional 30-minute timer continues while the app is closed. Unanswered exam questions count as wrong. These are study settings, not an assertion about the number or time limit on an official test. The app uses an 80% study target.
- **Practice score:** correct / attempted. Skipped practice questions do not reduce the score.
- **Progress:** first practice attempts and submitted exam answers update question statistics. Two consecutive correct attempts are a simple learning indicator. Incorrect answers reset that question's streak.
- A saved session preserves question order, choice order, answers, and position. Use Home → Resume saved session. Starting a new session asks before replacing an unfinished one.
- **Backup:** Scores & topics → Export backup. Restore the JSON on another device using Restore backup. Restore replaces current progress after confirmation. Private browsing, clearing Safari data, removing the app, changing host/repository, or device storage cleanup may erase or separate local progress. Browser and installed-app storage can differ. Back up before switching.
- The latest 200 completed-session scores are retained; all per-question attempt totals remain. This history retention limit does **not** limit the question bank or practice length.

## Question review

The attachment contains **1,778 translation segments forming 433 driving-question groups**, followed by 37 testing-interface/webcam segments (1779–1815). The latter are not driving questions and are omitted.

The entire driving portion was processed without taking a first-N subset. The final bank has **224 questions: 168 retained or rewritten source concepts plus 56 additional California questions**. Source variants are consolidated, rather than padding the bank with duplicate wording. Technical, statistical, medical, or curriculum-specific assertions that are not established by the California handbook are excluded rather than presented as verified laws.

Every source group has an entry in `source-audit.csv` and `source-audit.json`: original source start/end, English prompt, disposition, and reason or replacement concept. Segment numbers are translation IDs, not page numbers. Blank translations, absent images, or questionable answer keys were rewritten where the handbook supports the concept. Michigan Lefts, Michigan-specific licensing/point penalties, local statistics, and webcam verification are not used as California rules.

Key California corrections include one-way-to-one-way left turns on red, no turns against red arrows, 18-inch curb clearance, school-bus yellow-light preparation, California learner supervision, unattended-child supervision, three-second following guidance, and at-least-10-second scanning. Each question includes its handbook section URL and review date. Simple Pashto explanations were written for study; they are not an official DMV translation.

Sources checked December 13, 2026:

- [Official handbook](https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/)
- [Instruction permits and licenses](https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/getting-an-instruction-permit-and-drivers-license/)
- [Introduction to driving](https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/introduction-to-driving/)
- [Lanes and turns](https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/)
- [Parking and police stops](https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads-cont1/)
- [Signs, signals, and right of way](https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/)
- [Sharing the road](https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/)
- [Other roadway laws](https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont2/)
- [Safe driving](https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/)
- [Passenger safety](https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving-cont1/)
- [Speed, emergencies, phones, and technology](https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving-cont2/)
- [Alcohol and drugs](https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/alcohol-and-drugs/)
- [Insurance and collisions](https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/financial-responsibility-insurance-requirements-and-collisions/)

## Open directly on your laptop

Double-click **DMV-Practice-Open-Me.html**. This single file includes all questions and application code, so it works without a server or internet. Download and save it first, then open it with Chrome or Edge. Desktop file storage varies by browser, so export progress backups. Safari home-screen installation still uses the published HTTPS site.

The multi-file index.html also includes questions.js and supports local opening when all project files remain together. After editing questions.json or application files, run `python build-standalone.py` to regenerate questions.js and the single-file app.

## Run locally

With Python installed, open a terminal in this folder:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/`. Localhost is suitable for service-worker development on the same computer. Plain HTTP at a computer's LAN address is not a substitute for HTTPS installation on an iPhone. Double-clicking works for practice; use localhost or HTTPS to test service-worker installation.

Run the dependency-free checks with Node.js:

```sh
node tests/run.cjs
```

## Updates and maintenance

Edit questions in `questions.json`. Preserve IDs when the question meaning stays the same, so progress continues to match. Each item needs three bilingual choices, a zero-based correct `answer`, an explanation, topic, official section URL, origin, review date, and source segment IDs where applicable. Add new questions freely; the UI and full-bank option derive their counts from the data. Reverify changed law before publishing.

Change `VERSION` in `sw.js` for **every release that changes any cached file**. Upload all changed files together, then visit the site online. The app tells you when an update is waiting. Finish the current session and use Install & help → Install available update. Updates replace app files and preserve local progress if question IDs remain compatible. Never clear website data just to update. Back up before removing or renaming questions: incompatible saved state is rejected rather than silently misgraded.

The service worker uses repository-relative paths and a per-scope cache name, so project Pages URLs work without a build configuration. It caches all required files atomically before activation. It does not cache external pages. The app is not published by preparing this package; publish it using the steps above.

Code and original icons: MIT license in LICENSE.txt. Supplied question-bank content remains subject to its original rights; the code license does not relicense third-party source wording.
