import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, Bookmark, ExternalLink, Github } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'

const TAG_COLORS = {
  Fintech: 'bg-emerald-50 text-emerald-700',
  'Landing-Page': 'bg-sky-50 text-sky-700',
  Minimalist: 'bg-gray-100 text-gray-600',
  SaaS: 'bg-purple-50 text-purple-700',
}

const TECH_COLORS = {
  React: 'bg-sky-50 text-sky-600 border-sky-200',
  Javascript: 'bg-yellow-50 text-yellow-700 border-yellow-200',
  'Node.js': 'bg-green-50 text-green-700 border-green-200',
  'Next.js': 'bg-gray-50 text-gray-700 border-gray-200',
}

export default function ProjectCard({ project, index = 0 }) {
  const [liked, setLiked] = useState(project.isLiked)
  const [bookmarked, setBookmarked] = useState(project.isBookmarked)
  const [likeCount, setLikeCount] = useState(project.likes)
  const { requireAuth } = useAuth()

  const handleLike = e => {
    e.preventDefault()
    requireAuth(() => {
      setLiked(l => !l)
      setLikeCount(c => liked ? c - 1 : c + 1)
    })
  }
  const handleBookmark = e => {
    e.preventDefault()
    requireAuth(() => {
      setBookmarked(b => !b)
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.35, ease: 'easeOut' }}
      className="group bg-white rounded-2xl border border-surface-3 overflow-hidden hover:shadow-card-hover transition-shadow duration-200"
    >
      {/* Thumbnail */}
      <div className="relative overflow-hidden">
        <Link to={`/project/${project.id}`}>
          <img
            src={project.thumbnail}
            alt={project.title}
            className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        </Link>

        {/* Author avatar */}
        <Link to={`/profile/${project.author.username}`} className="absolute top-3 right-3">
          <img
            src={project.author.avatar}
            alt={project.author.name}
            className="w-8 h-8 rounded-full border-2 border-white shadow-sm object-cover"
          />
        </Link>

        {/* New badge */}
        {project.isNew && (
          <span className="absolute top-3 left-3 text-[11px] font-semibold bg-black text-white px-2 py-0.5 rounded-full">
            NEW
          </span>
        )}

        {/* Upload / bookmark quick action */}
        <div className="absolute top-3 left-3 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          {!project.isNew && (
            <button
              onClick={handleBookmark}
              className={`w-7 h-7 rounded-full flex items-center justify-center backdrop-blur-sm transition-all ${
                bookmarked ? 'bg-black text-white' : 'bg-white/90 text-ink-muted'
              }`}
            >
              <Bookmark size={13} fill={bookmarked ? 'currentColor' : 'none'} />
            </button>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="p-3.5">
        <Link to={`/project/${project.id}`}>
          <h3 className="text-sm font-semibold text-ink leading-snug mb-2 hover:text-brand-accent transition-colors line-clamp-1">
            {project.title}
          </h3>
        </Link>

        {/* Category tags */}
        <div className="flex flex-wrap gap-1 mb-2.5">
          {project.tags.map(tag => (
            <span
              key={tag}
              className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${TAG_COLORS[tag] || 'bg-gray-100 text-gray-600'}`}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Bottom row */}
        <div className="flex items-center justify-between">
          {/* Tech pills */}
          <div className="flex flex-wrap gap-1">
            {project.techs.slice(0, 3).map(tech => (
              <span
                key={tech}
                className={`text-[10px] px-1.5 py-0.5 rounded border font-medium font-mono ${
                  TECH_COLORS[tech] || 'bg-gray-50 text-gray-600 border-gray-200'
                }`}
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleLike}
              className="flex items-center gap-1 text-[12px] text-ink-muted hover:text-red-500 transition-colors"
            >
              <Heart size={13} fill={liked ? '#EF4444' : 'none'} className={liked ? 'text-red-500' : ''} />
              <span>{likeCount}</span>
            </button>
            <button
              onClick={handleBookmark}
              className={`p-1.5 rounded-lg transition-colors ${
                bookmarked ? 'text-aura-orange' : 'text-ink-muted hover:text-ink'
              }`}
            >
              <Bookmark size={13} fill={bookmarked ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>

        {/* View project button - always shown */}
        <div className="mt-2.5 pt-2.5 border-t border-surface-2 flex gap-2">
          <Link
            to={`/project/${project.id}`}
            className="flex-1 flex items-center justify-center gap-1.5 text-[12px] font-semibold bg-surface-1 text-ink rounded-lg py-1.5 hover:bg-surface-2 border border-surface-2 transition-colors"
          >
            VIEW PROJECT
          </Link>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-1.5 px-3 text-[12px] font-semibold bg-black text-white rounded-lg py-1.5 hover:bg-gray-800 transition-colors"
              title="Live Demo"
            >
              <ExternalLink size={14} />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  )
}
