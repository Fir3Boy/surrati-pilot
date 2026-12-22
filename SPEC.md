# SPEC.md — Merchandiser Follow-Up Pilot (Western Province)

## 1. Goal
Run a 2-week parallel-run pilot (WhatsApp remains an optional fallback, not a hard cutover) for ~20 Western Province merchandisers—dogfooded first on a single-shop shift at Abraj Hypermarket—to capture structured shop/kiosk check-ins and support manager audit exports. Shift schedules and shop assignments are flexible per day (whether single-shop or multi-shop rotation, and including seasonal overrides where one shop absorbs the full day while other assigned shops are skipped); evaluate shifts by duration rather than clock windows, using 7.0 hours as the error-buffered minimum threshold and 8.0 hours as the overtime threshold (flagged for review, not blocked). Deliver manager visibility in vertical slices, starting with a minimal table/CSV-JSON export before any full KPI dashboard.

## 2. Users & Core Use Cases
- Merchandiser (Mobile PWA):
  - Select a shop/kiosk (single-shop shift, multi-shop rotation, or seasonal override) and log punch-in (timestamp + best-effort GPS + optional compressed photo; gallery attach allowed).
  - Capture optional mid-shift shelf photos without GPS (future location tagging deferred).
  - Move across shops via sequential punch-in/out pairs; intermediate shop punch-outs are non-blocking/negligible, while a missing final shift punch-out is surfaced rather than blocked.
  - Per-visit task checklist is optional/post-pilot; each recorded visit updates last-visited tracking so managers can spot neglected shops.
- Merchandiser Manager (Simple Read-Only View + Export):
  - View a minimal table of daily punches, calculated duration (7.0h minimum / 8.0h overtime flag), missing final punch-out flags, and last-visited date per shop.
  - Export clean CSV/JSON summaries (decoupled from Odoo API); defer heavy charts, multi-facet filters, and photo-review galleries to later slices.

## 3. Data & Offline Behavior
- Local-first draft/queue tolerance for flaky store/kiosk signal; explicit
  "queued / synced / failed" status per submission.
- Compressed photo attachments; idempotent submission IDs to prevent duplicates.

## 4. Non-Goals (Pilot Scope Guardrails)
- No WhatsApp scraping as the primary ingestion pipeline.
- No paid per-seat third-party camera rollouts for the pilot.
- No continuous 8-hour background tracking or ERP/Odoo API coupling.
- No salesman orders, invoicing, payroll, or multi-role inventory locking.

## 5. Success Criteria (Pilot Exit)
- 20 merchandisers log daily shop punches for 2 weeks with <5% missing punch-outs.
- Manager can audit a full day's Western Province coverage in under 3 minutes.
