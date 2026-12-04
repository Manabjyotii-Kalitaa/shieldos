# 🛡️ ShieldOS — Security Operations & Reporting Dashboard (Frontend)

**ShieldOS** is a full-stack security operations, shift task management, and incident reporting web application (demo) built for corporate and industrial security teams. This repository contains the **React + Vite** frontend client.

---

## ✨ Key Features

- **Role-Based Access Control (RBAC):** Supports granular permissions across `Security` (Guard), `Supervisor`, and `Securityofficer` (Admin) roles with protected routes and primary `Admin` account safeguards.
- **JWT Authentication & Silent Token Refresh:** Secure access token handling in memory with automatic refresh token rotation via RTK Query base query interceptors and persistent session recovery (`PersistLogin`).
- **AI Operations Assistant (MCP-Powered):** Floating chat assistant connected to a Model Context Protocol (MCP) backend that allows authorized staff to query logs, draft reports, and assign tasks using natural language.
- **Incident Reporting & Task Workflows:** Full CRUD management for shift tasks and security incident reports with completion status tracking (`Open` / `Completed`) and timestamped audit trails.
- **Responsive Dark-Mode UI:** Custom glassmorphic slate/cyan theme designed for both control-room monitors and mobile patrol devices, featuring touch-friendly horizontal-scrolling data tables.

---

## 🛠️ Tech Stack

- **Framework:** React (Vite)
- **State Management & Data Fetching:** Redux Toolkit & RTK Query
- **Routing:** React Router DOM (v6+)
- **Icons & Styling:** Lucid icons, Custom CSS3 (CSS Grid & Flexbox)

---

