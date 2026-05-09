import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, SlidersHorizontal } from 'lucide-react'
import { PROJECTS, TECH_TAGS } from '../data/mockData'
import ProjectCard from '../components/cards/ProjectCard'
import { PageHeader } from '../components/ui'

const SORT_OPTIONS = ['Latest', 'Most Liked', 'Most Aura', 'Most Viewed']

export default function Explore() {
  const [searchParams] = useSearchParams()
  const [q, setQ] = useState(searchParams.get('q') || '')
  const [activeTag, setActiveTag] = useState('all')
  const [sort, setSort] = useState('Latest')

  const filtered = useMemo(() => {
    let list = [...PROJECTS]
    if (q) {
      const lq = q.toLowerCase()
      list = list.filter(p =>
        p.title.toLowerCase().includes(lq) ||
        p.description.toLowerCase().includes(lq) ||
        p.techs.some(t => t.toLowerCase().includes(lq))
      )
    }
    if (activeTag !== 'all') {
      list = list.filter(p => p.techs.includes(activeTag))
    }
    if (sort === 'Most Liked') list.sort((a, b) => b.likes - a.likes)
    else if (sort === 'Most Aura') list.sort((a, b) => b.auraGiven - a.auraGiven)
    else if (sort === 'Most Viewed') list.sort((a, b) => b.views - a.views)
    else list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    return list
  }, [q, activeTag, sort])

  return (
    <div className="p-6">
      <PageHeader title="Explore Projects" subtitle="Discover work from the global DevFlow community" />

      {/* Search + Sort bar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1 max-w-sm">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-subtle" />
          <input
            value={q}
            onChange={e => setQ(e.target.value)}
            placeholder="Search projects, techs..."
            className="w-full pl-8 pr-3 py-2.5 text-sm bg-white border border-surface-3 rounded-xl text-ink placeholder:text-ink-subtle focus:outline-none focus:ring-2 focus:ring-brand-accent/20"
          />
        </div>
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={14} className="text-ink-muted" />
          <div className="flex gap-1 bg-surface-1 border border-surface-3 rounded-xl p-1">
            {SORT_OPTIONS.map(o => (
              <button
                key={o}
                onClick={() => setSort(o)}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                  sort === o
                    ? 'bg-white text-ink shadow-card'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {o}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tech filter chips */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => setActiveTag('all')}
          className={`px-3 py-1 rounded-full text-xs font-medium border transition-all ${
            activeTag === 'all'
              ? 'bg-black text-white border-transparent'
              : 'bg-white text-ink-muted border-surface-3 hover:border-ink-muted'
          }`}
        >
          All
        </button>
        {['React', 'Javascript', 'Next.js', 'Node.js', 'Vue.js', 'Python', 'Java'].map(tag => (
          <button
            key={tag}
            onClick={() => setActiveTag(tag)}
            className={`px-3 py-1 rounded-full text-xs font-medium border transition-all ${
              activeTag === tag
                ? 'bg-black text-white border-transparent'
                : 'bg-white text-ink-muted border-surface-3 hover:border-ink-muted'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Count */}
      <p className="text-xs text-ink-subtle mb-4">
        {filtered.length} project{filtered.length !== 1 ? 's' : ''} found
      </p>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 gap-3">
          <span className="text-4xl">🔍</span>
          <p className="font-semibold text-ink">No projects found</p>
          <p className="text-sm text-ink-muted">Try different keywords or filters</p>
        </div>
      )}
    </div>
  )
}
