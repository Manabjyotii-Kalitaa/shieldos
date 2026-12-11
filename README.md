# 🛡️ ShieldOS

**AI-Enabled Security Operations & Incident Reporting Platform**

ShieldOS is a modern, role-based security operations web application built with React and Redux Toolkit (RTK Query). It streamlines gate and site incident reporting, shift task orchestration, protected multimedia evidence handling, custom Excel/PDF reporting, and AI-powered SOP compliance auditing.

---

## ✨ Key Features

- **Multi-Tier Role-Based Access Control (RBAC)**
  - Full command access—manage personnel and roles, upload official SOP PDFs, run 1-click AI SOP compliance audits, open/download full-resolution evidence, delete invalid reports, assign tasks, and export reports.
  - Review all field reports, assign and update shift duties, preview attached evidence, and use the AI Operations Assistant for shift logging and task updates.
  - Submit gate/site incident reports with photo or PDF attachments, preview attached files safely (downloads locked), and view/update assigned shift duties.
- **Automated SOP Compliance Auditing (RAG)**
  - Upload official Standard Operating Procedure (SOP) PDFs from the dashboard and audit any incident report against indexed SOP rules, generating a structured 3-column violation breakdown citing exact SOP clauses.
- **AI Operations Assistant (MCP)**
  - Embedded conversational assistant powered by the Model Context Protocol (MCP) to create incident reports, assign tasks, and query live site records using plain English.
- **Protected Multimedia Evidence**
  - Attach images and PDFs to incident reports with role-enforced access.
- **Custom Excel & PDF Report Exports**
  - Filter incident logs by specific time, choose specific columns, and export formatted `.xlsx` spreadsheets or landscape `.pdf` reports.
- **Live Operations Dashboard & Visual Command Guide**
  - Real time clock, KPI counters, interactive charts.

---

## 🛠️ Tech Stack

- **Framework:** React (Vite)
- **State Management & Data Fetching:** Redux Toolkit & RTK Query
- **Routing & Auth:** React Router v6, JWT Access/Refresh Token flow
- **Reporting & Exports:** `xlsx` (SheetJS), `jspdf`, `jspdf-autotable`
- **Icons & Styling:** `lucide-react`, Custom Responsive CSS (`index.css`)

---
