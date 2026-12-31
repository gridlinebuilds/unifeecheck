# UniFeeCheck

A free page that estimates what it costs to apply to universities abroad, and shows the rounds, dates and entry requirements that match the student's own country, certificate and subject. No sign-up, no ads. Answers stay in the student's browser.

## Files
- `index.html`, `style.css`: the page and its look.
- `data.js`: the first 37 universities, checked one by one, with test prices and exchange rates.
- `more.js`: universities added from national lists (UK, Ontario, Sweden, Finland, Germany) and one by one elsewhere, plus English scores.
- `us.js`: US colleges and Common App members abroad, MIT, the University of California and California State University.
- `systems.js`: school certificates, the marks universities ask for from each one, shared application fees and English exemptions.
- `courses.js`: the 25 subjects, application rounds and tests that depend on the subject.
- `english.js`: English scores for 41 more of the most searched universities, each with its page.
- `directory.js`: about 8,300 other universities, names and websites only. Built by `tools/directory.js`. It loads only when a student searches or opens a country.
- `app.js`: the sums, checks and layout.
- `visits.js`: the visit counter ([GoatCounter](https://www.goatcounter.com), no cookies). It runs only on the public address, and never sees anyone's answers.
- `old.css`: the same look in light colours for phones that don't know `light-dark()`. Run `python3 tools/old.py` after every change to `style.css`.
- `404.html`: shown for any wrong address. `icon.*`, `preview.jpg`: the tab icon and the picture shown when someone shares the link.
- `fonts/`: Hind, SIL Open Font License, full text in `fonts/LICENSE.txt`.
- `day.webp`, `night.webp`: backgrounds, drawn by `tools/scene.py`.

Open `index.html` in a browser. There is no build step. The live copy is at https://gridlinebuilds.github.io/unifeecheck/

## What is checked, and what is not
- In a check on 30 and 31 December 2026, 1,024 of the 1,617 universities were looked up on their own website. For 934 the fee, the date or both were found there. For 677 only the shared application service (Common App, UCAS and others) confirms them, and 6 have neither.
- The page says for each university where its fee and deadline were read, and when. A fee or date that no official page confirmed is marked "Not confirmed": 24 fees and 166 deadlines.
- Marks and English scores are checked for a much smaller group: marks for the first 37, English scores for 136. Everywhere else the page says "We have not checked".
- US rounds and fees come from the Common App's requirements table for 2026-27, updated 4 December 2026. Its SAT and ACT column is written for US students.
- The page does not check whether a university teaches a given course. It links to a search of that university's site.
- 2028 dates are this cycle's dates moved on by a year, and are labelled "expected around".
- Universities in `directory.js` are not checked at all. The student types in the fee and the date.

## Found a mistake?
Open an issue with a link to the university's own page, or send a pull request.

## Rules for changing data
- Use the university's own page or the application service. Link it, and write the date you read it.
- If you can't confirm something, leave it out and let the page say so.
- Never convert one country's grades into another's.
- Never add personal waiver codes or offers that a university sent to one person.

## Sources
- Common App requirements table: https://content.commonapp.org/Files/ReqGrid.pdf
- UCAS, OUAC, University Admissions (Sweden), Studyinfo (Finland) and uni-assist (Germany): linked on each university's card.
- City of each US college: US Department of Education, College Scorecard.
- Names and websites in `directory.js`: https://github.com/Hipo/university-domains-list, MIT licence, full text in `tools/HIPO-LICENSE.txt`.

## Licence
GNU AGPL v3. See `LICENSE`.
