# 🏥 HealTrack — Smart Hospital Management System (HMS)

[![Python Version](https://img.shields.io/badge/Python-3.9%2B-blue.svg?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![Flask Backend](https://img.shields.io/badge/Flask-Web%20Framework-000000.svg?style=for-the-badge&logo=flask&logoColor=white)](https://flask.palletsprojects.com/)
[![Database](https://img.shields.io/badge/Database-SQLite%20%7C%20PostgreSQL-336791.svg?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Bootstrap](https://img.shields.io/badge/UI-Bootstrap%205%20%7C%20Tailwind-7952B3.svg?style=for-the-badge&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](LICENSE)
[![Status](https://img.shields.io/badge/Status-Production%20Ready-brightgreen.svg?style=for-the-badge)]()

**HealTrack** is an enterprise-grade, intelligent healthcare administration platform designed to streamline everyday clinical and operational workflows. It centralizes patient records, doctor scheduling, bed and ward allocation, automated billing, and pharmacy inventory management into a cohesive, secure, and intuitive web application.

---

## 🌟 Core System Modules & Role Matrix

HealTrack implements **Role-Based Access Control (RBAC)** across 4 core portals:

| Portal / Actor | Core Responsibilities & Modules | Key Capabilities |
| :--- | :--- | :--- |
| 👨‍💼 **Super Admin** | Hospital operations, staff onboarding, department management | Analytics dashboard, system logs, revenue insights |
| 👨‍⚕️ **Doctor** | Consultation queue, digital prescriptions (EMR/EHR), patient history | Diagnosis notes, lab order requests, schedule toggles |
| 🧑‍💼 **Reception / Staff** | Patient registration, OPD/IPD check-in, bed allocation | Live bed visualizer, appointment booking, token system |
| 💳 **Billing & Pharmacy** | Invoice generation, medicine dispensing, insurance claims | Automated tax/discount calculation, inventory alerts |

---

## 🚀 Key Features

* 🗂️ **Electronic Medical Records (EMR):** Comprehensive digital patient profiles maintaining longitudinal medical history, lab diagnostics, allergies, and past visits.
* 📅 **Intelligent Appointment Scheduler:** Real-time doctor slot booking with automated conflict resolution and token management.
* 🛏️ **Dynamic Ward & Bed Management:** Visual grid layout for real-time tracking of general wards, ICU, CCU, and emergency beds.
* 🧾 **Automated Invoicing & E-Billing:** Multi-item billing system covering consultation fees, bed charges, tests, and medicine with one-click PDF invoice generation.
* 💊 **Smart Pharmacy & Stock Monitoring:** Tracks inventory expiration, low-stock threshold triggers, and real-time medicine dispensing linked to patient prescriptions.
* 📊 **Operational Analytics Dashboard:** Interactive charts showing daily footfall, revenue trends, bed occupancy ratios, and department performance.
* 🔒 **Healthcare Security & Privacy:** Data encryption, secure session tokens, sanitized input queries against SQLi/XSS, and audit trails.

---

## 🏗️ Technical Architecture

```mermaid
graph TD
    User([Browser Client]) -->|HTTPS / REST| WebServer[Flask Application Server]
    WebServer --> Auth[RBAC & Session Management]
    
    Auth --> Mod1[Patient & Appointment Engine]
    Auth --> Mod2[Doctor EMR & Prescription Engine]
    Auth --> Mod3[Bed & Ward Allocation System]
    Auth --> Mod4[Billing & Pharmacy Inventory]
    
    Mod1 & Mod2 & Mod3 & Mod4 --> ORM[SQLAlchemy ORM]
    ORM --> DB[(Relational DB: SQLite / PostgreSQL)]
    
    WebServer --> PDF[Report & Invoice PDF Generator]
    WebServer --> UI[Jinja2 / Responsive Frontend]
