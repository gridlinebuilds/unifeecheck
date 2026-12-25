# UniFeeCheck

A free, unofficial planner for students applying to bachelor's courses abroad. Choose your country and school certificate, enter your marks and test scores, tick universities, and see what the applications will cost and what each university asks from students like you.

Version 3: 37 universities in 16 places. The form, grading scale, requirements and documents change with the student's country.

## Files
Plain HTML, no build step. Put these in one folder and open `index.html`:

- `index.html`: the words and the form
- `style.css`: the look, light and dark
- `day.webp`, `night.webp`: the background, drawn by a script, so there is no photo licence to worry about
- `data.js`: universities, fees, deadlines, English scores, sources, test prices and exchange rates
- `systems.js`: school certificates and grading scales by country, what each university asks for each certificate, and English exemptions
- `app.js`: the sums and the answers

## How the total works
- Application fees, plus the cheapest English test (IELTS, TOEFL or Duolingo) that covers the chosen list, plus SAT reports for Aalto and SSE, plus the APS certificate for students from India who pick Germany.
- UCAS is charged once for up to five UK choices.
- The card charge is added only to payments in a foreign currency.
- Waivers are shown as a second, lower figure. They never reduce the main total.

## Rules for the data
- Every requirement comes from an official university page. If a page has no figure, or could not be read, the site says so.
- Grades are never converted from one country's scale to another by us.
- Never add personal waiver codes or offers that a university sent to one person.

## To update
- Fees, dates and English scores: the university's entry in `data.js`, then its checked date (`ck`, or `CHECKED` for the first 26).
- Requirements by certificate: `REQ` in `systems.js`. English exemptions: `EXEMPT`.
- Exchange rates: `RATE` in `data.js` (units per euro), and the date in `app.js` (search for "24 December 2026").

## Still to confirm
- IELTS in India from 1 January 2027: 20,900 rupees comes from guides, not from IDP.
- IELTS and TOEFL prices outside India come from guides. Countries not listed use a typical price, and the page says so.
- KU Leuven: the English page and the list of diplomas for most countries would not open.
- TUM: no English scores found, and the page gives 15 July without the year. The German rule for each country is only linked.
- NUS, SMU, Monash, UNSW, Trinity: figures found only for some certificates.
- Cardiff and Warwick: their long country tables could only be read up to about the letter I.
- Toronto, UBC, McGill, Alberta: they set grades by programme, so the site links to the official page.
- SMU and Trinity: their date pages still mention an older intake. Alberta's date page mixes two intakes.
- ASU: no autumn 2027 date yet. Monash: no closing date in its guide.
- APS price for China and Vietnam.

## Licence
Code and data: AGPL-3.0. Copyright 2026 UniFeeCheck. See `LICENSE`.
