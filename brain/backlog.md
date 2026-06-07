# Backlog

## Batch 1 - Static MVP
HIGH: Create the static app shell with index.html, styles.css, and app.js, matching the local-only repository convention and requiring no build step. Verify it opens directly in a browser and loads the application layout without console errors.

HIGH: Define curated fictional appointment request seed data with urgency flag, reason, preferred clinician type, callback window, status, safety notes, and next action. Verify no real PHI is present and all next-action copy is administrative rather than diagnostic.

HIGH: Render a queue view with request cards or rows that are dense enough for staff scanning while remaining readable on small screens. Verify urgency, reason, status, clinician type, callback window, and selected state are visible.

HIGH: Implement search and filter controls for reason, status, clinician type, and callback window using deterministic client-side state. Verify combined filters narrow results correctly and reset behavior restores the full queue.

HIGH: Implement selected-request details that update from queue interaction and expose safety notes plus a clear next administrative action. Verify mouse and keyboard selection both update the detail panel predictably.

MEDIUM: Add polished responsive CSS for desktop and mobile layouts with accessible contrast, stable spacing, and visible focus states. Verify text does not overlap and all controls remain usable at narrow widths.

MEDIUM: Add an empty-results state with a clear message and reset action when search and filters match no requests. Verify the empty state is reachable through filtering and returns to the queue after reset.

## Batch 2 - Workflow Refinement
MEDIUM: Add count summaries and clearer grouping or sorting affordances for operational scanning. Verify counts update with active filters and do not imply clinical priority beyond curated urgency flags.

MEDIUM: Add print or handoff-friendly detail formatting for a selected request without adding persistence. Verify printed content includes request context, safety notes, and next action without hidden interactive controls.

## Deferred
LOW: Evaluate localStorage for temporary demo state only after batch-one review confirms staff need status mutation or saved selections. Verify the privacy tradeoff is documented before implementation.

LOW: Evaluate framework migration only if interaction complexity grows beyond clean static JavaScript. Verify the migration has a concrete reason such as routing, component reuse, or test infrastructure.