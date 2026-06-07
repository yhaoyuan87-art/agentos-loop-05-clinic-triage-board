# PRD

## Problem
Small-clinic front desk staff need a focused way to review inbound appointment requests without treating the tool as a clinical decision system. Requests arrive with different reasons, callback preferences, urgency flags, clinician preferences, statuses, and safety notes, but batch-one staff need a local/static operational queue that helps them search, filter, select, and route requests consistently. The product must make the next administrative action clear while avoiding diagnosis, medical advice, patient login, persistence, notifications, authentication, EHR integration, or production PHI handling.

## Target Users
Primary users are front desk staff, schedulers, and lightly clinical intake coordinators at small outpatient clinics. They need a fast scanning interface, clear filter controls, readable request details, and visible safety routing notes. Secondary users are clinic managers reviewing whether the workflow is understandable and safe enough for a first internal demo.

## Goals
Create a polished static staff-side triage board using curated seed appointment requests. Show a searchable and filterable queue with urgency flag, reason, preferred clinician type, callback window, request status, safety notes, and non-diagnostic next action. Support selecting a request to view complete details. Provide accessible controls, visible keyboard focus, responsive desktop and mobile layouts, and useful empty states.

## Non-goals
The MVP will not include patient accounts, staff authentication, persistence, database storage, API calls, notifications, EHR integration, audit logging, real medical triage, diagnosis, care recommendations, or dynamic clinical rule engines. Urgency and next action values are curated seed fields, not generated from medical inference.

## User Stories
As a front desk staff member, I can scan a queue of appointment requests by urgency flag, reason, status, clinician type, and callback window so I know which request to handle next. As a scheduler, I can search by patient name, reason, or note text so I can find a specific request quickly. As an intake coordinator, I can select a request and see safety notes plus the next administrative action so I can route the request appropriately. As a clinic manager, I can resize the app and tab through controls to confirm the workflow remains usable and accessible.

## Acceptance Criteria
The board displays realistic fictional seed requests and never represents them as real patients. Search updates the visible queue deterministically. Filters for reason, status, clinician type, and callback window can be combined and cleared. Selecting a row or card updates the detail panel without losing filter state. Empty results show a clear operational empty state with a reset option. Keyboard users can reach search, filters, queue items, and detail actions with visible focus. The UI remains readable and non-overlapping on desktop and mobile. All next-action language is administrative, such as route to nurse, call back, book routine visit, or same-day clinician review.

## Open Assumptions
Seed data may include fictional patient-like names, ages, reasons, and notes but no real PHI. Staff are using the board locally for review or demo, not live operations. Urgency flags are curated operational labels. The first executable batch can use plain static HTML, CSS, and JavaScript because no routing, build step, server, or persistence is required.