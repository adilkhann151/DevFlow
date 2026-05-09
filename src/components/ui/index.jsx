// ── AuraBadge ──────────────────────────────────────────────────────────────
export function AuraBadge({ value, size = 'sm' }) {
  const sizes = { xs: 'text-[11px] gap-0.5', sm: 'text-sm gap-1', lg: 'text-base gap-1.5' }
  return (
    <span className={`flex items-center font-semibold text-aura-orange ${sizes[size]}`}>
      <span>🔥</span>
      <span>{value}</span>
    </span>
  )
}

// ── RankBadge ─────────────────────────────────────────────────────────────
export function RankBadge({ rank }) {
  const colors = {
    1: 'bg-yellow-100 text-yellow-700 border-yellow-300',
    2: 'bg-gray-100 text-gray-600 border-gray-300',
    3: 'bg-orange-100 text-orange-700 border-orange-300',
  }
  return (
    <span
      className={`w-7 h-7 flex items-center justify-center rounded-full text-xs font-bold border ${
        colors[rank] || 'bg-surface-2 text-ink-muted border-surface-3'
      }`}
    >
      {rank}
    </span>
  )
}

// ── Avatar ────────────────────────────────────────────────────────────────
export function Avatar({ src, name, size = 8 }) {
  return (
    <img
      src={src}
      alt={name}
      className={`w-${size} h-${size} rounded-full object-cover`}
    />
  )
}

// ── Button ─────────────────────────────────────────────────────────────────
export function Button({ children, variant = 'primary', className = '', ...props }) {
  const base = 'inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl font-medium text-sm transition-all focus:outline-none'
  const variants = {
    primary: 'bg-black text-white hover:bg-gray-800',
    secondary: 'bg-surface-2 text-ink hover:bg-surface-3 border border-surface-3',
    ghost: 'text-ink-muted hover:bg-surface-1',
    danger: 'bg-red-50 text-red-600 hover:bg-red-100 border border-red-200',
  }
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  )
}

// ── Input ──────────────────────────────────────────────────────────────────
export function Input({ label, className = '', ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-sm font-medium text-ink">{label}</label>}
      <input
        className={`w-full px-3.5 py-2.5 text-sm bg-white border border-surface-3 rounded-xl text-ink placeholder:text-ink-subtle focus:outline-none focus:ring-2 focus:ring-brand-accent/20 transition ${className}`}
        {...props}
      />
    </div>
  )
}

// ── Textarea ───────────────────────────────────────────────────────────────
export function Textarea({ label, className = '', ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-sm font-medium text-ink">{label}</label>}
      <textarea
        className={`w-full px-3.5 py-2.5 text-sm bg-white border border-surface-3 rounded-xl text-ink placeholder:text-ink-subtle focus:outline-none focus:ring-2 focus:ring-brand-accent/20 transition resize-none ${className}`}
        {...props}
      />
    </div>
  )
}

// ── PageHeader ─────────────────────────────────────────────────────────────
export function PageHeader({ title, subtitle, children }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
      <div>
        <h1 className="text-xl font-display font-bold text-ink">{title}</h1>
        {subtitle && <p className="text-sm text-ink-muted mt-0.5">{subtitle}</p>}
      </div>
      {children && <div className="flex items-center gap-2">{children}</div>}
    </div>
  )
}

// ── Stat card ─────────────────────────────────────────────────────────────
export function StatCard({ label, value, icon, color = '' }) {
  return (
    <div className="bg-white rounded-2xl border border-surface-3 p-4 flex items-center gap-4">
      {icon && (
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${color}`}>{icon}</div>
      )}
      <div>
        <p className="text-2xl font-display font-bold text-ink">{value}</p>
        <p className="text-xs text-ink-muted mt-0.5">{label}</p>
      </div>
    </div>
  )
}

// ── Empty state ────────────────────────────────────────────────────────────
export function EmptyState({ icon, title, desc }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-3 text-center">
      <div className="text-4xl">{icon}</div>
      <h3 className="font-semibold text-ink">{title}</h3>
      <p className="text-sm text-ink-muted max-w-xs">{desc}</p>
    </div>
  )
}
