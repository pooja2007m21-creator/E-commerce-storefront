/**
 * Accessible loading indicator displayed while API data is fetched.
 */
export default function LoadingSpinner({ message = 'Loading...' }) {
  return (
    <div className="state-box" role="status" aria-live="polite">
      <div className="spinner" aria-hidden="true" />
      <p style={{ color: 'var(--color-text-muted)', fontWeight: 500 }}>{message}</p>
    </div>
  )
}
