# Architecture

## Stack Recommendation
Use a plain static HTML/CSS/JavaScript implementation with exactly index.html, styles.css, and app.js for the first MVP. This is the simplest stack that satisfies the local/static requirement, avoids unnecessary framework setup, and gives direct control over accessibility and responsive behavior. No package manager, bundler, router, server, database, or API layer is needed for batch one.

## System Boundaries
The product is a single browser-rendered staff-side queue. It reads curated seed appointment requests embedded in app.js, derives filtered queue state in memory, and renders the queue plus detail panel into index.html. It does not store changes, submit forms, authenticate users, contact external services, send notifications, integrate with EHR systems, or provide patient-facing functionality. Any status or next-action changes in the MVP should be treated as display-only unless explicitly implemented later.

## Data Model
Each appointment request should include a stable id, patient display name, age band or age, request reason category, short reason summary, urgency flag, preferred clinician type, callback window, status, submitted timestamp or relative received label, safety notes, contact preference, and next administrative action. Optional fields may include existing patient flag, language preference, and scheduling constraints if they improve realism. The model must keep medical language conservative and avoid diagnostic conclusions.

## Execution Flow
On page load, app.js initializes seed data, default filters, selected request state, and DOM references. The render cycle builds filter option controls, computes visible requests from search and filter state, renders the queue, renders an empty state when no requests match, and renders the selected request details. Event handlers update search text, selected filters, reset controls, and selected request id. If filters remove the selected request, the app should either select the first visible request or show a neutral no-selection detail state.

## Integrations
There are no external integrations in batch one. Fonts, icons, and visual styling should be local or CSS-native unless the repository already includes an approved asset convention. The app should not depend on network availability.

## Boundaries And Safety
Urgency is presented as a review priority or urgency flag, not a diagnosis. Safety notes are routing guidance, not clinical advice. Next actions must use operational phrasing: call back, route to nurse, same-day clinician review, book routine visit, or confirm missing information. The UI should include concise language making clear that staff should follow clinic policy for urgent symptoms.

## Risks
The main product risk is implying clinical authority where the app only presents curated operational labels. The main usability risk is overloading staff with filters that hide important requests. The main technical risk is unmanaged DOM rendering becoming messy as interactions grow; keep app.js organized with small pure filtering and rendering functions. Accessibility risk is significant because queue items, controls, and detail panels must remain keyboard usable and visually clear across screen sizes.