# Prime Health Website

Static website for Prime Health, a health and habits coaching brand by Gianfranco Stracuzzi.

## Production Deployment

- Public URL: https://prime-health-co.vercel.app
- Vercel project: `giancarlo-soto-s-projects/prime-health-co`
- Git source: `gsbasile-ui/prime-health-website`
- Production branch: `main`
- Deployment: automatic through the Vercel Git integration on every push to `main`.
- Domain assignment: verified Vercel production domain attached directly to the project.
- GitHub Pages is disabled; GitHub remains the source repository only.

## Source Evidence

Public Instagram metadata verified on June 13, 2026:

- `@prime_health_co`: Gianfranco Stracuzzi / Health & Habits Coach. Positioning: more energy, better sleep, better health, real food, real habits, real results, the EUR 10 Real Food Challenge, and 1:1 work.
- `@gstracuzzi10`: Gianfranco Stracuzzi personal profile. It links attention back to `@prime_health_co` and includes soccer/personal-brand context.

## Public Routes

- `/` - conversion-focused overview, results, PRIME method, founder preview, and program preview.
- `/programas/` - accessible program comparison, expandable program details, process, and FAQ.
- `/gianfranco/` - Gianfranco's founder story, football journey, recovery, faith, and PRIME philosophy.
- `/recursos/` - guide request form and direct WhatsApp, Calendly, and email contact paths.
- `/privacidad/` - operational privacy notice in Spanish, English, and German.
- `/sandro-rodriguez/` - existing personalized client guide, intentionally separate from the marketing navigation.

## Files

- `index.html` and the route folders above - static multilingual pages.
- `assets/content.js` - shared translations, program data, comparison matrix, and FAQ content.
- `assets/site.css` - shared responsive design and motion system.
- `assets/site.js` - shared navigation, language state, program interactions, lead form, and analytics events.
- `api/leads.mjs` - same-origin Vercel Function that validates and securely forwards guide requests.
- `integrations/google-apps-script/` - Google automation that stores leads in Sheets and Contacts and emails Gianfranco.
- `tests/leads-api.test.mjs` - validation and forwarding tests for the lead endpoint.
- `sandro-rodriguez/` - public Spanish client guide with first-month instructions, food filters, five breakfast combinations, and Walmart purchase links.
- `assets/prime-health-logo.jpg` - approved Prime Health Co. logo.
- `vercel.json` - static deployment config.
- `.gitignore` - excludes local Vercel metadata and environment files.

## Notes

- No medical or clinical claims are made.
- Sales CTAs route to WhatsApp or the free 30-minute Calendly consultation; prices are intentionally not published.
- Prime Health coaching is presented as educational and habit-based, not medical advice, diagnosis, or treatment.
- Cookie-free Vercel Web Analytics records page views. The Hobby plan does not support custom events, so program interest is measured through the field stored with each lead.

## Public Sample Plan

`/tu-plan/` shows an illustrative first month of Transformation with four weeks of training and sleep habits, a filterable Walmart U.S. grocery list, five breakfast combinations, mindset prompts, and the daily Bible verse. The public example uses neutral image and page URLs.

- Training reference: [CDC adult activity guidelines](https://www.cdc.gov/physical-activity-basics/guidelines/adults.html).
- Sleep reference: [NIH healthy sleep habits](https://www.nhlbi.nih.gov/health/sleep-deprivation/healthy-sleep-habits).

## Transformation Guide Photography

- Training: [Frank Schrader](https://www.pexels.com/photo/fitness-and-workout-equipment-on-the-floor-11513151/)
- Nutrition: [Cibele Bergamim](https://www.pexels.com/photo/delicious-grilled-chicken-with-rice-and-vegetables-34472662/)
- Sleep: [Mateusz Pielech](https://www.pexels.com/photo/cozy-bedroom-lamp-on-nightstand-29252570/)
- Mindset: [Artem Podrez](https://www.pexels.com/photo/a-person-writing-on-notebook-8518730/)
- Faith: [Roman Ziomka](https://www.pexels.com/photo/an-opened-bible-lying-on-a-wooden-background-15382617/)

The guide backgrounds are served from `assets/` under the [Pexels License](https://www.pexels.com/license/).

## Daily Scripture

The home page cycles through 90 passages in `assets/scripture.js` using the calendar date in `Europe/Rome`. The same passage appears in all three languages on a given date. The site serves the quotations locally and links their attributions to the source editions.

- Spanish: [Torres Amat at Fides Viva](https://fidesviva.org/es/biblia) and [Iter Fidei](https://iterfidei.com/es/biblia) for the selected Old Testament verses.
- English: [Douay–Rheims American Edition of 1899, courtesy of eBible.org](https://ebible.org/engDRA/copyright.htm).
- German: [Allioli–Arndt 1914, digitized by FJM / Vulgata.info](https://vulgata.info/index.php/Kategorie:BIBLIA_SACRA), from the [Zefania XML text edition](https://sourceforge.net/projects/zefania-sharp/files/Bibles/GER/Allioli-Vulgata/).

## Lead Capture

- The guide form collects name, email, phone number, optional program interest, and explicit contact consent.
- The browser sends submissions only to the same-origin `/api/leads` endpoint; Google credentials and webhook secrets never reach client-side code.
- Google Apps Script creates a Google Contact under `primexhealthgs@gmail.com`, records the lead and program interest in a private Google Sheet, and sends an email notification to the same account.
- Required Vercel variables: `GOOGLE_APPS_SCRIPT_WEBHOOK_URL` and `PRIME_HEALTH_LEADS_SECRET`.
- One-time Google setup and phone-sync instructions are in `integrations/google-apps-script/README.md`.

## Personalized Client Guides

- Sandro Rodriguez: `https://prime-health-co.vercel.app/sandro-rodriguez`
- The Sandro guide is public by direct URL but is intentionally omitted from the marketing-site navigation.
- Product links open Walmart in a new tab. Product availability, price, pickup, and delivery depend on the shopper's location.
- The guide footer carries the official VTS mark and a linked `Powered by Visionary Technologies Systems` credit.

## Vault Connection

Parent client index: [[03 Clients/Client Records/Client Records Index|Client Records Index]]

Raw plan source: [[03 Clients/Client Records/Prime Health/Sources/Sandro Rodriguez Food and First Month Instructions.txt|Sandro Rodriguez Food and First Month Instructions]]
