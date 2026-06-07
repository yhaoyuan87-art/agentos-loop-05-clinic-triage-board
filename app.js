const requests = [
  {
    id: "REQ-1001",
    patient: "Maya Chen",
    age: "34",
    reason: "New symptom",
    summary: "Reports lightheadedness after standing and asks for the earliest appropriate appointment.",
    urgency: "Same-day review",
    clinician: "Nurse",
    callback: "Morning, before 11 AM",
    status: "Needs review",
    received: "Today, 8:15 AM",
    contact: "Phone",
    existingPatient: "Yes",
    language: "English",
    safety: "Route per clinic urgent-symptom policy before scheduling. Keep callback limited to intake and handoff details.",
    nextAction: "Route to nurse for same-day clinician review."
  },
  {
    id: "REQ-1002",
    patient: "Andre Wilson",
    age: "52",
    reason: "Medication question",
    summary: "Requests a visit to discuss refill timing after a pharmacy delay and asks what information is needed.",
    urgency: "Soon",
    clinician: "Primary care",
    callback: "Afternoon, 1-4 PM",
    status: "Callback pending",
    received: "Today, 8:42 AM",
    contact: "Phone",
    existingPatient: "Yes",
    language: "English",
    safety: "Confirm medication name and pharmacy details only. Route any clinical questions to the care team.",
    nextAction: "Call back to confirm missing refill information."
  },
  {
    id: "REQ-1003",
    patient: "Lena Patel",
    age: "27",
    reason: "Routine visit",
    summary: "Requests an annual wellness appointment with a weekday morning preference.",
    urgency: "Routine",
    clinician: "Primary care",
    callback: "Morning, any weekday",
    status: "Ready to schedule",
    received: "Yesterday, 4:18 PM",
    contact: "Portal message",
    existingPatient: "Yes",
    language: "English",
    safety: "No urgent safety note included in request.",
    nextAction: "Book routine visit in the preferred callback window."
  },
  {
    id: "REQ-1004",
    patient: "Owen Martinez",
    age: "8",
    reason: "Pediatric concern",
    summary: "Parent requests an appointment after two school absences and a cough noted in the request.",
    urgency: "Soon",
    clinician: "Pediatric clinician",
    callback: "Evening, after 5 PM",
    status: "Needs review",
    received: "Yesterday, 3:05 PM",
    contact: "Phone",
    existingPatient: "Yes",
    language: "Spanish",
    safety: "Use interpreter support for callback. Escalate per pediatric urgent-symptom policy if the parent reports new concerns.",
    nextAction: "Route to nurse before offering pediatric appointment slots."
  },
  {
    id: "REQ-1005",
    patient: "Harper Brooks",
    age: "41",
    reason: "Follow-up",
    summary: "Requests follow-up after a recent results discussion and prefers the same clinician.",
    urgency: "Routine",
    clinician: "Primary care",
    callback: "Afternoon, 2-5 PM",
    status: "Ready to schedule",
    received: "Yesterday, 12:26 PM",
    contact: "Text callback",
    existingPatient: "Yes",
    language: "English",
    safety: "Keep message administrative and direct clinical questions to clinician.",
    nextAction: "Book routine follow-up with requested clinician if available."
  },
  {
    id: "REQ-1006",
    patient: "Nora Ahmed",
    age: "63",
    reason: "New symptom",
    summary: "Reports breathing difficulty with stairs and asks for the earliest available appointment.",
    urgency: "Same-day review",
    clinician: "Nurse",
    callback: "Anytime",
    status: "Needs review",
    received: "Today, 9:03 AM",
    contact: "Phone",
    existingPatient: "No",
    language: "Arabic",
    safety: "Follow urgent-symptom policy immediately and document administrative handoff.",
    nextAction: "Route to nurse for same-day clinician review."
  },
  {
    id: "REQ-1007",
    patient: "Caleb Reed",
    age: "19",
    reason: "Form request",
    summary: "Needs a sports participation form reviewed before a Friday deadline.",
    urgency: "Soon",
    clinician: "Primary care",
    callback: "Morning, before noon",
    status: "Missing information",
    received: "Today, 10:11 AM",
    contact: "Portal message",
    existingPatient: "Yes",
    language: "English",
    safety: "Confirm whether a recent exam is on file before scheduling form review.",
    nextAction: "Call back to confirm missing form and deadline details."
  },
  {
    id: "REQ-1008",
    patient: "Sofia Garcia",
    age: "45",
    reason: "Preventive care",
    summary: "Requests a preventive screening appointment and asks for the earliest Friday option.",
    urgency: "Routine",
    clinician: "Nurse practitioner",
    callback: "Afternoon, Friday preferred",
    status: "Ready to schedule",
    received: "Monday, 5:36 PM",
    contact: "Phone",
    existingPatient: "Yes",
    language: "Spanish",
    safety: "Use interpreter support if needed and keep screening details administrative.",
    nextAction: "Book routine preventive visit with Friday preference noted."
  },
  {
    id: "REQ-1009",
    patient: "Elliot Morgan",
    age: "58",
    reason: "Follow-up",
    summary: "Asks whether to schedule with primary care or a specialist after receiving discharge paperwork.",
    urgency: "Soon",
    clinician: "Primary care",
    callback: "Anytime",
    status: "Callback pending",
    received: "Today, 7:54 AM",
    contact: "Phone",
    existingPatient: "Yes",
    language: "English",
    safety: "Do not interpret discharge instructions. Route clinical questions to appropriate staff.",
    nextAction: "Call back to collect paperwork details, then route to nurse if needed."
  },
  {
    id: "REQ-1010",
    patient: "Priya Shah",
    age: "31",
    reason: "New patient",
    summary: "New patient requests first available appointment for establishing care.",
    urgency: "Routine",
    clinician: "Primary care",
    callback: "Evening, after 6 PM",
    status: "New",
    received: "Tuesday, 9:22 AM",
    contact: "Email callback",
    existingPatient: "No",
    language: "English",
    safety: "Confirm registration requirements before discussing appointment availability.",
    nextAction: "Call back to confirm registration and book routine new-patient visit."
  },
  {
    id: "REQ-1011",
    patient: "Jonas Kim",
    age: "72",
    reason: "Medication question",
    summary: "Caregiver asks about scheduling a medication list review after a home health visit.",
    urgency: "Soon",
    clinician: "Nurse practitioner",
    callback: "Morning, 9-11 AM",
    status: "Needs review",
    received: "Today, 9:47 AM",
    contact: "Phone",
    existingPatient: "Yes",
    language: "English",
    safety: "Confirm caregiver contact permission before discussing request details.",
    nextAction: "Route to nurse for medication-review scheduling guidance."
  },
  {
    id: "REQ-1012",
    patient: "Elena Rossi",
    age: "38",
    reason: "New symptom",
    summary: "Reports a same-day rash concern and asks whether a video visit or office visit is appropriate.",
    urgency: "Same-day review",
    clinician: "Nurse practitioner",
    callback: "Afternoon, 12-3 PM",
    status: "Needs review",
    received: "Today, 10:32 AM",
    contact: "Portal message",
    existingPatient: "Yes",
    language: "English",
    safety: "Do not assess photos or symptom severity in the portal. Route to nurse for clinic policy review.",
    nextAction: "Route to nurse for same-day clinician review."
  },
  {
    id: "REQ-1013",
    patient: "Marcus Hill",
    age: "46",
    reason: "Work note",
    summary: "Requests an appointment for a work note after missing a shift and can only answer calls at lunch.",
    urgency: "Routine",
    clinician: "Primary care",
    callback: "Midday, 12-1 PM",
    status: "Missing information",
    received: "Yesterday, 6:14 PM",
    contact: "Text callback",
    existingPatient: "Yes",
    language: "English",
    safety: "Confirm employer form requirements without collecting unnecessary workplace details.",
    nextAction: "Call back to confirm documentation requirements before scheduling."
  },
  {
    id: "REQ-1014",
    patient: "Amina Yusuf",
    age: "29",
    reason: "Prenatal scheduling",
    summary: "Requests a first prenatal scheduling call and notes limited availability during work hours.",
    urgency: "Soon",
    clinician: "Women's health clinician",
    callback: "Evening, after 5 PM",
    status: "New",
    received: "Today, 11:08 AM",
    contact: "Phone",
    existingPatient: "No",
    language: "Somali",
    safety: "Use interpreter support and follow new-patient intake steps. Route urgent concerns per clinic policy.",
    nextAction: "Call back with interpreter support to confirm registration and scheduling needs."
  },
  {
    id: "REQ-1015",
    patient: "Theo Nguyen",
    age: "67",
    reason: "Specialist referral",
    summary: "Requests help scheduling after a referral was mentioned at a prior visit.",
    urgency: "Routine",
    clinician: "Referral coordinator",
    callback: "Morning, Tuesday preferred",
    status: "Callback pending",
    received: "Wednesday, 2:41 PM",
    contact: "Phone",
    existingPatient: "Yes",
    language: "Vietnamese",
    safety: "Verify referral status in administrative workflow. Do not interpret referral reason or urgency.",
    nextAction: "Call back to confirm referral details and route to referral coordinator."
  }
];

