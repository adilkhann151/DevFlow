import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, Compass, Trophy, User, Upload,
  Bell, Settings, LogOut, Flame, ChevronLeft, ChevronRight,
} from 'lucide-react'
import { SIDEBAR_TECHS } from '../../data/mockData'
import { useAuth } from '../../hooks/useAuth'
import { useState } from 'react'

const NAV = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/explore', label: 'Explore', icon: Compass },
  { to: '/upload', label: 'Upload Project', icon: Upload },
  { to: '/leaderboard', label: 'Leaderboard', icon: Trophy },
  { to: '/profile/me', label: 'My Profile', icon: User },
  { to: '/notifications', label: 'Notifications', icon: Bell },
  { to: '/settings', label: 'Settings', icon: Settings },
]

const TECH_ICONS = {
  js: <span className="w-5 h-5 flex shrink-0 items-center justify-center rounded text-[10px] font-bold bg-yellow-400 text-black">JS</span>,
  react: <span className="w-5 h-5 flex shrink-0 items-center justify-center text-sky-500 text-base">⚛</span>,
  next: <span className="w-5 h-5 flex shrink-0 items-center justify-center rounded bg-black text-white text-[10px] font-bold">N</span>,
  css: <span className="w-5 h-5 flex shrink-0 items-center justify-center rounded text-[10px] font-bold bg-blue-600 text-white">CSS</span>,
  tailwind: <span className="w-5 h-5 flex shrink-0 items-center justify-center text-teal-500 text-base">💨</span>,
  bootstrap: <span className="w-5 h-5 flex shrink-0 items-center justify-center rounded text-[10px] font-bold bg-purple-600 text-white">B</span>,
  express: <span className="w-5 h-5 flex shrink-0 items-center justify-center text-gray-500 text-base font-mono text-[10px]">Ex</span>,
  angular: <span className="w-5 h-5 flex shrink-0 items-center justify-center rounded text-[10px] font-bold bg-red-600 text-white">A</span>,
  node: <span className="w-5 h-5 flex shrink-0 items-center justify-center rounded text-[10px] font-bold bg-green-600 text-white">N</span>,
  vue: <span className="w-5 h-5 flex shrink-0 items-center justify-center text-emerald-500 text-base">▲</span>,
  python: <span className="w-5 h-5 flex shrink-0 items-center justify-center text-indigo-600 text-base">🐍</span>,
  java: <span className="w-5 h-5 flex shrink-0 items-center justify-center text-orange-500 text-base">☕</span>,
  go: <span className="w-5 h-5 flex shrink-0 items-center justify-center text-cyan-500 text-base font-bold text-[12px]">Go</span>,
}

