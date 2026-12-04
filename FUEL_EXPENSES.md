# Fuel expenses per laundry — implementation note

Feature added to **quotations-ui** `management-expenses` (route `/management/expenses`, existing `expense:read`/`expense:write` capability) + additive backend in **laundry-management** `/api/expenses`.

## UI (`system-manegment/quotations-ui/src/features/management/pages/management-expenses.tsx`)
- **Expense type**: General / **Fuel** (`expense_kind`); fuel fields `fuel_type`, `fuel_quantity`, `fuel_unit_price`, `vehicle`.
- **Person who took fuel money**: `taken_by_employee_id`, **selected from list of employees** (`employeesApi.list`, same laundry); `taken_by_employee_name`.
- **Per laundry**: current laundry shown; **tenant scoping is backend-driven** (`resolve_laundry_id` + `scoped_query`); no `laundry_id` request input added (would risk isolation); switch laundry via existing `switchLaundry`.
- **Kind filter**; **Type** + **Taken by** columns + export.
- **Summary + day average** cards: Total, **Day average** (total / days in range or distinct active days, min 1), **Fuel total**, **Fuel day average**, **Filtered total**, per-category. LKR `toLocaleString(min/maxFractionDigits=2)`, tabular. Fuel totals computed from full-range query (≤500) not just current page.
- **No business-logic change to existing expenses**; additive optional fields; existing calls unaffected.

## Backend (`system-manegment/laundry-management`, `/api/expenses`)
- `models.ExpenseCreate/Update` additive optional: `expense_kind` (GENERAL|FUEL), `taken_by_employee_id`, `taken_by_employee_name`, `fuel_type`, `fuel_quantity`, `fuel_unit_price`, `vehicle`. Backward compatible.
- `create_expense` stores them; `laundry_id` unchanged. `ExpenseUpdate` via `model_dump(exclude_none=True)`.
- **Tenant isolation**: `taken_by_employee_id` validated — employee exists + `assert_same_laundry` (fail-closed 404); `taken_by_employee_name` **server-trusted** + employee `name` **decrypted** (`decrypt_dict`, encrypted at rest); `ObjectId.is_valid`.
- **Payment/permissions unchanged**; `expense:write`; idempotency unchanged.

## Verify
- quotations-ui `npm run build` ✓; Playwright `/management/expenses` light+dark × 8 widths: **0 new** (only pre-existing `size-8` 32px in-input button).
- laundry-management `py_compile` ✓; **pytest expense: 11 passed**; total suite 124 deselected; pydantic v2 warnings pre-existing.
- **Not run vs live Mongo backend** in this environment → recommend integration test creating FUEL + taken_by_employee + verifying summary/day-average + cross-laundry employee rejection.
