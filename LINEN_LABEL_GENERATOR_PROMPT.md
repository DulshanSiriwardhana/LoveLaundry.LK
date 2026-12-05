# Prompt: Dynamic Linen Identification Label Generator (QR + Barcode)

Copy the block below into a coding agent that has access to the target checkout.

---

You are implementing the **Dynamic Linen Identification Label Generator (QR + Barcode)** for the
LoveLaundry linen workflow in the `system-manegment/quotations-ui` management surface (canonical for
this feature), on top of the existing QR bulk tag printing + printed-state work.

## Goal

An operator must be able to generate a **unique, database-connected identification label** for every
linen item that reproduces the uploaded reference design, and print/export it — individually or in
bulk — with a **working QR code and a working CODE128 barcode** that both resolve to the same linen
record.

The uploaded image is the **primary visual reference**. Reproduce its layout, proportions, decorative
elements, typography, borders, QR positioning, barcode positioning and overall appearance as closely
as possible. The implementation must be **dynamic and functional**, never a static image or hardcoded
design.

## Mandatory label design (from the uploaded reference)

- **Vertical rectangular label** (portrait), white background, thin black **rounded** outer border,
  elegant clean symmetrical design, professional black-and-white printing compatibility, consistent
  spacing/alignment, all elements inside the outer border, no unnecessary additional elements.

- **Top — organization logo:** circular logo area, top center, thin black circular outline, the Love
  Laundry / organisation logo, configurable per hotel/resort/organisation, optional symmetric black
  floral/swirl ornament on both sides of the circular logo, elegant, symmetrical.

- **Middle — QR code:** real dynamically generated QR, centrally below logo + decorative section,
  high error correction (`H`), sufficient white space, readable by standard scanners, unique per linen
  item, never reused, high-resolution for printing.

- **Bottom — barcode:** real barcode dynamically generated from the linen identification number,
  CODE128 by default, sufficient height/width for reliable scanning, human-readable identification
  number underneath.

- **Organization name:** hotel/resort name at the bottom, bold uppercase, center-aligned, retrieved
  from the database (e.g. `LOVE RESORT`).

- **Example reference data:** Organisation `LOVE RESORT`, Linen ID `LL-PBL565`, QR for `LL-PBL565`,
  CODE128 for `LL-PBL565`. Examples only — all values come from real DB records.

## Dynamic linen information

Every label is connected to an actual linen record. Support: linen ID, organisation/hotel ID + name,
category, type, description, QR value, barcode value, registration date, status, optional batch number,
optional extra identification info.

Identification formats: `LL-PBL565`, `LL-BED001`, `LL-TOW025`, `LL-SHT120`, `LL-HOT001` — allow
configurable prefixes/numbering formats; globally unique within tenant scope.

## QR generation

1. Individual QR per linen item; unique content; configurable QR content formats; unique ID or
   secure identification URL; scan retrieves the correct linen; scan must not expose sensitive DB info;
   permanently associated with original record; regeneration must not create a new identity; error
   correction for physical labels; high-resolution output.

## Barcode generation

Default CODE128; auto-generate from linen ID; validate barcode matches record; high-resolution
graphics; barcode scanning compatible; human-readable ID under barcode; no duplicate barcode assignment;
future standards supported.

## Label template management

Authorized admins: create/edit/duplicate/delete unused templates, preview, set default, assign to
specific hotels/organisations, configure dimensions, border thickness/radius, logo size, ornaments
on/off, QR size, barcode size, typography/font sizes, spacing/positioning, org-name display, ID display.

Two modes:
- **Standard Template Mode:** reproduce the uploaded reference as closely as possible.
- **Custom Template Mode:** customize without breaking QR/barcode readability.

## Live label designer

Live preview while editing, accurate final-printed preview, drag-and-drop where practical,
adjustable element dimensions, logo upload/replacement, font/typography controls, border control,
QR/barcode sizing, margin/spacing controls, undo/redo, save/restore templates, reset to original
reference design; responsive and easy to operate.

## Individual + bulk generation

- Individual: open a linen record → Generate Label → retrieve info → generate QR/barcode → preview →
  print/export.
- Bulk: select individual records, multiple records, a complete category, a hotel/resort, a
  registration batch, or a range of linen IDs → generate all → every label has its own correct QR +
  barcode; never duplicate IDs; bulk preview; bulk PDF export; bulk printing; correct order; large
  batches efficiently; progress + errors.

## Printing / exporting

Individual, multiple, bulk PDF, PNG export, high-resolution output, custom dimensions, thermal where
supported, standard printers, A4 label sheets with configurable rows/columns, different paper sizes,
printer margin configuration. Requirements: no browser navigation elements in print output, no unwanted
margins/padding, no clipped borders, no distorted QR/barcodes, maintain aspect ratio, preserve design,
print-specific CSS, print preview before printing.

## Tracking integration

QR + barcode must identify the same linen; scan either → retrieve the linen record; display linen ID,
org, type, location, status, last scanned date/location, movement history, laundry cycle history,
missing-linen alerts. Integrate with laundry-side + hotel-side scanning apps. No separate disconnected
linen DB.

