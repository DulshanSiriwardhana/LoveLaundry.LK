import type { Action } from '../auth/access'

export interface NavItem {
  path: string
  label: string
  /** The real endpoint this screen will consume. */
  endpoint: string
  blurb: string
  /** Route lock; `view` is the default for laundry sections. */
  access?: Action
  /** Placeholder actions shown only when the account is allowed to use them. */
  actions?: { label: string; access: Action }[]
}

export const appConfig = {
  title: 'Linen Room',
  tagline: 'Scan in, scan out, keep the count honest',
  authKind: 'staff' as 'staff' | 'client',
  /** /auth/login — the only sign-in this app may call. */
  loginPath: '/auth/login',
  statusPath: '/auth/status',
  nav: [
    {
      "path": "/",
      "label": "Scan",
      "endpoint": "POST /linens/{id}/scan",
      "blurb": "Camera or gun scanner: collect, receive, ready, deliver.",
      "actions": [{ "label": "Scan a piece", "access": "scan" }]
    },
    {
      "path": "/inventory",
      "label": "Inventory",
      "endpoint": "GET /linens",
      "blurb": "Where every tagged piece is right now.",
      "actions": [{ "label": "Adjust a count", "access": "manage" }]
    },
    {
      "path": "/discrepancies",
      "label": "Discrepancies",
      "endpoint": "GET /linens/stats/summary",
      "blurb": "Missing and damaged pieces that need a decision.",
      "actions": [{ "label": "Resolve discrepancy", "access": "manage" }]
    },
    {
      "path": "/tags",
      "label": "Tags",
      "endpoint": "POST /linens/generate-tags",
      "blurb": "Print new tags for pieces entering circulation.",
      "access": "manage",
      "actions": [{ "label": "Generate tags", "access": "manage" }]
    }
  ] as NavItem[],
}
