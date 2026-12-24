AGENTS.md — Merchandiser Follow-Up Pilot

This file defines the operating rules, scope guardrails, and review workflow for all AI coding agents (GitHub Copilot, Claude) working in this repository.
## 1. Project Context & Tech Stack
- **1a. Domain Rules (from `SPEC.md`):**
  - 2-week parallel-run pilot for ~20 Western Province merchandisers (WhatsApp remains an optional fallback).
  - Evaluate shifts by duration (7.0h error-buffered minimum; 8.0h overtime flag—flagged for review, not blocked).
  - Sequential punch-in/out across shops; intermediate punch-outs are non-blocking, while missing final shift punch-outs are surfaced rather than blocked.
  - Local-first offline tolerance with explicit `queued / synced / failed` status and idempotent submission IDs.
- **1b. Agent Workflow & Diff Guardrails:**
  - Scope every edit to a single vertical slice or explicit file boundary.
  - Keep diffs minimal and reviewable side-by-side in VS Code Source Control; do not introduce unrequested refactors or formatting churn.
- **1c. Tech Stack (Greenfield Pilot):**
  - **Client:** Mobile PWA (TypeScript/JavaScript + IndexedDB for local-first queue and compressed photo attachments).
  - **Backend:** TypeScript + Express + SQLite (REST/JSON API + CSV/JSON exports)
  - **Out of Scope / Escape Hatch:** no heavy ORMs or sync frameworks. Revisit native wrappers or alternative backends only after pilot exit metrics are evaluated.


2. Micro-Slice Execution Rules

One Slice at a Time: Only modify files directly relevant to the current prompt. Do not refactor unrelated modules, rename existing variables globally, or modify the database schema unless explicitly asked.

No Unsolicited Features: Do not add KPI charts, multi-facet filters, photo galleries, Odoo API hooks, or continuous background GPS tracking. Refer to SPEC.md Section 5 (Non-Goals).

Ask Before Expanding: If a task appears to require touching more than 2–3 files or altering core data models, stop and propose the plan first.

3. Core Domain Rules (Do Not Violate)

Duration Over Clock Windows: Evaluate shifts by duration (7.0h minimum threshold, 8.0h overtime review flag). Never hardcode fixed start/end shift times.

Flag, Never Block: Missing final punch-outs and overtime shifts must be surfaced/flagged for manager review—never block a merchandiser from submitting a punch or closing a flow.

Intermediate Shifts: Sequential multi-shop punch-outs are non-blocking and negligible.

Offline Tolerance: Every submission must use an idempotent ID and carry an explicit sync state (queued, synced, or failed).

Media & GPS: GPS is best-effort. Check-in photos are optional and compressed (gallery attach allowed). Mid-shift shelf photos do not require GPS.

4. Coding & Safety Standards

Minimal Dependencies: Prefer built-in APIs and existing project packages. Do not install new npm packages without asking first.

Small, Readable Diffs: Write clean, well-typed code with minimal boilerplate so diffs are fast to inspect side-by-side in VS Code Source Control.

No Destructive Commands: Never run git commit, git push, rm -rf, or database wipe commands unless explicitly instructed by the user.

5. Verification & Review Handoff

After making edits, always conclude your response with:

Files Changed: A brief list of created or modified files.

How to Verify: A concise command or manual check (e.g., unit test, curl check, or UI step).

Reminder: Leave staging, diff inspection (via VS Code Source Control), and committing (git status / commit in WSL) to the user.