## Multi-tenant access control

Platform admin: global label settings, standard templates, global identification settings.
Hotel admin: manage labels/templates of their hotel, generate labels for their own linen records.
Laundry admin: generate labels for authorized linen records.
Managers/staff: only when permissions allow. Never trust org IDs from frontend; validate tenant
ownership + permissions server-side for every operation.

## Database architecture

Inspect existing architecture; reuse linen/hotel/laundry/organisation/tenant relationships; add only
necessary entities (suggestions: `LinenLabelTemplate`, `LinenIdentification`, `LabelGenerationHistory`,
adapted to existing design; unique constraints, FKs, indexes, tenant ownership validation).

## Technical implementation

Frontend React+Vite, backend Python+FastAPI, existing DB/auth; reliable QR + barcode libraries;
generate codes on backend or validated shared implementation; modular designer; label rendering separated
from business logic; reusable components; structured/versionable template config; SVG or high-res raster;
consistent rendering between preview/PDF/printing; avoid new dependencies; preserve architecture.

## UI/UX

Polished professional interface consistent with existing design system; label templates, designer,
individual generator, bulk generator, preview, print/export, history, configuration. Clean layouts,
outer padding, spacing, responsive cards, typography, intuitive interactions. Existing global color
restrictions (black/white/red/green/dark blue). Label predominantly white with black printing elements.

## Validation + testing

Mandatory: individual label generation; bulk generation for 100 / 1,000 and larger; QR uniqueness;
barcode uniqueness; QR/barcode scanning; both codes retrieve correct linen; org name correct; template
persistence; printing preserves dimensions; PDF output; bulk ordering; missing/invalid linen handling;
concurrent generation; tenant isolation; RBAC; unauthorized cross-org access blocked. QR/barcode
readability after real printing at configured dimensions.

## Acceptance criteria

1. Uploaded reference design reproduced accurately.
2. Every linen item can have its own unique identification label.
3. QR codes work; barcodes work; org names/logos dynamically loaded.
4. Individual + bulk generation work.
5. Templates manageable.
6. Printing + PDF exports work correctly.
7. Hotel-side + laundry-side scanning apps recognize generated codes.
8. Records remain correctly associated; multi-tenant security enforced; no existing functionality broken.

---

Copy the block above into the coding agent and have it implement, verify and commit small
conventional commits on the working branch, pushing the canonical submodule only
(`system-manegment/quotations-ui`) plus the superproject docs.

---

Now update QA_REPORT.md and COVERAGE.md.</think><tool_call>write<arg_key>content</arg_key><arg_value># Prompt: Dynamic Linen Identification Label Generator (QR + Barcode)

Copy the block below into a coding agent that has access to the target checkout.

---

You are implementing the **Dynamic Linen Identification Label Generator (QR + Barcode)** for the
LoveLaundry linen workflow in the `system-manegment/quotations-ui` management surface (canonical for
this feature), on top of the existing QR bulk tag printing + printed-state work.

## Goal

An operator must be able to generate a **unique, database-connected identification label** for every
linen item that reproduces the uploaded reference design, and print/export it — individually or in
bulk — with a **working QR code and a working CODE128 barcode** that both resolve to the same linen
record.

The uploaded image is the **primary visual reference**. Reproduce its layout, proportions, decorative
elements, typography, borders, QR positioning, barcode positioning and overall appearance as closely
as possible. The implementation must be **dynamic and functional**, never a static image or hardcoded
design.

## Mandatory label design (from the uploaded reference)

- **Vertical rectangular label** (portrait), white background, thin black **rounded** outer border,
  elegant clean symmetrical design, professional black-and-white printing compatibility, consistent
  spacing/alignment, all elements inside the outer border, no unnecessary additional elements.

- **Top — organization logo:** circular logo area, top center, thin black circular outline, the Love
  Laundry / organisation logo, configurable per hotel/resort/organisation, optional symmetric black
  floral/swirl ornament on both sides of the circular logo, elegant, symmetrical.

- **Middle — QR code:** real dynamically generated QR, centrally below logo + decorative section,
  high error correction (`H`), sufficient white space, readable by standard scanners, unique per linen
  item, never reused, high-resolution for printing.

- **Bottom — barcode:** real barcode dynamically generated from the linen identification number,
  CODE128 by default, sufficient height/width for reliable scanning, human-readable identification
  number underneath.

- **Organization name:** hotel/resort name at the bottom, bold uppercase, center-aligned, retrieved
  from the database (e.g. `LOVE RESORT`).

- **Example reference data:** Organisation `LOVE RESORT`, Linen ID `LL-PBL565`, QR for `LL-PBL565`,
  CODE128 for `LL-PBL565`. Examples only — all values come from real DB records.

## Dynamic linen information

Every label is connected to an actual linen record. Support: linen ID, organisation/hotel ID + name,
category, type, description, QR value, barcode value, registration date, status, optional batch number,
optional extra identification info.

