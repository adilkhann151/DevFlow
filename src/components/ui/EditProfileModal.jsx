import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Save, Image as ImageIcon } from 'lucide-react'

export default function EditProfileModal({ isOpen, onClose, user, onSave }) {
  const [name, setName] = useState(user?.name || '')
  const [bio, setBio] = useState(user?.bio || '')
  const [skills, setSkills] = useState(user?.skills?.join(', ') || '')
  const [location, setLocation] = useState(user?.country || '')

  if (!isOpen) return null

  const handleSave = (e) => {
    e.preventDefault()
    onSave({
      ...user,
      name,
      bio,
      skills: skills.split(',').map(s => s.trim()).filter(Boolean),
      country: location
    })
    onClose()
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden border border-surface-2 flex flex-col max-h-[90vh]"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-5 border-b border-surface-2 bg-surface-1/50 shrink-0">
            <h2 className="font-display text-xl font-bold text-ink">Edit Profile</h2>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-surface-2 text-ink-muted transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 overflow-y-auto scrollbar-thin">
            <form id="edit-profile-form" onSubmit={handleSave} className="space-y-5">
              
              {/* Avatar & Banner (Mock Visuals) */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-ink">Profile Images</label>
                <div className="flex gap-4">
                  <div className="relative w-20 h-20 rounded-full bg-surface-1 border border-surface-2 flex items-center justify-center group cursor-pointer overflow-hidden">
                    <img src={user.avatar} className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-30 transition-opacity" alt="" />
                    <ImageIcon size={20} className="text-ink z-10" />
                  </div>
                  <div className="relative flex-1 h-20 rounded-xl bg-surface-1 border border-surface-2 flex items-center justify-center group cursor-pointer overflow-hidden">
                    <img src={user.bannerUrl} className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-30 transition-opacity" alt="" />
                    <ImageIcon size={20} className="text-ink z-10" />
                  </div>
                </div>
                <p className="text-[10px] text-ink-subtle mt-1">Image uploads are disabled in demo mode.</p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink mb-1.5">Display Name</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-surface-1 border border-surface-2 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-black/5"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink mb-1.5">Bio</label>
                <textarea 
                  rows={3}
                  value={bio}
                  onChange={e => setBio(e.target.value)}
                  className="w-full px-4 py-2.5 bg-surface-1 border border-surface-2 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-black/5 resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink mb-1.5">Skills (comma separated)</label>
                <input 
                  type="text" 
                  value={skills}
                  onChange={e => setSkills(e.target.value)}
                  placeholder="React, Next.js, UI/UX"
                  className="w-full px-4 py-2.5 bg-surface-1 border border-surface-2 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-black/5"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink mb-1.5">Location</label>
                <input 
                  type="text" 
                  value={location}
                  onChange={e => setLocation(e.target.value)}
                  className="w-full px-4 py-2.5 bg-surface-1 border border-surface-2 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-black/5"
                />
              </div>
            </form>
          </div>

          {/* Footer */}
          <div className="p-5 border-t border-surface-2 bg-surface-1/50 flex justify-end gap-3 shrink-0">
            <button
              onClick={onClose}
              className="px-5 py-2.5 text-sm font-semibold text-ink-muted hover:text-ink transition-colors"
            >
              Cancel
            </button>
            <button
              form="edit-profile-form"
              type="submit"
              className="flex items-center gap-2 px-6 py-2.5 bg-black text-white rounded-xl text-sm font-bold hover:bg-gray-800 transition-colors shadow-md"
            >
              <Save size={16} />
              Save Changes
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
