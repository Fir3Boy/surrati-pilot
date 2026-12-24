# SPEC.md — Merchandiser Follow-Up Pilot (Western Province)

## 1. Goal
Run a 2-week parallel-run pilot (WhatsApp remains an optional fallback, not a hard cutover) for ~20 Western Province merchandisers—dogfooded first on a single-shop shift at **Surrati's kiosk inside Abraj Hypermarket (4th floor, Clock Tower, Makkah)**—to capture structured shop/kiosk check-ins and support manager audit exports. Shift schedules and shop assignments are flexible per day (whether single-shop or multi-shop rotation, and including seasonal overrides where one shop absorbs the full day while other assigned shops are skipped); evaluate shifts by duration rather than clock windows, using 7.0 hours as the error-buffered minimum threshold and 8.0 hours as the overtime threshold (flagged for review, not blocked). Deliver manager visibility in vertical slices, starting with a minimal table/CSV-JSON export before any full KPI dashboard.

## 2. Users & Core Use Cases
- **Merchandiser (Mobile PWA):**
  - Select a shop/kiosk (single-shop shift, multi-shop rotation, or seasonal override) and log punch-in (timestamp + best-effort GPS + optional compressed photo; gallery attach allowed).
  - Capture optional mid-shift shelf photos without GPS (future location tagging deferred).
  - Move across shops via sequential punch-in/out pairs; intermediate shop punch-outs are non-blocking/negligible, while a missing final shift punch-out is surfaced rather than blocked.
  - Per-visit task checklist is optional/post-pilot; each recorded visit updates last-visited tracking so managers can spot neglected shops.
- **Merchandiser Manager (Simple Read-Only View + Export):**
  - View a minimal table of daily punches, calculated duration (7.0h minimum / 8.0h overtime flag), missing final punch-out flags, and last-visited date per shop.
  - Export clean CSV/JSON summaries (decoupled from Odoo API); defer heavy charts, multi-facet filters, and photo-review galleries to later slices.

## 3. Data & Offline Behavior
- Local-first draft/queue tolerance for flaky store/kiosk signal using IndexedDB queuing on the PWA, backed by a lightweight TypeScript/Express/SQLite API for the pilot (no legacy merchandiser prototype to port; Electron is excluded from the mobile path).
- Explicit `queued / synced / failed` status per submission, with client-side retry/backoff and manual retry controls.
- Compressed photo attachments and idempotent submission IDs (UUID/client-generated keys) to prevent duplicates across retries and WhatsApp fallback days.

## 4. Agent-Assisted Development & Review Workflow
- **Authoring & Prompt Scoping:** Run AI coding agents (GitHub Copilot via student access or Claude extension/CLI) inside **VS Code** against WSL 2 workspaces. Scope every prompt to a single vertical slice or file boundary (e.g., *"Modify only the punch logic; do not touch the database schema"*) to prevent sprawling, over-complicated commits.
- **Diff & Status Verification:** Inspect every proposed change before committing using **VS Code Source Control** (side-by-side visual diff, line-by-line staging/discarding) as the primary review tool, paired with **WSL terminal** `git status` (and `git diff` when scripting or cross-checking) for consistent repo state.
- **Recovery & Backup:** If an agent produces an oversized or unwanted change, revert targeted hunks or reset to a clean state in Source Control before committing, then push verified slices to GitHub.

## 5. Non-Goals (Pilot Scope Guardrails)
- No WhatsApp scraping as the primary ingestion pipeline.
- No paid per-seat third-party camera rollouts for the pilot.
- No continuous 8-hour background tracking or ERP/Odoo API coupling.
- No salesman orders, invoicing, payroll, or multi-role inventory locking.

## 6. Success Criteria (Pilot Exit)
- 20 merchandisers log daily shop punches for 2 weeks with less than 5% missing punch-outs.
- Manager can audit a full day's Western Province coverage in under 3 minutes.
- All Slice 0 anchor files and subsequent vertical slices are reviewed in VS Code Source Control, verified via WSL `git status`, and committed in scoped increments with no unreviewed agent dumps.

## 7. Trade-Off Decisions
- **Duration thresholds over fixed clock windows:** Using 7.0h minimum / 8.0h overtime accommodates rotating shifts and seasonal overrides without blocking valid work.
- **Flagging over hard blocking:** Missing final punch-outs and overtime are surfaced for manager review instead of locking the merchandiser out of submitting.
- **CSV/JSON export over Odoo integration:** Keeps the pilot decoupled and shippable in vertical slices before committing to ERP API maintenance.
- **Best-effort GPS and optional compressed photos:** Balances auditability against flaky indoor hypermarket signal and low-end mobile storage/bandwidth.
- **VS Code Source Control over terminal-only diffs:** Side-by-side visual diffs reduce cognitive load and make it easier to catch accidental agent edits or formatting slips before committing.

## 8. Open Questions
- **Overtime review rule:** Who approves flagged 8.0h+ shifts during the pilot, and does WhatsApp fallback count toward the calculated shift duration?
- **Missing final punch-out cutoff:** After how many hours (e.g., 12h or midnight local time) should an open shift automatically close and flag as missing punch-out?
- **Photo retention & size cap:** What exact client-side compression target (e.g., max width/KB) and retention window should apply to pilot shelf/check-in photos?
- **Seasonal override visibility:** Does the manager view need a manual note/reason field when a merchandiser skips assigned shops to stay full-day at one location?
- **Auth & device handoff:** Will merchandisers sign in with simple per-user PINs/tokens for the 2-week pilot, and how are shared or replaced phones handled?
