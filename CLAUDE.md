# Flowtech website – instructions for Claude Code

This repository is the website for Flowtech, a Budapest event, audio and video technology team. The owner is new to coding: explain what you do in plain language and ask before making big decisions.

## Read first
1. `BRAND.md` covers the logo, colours, fonts, tone, services, motion and contact details.
2. `design-reference/` holds the **approved designs with final copy**, as plain HTML: `en/` (English) and `hu/` (Hungarian). Open them in a browser to see them. They are the source of truth for layout, spacing, colours and every word of copy.
   - `contact-general.html` and `contact-detailed.html` are the two states of the same Contact page (see below).

## What to build
- A fast, static, **bilingual** website with five pages: Home, About us, Services, References and Contact.
- **Hungarian is the default** at `/`, with English at `/en/`. The HU/EN switch in the header goes to the same page in the other language. Add `hreflang` tags.
  - Suggested URLs: `/`, `/rolunk`, `/szolgaltatasok`, `/referenciak`, `/kapcsolat` and `/en/`, `/en/about`, `/en/services`, `/en/references`, `/en/contact`.
- Build shared header and footer components and reuse them on every page, so the designs aren't copy-pasted.
- Suggested stack: **Astro** (static output, built-in i18n routing) with plain CSS using the colour tokens from `BRAND.md`. Hosting: **GitHub Pages**, deployed with a GitHub Actions workflow. Explain this to the owner before setting it up.
- Mobile-first and responsive. **Mobile wasn't designed**, so adapt the desktop layouts sensibly. For example, the 3-column event-type grid becomes 1 column, and the header nav collapses into a menu.
- Accessibility: WCAG AA, real buttons and links, labels on every input and visible focus states.
- SEO: one title and description per page in each language. Hungarian keywords: élő közvetítés, rendezvénytechnika, videógyártás, streaming Budapest.

## Page notes
- **Home:** full-width hero video or photo with "Events / in one / ● FLOW" over it. Then the 3-step timeline, the Services cards and the "Trusted by" logo ticker (4 slots scrolling upwards).
- **Services:** hero with a full-width background image and quick links to the 3 services. Then the Live streaming, Event AV and Video production blocks, the event types, the Weddings section (with the VERONA partner card) and the closing "All three, in one hand" band.
  - Every "Details and packages" button goes to the Contact page with the **detailed request** already open (`#detailed-request`).
- **Contact:** one page with a General / Detailed switch at the top. Opening it with `#detailed-request` selects Detailed.
  - **General:** name, email, company, date, location and a free-text box.
  - **Detailed:** your details → event (type, date, location, indoor/outdoor, duration) → services (toggle tiles) → technical questions only for the selected services → anything else. Match the fields in the reference exactly.
  - Form sending: GitHub Pages can't process forms itself, so suggest a form service (for example Formspree or Web3Forms) and **ask the owner** before choosing one. Add spam protection and a privacy consent checkbox (already in the design).
- **References:** the Featured project, a grid of projects and a client quote. The number of projects will change, so make adding one easy.
- **Footer (every page):** logo and catchphrase on the left, the "Tell us about your event" button in the centre, the email on the right. Below: Privacy Policy and Legal Notice (placeholder pages for now) on the left, Instagram and LinkedIn on the right.

## Logo task
The SVGs in `/logo` are references using live text. Download Sora from Google Fonts (OFL licence) and produce final **outlined** SVGs: a white wordmark, a black wordmark and the icon. Also produce the favicon set (16, 32, 180 and 512px, plus an SVG favicon). Show them to the owner before using them.

## Content still missing (use the [bracketed] placeholders until provided)
Showreel video, photos, client logos, reference projects, social media links, final email, and the Privacy Policy and Legal Notice texts.

## Working with the owner
- Before each bigger step, say what you'll do and why, in one or two sentences.
- Start a local preview so the owner can see changes in the browser.
- Commit in small steps with clear messages. Push to GitHub only when the owner agrees.

## Copy changes approved after the design (these override design-reference/)
- **HU:** "Meséld el az eseményed" → **"Mesélj az eseményedről"** everywhere (footer button, Contact page headings such as "Mesélj az eseményedről."). EN stays "Tell us about your event".
- **HU Home hero:** "Egy csapat, egy *FLOW*." sits on its own (third) line.
