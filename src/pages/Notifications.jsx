import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, UserPlus, MessageSquare, Flame, Check } from 'lucide-react'
import { NOTIFICATIONS } from '../data/mockData'
import { PageHeader } from '../components/ui'

const ICON_MAP = {
  like: <Heart size={14} className="text-red-500" />,
  follow: <UserPlus size={14} className="text-sky-500" />,
  comment: <MessageSquare size={14} className="text-green-500" />,
  aura: <Flame size={14} className="text-aura-orange" />,
}

const MSG_MAP = {
  like: (n) => <><strong>{n.user.name}</strong> liked your project <em>{n.project?.title}</em></>,
  follow: (n) => <><strong>{n.user.name}</strong> started following you</>,
  comment: (n) => <><strong>{n.user.name}</strong> commented on <em>{n.project?.title}</em></>,
  aura: (n) => <><strong>{n.user.name}</strong> gave you Aura on <em>{n.project?.title}</em></>,
}

export default function Notifications() {
  const [notifs, setNotifs] = useState(NOTIFICATIONS)

  const markAll = () => setNotifs(n => n.map(x => ({ ...x, read: true })))
  const markOne = id => setNotifs(n => n.map(x => x.id === id ? { ...x, read: true } : x))

  const unread = notifs.filter(n => !n.read).length

  return (
    <div className="p-6 max-w-2xl">
      <PageHeader title="Notifications" subtitle={`${unread} unread`}>
        {unread > 0 && (
          <button
            onClick={markAll}
            className="flex items-center gap-1.5 text-xs text-brand-accent hover:underline"
          >
            <Check size={12} /> Mark all read
          </button>
        )}
      </PageHeader>

      <div className="space-y-2">
        {notifs.map((n, i) => (
          <motion.div
            key={n.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            onClick={() => markOne(n.id)}
            className={`flex items-start gap-3 p-4 rounded-2xl border cursor-pointer transition-all ${
              !n.read
                ? 'bg-white border-surface-3 shadow-card'
                : 'bg-surface-1 border-transparent'
            }`}
          >
            {/* Unread dot */}
            <div className="relative shrink-0 mt-0.5">
              <img
                src={n.user.avatar}
                alt={n.user.name}
                className="w-9 h-9 rounded-full object-cover"
              />
              <span className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-white flex items-center justify-center shadow-sm">
                {ICON_MAP[n.type]}
              </span>
            </div>

            {/* Message */}
            <div className="flex-1 min-w-0">
              <p className="text-sm text-ink leading-snug">
                {MSG_MAP[n.type](n)}
              </p>
              <p className="text-xs text-ink-subtle mt-0.5">{n.time}</p>
            </div>

            {/* Unread indicator */}
            {!n.read && (
              <span className="w-2 h-2 rounded-full bg-aura-orange shrink-0 mt-1.5" />
            )}
          </motion.div>
        ))}

        {notifs.length === 0 && (
          <div className="flex flex-col items-center py-20 gap-3">
            <span className="text-4xl">🔔</span>
            <p className="font-semibold text-ink">All caught up!</p>
            <p className="text-sm text-ink-muted">No new notifications</p>
          </div>
        )}
      </div>
    </div>
  )
}
