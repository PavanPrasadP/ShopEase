import { LoaderCircle } from 'lucide-react'

export function Button({ variant = 'primary', size = 'medium', className = '', children, ...props }) {
  return <button className={`btn btn-${variant} btn-${size} ${className}`} {...props}>{children}</button>
}

export function Input({ label, error, className = '', id, ...props }) {
  return (
    <div className={`field ${className}`}>
      {label && <label htmlFor={id}>{label}</label>}
      <input id={id} aria-invalid={Boolean(error)} {...props} />
      {error && <span className="field-error">{error}</span>}
    </div>
  )
}

export function Select({ label, error, className = '', id, children, ...props }) {
  return (
    <div className={`field ${className}`}>
      {label && <label htmlFor={id}>{label}</label>}
      <select id={id} aria-invalid={Boolean(error)} {...props}>{children}</select>
      {error && <span className="field-error">{error}</span>}
    </div>
  )
}

export function Modal({ open, title, onClose, children }) {
  if (!open) return null
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section className="modal" role="dialog" aria-modal="true" aria-label={title} onMouseDown={(event) => event.stopPropagation()}>
        <header className="modal-header"><h2>{title}</h2><button className="icon-button" type="button" onClick={onClose} aria-label="Close">×</button></header>
        {children}
      </section>
    </div>
  )
}

export function Toast({ message, tone = 'success', onClose }) {
  if (!message) return null
  return <div className={`toast toast-${tone}`} role="status"><span>{message}</span>{onClose && <button type="button" onClick={onClose} aria-label="Dismiss">×</button>}</div>
}

export function Skeleton({ className = '' }) {
  return <div className={`skeleton ${className}`} aria-hidden="true" />
}

export function EmptyState({ icon, title, description, action }) {
  return (
    <div className="empty-state">
      {icon && <div className="empty-state-icon">{icon}</div>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
      {action}
    </div>
  )
}

export function Spinner({ label = 'Loading' }) {
  return <span className="spinner" role="status"><LoaderCircle aria-hidden="true" /><span className="sr-only">{label}</span></span>
}

export function Badge({ children, tone = 'neutral' }) {
  return <span className={`badge badge-${tone}`}>{children}</span>
}

export function Rating({ value = 0, count }) {
  return (
    <span className="rating" aria-label={`${value} out of 5 stars`}>
      <span aria-hidden="true">★</span>
      <strong>{Number(value).toFixed(1)}</strong>
      {count !== undefined && <span>({count})</span>}
    </span>
  )
}