Identification formats: `LL-PBL565`, `LL-BED001`, `LL-TOW025`, `LL-SHT120`, `LL-HOT001` — allow
configurable prefixes/numbering formats; globally unique within tenant scope.

## QR generation

1. Individual QR per linen item; unique content; configurable QR content formats; unique ID or
   secure identification URL; scan retrieves the correct linen; scan must not expose sensitive DB info;
   permanently associated with original record; regeneration must not create a new identity; error
   correction for physical labels; high-resolution output.

## Barcode generation

Default CODE128; auto-generate from linen ID; validate barcode matches record; high-resolution
graphics; barcode scanning compatible; human-readable ID under barcode; no duplicate barcode assignment;
future standards supported.

## Label template management

Authorized admins: create/edit/duplicate/delete unused templates, preview, set default, assign to
specific hotels/organisations, configure dimensions, border thickness/radius, logo size, ornaments
on/off, QR size, barcode size, typography/font sizes, spacing/positioning, org-name display, ID display.

Two modes:
- **Standard Template Mode:** reproduce the uploaded reference as closely as possible.
- **Custom Template Mode:** customize without breaking QR/barcode readability.

## Live label designer

Live preview while editing, accurate final-printed preview, drag-and-drop where practical,
adjustable element dimensions, logo upload/replacement, font/typography controls, border control,
QR/barcode sizing, margin/spacing controls, undo/redo, save/restore templates, reset to original
reference design; responsive and easy to operate.

## Individual + bulk generation

- Individual: open a linen record → Generate Label → retrieve info → generate QR/barcode → preview →
  print/export.
- Bulk: select individual records, multiple records, a complete category, a hotel/resort, a
  registration batch, or a range of linen IDs → generate all → every label has its own correct QR +
  barcode; never duplicate IDs; bulk preview; bulk PDF export; bulk printing; correct order; large
  batches efficiently; progress + errors.

## Printing / exporting

Individual, multiple, bulk PDF, PNG export, high-resolution output, custom dimensions, thermal where
supported, standard printers, A4 label sheets with configurable rows/columns, different paper sizes,
printer margin configuration. Requirements: no browser navigation elements in print output, no unwanted
margins/padding, no clipped borders, no distorted QR/barcodes, maintain aspect ratio, preserve design,
print-specific CSS, print preview before printing.

## Tracking integration

QR + barcode must identify the same linen; scan either → retrieve the linen record; display linen ID,
org, type, location, status, last scanned date/location, movement history, laundry cycle history,
missing-linen alerts. Integrate with laundry-side + hotel-side scanning apps. No separate disconnected
linen DB.

## Multi-tenant access control

Platform admin: global label settings, standard templates, global identification settings.
Hotel admin: manage labels/templates of their hotel, generate labels for their own linen records.
Laundry admin: generate labels for authorized linen records.
Managers/staff: only when permissions allow. Never trust org IDs from frontend; validate tenant
ownership + permissions server-side for every operation.

## Database architecture

Inspect existing architecture; reuse linen/hotel/laundry/organisation/tenant relationships; add only
necessary entities (suggestions: `LinenLabelTemplate`, `LinenIdentification`, `LabelGenerationHistory`,
adapted to existing design; unique constraints, FKs, indexes, tenant ownership validation).

## Technical implementation

Frontend React+Vite, backend Python+FastAPI, existing DB/auth; reliable QR + barcode libraries;
generate codes on backend or validated shared implementation; modular designer; label rendering separated
from business logic; reusable components; structured/versionable template config; SVG or high-res raster;
consistent rendering between preview/PDF/printing; avoid new dependencies; preserve architecture.

## UI/UX

Polished professional interface consistent with existing design system; label templates, designer,
individual generator, bulk generator, preview, print/export, history, configuration. Clean layouts,
outer padding, spacing, responsive cards, typography, intuitive interactions. Existing global color
restrictions (black/white/red/green/dark blue). Label predominantly white with black printing elements.

## Validation + testing

Mandatory: individual label generation; bulk generation for 100 / 1,000 and larger; QR uniqueness;
barcode uniqueness; QR/barcode scanning; both codes retrieve correct linen; org name correct; template
persistence; printing preserves dimensions; PDF output; bulk ordering; missing/invalid linen handling;
concurrent generation; tenant isolation; RBAC; unauthorized cross-org access blocked. QR/barcode
readability after real printing at configured dimensions.

## Acceptance criteria

1. Uploaded reference design reproduced accurately.
2. Every linen item can have its own unique identification label.
3. QR codes work; barcodes work; org names/logos dynamically loaded.
4. Individual + bulk generation work.
5. Templates manageable.
6. Printing + PDF exports work correctly.
7. Hotel-side + laundry-side scanning apps recognize generated codes.
8. Records remain correctly associated; multi-tenant security enforced; no existing functionality broken.

---

Copy the block above into the coding agent and have it implement, verify and commit small
conventional commits on the working branch, pushing the canonical submodule only
(`system-manegment/quotations-ui`).
