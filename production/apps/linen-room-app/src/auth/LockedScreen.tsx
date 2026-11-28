import { useAuth } from './AuthContext'
import { detectSide } from './access'

/** Ends the road for an authenticated account from another side. */
export function LockedScreen() {
  const { session, signOut } = useAuth()
  const side = detectSide(session)

  return (
    <main className="login-shell">
      <div className="login-shell__glow" aria-hidden="true" />
      <section className="login-card" role="alert">
        <div className="login-card__header">
          <span className="login-mark" aria-hidden="true">LL</span>
          <p className="eyebrow">Love Laundry · access locked</p>
          <h1>Laundry staff only</h1>
          <p className="muted">
            This workspace is restricted to laundry staff and platform admins.
            Hotel and shop client accounts cannot open it. Your account was
            identified as {side === 'unknown' ? 'an unverified account' : `${side} staff/client`}.
          </p>
        </div>
        <button type="button" className="btn btn--primary btn--block" onClick={signOut}>
          Sign out and use another account
        </button>
      </section>
    </main>
  )
}
