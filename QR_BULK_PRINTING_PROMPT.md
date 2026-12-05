# Prompt: QR bulk tag printing, selectable dimension, and printed-state tracking

Copy the block below into a coding agent that has access to the target checkout.

---

You are implementing **QR bulk tag printing** for the LoveLaundry linen workflow in the
`system-manegment/quotations-ui` management surface (canonical for this feature), backed by the
existing linen tag APIs.

## Goal

An operator must be able to print **QR bulk tags** for linen from the **inventory**, with a
**selectable dimension**, in two modes:

1. **Bulk by range** — print a whole generated batch (range = quantity + start number already
   supported by `POST /linens/generate-tags`).
2. **Bulk by selection** — from the **Linen Inventory** table, tick rows and print the selected
   tags in one print job.

The flow must be **user friendly**, must show which tags are **printed**, and the printed tags are
the ones that go into the **linen cycle** (they are the tags handed to the operator that then drive
`POST /linens/bulk-scan` → collect → start_wash → …).

## Mandatory print template (the one example to implement first)

The default/branded template:

- **Love Laundry logo at top** with a nice UI design.
- **Middle: QR / barcode (selectable)** — QR code or CODE128 barcode; operator picks.
- **String + number ID, the UID** then **hotel name**:
  - UID line: the structured linen id (e.g. `BSG-A0001XL` — string + number).
  - Hotel / owner name under it.
- **Border all covering** the tag, with **margins and padding nicely** set.
- **Gap for attaching the tag to linen** (extra bottom spacing inside the card).

The classic template (`classic`) keeps the previous plain black-sheet layout.

## Mandatory dimension controls

Every print job must accept:

- Tag width (mm) and height (mm).
- QR size (px).
- Page size (`A4` | `A5` | `Letter`), margin (mm), attach gap (mm).
- Template (`classic` | `love`).

Defaults must reproduce the existing production layout exactly (`63mm × 33mm`, QR 50px, `A4`,
margin 8mm, border `2px solid #000`, one card per row).

## Printed state

- After a print job is handed to the printer, the printed tags must be **shown as printed** (badge)
  and recorded so the operator knows these are the tags going into the linen cycle.

## Critical implementation requirements

- Build the print document from **plain strings in one pass** (`buildTagPrintHtml`) — never from the
  preview DOM; one guarded `window.print()` per batch; pop-up blocked → hidden iframe fallback.
- Escape all text written into the print document (IDs, hotel names).
- Keep tags whole per page (`break-inside: avoid`); inline-block layout paginates reliably.
- Preserve: no `!important` additions, no hardcoded colors, no overflow masking, no redesign, no new
  heavy dependencies, no business-logic change, no API contract break, no permission change.

## Acceptance criteria

1. From inventory: select rows (checkboxes + select-all) and print bulk OR print a generated range.
2. Dimension/template/middle/page controls reflected in preview and printed output.
3. Printed tags marked as printed and visible as "Printed" in the inventory.
4. Tests: print engine (batch, options, escaping, large batch, hotel/UID lines), build, full suite.

---

Copy the block above into the coding agent and have it implement, verify and commit small
conventional commits on the working branch, pushing the canonical submodule only
(`system-manegment/quotations-ui`).
