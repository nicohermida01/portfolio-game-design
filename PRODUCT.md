# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Two audiences weigh equally:
- Recruiters and hiring teams evaluating Nico for a full-time role: they scan fast for seniority, stack, real production work, and a CV.
- Prospective freelance clients (businesses, professionals, NGOs) looking for someone to build a web product end to end: they look for shipped, live products and a way to get in touch.

Both arrive mostly from LinkedIn, the CV, or a shared link, on desktop and phone.

## Product Purpose
Personal portfolio of Nico Hermida, fullstack developer from La Plata, Argentina. It exists to turn a visit into a contact, an interview, or a CV download. Success: the visitor understands within seconds who Nico is and what he ships, opens a live project, and reaches out.

## Positioning
A developer who takes products from the domain model to deploy, leaning backend and architecture (REST APIs, async messaging, hexagonal design), with several products live with real users. The portfolio itself doubles as proof of craft: it ships a second, playable 3D mode (a night archipelago you walk through) alongside the page.

## Operating Context
- Two modes share one content source: page mode (this surface) and a 3D game mode, toggled by a floating button. Page mode is the default.
- Bilingual EN/ES; locale follows the browser and is switchable only in the page topbar.
- Deployed on Vercel at nicohermida.vercel.app.

## Capabilities and Constraints
- Vite + React 19 SPA, plain JS/JSX, no router, plain global CSS. The 3D bundle is lazy-loaded; page mode must stay light.
- All copy lives in `src/i18n/en.js` and `src/i18n/es.js` (same shape). Page sections: hero, stats, projects, work experience, stack, contact.
- The mode switch to 3D and the EN/ES switch must remain available.
- Must work well on phones.

## Brand Commitments
- Name: Nico Hermida. Logo mark: `public/apple-touch-icon.png`.
- Voice: direct, first person, concrete and technical; no hype.

## Evidence on Hand
- Projects with live URLs and screenshots in `public/portfolio/`: Necto, Estudio Nodo, Bit by Bit, Quick QR.
- Work experience with logos/screens: Autoinspector, CEPA Argentina, Academia Perrupato.
- CV PDFs in EN and ES in `public/portfolio/`.
- Stats in the dictionaries (years building, year in production, projects live).
- No testimonials, client logos wall, press, or metrics beyond those: do not fabricate any.

## Product Principles
- Proof over claims: every assertion points at something live.
- Fast to scan for a recruiter, convincing for a client: both paths reach contact in few steps.
- Craft is part of the pitch: the page itself demonstrates frontend skill without hiding the backend focus.
- Same content in both languages, always.