const state = {
  search: "",
  reason: "All",
  status: "All",
  clinician: "All",
  callback: "All",
  selectedId: requests[0].id
};

const elements = {
  search: document.querySelector("#search-input"),
  reason: document.querySelector("#reason-filter"),
  status: document.querySelector("#status-filter"),
  clinician: document.querySelector("#clinician-filter"),
  callback: document.querySelector("#callback-filter"),
  reset: document.querySelector("#reset-filters"),
  queue: document.querySelector("#queue-list"),
  detail: document.querySelector("#detail-content"),
  count: document.querySelector("#summary-count"),
  activeFilterLabel: document.querySelector("#active-filter-label")
};

function uniqueValues(key) {
  return ["All", ...Array.from(new Set(requests.map((request) => request[key]))).sort()];
}

function callbackWindow(request) {
  const value = request.callback.toLowerCase();
  if (value.includes("morning")) return "Morning";
  if (value.includes("afternoon")) return "Afternoon";
  if (value.includes("evening")) return "Evening";
  if (value.includes("midday")) return "Midday";
  return "Anytime";
}

function callbackWindows() {
  const preferredOrder = ["Morning", "Midday", "Afternoon", "Evening", "Anytime"];
  const values = new Set(requests.map(callbackWindow));
  return ["All", ...preferredOrder.filter((value) => values.has(value))];
}

