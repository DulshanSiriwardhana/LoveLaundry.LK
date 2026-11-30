# Prompt: implement the Laundry POS workspace

Copy the block below into a coding agent that has access to the target checkout.

---

You are implementing a dedicated **Laundry Point of Sale (POS)** workspace in the LoveLaundry system. The interface must feel and operate like a **professional retail Point of Sale (POS) system**, not a conventional admin dashboard with a form.

## Goal

A laundry employee must be able to register or find a customer, add clothing and services, calculate the bill, accept an advance payment, and create an order from **one POS screen** without navigating through multiple admin pages.

This must connect to the **actual POS backend and existing tenant architecture**. Do not implement a static mockup.

## Mandatory design

Build a dedicated, full-screen POS workspace with a **right-side calculator-style order and billing panel**, similar to modern retail checkout systems.

### 1. Main POS layout

```text
LAUNDRY POS

New order

LEFT – ORDER WORKSPACE
CUSTOMER MOBILE
077 XXX XXXX
Search or register customer

Services / clothing
Washing · Pressing · Dry cleaning
Shirt × 2
Trousers × 1
Bed sheet × 1

Order details
Requested collection date · Instructions

CHECKOUT
RIGHT – BILLING PANEL
Subtotal          Rs. 3,500
Discount          Rs. 200
Extra charges     Rs. 300
TOTAL             Rs. 3,600

Amount paid       Rs. 1,000
Balance due       Rs. 2,600

Calculator-style keypad
7   8   9
4   5   6
1   2   3
00  0   ⌫

Complete order
```

Illustrative layout concept, not live POS functionality.

### 2. Left-side order workspace

- Customer mobile search at the top, with quick customer registration.
- Display existing customer details and previous orders when a customer is selected.
- Large, easy-to-use service categories: Washing, Pressing, Wash & Press, Dry Cleaning, and other configured services.
- Add clothing items quickly, with quantity, unit price, service selection, and item-level notes.
- Support quotation-based pricing and manual additions where authorized.
- Display requested completion/collection date and special instructions.
- Allow staff to add or remove items without navigating away from the POS.

### 3. Right-side calculator and billing panel

The right panel must remain visible while staff work on the order. It must include:

- Live subtotal, discounts, extra charges, and final total.
- Large, prominent total amount.
- Amount received and outstanding balance.
- Numeric keypad for entering quantities, discounts, payment amounts, and other applicable values.
- Backspace, clear, decimal, and double-zero functionality where appropriate.
- Payment method selection: Cash, Card, Bank Transfer, and Other.
- Partial payment and full payment options.
- Clear distinction between order total, amount paid, and balance due.
- Checkout actions: Save Order, Save & Print Bill, and Record Payment, according to the workflow.

The keypad must be functional and context-aware. It must not be a decorative calculator that cannot update the selected field.

### 4. Responsive and operational behavior

- On desktop, keep the order workspace on the left and the fixed-width checkout panel on the right.
- Make the POS fit the available viewport height wherever possible.
- Avoid unnecessary page scrolling; scroll the item list or order workspace internally when needed.
- On smaller screens, reorganize the layout without hiding essential checkout functions.
- Keep buttons large enough for fast use with touchscreens.
- Support keyboard shortcuts where practical, including search, quantity entry, and checkout.
- Preserve entered order data when switching between customer search, service categories, and payment actions.

### 5. Critical implementation requirements

- All orders, customers, payments, bills, quotations, discounts, and extra charges must persist correctly.
- The POS must operate independently within each Laundry tenant's authorized scope.
- Preserve the existing customer, billing, and order history.
- Generate bill numbers using the tenant's configured numbering rules.
- Prevent duplicate submissions and duplicate payments.
- Ensure the right-side billing panel recalculates correctly whenever an item, discount, or extra charge changes.
- Keep order completion, payment status, and clothes collection status independent.

## Flexible completion, collection, and payment workflow

The system must support **ASAP requests, scheduled completion, laundry-ready orders, full collection, and partial collection** as flexible options. These must work together without forcing every order through the same workflow.

### 6. Flexible completion dates and ASAP orders

Every order must support two optional processing priorities:

- **ASAP / Urgent:** The customer requests the clothes as soon as possible.
- **Scheduled:** The customer selects or agrees to a requested completion date and, optionally, a time.

Requirements:

- ASAP must be optional, not the default for every order.
- Staff can mark an order as ASAP during order creation or later, subject to authorization.
- Normal orders must have an expected completion date where required by the existing workflow.
- Allow staff to change the requested date and priority, recording who changed it and when.
- Display overdue orders and upcoming deadlines prominently.
- Do not treat the requested date as proof that the laundry work is complete.

### 7. Upcoming and overdue orders dashboard

Create a dedicated section in the Laundry POS and laundry operations interface showing orders that need attention.

