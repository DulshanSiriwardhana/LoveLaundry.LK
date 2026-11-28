/**
 * Shop-side access policy.
 *
 * The signed token is the source of truth; local user fields are only a
 * fallback for shaping done by older sessions. Anything ambiguous resolves to
 * `unknown` so the app never opens a route for the wrong side.
 */
export type Side = 'hotel' | 'shop' | 'laundry' | 'unknown'
export type Action = 'view' | 'bill' | 'manage'

const EXPECTED_SIDE: Side = 'shop'

const HOTEL_ROLES = new Set(['HOTEL_ADMIN', 'HOTEL_MANAGER', 'HOTEL_STAFF'])
const SHOP_ROLES = new Set(['SHOP_ADMIN', 'SHOP_MANAGER', 'SHOP_STAFF'])
const LAUNDRY_ROLES = new Set([
  'ADMIN',
  'MANAGER',
  'STAFF',
  'LAUNDRY_ADMIN',
  'LAUNDRY_MANAGER',
  'LAUNDRY_STAFF',
])
const PLATFORM_ROLES = new Set(['PLATFORM_ADMIN', 'SUPER_ADMIN'])
const SHOP_MANAGER_ROLES = new Set([
  'SHOP_ADMIN',
  'SHOP_MANAGER',
  'PLATFORM_ADMIN',
  'SUPER_ADMIN',
])

type Bag = Record<string, unknown>

function isBag(value: unknown): value is Bag {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function text(source: Bag, key: string): string {
  const value = source[key]
  return typeof value === 'string' ? value.trim().toUpperCase() : ''
}

function identifier(source: Bag, key: string): string {
  const value = source[key]
  return typeof value === 'string' && value.trim() ? value.trim() : ''
}

function names(value: unknown): string[] {
  function one(item: unknown): string[] {
    if (typeof item === 'string') return item.trim() ? [item.trim().toUpperCase()] : []
    if (isBag(item)) {
      const role = text(item, 'role') || text(item, 'role_id') || text(item, 'name')
      return role ? [role] : []
    }
    return []
  }
  if (typeof value === 'string') return one(value)
  if (Array.isArray(value)) return value.flatMap(one)
  return []
}

/** Decode JWT claims without verifying the signature (the API verifies it). */
function claimsFrom(token: unknown): Bag {
  if (typeof token !== 'string') return {}
  const parts = token.split('.')
  if (parts.length !== 3) return {}
  try {
    const encoded = parts[1].replace(/-/g, '+').replace(/_/g, '/')
    const padded = encoded.padEnd(Math.ceil(encoded.length / 4) * 4, '=')
    const parsed: unknown = JSON.parse(atob(padded))
    return isBag(parsed) ? parsed : {}
  } catch {
    return {}
  }
}

function sourceFrom(identity: unknown): Bag {
  if (!isBag(identity)) return {}
  const { token, user, ...flat } = identity
  const signed: Bag = {}
  for (const [key, value] of Object.entries(claimsFrom(token))) {
    if (value !== null && value !== undefined && value !== '') signed[key] = value
  }
  return { ...(isBag(user) ? user : {}), ...flat, ...signed }
}

function scopeFrom(source: Bag): Bag {
  return isBag(source.client_scope) ? source.client_scope : {}
}

function clientTypeFrom(source: Bag, scope: Bag): string {
  return text(source, 'client_type') || text(scope, 'client_type')
}

function rolesFrom(source: Bag): string[] {
  return [
    ...new Set([
      ...names(source.role_ids),
      ...names(source.roles),
      ...names(source.role),
    ]),
  ]
}

function platformFrom(source: Bag, roles: string[], permissions: string[]): boolean {
  return (
    source.platform_admin === true ||
    roles.some((role) => PLATFORM_ROLES.has(role)) ||
    permissions.includes('PLATFORM_ADMIN')
  )
}

/** Resolve the account side from identity fields; never guess on partial data. */
export function detectSide(identity: unknown): Side {
  const source = sourceFrom(identity)
  if (Object.keys(source).length === 0) return 'unknown'

  const scope = scopeFrom(source)
  const clientType = clientTypeFrom(source, scope)
  const tokenKind = text(source, 'token_kind').toLowerCase()
  const roles = rolesFrom(source)
  const permissions = names(source.permissions)
  const platform = platformFrom(source, roles, permissions)
  // Platform operators may drive every workspace, even when their token also
  // carries an older client claim.
  if (platform) return EXPECTED_SIDE
  const hotelRole = roles.some((role) => HOTEL_ROLES.has(role))
  const shopRole = roles.some((role) => SHOP_ROLES.has(role))
  const isClient =
    tokenKind === 'client' || clientType !== '' || hotelRole || shopRole

  // A generic staff account with a shop_id is not a shop client. It needs an
  // explicit client type, a shop role, or a client-scoped token.
  if (!isClient) {
    const laundryRole = !platform && roles.some((role) => LAUNDRY_ROLES.has(role))
    return platform || laundryRole ? 'laundry' : 'unknown'
  }

  let hotel = clientType === 'HOTEL' || hotelRole
  let shop = clientType === 'SHOP' || shopRole
  if (tokenKind === 'client' && !hotel && !shop) {
    hotel = Boolean(identifier(source, 'hotel_id') || identifier(scope, 'hotel_id'))
    shop = Boolean(identifier(source, 'shop_id') || identifier(scope, 'shop_id'))
  }
  if (hotel && (identifier(source, 'shop_id') || identifier(scope, 'shop_id'))) shop = true
  if (shop && (identifier(source, 'hotel_id') || identifier(scope, 'hotel_id'))) hotel = true
  if (hotel === shop) return 'unknown'
  return hotel ? 'hotel' : 'shop'
}

export function canAccessApp(identity: unknown): boolean {
  return detectSide(identity) === EXPECTED_SIDE
}

export function canUseAction(identity: unknown, action: Action = 'view'): boolean {
  if (!canAccessApp(identity)) return false
  const source = sourceFrom(identity)
  const roles = rolesFrom(source)
  const permissions = names(source.permissions)

  switch (action) {
    case 'view':
    case 'bill':
      return true
    case 'manage':
      return (
        roles.some((role) => SHOP_MANAGER_ROLES.has(role)) ||
        permissions.includes('MANAGE_SETTINGS') ||
        permissions.includes('MANAGE_USERS') ||
        permissions.includes('*') ||
        platformFrom(source, roles, permissions)
      )
    default:
      return false
  }
}