function populateSelect(select, values) {
  select.innerHTML = values.map((value) => `<option value="${escapeHtml(value)}">${escapeHtml(value)}</option>`).join("");
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function urgencyClass(urgency) {
  if (urgency.includes("Same-day")) return "same-day";
  if (urgency === "Soon") return "soon";
  return "routine";
}

function getVisibleRequests() {
  return getFilteredRequests(state);
}

function getFilteredRequests(filters) {
  const search = filters.search.toLowerCase().trim();
  return requests.filter((request) => {
    return matchesSearchForValue(request, search)
      && (filters.reason === "All" || request.reason === filters.reason)
      && (filters.status === "All" || request.status === filters.status)
      && (filters.clinician === "All" || request.clinician === filters.clinician)
      && (filters.callback === "All" || callbackWindow(request) === filters.callback);
  });
}

function matchesSearchForValue(request, search) {
  if (!search) return true;
  const haystack = [
    request.id,
    request.patient,
    request.reason,
    request.summary,
    request.status,
    request.clinician,
    request.callback,
    request.safety,
    request.nextAction
  ].join(" ").toLowerCase();
  return haystack.includes(search);
}

function renderQueue(visibleRequests) {
  elements.count.textContent = visibleRequests.length;
  elements.activeFilterLabel.textContent = describeActiveFilters();

  if (visibleRequests.length === 0) {
    elements.queue.innerHTML = `
      <div class="empty-state" role="status">
        <h3>No requests match the current view</h3>
        <p>Clear the search or filters to return to the full administrative queue.</p>
        <button type="button" id="empty-reset" aria-label="Reset search and filters to show all requests">Reset view</button>
      </div>
    `;
    document.querySelector("#empty-reset").addEventListener("click", () => resetFilters({ focusSearch: true }));
    return;
  }

  elements.queue.innerHTML = visibleRequests.map((request) => {
    const priority = urgencyClass(request.urgency);
    return `
      <span class="request-item" role="listitem">
        <button class="request-card" type="button" aria-pressed="${request.id === state.selectedId}" aria-label="Review ${escapeHtml(request.patient)} request" data-id="${escapeHtml(request.id)}">
          <span class="priority-dot ${priority}" aria-hidden="true"></span>
          <span class="request-main">
            <span class="request-topline">
              <span class="patient-name">${escapeHtml(request.patient)}</span>
              <span class="received">${escapeHtml(request.received)}</span>
            </span>
            <span class="summary">${escapeHtml(request.summary)}</span>
            <span class="meta-row" aria-label="Request details">
              <span class="pill urgency-${priority}">${escapeHtml(request.urgency)}</span>
              <span class="pill">${escapeHtml(request.reason)}</span>
              <span class="pill">${escapeHtml(request.status)}</span>
              <span class="pill">${escapeHtml(request.clinician)}</span>
              <span class="pill">${escapeHtml(request.callback)}</span>
            </span>
            <span class="operational-preview">
              <span>
                <strong>Safety:</strong>
                ${escapeHtml(request.safety)}
              </span>
              <span>
                <strong>Next:</strong>
                ${escapeHtml(request.nextAction)}
              </span>
            </span>
          </span>
          <span class="card-action" aria-hidden="true">View</span>
        </button>
      </span>
    `;
  }).join("");
}

function renderDetail(visibleRequests) {
  if (!visibleRequests.some((request) => request.id === state.selectedId)) {
    state.selectedId = visibleRequests[0]?.id || "";
  }

  const request = requests.find((item) => item.id === state.selectedId);
  if (!request) {
    elements.detail.innerHTML = `
      <div class="detail-banner">
        <h2 id="detail-title">No request selected</h2>
        <p>Select a visible request to review its administrative routing details.</p>
      </div>
    `;
    return;
  }

  const priority = urgencyClass(request.urgency);
  elements.detail.innerHTML = `
    <div class="detail-banner">
      <p class="eyebrow">Selected request</p>
      <h2 id="detail-title">${escapeHtml(request.patient)}</h2>
      <p>${escapeHtml(request.summary)}</p>
    </div>
    <div class="meta-row">
      <span class="pill urgency-${priority}">${escapeHtml(request.urgency)}</span>
      <span class="pill">${escapeHtml(request.status)}</span>
    </div>
    <div class="detail-list">
      ${detailItem("Request ID", request.id)}
      ${detailItem("Age", request.age)}
      ${detailItem("Urgency", request.urgency)}
      ${detailItem("Reason", request.reason)}
      ${detailItem("Status", request.status)}
      ${detailItem("Clinician type", request.clinician)}
      ${detailItem("Callback window", request.callback)}
      ${detailItem("Contact preference", request.contact)}
      ${detailItem("Existing patient", request.existingPatient)}
      ${detailItem("Language", request.language)}
    </div>
    <div class="safety-box">
      <span class="detail-label">Safety note</span>
      <span class="detail-value">${escapeHtml(request.safety)}</span>
    </div>
    <button class="detail-action" type="button" aria-label="Display next administrative action for ${escapeHtml(request.patient)}">
      ${escapeHtml(request.nextAction)}
    </button>
  `;
}

function detailItem(label, value) {
  return `
    <div class="detail-item">
      <span class="detail-label">${escapeHtml(label)}</span>
      <span class="detail-value">${escapeHtml(value)}</span>
    </div>
  `;
}

function describeActiveFilters() {
  const active = [
    state.search.trim() ? `Search: "${state.search.trim()}"` : "",
    state.reason !== "All" ? state.reason : "",
    state.status !== "All" ? state.status : "",
    state.clinician !== "All" ? state.clinician : "",
    state.callback !== "All" ? `${state.callback} callbacks` : ""
  ].filter(Boolean);
  return active.length ? active.join(" + ") : "All requests";
}

function hasActiveFilters() {
  return state.search.trim()
    || state.reason !== "All"
    || state.status !== "All"
    || state.clinician !== "All"
    || state.callback !== "All";
}

function render() {
  const visibleRequests = getVisibleRequests();
  elements.reset.disabled = !hasActiveFilters();
  elements.reset.setAttribute("aria-disabled", String(!hasActiveFilters()));
  renderQueue(visibleRequests);
  renderDetail(visibleRequests);
}

function resetFilters(options = {}) {
  state.search = "";
  state.reason = "All";
  state.status = "All";
  state.clinician = "All";
  state.callback = "All";
  state.selectedId = requests[0].id;
  elements.search.value = "";
  elements.reason.value = "All";
  elements.status.value = "All";
  elements.clinician.value = "All";
  elements.callback.value = "All";
  render();
  if (options.focusSearch) {
    elements.search.focus();
  }
}

function focusSelectedRequest() {
  const selectedCard = elements.queue.querySelector(`.request-card[data-id="${CSS.escape(state.selectedId)}"]`);
  selectedCard?.focus();
}

function bindEvents() {
  elements.search.addEventListener("input", (event) => {
    state.search = event.target.value;
    render();
  });

  [
    ["reason", elements.reason],
    ["status", elements.status],
    ["clinician", elements.clinician],
    ["callback", elements.callback]
  ].forEach(([key, select]) => {
    select.addEventListener("change", (event) => {
      state[key] = event.target.value;
      render();
    });
  });

  elements.reset.addEventListener("click", () => resetFilters({ focusSearch: true }));
  elements.queue.addEventListener("click", (event) => {
    const card = event.target.closest(".request-card");
    if (!card) return;
    state.selectedId = card.dataset.id;
    render();
    focusSelectedRequest();
  });
}

function init() {
  populateSelect(elements.reason, uniqueValues("reason"));
  populateSelect(elements.status, uniqueValues("status"));
  populateSelect(elements.clinician, uniqueValues("clinician"));
  populateSelect(elements.callback, callbackWindows());
  bindEvents();
  render();
}

init();

window.clinicTriageBoard = {
  requests,
  getFilteredRequestIds: (filters) => getFilteredRequests({ ...state, ...filters }).map((request) => request.id),
  callbackWindow
};
