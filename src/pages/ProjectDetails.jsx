import { useParams, Link } from 'react-router-dom'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, Bookmark, ExternalLink, MessageSquare, Share2, Flame, ArrowLeft } from 'lucide-react'
import { PROJECTS } from '../data/mockData'
import { useAuth } from '../hooks/useAuth'
import ProjectCard from '../components/cards/ProjectCard'

export default function ProjectDetails() {
  const { id } = useParams()
  const { user, requireAuth } = useAuth()
  
  const project = PROJECTS.find(p => p.id === id) || PROJECTS[0]
  const similarProjects = PROJECTS.filter(p => p.id !== id && p.techs.some(t => project.techs.includes(t))).slice(0, 3)

  const [liked, setLiked] = useState(project.isLiked)
  const [bookmarked, setBookmarked] = useState(project.isBookmarked)
  const [likes, setLikes] = useState(project.likes)
  const [comment, setComment] = useState('')
  const [commentsList, setCommentsList] = useState([
    { id: 1, user: 'Alex', text: 'This looks incredibly well designed. What did you use for the animations?', time: '2h ago', avatar: 'https://i.pravatar.cc/150?u=alex' },
    { id: 2, user: 'Sarah', text: 'Amazing clean code structure. Bookmarked for reference!', time: '5h ago', avatar: 'https://i.pravatar.cc/150?u=sarah' }
  ])

  const handleLike = () => {
    requireAuth(() => {
      setLiked(!liked)
      setLikes(prev => liked ? prev - 1 : prev + 1)
    })
  }

  const handleBookmark = () => {
    requireAuth(() => {
      setBookmarked(!bookmarked)
    })
  }

  const handlePostComment = (e) => {
    e.preventDefault()
    requireAuth(() => {
      if (!comment.trim()) return
      setCommentsList([{
        id: Date.now(),
        user: user.name,
        text: comment,
        time: 'Just now',
        avatar: user.avatar
      }, ...commentsList])
      setComment('')
    })
  }

  if (!project) return <div className="p-10 text-center">Project not found</div>

  return (
    <div className="bg-surface-1 min-h-screen pb-20">
      {/* Top Banner Area */}
      <div className="relative w-full h-[350px] bg-black">
        <img 
          src={project.thumbnail} 
          alt={project.title} 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface-1 to-transparent" />
        
        <Link to="/explore" className="absolute top-6 left-6 p-2 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-white/20 transition-colors">
          <ArrowLeft size={20} />
        </Link>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 -mt-32 relative z-10 flex flex-col lg:flex-row gap-8">
        
        {/* Left Column: Project Info */}
        <div className="flex-1 min-w-0">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl p-8 border border-surface-2 shadow-sm mb-8"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
              <div>
                <h1 className="font-display text-3xl font-bold text-ink tracking-tight mb-2">{project.title}</h1>
                <p className="text-ink-muted leading-relaxed max-w-2xl">{project.description}</p>
              </div>
              
              <div className="flex items-center gap-2">
                <button onClick={handleLike} className={`p-3 rounded-xl border flex items-center gap-2 transition-colors ${liked ? 'border-red-200 bg-red-50 text-red-500' : 'border-surface-2 bg-surface-1 text-ink-muted hover:text-ink'}`}>
                  <Heart size={18} fill={liked ? 'currentColor' : 'none'} />
                  <span className="text-sm font-bold">{likes}</span>
                </button>
                <button onClick={handleBookmark} className={`p-3 rounded-xl border transition-colors ${bookmarked ? 'border-ink bg-ink text-white' : 'border-surface-2 bg-surface-1 text-ink-muted hover:text-ink'}`}>
                  <Bookmark size={18} fill={bookmarked ? 'currentColor' : 'none'} />
                </button>
                <button className="p-3 rounded-xl border border-surface-2 bg-surface-1 text-ink-muted hover:text-ink transition-colors">
                  <Share2 size={18} />
                </button>
              </div>
            </div>

            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-black text-white font-bold rounded-xl hover:bg-gray-900 transition-colors mb-8">
                View Live Site <ExternalLink size={16} />
              </a>
            )}

            <div className="space-y-6 pt-6 border-t border-surface-2">
              <h3 className="font-bold text-ink">Tech Stack</h3>
              <div className="flex flex-wrap gap-2">
                {project.techs.map(tech => (
                  <span key={tech} className="px-3 py-1.5 bg-surface-1 border border-surface-2 rounded-lg text-sm font-semibold text-ink-muted">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Comments Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-3xl p-8 border border-surface-2 shadow-sm"
          >
            <div className="flex items-center gap-2 mb-6">
              <MessageSquare size={20} className="text-ink" />
              <h3 className="font-display font-bold text-xl text-ink">Discussion ({commentsList.length})</h3>
            </div>

            <form onSubmit={handlePostComment} className="flex gap-4 mb-8">
              <img src={user?.avatar || 'https://i.pravatar.cc/150?u=guest'} className="w-10 h-10 rounded-full border border-surface-2" alt="" />
              <div className="flex-1">
                <textarea 
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Leave your thoughts or feedback..."
                  className="w-full px-4 py-3 bg-surface-1 border border-surface-2 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-black/5 resize-none h-24"
                />
                <div className="flex justify-end mt-2">
                  <button type="submit" disabled={!comment.trim()} className="px-5 py-2 bg-black text-white text-sm font-bold rounded-xl hover:bg-gray-900 disabled:opacity-50 disabled:cursor-not-allowed">
                    Post Comment
                  </button>
                </div>
              </div>
            </form>

            <div className="space-y-6">
              {commentsList.map(c => (
                <div key={c.id} className="flex gap-4">
                  <img src={c.avatar} className="w-10 h-10 rounded-full border border-surface-2 shrink-0" alt="" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-ink text-sm">{c.user}</span>
                      <span className="text-xs text-ink-subtle">{c.time}</span>
                    </div>
                    <p className="text-sm text-ink-muted leading-relaxed">{c.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right Column: Sidebar Meta */}
        <div className="w-full lg:w-80 flex flex-col gap-6 shrink-0">
          
          {/* Author Card */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-3xl p-6 border border-surface-2 shadow-sm text-center"
          >
            <Link to={`/profile/${project.author.username}`}>
              <img src={project.author.avatar} className="w-20 h-20 mx-auto rounded-full border-4 border-surface-1 shadow-sm mb-3" alt="" />
              <h3 className="font-bold text-ink text-lg">{project.author.name}</h3>
              <p className="text-sm text-ink-muted mb-4">@{project.author.username}</p>
            </Link>
            
            <button className="w-full py-2.5 bg-surface-1 border border-surface-2 rounded-xl text-sm font-bold text-ink hover:bg-surface-2 transition-colors">
              Follow Creator
            </button>
          </motion.div>

          {/* Stats Card */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-3xl p-6 border border-surface-2 shadow-sm"
          >
            <h3 className="font-bold text-ink text-sm mb-4 uppercase tracking-wider text-ink-subtle">Project Stats</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-ink-muted flex items-center gap-2"><Flame size={16} className="text-orange-500" /> Aura Earned</span>
                <span className="font-bold text-ink">{project.auraGiven}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-ink-muted flex items-center gap-2">👀 Views</span>
                <span className="font-bold text-ink">{project.views || '1.2k'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-ink-muted flex items-center gap-2">📅 Published</span>
                <span className="font-bold text-ink">{new Date(project.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          </motion.div>

          {/* Similar Projects */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-transparent"
          >
            <h3 className="font-display font-bold text-lg text-ink mb-4">Similar Projects</h3>
            <div className="flex flex-col gap-4">
              {similarProjects.map((p, i) => (
                <ProjectCard key={p.id} project={p} index={i} />
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  )
}
