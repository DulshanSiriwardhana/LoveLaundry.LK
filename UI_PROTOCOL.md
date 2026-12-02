# UI spacing and boundary protocol

This protocol is the target contract for active LoveLaundry surfaces. Existing
values are not considered compliant merely because a token with a similar
name exists; each migrated surface must use the canonical tokens.

## Spacing and gaps

Use the 4px base scale for layout spacing, padding, and gaps:

| Token | Value |
|---|---:|
| `--space-1` | 4px |
| `--space-2` | 8px |
| `--space-3` | 12px |
| `--space-4` | 16px |
| `--space-5` | 20px |
| `--space-6` | 24px |
| `--space-8` | 32px |
| `--space-10` | 40px |
| `--space-12` | 48px |
| `--space-16` | 64px |

- Choose the smallest token that preserves legibility and touch comfort; do
  not add arbitrary one-off spacing values.
- Apply the same scale to `gap`, grid/flex gaps, component padding, and
  section spacing. Responsive layouts may change token choice at breakpoints,
  not invent a second scale.
- Intrinsic dimensions (icons, hairlines, focus offsets, and media aspect
  ratios) are exceptions only when they are not layout spacing.
- Content must wrap or scroll within its intended region; do not use
  `overflow:hidden` to conceal layout defects.

## Borders and boundaries

- Use a single 1px semantic border for a card, table, input, or panel boundary.
- Use the semantic strong-border token only for deliberate hierarchy; do not
  stack a strong border, shadow, and nested border on the same visual edge.
- Use a 2px focus indicator for keyboard focus; focus must remain visible and
  must not be replaced by color-only state.
- Nested content should use spacing and surface contrast instead of another
  full perimeter border. Divider lines are allowed when they separate
  meaningful sibling rows or sections.
- Status meaning must include text or an icon, not color alone.

## Radii

Use three finite radii and one semantic pill radius:

| Token | Value | Use |
|---|---:|---|
| `--radius-sm` | 4px | Inputs, compact controls, small chips |
| `--radius-md` | 8px | Buttons, cards, menus, standard panels |
| `--radius-lg` | 12px | Dialogs and prominent containers |
| `--radius-pill` | 999px | Pills and circular controls only |

Do not add per-component radii or use large pill radii for ordinary cards.
Existing compatibility aliases must resolve to these values only:
`--radius-xs` -> `--radius-sm`, `--radius` -> `--radius-md`, and
`--radius-xl` -> `--radius-lg`. Do not introduce additional radius tokens.

## Enforcement and migration

- Keep the token values in one canonical design-token package and consume that
  source from active apps; avoid copied token files drifting independently.
- Add a fixed-contract check for token values and a CSS audit for unapproved
  spacing, border width, and radius declarations. A union of tokens discovered
  in the repository is not a valid contract.
- Run the audit per app and theme; report exceptions with a component and
  reason. Do not silently normalize unrelated legacy/release copies.
- Validate keyboard focus, 320px and wider layouts, dark/light themes, status
  affordances, and print surfaces after each migration slice.
