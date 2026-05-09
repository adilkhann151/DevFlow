import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, MoreHorizontal, Clock, Package, Flame } from 'lucide-react'
import { USERS, ME } from '../data/mockData'

const PERIODS = ['All time', 'This month', 'This week']

function RankMedal({ rank }) {
  if (rank === 1) return (
    <span className="w-7 h-7 flex items-center justify-center rounded-full bg-yellow-100 text-yellow-600 text-sm font-bold border border-yellow-300">1</span>
  )
  if (rank === 2) return (
    <span className="w-7 h-7 flex items-center justify-center rounded-full bg-gray-100 text-gray-600 text-sm font-bold border border-gray-300">2</span>
  )
  if (rank === 3) return (
    <span className="w-7 h-7 flex items-center justify-center rounded-full bg-orange-100 text-orange-600 text-sm font-bold border border-orange-300">3</span>
  )
  return <span className="w-7 text-center text-sm text-ink-muted font-mono">{rank}</span>
}

export default function Leaderboard() {
  const [period, setPeriod] = useState('This month')
  const [q, setQ] = useState('')

  const users = USERS
    .filter(u => !u.isMe)
    .filter(u => !q || u.name.toLowerCase().includes(q.toLowerCase()) || u.country.toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => b.aura - a.aura)
    .map((u, i) => ({ ...u, rank: i + 1 }))

  return (
    <div className="p-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-6"
      >
        <div>
          <h1 className="text-xl font-display font-bold text-ink">General Leaderboard</h1>
          <p className="text-sm text-ink-muted mt-0.5">Top developers ranked by Aura score</p>
        </div>
      </motion.div>

      {/* Filters row */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-5">
        {/* Search */}
        <div className="relative flex-1 max-w-xs">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-subtle" />
          <input
            value={q}
            onChange={e => setQ(e.target.value)}
            placeholder="Search"
            className="w-full pl-8 pr-3 py-2 text-sm bg-white border border-surface-3 rounded-xl text-ink placeholder:text-ink-subtle focus:outline-none focus:ring-2 focus:ring-brand-accent/20"
          />
        </div>

        {/* Period tabs */}
        <div className="flex items-center gap-1 bg-surface-1 border border-surface-3 rounded-xl p-1 ml-auto">
          {PERIODS.map(p => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                period === p
                  ? 'bg-white text-ink shadow-card'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-surface-3 overflow-hidden">
        {/* Table header */}
        <div className="grid grid-cols-[40px_1fr_140px_140px_120px_36px] gap-3 items-center px-5 py-3 border-b border-surface-2 bg-surface-1">
          <span className="text-xs text-ink-subtle font-medium">#</span>
          <span className="text-xs text-ink-subtle font-medium">Name</span>
          <span className="text-xs text-ink-subtle font-medium">Country</span>
          <span className="text-xs text-ink-subtle font-medium flex items-center gap-1">
            <Clock size={11} /> Learning time
          </span>
          <span className="text-xs text-ink-subtle font-medium flex items-center gap-1">
            <Package size={11} /> Project Deployed
          </span>
          <span className="text-xs text-ink-subtle font-medium">Total Aura</span>
        </div>

        {/* Rows */}
        {users.map((user, i) => (
          <motion.div
            key={user.id}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.03, duration: 0.3 }}
            className="grid grid-cols-[40px_1fr_140px_140px_120px_36px] gap-3 items-center px-5 py-3 border-b border-surface-1 hover:bg-surface-1 transition-colors group"
          >
            {/* Rank */}
            <div className="flex items-center justify-center">
              <RankMedal rank={user.rank} />
            </div>

            {/* Name + avatar */}
            <Link to={`/profile/${user.username}`} className="flex items-center gap-2.5 group/link">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-8 h-8 rounded-full object-cover border border-surface-3"
              />
              <span className="text-sm font-medium text-ink group-hover/link:text-brand-accent transition-colors">
                {user.name}
              </span>
            </Link>

            {/* Country */}
            <span className="text-sm text-ink-muted">
              {user.countryFlag} {user.country}
            </span>

            {/* Learning time */}
            <span className="text-sm text-ink-muted flex items-center gap-1.5">
              <span className="w-4 h-4 rounded-full bg-surface-2 flex items-center justify-center">
                <Clock size={10} className="text-ink-subtle" />
              </span>
              {user.learningHours} hours
            </span>

            {/* Projects */}
            <span className="text-sm text-ink-muted flex items-center gap-1.5">
              <span className="w-4 h-4 rounded flex items-center justify-center bg-surface-2">
                <Package size={10} className="text-ink-subtle" />
              </span>
              {user.projectsDeployed} Projects
            </span>

            {/* Aura */}
            <div className="flex items-center gap-1 text-sm font-semibold text-aura-orange">
              <span>🔥</span>
              <span>{user.aura}</span>
            </div>

            {/* More */}
            <button className="opacity-0 group-hover:opacity-100 p-1 rounded-lg hover:bg-surface-2 text-ink-subtle transition-all">
              <MoreHorizontal size={14} />
            </button>
          </motion.div>
        ))}
      </div>

      {/* My rank footer */}
      <div className="mt-4 bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-4 flex items-center gap-4 text-white">
        <span className="text-sm text-gray-400 font-mono">#{ME.rank}</span>
        <img src={ME.avatar} alt={ME.name} className="w-8 h-8 rounded-full object-cover" />
        <div className="flex-1">
          <p className="text-sm font-medium">You — {ME.name}</p>
          <p className="text-xs text-gray-400">{ME.countryFlag} {ME.country}</p>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-1 text-aura-orange font-semibold">
            <Flame size={14} />
            <span>{ME.aura}</span>
          </div>
          <p className="text-[11px] text-gray-500">Keep going! 🚀</p>
        </div>
      </div>
    </div>
  )
}