```text
Orders requiring attention
TODAY / UPCOMING

Order #LL-00124   Customer A · ASAP       In progress
Order #LL-00125   Customer B · Today      Processing
Order #LL-00126   Customer C · Tomorrow   Pending
Order #LL-00127   Customer D · Overdue    Not completed
```

Illustrative data only.

The real interface must provide:

- ASAP orders.
- Orders due today.
- Orders due tomorrow.
- Orders due within the next 3–7 days.
- Overdue orders.
- Completed laundry work awaiting customer collection.
- Partially collected orders with remaining clothes.

Allow staff to filter by date, priority, customer, order number, service type, and status. Use clear visual indicators for urgent and overdue orders.

### 8. Separate laundry completion from customer collection

**Completing the laundry work does not mean the customer has collected the clothes.**

Maintain three independent status dimensions:

| Dimension           | Example statuses                                                 |
| ------------------- | ---------------------------------------------------------------- |
| Laundry processing  | Pending, In Progress, Partially Completed, Completed             |
| Customer collection | Not Collected, Partially Collected, Fully Collected              |
| Payment             | Unpaid, Partially Paid, Fully Paid, Refunded, Partially Refunded |

For example, an order can be:

- Laundry completed, customer has not collected anything, payment unpaid.
- Laundry completed, customer has not collected anything, payment fully paid.
- Laundry completed, customer has collected some items, with remaining items still at the laundry.
- Laundry completed, all items collected, but an authorized outstanding balance remains.

Never automatically mark an order as collected when staff mark the laundry work complete.

### 9. Flexible item-level completion and collection

The system must support partial processing and partial handover.

For example, a customer brings:

| Clothing item | Quantity | Processing status | Collection status        |
| ------------- | -------- | ----------------- | ------------------------ |
| Shirts        | 5        | Completed         | 3 collected, 2 remaining |
| Trousers      | 3        | Completed         | 3 collected              |
| Bed sheets    | 2        | In progress       | Not collected            |

Staff must be able to:

- Mark individual items or quantities as completed.
- Mark only selected items as ready for collection.
- Record a partial collection when the customer takes only some items.
- Record the remaining quantities as still awaiting collection.
- Complete the remaining laundry work later.
- Record multiple collection events for the same order.
- Finally mark the order fully collected when all items have been handed over.

Do not require all clothing items to be completed or collected at once.

### 10. Collection recording interface

When the customer arrives, staff should search using the mobile number, order number, or order QR code.

Show:

- Customer details and order number.
- All clothing items and quantities.
- Completed and pending quantities.
- Previously collected quantities.
- Items currently available for collection.
- Current bill total, extra charges, payments, and outstanding balance.

```text
Collection example
Illustrative order · LL-00124

Shirts       5 total   Available: 2 · Already collected: 3   Ready
Trousers     3 total   Available: 3 · Already collected: 0   Ready
Bed sheets   2 total   Available: 0 · Already collected: 0   Unavailable
```

Select available quantities in the actual collection interface.

On confirmation:

1. Record the exact items and quantities handed over.
2. Record collection date and time.
3. Record the employee who handled the handover.
4. Update remaining quantities and collection status.
5. Generate a collection receipt or handover record.
6. Preserve the complete history of previous partial collections.

### 11. Optional workflow controls

The system must not impose unnecessary mandatory steps.

- ASAP priority is optional.
- Scheduled dates and times should be configurable.
- Partial completion is allowed.
- Partial collection is allowed.
- Multiple collection events are allowed.
- Payments can happen at order creation, during processing, at collection, or later when authorized.
- Outstanding balances must be visible.
- Staff can record a collection even if an outstanding balance exists only when their permissions allow it.
- Managers can configure approval requirements for exceptional situations.
- Every important status change must be recorded in an audit history.

### 12. Final architectural rule

Implement this as a flexible state-based workflow, not one fixed linear status field.

```text
ORDER CREATED
    |
    +---- Priority: Normal / ASAP
    |
    +---- Laundry Processing
    |        |
    |        +---- Pending
    |        +---- In Progress
    |        +---- Partially Completed
    |        +---- Completed
    |
    +---- Customer Collection
    |        |
    |        +---- Not Collected
    |        +---- Partially Collected
    |        +---- Fully Collected
    |
    +---- Payment
             |
             +---- Unpaid
             +---- Partially Paid
             +---- Fully Paid
             +---- Refunded / Partially Refunded
```

The three dimensions must update independently while remaining connected to the same order and its item-level records.

## Final objective

The laundry must be able to see:

- What must be processed urgently.
- What must be completed soon.
- What is ready to send back to customers.
- What has already been handed over.
- What remains at the laundry.

It must accurately record partial work, partial collection, and multiple payments without losing any historical information.
