const audits = [
  {
    title: "SOC 2 Type II",
    due: "Due May 28",
    owner: "Owner: Security",
    status: "On track",
    statusClass: "status-on-track",
  },
  {
    title: "ISO 27001 Surveillance",
    due: "Due Jun 12",
    owner: "Owner: Compliance",
    status: "In review",
    statusClass: "status-review",
  },
  {
    title: "Vendor Risk Program",
    due: "Due Jun 30",
    owner: "Owner: IT Ops",
    status: "At risk",
    statusClass: "status-at-risk",
  },
];

const tasks = {
  todo: [
    {
      title: "Collect access review evidence",
      meta: "Assigned to Alexis · Due in 3 days",
    },
    {
      title: "Confirm incident response tabletop",
      meta: "Assigned to Marcus · Due in 5 days",
    },
  ],
  review: [
    {
      title: "Validate change management logs",
      meta: "Assigned to Priya · 2 findings",
    },
    {
      title: "Review backup restore samples",
      meta: "Assigned to Chen · Waiting on approval",
    },
  ],
  approved: [
    {
      title: "Finalize asset inventory",
      meta: "Assigned to Mina · Evidence approved",
    },
    {
      title: "Update vendor onboarding policy",
      meta: "Assigned to Diego · Evidence approved",
    },
  ],
};

const auditList = document.getElementById("audit-list");
const auditTemplate = document.getElementById("audit-template");

const todoColumn = document.getElementById("todo-column");
const reviewColumn = document.getElementById("review-column");
const approvedColumn = document.getElementById("approved-column");
const taskTemplate = document.getElementById("task-template");

const readyCount = document.getElementById("ready-count");
const riskCount = document.getElementById("risk-count");
const auditCount = document.getElementById("audit-count");

const statusCounts = audits.reduce(
  (counts, audit) => {
    if (audit.statusClass === "status-on-track") {
      counts.ready += 1;
    }
    if (audit.statusClass === "status-at-risk") {
      counts.risk += 1;
    }
    return counts;
  },
  { ready: 0, risk: 0 }
);

const renderAudits = () => {
  audits.forEach((audit) => {
    const clone = auditTemplate.content.cloneNode(true);
    clone.querySelector(".audit-title").textContent = audit.title;
    clone.querySelector(".audit-meta").textContent = `${audit.due} · ${audit.owner}`;
    const statusPill = clone.querySelector(".status-pill");
    statusPill.textContent = audit.status;
    statusPill.classList.add(audit.statusClass);
    auditList.appendChild(clone);
  });
};

const renderTasks = (column, items) => {
  items.forEach((task) => {
    const clone = taskTemplate.content.cloneNode(true);
    clone.querySelector(".task-title").textContent = task.title;
    clone.querySelector(".task-meta").textContent = task.meta;
    column.appendChild(clone);
  });
};

const bindSummary = () => {
  auditCount.textContent = audits.length;
  readyCount.textContent = statusCounts.ready;
  riskCount.textContent = statusCounts.risk;
};

const bindCTA = () => {
  document.getElementById("new-audit").addEventListener("click", () => {
    window.alert(
      "AuditFlow will guide you through scoping, evidence requests, and reporting in a single workflow."
    );
  });
};

renderAudits();
renderTasks(todoColumn, tasks.todo);
renderTasks(reviewColumn, tasks.review);
renderTasks(approvedColumn, tasks.approved);
bindSummary();
bindCTA();
