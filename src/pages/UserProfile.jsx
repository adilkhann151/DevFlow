import { useParams } from 'react-router-dom'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { UserPlus, Globe, MapPin, CheckCircle2 } from 'lucide-react'
import { USERS, PROJECTS } from '../data/mockData'
import ProjectCard from '../components/cards/ProjectCard'
import { AuraBadge, Button } from '../components/ui'
import EditProfileModal from '../components/ui/EditProfileModal'
import { useAuth } from '../hooks/useAuth'

const TABS = ['Post', 'Most Rated', 'Bookmarks']

export default function UserProfile() {
  const { username } = useParams()
  const [tab, setTab] = useState('Post')
  const [following, setFollowing] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const { user: authUser } = useAuth()

  const defaultUser = username === 'me'
    ? USERS.find(u => u.isMe)
    : USERS.find(u => u.username === username) || USERS[0]
    
  const [user, setUser] = useState(defaultUser)

  const userProjects = PROJECTS.filter(p =>
    p.author.username === user.username || p.author.id === user.id
  )

  const tabProjects = tab === 'Post'
    ? userProjects
    : tab === 'Most Rated'
    ? [...userProjects].sort((a, b) => b.auraGiven - a.auraGiven)
    : PROJECTS.filter(p => p.isBookmarked)

  return (
    <div>
      {/* Banner */}
      <div className="relative h-40 overflow-hidden bg-gray-200">
        <img
          src={user.bannerUrl}
          alt="banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/10" />
      </div>

      {/* Profile header */}
      <div className="relative px-6 pb-4 bg-white border-b border-surface-3">
        {/* Avatar */}
        <div className="flex items-end justify-between -mt-10 mb-3">
          <div className="relative">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-20 h-20 rounded-full border-4 border-white object-cover shadow-card"
            />
            {user.isMe && (
              <span className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-green-400 border-2 border-white" />
            )}
          </div>

          {!user.isMe ? (
            <Button
              variant={following ? 'secondary' : 'primary'}
              onClick={() => setFollowing(f => !f)}
              className="flex items-center gap-1.5"
            >
              <UserPlus size={14} />
              {following ? 'Following' : 'Follow'}
            </Button>
          ) : (
            <Button
              variant="secondary"
              onClick={() => setIsEditModalOpen(true)}
              className="flex items-center gap-1.5 font-semibold"
            >
              Edit Profile
            </Button>
          )}
        </div>

        {/* Name + info */}
        <div>
          <div className="flex items-center gap-1.5 mb-1">
            <h1 className="text-xl font-display font-bold text-ink">{user.name}</h1>
            {user.verified && <CheckCircle2 size={16} className="text-sky-500" />}
          </div>
          <p className="text-sm text-ink-muted mb-0.5">@{user.username}</p>
          {user.bio && (
            <p className="text-sm text-ink mt-1.5 max-w-md leading-relaxed">{user.bio}</p>
          )}
          <div className="flex flex-wrap items-center gap-4 mt-2.5 text-sm text-ink-muted">
            <span className="flex items-center gap-1">
              <MapPin size={13} />
              {user.countryFlag} {user.country}
            </span>
            <span className="flex items-center gap-1 font-semibold text-ink">
              <AuraBadge value={user.aura} />
              Aura
            </span>
            <span>
              <strong className="text-ink">{(user.followers / 1000).toFixed(1)}k</strong>
              {' '}Followers
            </span>
            <span>
              <strong className="text-ink">{user.following}</strong>
              {' '}Following
            </span>
          </div>
        </div>

        {/* Skills */}
        {user.skills?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {user.skills.map(s => (
              <span
                key={s}
                className="text-xs px-2.5 py-1 rounded-full bg-surface-1 border border-surface-3 text-ink-muted font-medium"
              >
                {s}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="border-b border-surface-3 bg-white px-6">
        <div className="flex gap-0">
          {TABS.map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-all ${
                tab === t
                  ? 'border-ink text-ink'
                  : 'border-transparent text-ink-muted hover:text-ink'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Projects grid */}
      <div className="p-6">
        {tabProjects.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {tabProjects.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center py-20 gap-3">
            <span className="text-4xl">📂</span>
            <p className="font-semibold text-ink">No projects here</p>
            <p className="text-sm text-ink-muted">This section is empty</p>
          </div>
        )}
      </div>

      <EditProfileModal 
        isOpen={isEditModalOpen} 
        onClose={() => setIsEditModalOpen(false)} 
        user={user}
        onSave={(updatedUser) => setUser(updatedUser)}
      />
    </div>
  )
}
