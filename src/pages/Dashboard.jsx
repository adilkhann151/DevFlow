import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Upload, Compass, Trophy, TrendingUp, Clock, Star } from 'lucide-react'
import { PROJECTS, USERS, ME } from '../data/mockData'
import ProjectCard from '../components/cards/ProjectCard'
import { AuraBadge, StatCard } from '../components/ui'

const QUICK_LINKS = [
  { to: '/upload', icon: <Upload size={16} />, label: 'Upload Project', color: 'bg-black text-white' },
  { to: '/explore', icon: <Compass size={16} />, label: 'Explore', color: 'bg-sky-50 text-sky-700' },
  { to: '/leaderboard', icon: <Trophy size={16} />, label: 'Leaderboard', color: 'bg-yellow-50 text-yellow-700' },
]

export default function Dashboard() {
  const featured = PROJECTS.slice(0, 6)
  const topUsers = USERS.filter(u => !u.isMe).slice(0, 5)

  return (
    <div className="p-6 max-w-full">
      {/* Greeting */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-start justify-between mb-6"
      >
        <div>
          <h1 className="text-2xl font-display font-bold text-ink">
            Good Morning, {ME.name.split(' ')[0]} 👋
          </h1>
          <p className="text-sm text-ink-muted mt-1">
            Here's what's happening in the DevFlow community
          </p>
        </div>
        <Link to="/profile/me" className="flex items-center gap-2 p-2 rounded-xl hover:bg-surface-1 transition-colors">
          <img src={ME.avatar} alt={ME.name} className="w-9 h-9 rounded-full object-cover border-2 border-surface-3" />
          <AuraBadge value={ME.aura} />
        </Link>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {[
          { label: 'Your Aura', value: ME.aura, icon: '🔥', color: 'bg-orange-50' },
          { label: 'Projects', value: ME.projectsDeployed, icon: '📦', color: 'bg-sky-50' },
          { label: 'Learning Hrs', value: ME.learningHours, icon: '⏱️', color: 'bg-purple-50' },
          { label: 'Followers', value: ME.followers, icon: '👥', color: 'bg-green-50' },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <StatCard label={s.label} value={s.value} icon={s.icon} color={s.color} />
          </motion.div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="flex items-center gap-2 mb-6">
        {QUICK_LINKS.map(l => (
          <Link
            key={l.to}
            to={l.to}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all hover:opacity-90 ${l.color}`}
          >
            {l.icon}
            {l.label}
          </Link>
        ))}
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Projects feed */}
        <div className="xl:col-span-3">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-bold text-ink">Trending Projects</h2>
            <Link to="/explore" className="text-sm text-brand-accent hover:underline">See all</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {featured.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </div>
        </div>

        {/* Sidebar panel */}
        <div className="xl:col-span-1 space-y-5">
          {/* Top creators */}
          <div className="bg-white rounded-2xl border border-surface-3 p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-sm text-ink">Top Creators</h3>
              <Link to="/leaderboard" className="text-xs text-brand-accent hover:underline">View all</Link>
            </div>
            <div className="space-y-3">
              {topUsers.map((u, i) => (
                <Link
                  key={u.id}
                  to={`/profile/${u.username}`}
                  className="flex items-center gap-3 group"
                >
                  <span className="w-5 text-xs text-ink-subtle font-mono text-center">{i + 1}</span>
                  <img src={u.avatar} alt={u.name} className="w-7 h-7 rounded-full object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-ink truncate group-hover:text-brand-accent transition-colors">
                      {u.name}
                    </p>
                    <p className="text-[11px] text-ink-subtle">{u.countryFlag} {u.country}</p>
                  </div>
                  <AuraBadge value={u.aura} size="xs" />
                </Link>
              ))}
            </div>
          </div>

          {/* Your rank */}
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-4 text-white">
            <p className="text-xs text-gray-400 mb-1">Your Rank</p>
            <p className="font-display text-3xl font-bold mb-0.5">#{ME.rank}</p>
            <p className="text-xs text-gray-400">Keep uploading to climb!</p>
            <div className="mt-3 h-1.5 bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-aura-orange rounded-full"
                style={{ width: `${Math.min((ME.aura / 1215) * 100, 100)}%` }}
              />
            </div>
            <div className="flex justify-between mt-1 text-[10px] text-gray-500">
              <span>0</span>
              <span>🔥 {ME.aura}</span>
              <span>1215</span>
            </div>
          </div>

          {/* Recent activity */}
          <div className="bg-white rounded-2xl border border-surface-3 p-4">
            <h3 className="font-semibold text-sm text-ink mb-3">Recent Activity</h3>
            <div className="space-y-2.5 text-xs text-ink-muted">
              <div className="flex items-start gap-2">
                <Clock size={12} className="mt-0.5 shrink-0" />
                <span><strong className="text-ink">Ronald</strong> liked your project</span>
              </div>
              <div className="flex items-start gap-2">
                <Star size={12} className="mt-0.5 shrink-0 text-yellow-500" />
                <span>You gained <strong className="text-aura-orange">+15 Aura</strong></span>
              </div>
              <div className="flex items-start gap-2">
                <TrendingUp size={12} className="mt-0.5 shrink-0 text-green-500" />
                <span>You climbed 2 spots on leaderboard</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
