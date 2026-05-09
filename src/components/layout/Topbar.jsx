import { Link, useNavigate } from 'react-router-dom'
import { Bell, Plus, Sun, Moon, Search } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import { useState } from 'react'

export default function Topbar() {
  const { user, setShowAuthModal } = useAuth()
  const navigate = useNavigate()
  const [q, setQ] = useState('')

  const handleSearch = e => {
    e.preventDefault()
    if (q.trim()) navigate('/explore?q=' + encodeURIComponent(q.trim()))
  }

  return (
    <header className="h-14 flex items-center gap-3 px-5 border-b border-surface-3 bg-white shrink-0">
      {/* Search */}
      <form onSubmit={handleSearch} className="flex-1 max-w-sm">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-subtle" />
          <input
            value={q}
            onChange={e => setQ(e.target.value)}
            placeholder="Search"
            className="w-full pl-8 pr-3 py-2 text-sm bg-surface-1 border border-surface-3 rounded-xl text-ink placeholder:text-ink-subtle focus:outline-none focus:ring-2 focus:ring-brand-accent/20 transition"
          />
        </div>
      </form>

      <div className="ml-auto flex items-center gap-2">
        {/* Notifications & Upload (Protected) */}
        {user ? (
          <>
            <Link
              to="/notifications"
              className="relative p-2 rounded-xl hover:bg-surface-1 text-ink-muted transition-colors"
            >
              <Bell size={16} />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-aura-orange" />
            </Link>

            <Link
              to="/upload"
              className="p-2 rounded-xl hover:bg-surface-1 text-ink-muted transition-colors"
            >
              <Plus size={16} />
            </Link>

            <Link
              to="/profile/me"
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-surface-3 hover:bg-surface-1 text-sm text-ink transition-colors"
            >
              <img src={user.avatar} alt={user.name} className="w-5 h-5 rounded-full object-cover" />
              <span className="text-[13px] font-medium">Me</span>
              <span className="flex items-center gap-0.5 text-aura-orange text-[13px] font-semibold">
                <span>🔥</span>
                <span>{user.aura}</span>
              </span>
            </Link>
          </>
        ) : (
          <button
            onClick={() => setShowAuthModal(true)}
            className="px-4 py-1.5 bg-black text-white text-[13px] font-semibold rounded-xl hover:bg-gray-800 transition-colors"
          >
            Log In
          </button>
        )}
      </div>
    </header>
  )
}