export default function Sidebar() {
  const { pathname, search } = useLocation()
  const navigate = useNavigate()
  const [collapsed, setCollapsed] = useState(false)
  const { user, logout } = useAuth()

  // Get active tech from URL query params
  const activeTech = new URLSearchParams(search).get('tag')

  return (
    <motion.aside
      animate={{ width: collapsed ? 80 : 240 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="relative flex flex-col h-screen bg-white border-r border-surface-2 overflow-hidden shrink-0 z-40"
      style={{ minWidth: collapsed ? 80 : 240 }}
    >
      {/* Header / Logo */}
      <div className="flex shrink-0 items-center h-16 px-4 border-b border-surface-2 relative">
        <Link to="/" className="flex items-center gap-2.5 w-full h-full group absolute inset-0 px-4">
          <motion.div
            layout
            className="w-8 h-8 shrink-0 rounded-xl bg-black flex items-center justify-center shadow-md absolute left-4"
          >
            <span className="text-white font-display font-bold text-sm">D</span>
          </motion.div>

          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="font-display font-bold text-lg text-ink tracking-tight whitespace-nowrap absolute left-14"
              >
                DevFlow
              </motion.span>
            )}
          </AnimatePresence>
        </Link>

        {/* Toggle Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setCollapsed(c => !c)
          }}
          className={`absolute right-4 p-1.5 rounded-lg bg-surface-1 hover:bg-surface-2 text-ink transition-colors border border-surface-2 ${collapsed ? 'hidden' : 'block'}`}
        >
          <ChevronLeft size={14} />
        </button>
      </div>

      {collapsed && (
        <button
          onClick={() => setCollapsed(false)}
          className="absolute top-0 right-0 left-0 h-16 opacity-0 z-10 cursor-pointer"
        />
      )}

      <div className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-hide py-6 px-4 flex flex-col gap-8">
        
        {/* Main Navigation */}
        <div className="space-y-1.5">
          {NAV.map(item => {
            const isActive = pathname === item.to
            return (
              <Link
                key={item.label}
                to={item.to}
                className={`flex items-center ${collapsed ? 'justify-center px-0' : 'justify-start px-3'} py-2.5 rounded-xl text-sm font-semibold transition-all group relative ${
                  isActive 
                    ? 'bg-black text-white shadow-md' 
                    : 'text-ink-muted hover:bg-surface-1 hover:text-ink'
                }`}
                title={collapsed ? item.label : undefined}
              >
                <item.icon size={18} className={`shrink-0 ${isActive ? 'text-white' : 'text-ink-subtle group-hover:text-ink'}`} />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: 'auto' }}
                      exit={{ opacity: 0, width: 0 }}
                      className="whitespace-nowrap ml-3 overflow-hidden"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Link>
            )
          })}
        </div>

        {/* Aura Banner */}
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <Link to="/leaderboard">
                <div className="bg-surface-1 p-4 rounded-2xl border border-surface-2 hover:border-surface-3 transition-colors">
                  <div className="flex items-center gap-1.5 mb-2">
                    <Flame size={16} className="text-orange-500" />
                    <span className="font-bold text-ink text-[12px] uppercase tracking-wider">Aura Economy</span>
                  </div>
                  <span className="text-ink-muted text-xs font-medium leading-tight block">
                    Upload projects, earn Aura, and climb the ranks. 🔥
                  </span>
                </div>
              </Link>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tech Filters */}
        <div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="px-3 text-xs font-bold text-ink-subtle uppercase tracking-wider mb-3"
              >
                Explore Languages
              </motion.div>
            )}
          </AnimatePresence>
          
          <div className="space-y-1">
            {SIDEBAR_TECHS.map(tech => {
              const isActive = activeTech === tech.label
              return (
                <button
                  key={tech.id}
                  onClick={() => navigate('/explore?tag=' + encodeURIComponent(tech.label))}
                  className={`w-full flex items-center ${collapsed ? 'justify-center px-0' : 'justify-start px-3'} py-2 rounded-xl text-sm font-semibold transition-all group ${
                    isActive
                      ? 'bg-surface-2 text-ink border border-surface-3'
                      : 'text-ink-muted hover:bg-surface-1 hover:text-ink border border-transparent'
                  }`}
                  title={collapsed ? tech.label : undefined}
                >
                  {TECH_ICONS[tech.id]}
                  <AnimatePresence>
                    {!collapsed && (
                      <motion.span
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: 'auto' }}
                        exit={{ opacity: 0, width: 0 }}
                        className="whitespace-nowrap ml-3 overflow-hidden text-ellipsis"
                      >
                        {tech.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Bottom nav / User actions */}
      <div className="shrink-0 p-4 border-t border-surface-2 bg-surface-1/50">
        {user ? (
          <button
            onClick={logout}
            className={`w-full flex items-center ${collapsed ? 'justify-center px-0' : 'justify-start px-3'} py-2.5 text-sm font-bold text-red-500 hover:bg-red-50 rounded-xl transition-colors`}
            title={collapsed ? 'Log out' : undefined}
          >
            <LogOut size={18} className="shrink-0" />
            <AnimatePresence>
              {!collapsed && (
                <motion.span initial={{ opacity: 0, width: 0 }} animate={{ opacity: 1, width: 'auto' }} exit={{ opacity: 0, width: 0 }} className="whitespace-nowrap ml-3 overflow-hidden">
                  Log out
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        ) : (
          <button
            onClick={() => {}}
            className={`w-full flex items-center ${collapsed ? 'justify-center px-0' : 'justify-start px-3'} py-2.5 text-sm font-bold text-ink-muted hover:bg-surface-2 hover:text-ink rounded-xl transition-colors`}
          >
            <LogOut size={18} className="shrink-0" />
            <AnimatePresence>
              {!collapsed && (
                <motion.span initial={{ opacity: 0, width: 0 }} animate={{ opacity: 1, width: 'auto' }} exit={{ opacity: 0, width: 0 }} className="whitespace-nowrap ml-3 overflow-hidden">
                  Log in
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        )}
      </div>
    </motion.aside>
  )
}
