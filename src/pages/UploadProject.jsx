import { useState } from 'react'
import { motion } from 'framer-motion'
import { UploadCloud, X, Plus, Link as LinkIcon, Github, Image } from 'lucide-react'
import { TECH_TAGS } from '../data/mockData'
import { Button, Input, Textarea, PageHeader } from '../components/ui'

export default function UploadProject() {
  const [title, setTitle] = useState('')
  const [desc, setDesc] = useState('')
  const [tags, setTags] = useState([])
  const [liveUrl, setLiveUrl] = useState('')
  const [githubUrl, setGithubUrl] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [preview, setPreview] = useState(null)

  const toggleTag = id => {
    setTags(t => t.includes(id) ? t.filter(x => x !== id) : [...t, id])
  }

  const handleImageDrop = e => {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) setPreview(URL.createObjectURL(file))
  }

  const handleImageInput = e => {
    const file = e.target.files[0]
    if (file) setPreview(URL.createObjectURL(file))
  }

  const handleSubmit = e => {
    e.preventDefault()
    if (!title.trim()) return
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-full flex items-center justify-center p-6">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center"
        >
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="text-2xl font-display font-bold text-ink mb-2">Project Submitted!</h2>
          <p className="text-ink-muted mb-6">Your project is now live. The community will review and give Aura.</p>
          <Button onClick={() => setSubmitted(false)}>Upload Another</Button>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="p-6 max-w-2xl">
      <PageHeader title="Upload Project" subtitle="Share your work with the DevFlow community" />

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Thumbnail upload */}
        <div>
          <label className="text-sm font-medium text-ink mb-1.5 block">Thumbnail</label>
          <div
            onDragOver={e => { e.preventDefault(); setDragging(true) }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleImageDrop}
            className={`relative rounded-2xl border-2 border-dashed transition-all overflow-hidden ${
              dragging
                ? 'border-brand-accent bg-sky-50'
                : 'border-surface-3 bg-surface-1 hover:border-ink-muted'
            }`}
          >
            {preview ? (
              <div className="relative">
                <img src={preview} alt="preview" className="w-full h-52 object-cover" />
                <button
                  type="button"
                  onClick={() => setPreview(null)}
                  className="absolute top-3 right-3 w-7 h-7 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition"
                >
                  <X size={13} />
                </button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center h-44 cursor-pointer gap-2">
                <div className="w-12 h-12 rounded-2xl bg-white border border-surface-3 flex items-center justify-center shadow-card">
                  <Image size={20} className="text-ink-muted" />
                </div>
                <p className="text-sm text-ink-muted">
                  Drag & drop or <span className="text-brand-accent font-medium">browse</span>
                </p>
                <p className="text-xs text-ink-subtle">PNG, JPG, GIF up to 10MB</p>
                <input type="file" accept="image/*" className="hidden" onChange={handleImageInput} />
              </label>
            )}
          </div>
        </div>

        {/* Title */}
        <Input
          label="Project Title *"
          placeholder="e.g. Smart Finance Dashboard"
          value={title}
          onChange={e => setTitle(e.target.value)}
          required
        />

        {/* Description */}
        <Textarea
          label="Description"
          placeholder="Describe your project — what it does, what problems it solves, what tech you used..."
          value={desc}
          onChange={e => setDesc(e.target.value)}
          rows={4}
        />

        {/* Tech tags */}
        <div>
          <label className="text-sm font-medium text-ink mb-2 block">Technologies Used</label>
          <div className="flex flex-wrap gap-2">
            {TECH_TAGS.map(tag => (
              <button
                type="button"
                key={tag.id}
                onClick={() => toggleTag(tag.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-all ${
                  tags.includes(tag.id)
                    ? 'bg-black text-white border-transparent'
                    : 'bg-white text-ink-muted border-surface-3 hover:border-ink-muted'
                }`}
              >
                {tags.includes(tag.id) ? <X size={10} /> : <Plus size={10} />}
                {tag.label}
              </button>
            ))}
          </div>
        </div>

        {/* URLs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="relative">
            <LinkIcon size={13} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-subtle mt-3.5" />
            <Input
              label="Live URL"
              placeholder="https://yourproject.com"
              value={liveUrl}
              onChange={e => setLiveUrl(e.target.value)}
            />
          </div>
          <div className="relative">
            <Github size={13} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-subtle mt-3.5" />
            <Input
              label="GitHub URL"
              placeholder="https://github.com/you/repo"
              value={githubUrl}
              onChange={e => setGithubUrl(e.target.value)}
            />
          </div>
        </div>

        {/* Aura notice */}
        <div className="bg-aura-glow border border-yellow-200 rounded-xl p-3 flex items-start gap-2.5">
          <span className="text-lg">🔥</span>
          <div>
            <p className="text-sm font-medium text-yellow-800">Earn Aura for this project</p>
            <p className="text-xs text-yellow-700 mt-0.5">
              Community members will review and rate your project. Higher quality = more Aura!
            </p>
          </div>
        </div>

        {/* Submit */}
        <div className="flex items-center gap-3 pt-1">
          <Button type="submit" variant="primary" className="px-8">
            <UploadCloud size={15} />
            Submit Project
          </Button>
          <Button type="button" variant="secondary">Save Draft</Button>
        </div>
      </form>
    </div>
  )
}
