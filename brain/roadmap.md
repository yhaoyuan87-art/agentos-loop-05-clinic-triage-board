# Roadmap

## Now
Build the first local/static MVP as a single staff-side operational board. The implementation should create index.html, styles.css, and app.js, seed at least ten realistic fictional appointment requests, render a searchable queue, support filters for reason, status, clinician type, and callback window, and show a selected-request detail panel with safety notes and a non-diagnostic next action. The now milestone is complete only after manual verification confirms search, combined filters, detail selection, empty state, keyboard focus, and responsive layout.

## Now Review Gate
Before moving past batch one, confirm that the app opens directly in a browser without build tooling, contains no real PHI, includes no authentication or persistence scaffolding, and does not use diagnostic or treatment language. Review whether staff can identify the next administrative action from both queue and detail views. Confirm that empty results and reset behavior are obvious.

## Next
Add lightweight workflow affordances that still avoid persistence, such as clearer status grouping, count summaries, richer sort options, and print-friendly or handoff-friendly detail formatting. Consider display-only annotations for missing information, language preference, or callback constraints. If the static prototype proves useful, introduce localStorage only after an explicit decision that temporary browser persistence is acceptable.

## Next Review Gate
Validate the expanded workflow with clinic staff or a proxy reviewer. Confirm that additional fields improve queue work rather than creating clinical decision pressure. Decide whether localStorage, a tiny static JSON file, or a framework migration is justified by actual complexity.

## Later
Evaluate production-oriented requirements only after the static workflow is accepted: authentication, role boundaries, audit history, persistent request storage, notification workflows, EHR scheduling integration, and formal clinical governance. Later versions may need a real backend, secure hosting, logging, accessibility audit, privacy review, and explicit clinical safety review before handling live patient information.

## Later Review Gate
Do not connect live data or production systems until privacy, security, clinical safety, and operational ownership are defined. A production gate must include PHI handling policy, role-based access, auditability, downtime behavior, and documented responsibility for next-action rules.