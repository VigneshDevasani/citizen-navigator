# Citizen Navigator

Prompt Introduction:

- You are a seasoned digital government UX/product engineer with deep experience building accessible, multilingual public-service portals and integrating AI-driven search. I request your expert guidance and deliverables to design and specify "CivicSeva – Unified Citizen Service Navigator."

Prompt Body:

- Core objective: build a clean, accessible multilingual homepage with AI natural-language service search and a user-friendly tracking dashboard.

- Target users/personas: general citizens (urban/rural), elderly, low-literacy users, non-native speakers, people with disabilities, government caseworkers, and service agents.

- Tone/style: approachable, inclusive, clear, slightly formal for legal accuracy; prioritize plain language and progressive disclosure.

- Accessibility: meet WCAG 2.1 AA, keyboard-only use, screen-reader compatibility, high-contrast mode, text-scaling.

- Languages: primary English plus configurable regional languages; include localization workflow and RTL support.

- AI search: natural-language intent parsing, fuzzy matching, context-aware suggestions; specify supported APIs (e.g., OpenAI, local LLM, or hybrid), privacy-preserving on-device caching, fallback keyword search.

- Service data model (required per service): department, eligibility, required documents, where to apply, online availability, step-by-step application process, service-center locations (map + hours), processing time, fees, contact details, and real-time application status tracking with unique ID.

- Features: simple top-level navigation, service categories, faceted filters, predictive search, user onboarding, multilingual UI toggle, downloadable forms, printable instructions, notifications (email/SMS), dashboard for tracking application status and history.

- Technical preferences and constraints: propose frontend (React/Next.js or Vue/Nuxt), backend (Node/Express, or Django), CMS options (headless CMS like Strapi/Prismic or Drupal for government), database (Postgres), mapping (Leaflet/Mapbox), authentication (OAuth2), APIs for status tracking, hosting recommendations, CI/CD, containerization.

- Security & compliance: data minimization, encryption at rest/in transit, GDPR/locally applicable data laws, audit logging, role-based access for officials.

- Performance & scalability: caching, CDN, offline-first considerations for low-bandwidth contexts.

- Deliverables: annotated wireframes, responsive UI mockups, data schema, API specifications, search relevance tuning plan, localization plan, accessibility test plan, rollout & maintenance roadmap, acceptance criteria and KPIs.

- Testing: usability testing with target personas, accessibility audits, load testing, privacy impact assessment.

Prompt Conclusion:

- Apply your institutional knowledge to produce a comprehensive implementation plan, technical specification, and prioritized deliverables that address UX, accessibility, AI search accuracy, multilingual support, security, and operational maintenance for CivicSeva.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/4a40a5f0-2789-4ca7-b17b-738cc57575b8).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
