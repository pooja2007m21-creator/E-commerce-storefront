import { AlertCircle, RefreshCw } from 'lucide-react'

/**
 * Displays an API or validation error state with an optional retry action.
 */
export default function ErrorMessage({
  title = 'Something went wrong',
  message = 'Unable to load the requested information.',
  onRetry,
  actionNode,
}) {
  return (
    <div className="state-box" role="alert">
      <AlertCircle size={40} color="var(--color-danger)" aria-hidden="true" />
      <div>
        <h2 style={{ fontSize: '1.25rem', marginBottom: '0.35rem' }}>{title}</h2>
        <p style={{ color: 'var(--color-text-muted)' }}>{message}</p>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center' }}>
        {onRetry && (
          <button type="button" className="btn btn-primary" onClick={onRetry}>
            <RefreshCw size={16} aria-hidden="true" />
            Try Again
          </button>
        )}
        {actionNode}
      </div>
    </div>
  )
}
