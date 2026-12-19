# Universal Animal Clinic — Pet Travel Certificate Assistant

A polished, static, trilingual (Portuguese default / Spanish / English) web app that helps
pet owners plan travel-certificate paperwork with Universal Animal Clinic in Orlando, FL.
Built for Instagram bio-link traffic: mobile-first, accessible, no external assets, CDNs,
or fonts, and **no personal data collection** — all calculations happen in the browser.

## What it does

The visitor answers 6 questions:

1. Direction — leaving the US, or coming to the US
2. Country — Brazil, Dominican Republic, Venezuela, Colombia, Mexico, or Other
3. Travel date
4. Pet type — dog or cat
5. Rabies vaccine status — up to date, or expired/unknown
6. Microchip — yes / no / unknown

They get back:

- A **personalized timeline** with dates calculated from the travel date
  (call the clinic at least 30 days ahead when possible, confirm destination
  requirements, fix vaccine/microchip gaps, check the airline's pet policy,
  exam/certificate typically issued within ~10 days of travel — labeled as
  typical and to confirm — USDA endorsement when required, travel day).
- A **checklist** that flags rabies/microchip gaps.
- An **urgency state**: comfortable (30+ days), tight (10–29 days),
  urgent (<10 days), or past date.
- A clear, warm explanation when the pet is **coming to the US**: the clinic
  issues documents for pets *departing* the US and return paperwork; US entry
  paperwork must be issued by a veterinarian in the country of departure.
- A call CTA — **(407) 354-1595** — clinic hours (Mon–Fri 8:00 AM–5:30 PM,
  Sat 8:00 AM–12:00 PM, Sun closed), and a print/save-PDF button.
- A disclaimer in all three languages and a link to the official
  [USDA APHIS pet travel page](https://www.aphis.usda.gov/pet-travel).

Clinic rules reflected in the copy: dogs and cats only, appointments by phone
only, no walk-ins, travel certificates by advance scheduling, and **price is
given by phone only** (no price is ever shown).

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure and content (PT fallback text; JS localizes) |
| `styles.css` | Mobile-first styling, print styles, reduced-motion support |
| `app.js` | i18n dictionaries (PT/ES/EN), date logic (`buildPlan`), rendering |
| `README.md` | This file |

## Run locally

Any static server works. From this folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Or with Node:

```bash
npx serve .
```

Opening `index.html` directly in a browser also works.

## Publish with GitHub Pages (when approved)

1. Create a repository (e.g. `universal-pet-travel-certificate`) and push these files.
2. In the repo: **Settings → Pages → Build and deployment → Source: Deploy from a branch**.
3. Choose branch `main`, folder `/ (root)`, and save.
4. After a minute, the site is live at
   `https://<username>.github.io/universal-pet-travel-certificate/`.
5. Put that URL in the clinic's Instagram bio link and in DM reply templates.

No build step is needed — the files are served as-is.

## What the clinic must confirm before launch

- [ ] **Exact country requirements** for each destination offered (Brazil,
      Dominican Republic, Venezuela, Colombia, Mexico) — the app intentionally
      gives only general steps, but the clinic should verify the general
      guidance and typical ~10-day exam/certificate window per country against
      current USDA APHIS rules.
- [ ] **Minimum advance scheduling** the clinic wants stated (the app says
      "call at least 30 days ahead when possible").
- [ ] **Price policy** wording (the app says price is given by phone only and
      never displays a price).
- [ ] Phone number, hours, and the departure/return-only document policy as
      worded in all three languages.
- [ ] Whether USDA endorsement handling/timing described in the app matches
      the clinic's actual process.
- [ ] Final review of PT/ES/EN copy by a fluent speaker on the clinic team.

## Accuracy note

Country and airline requirements change frequently. This app does not invent
country-specific rules; it gives general steps and typical timing, and tells
users to confirm everything with the clinic, USDA APHIS, and their airline.
