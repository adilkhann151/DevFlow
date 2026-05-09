import { useState } from 'react'
import { motion } from 'framer-motion'
import { User, Lock, Bell, Palette, Trash2, Save } from 'lucide-react'
import { ME } from '../data/mockData'
import { Button, Input, Textarea } from '../components/ui'

const SECTIONS = [
  { id: 'profile', label: 'Profile', icon: <User size={15} /> },
  { id: 'account', label: 'Account & Security', icon: <Lock size={15} /> },
  { id: 'notifications', label: 'Notifications', icon: <Bell size={15} /> },
  { id: 'appearance', label: 'Appearance', icon: <Palette size={15} /> },
]

export default function Settings() {
  const [active, setActive] = useState('profile')
  const [saved, setSaved] = useState(false)

  const save = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="p-6">
      <h1 className="text-xl font-display font-bold text-ink mb-6">Settings</h1>

      <div className="flex gap-6">
        {/* Sidebar nav */}
        <aside className="w-44 shrink-0 space-y-1">
          {SECTIONS.map(s => (
            <button
              key={s.id}
              onClick={() => setActive(s.id)}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-left transition-all ${
                active === s.id
                  ? 'bg-black text-white'
                  : 'text-ink-muted hover:bg-surface-1 hover:text-ink'
              }`}
            >
              {s.icon} {s.label}
            </button>
          ))}
        </aside>

        {/* Content */}
        <div className="flex-1 max-w-lg">
          <motion.div
            key={active}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-2xl border border-surface-3 p-6 space-y-5"
          >
            {active === 'profile' && (
              <>
                <h2 className="font-semibold text-ink">Public Profile</h2>
                <div className="flex items-center gap-4">
                  <img src={ME.avatar} alt={ME.name} className="w-16 h-16 rounded-full object-cover border-2 border-surface-3" />
                  <Button variant="secondary" className="text-xs">Change Photo</Button>
                </div>
                <Input label="Full Name" defaultValue={ME.name} />
                <Input label="Username" defaultValue={ME.username} />
                <Textarea label="Bio" defaultValue={ME.bio} rows={3} />
                <Input label="Country" defaultValue={ME.country} />
                <Button onClick={save} className="gap-2">
                  <Save size={14} /> {saved ? 'Saved! ✓' : 'Save Changes'}
                </Button>
              </>
            )}

            {active === 'account' && (
              <>
                <h2 className="font-semibold text-ink">Account & Security</h2>
                <Input label="Email Address" defaultValue="shashank@devflow.io" type="email" />
                <Input label="Current Password" type="password" placeholder="••••••••" />
                <Input label="New Password" type="password" placeholder="••••••••" />
                <Input label="Confirm Password" type="password" placeholder="••••••••" />
                <Button onClick={save}>Update Password</Button>
                <hr className="border-surface-2" />
                <div>
                  <h3 className="text-sm font-semibold text-red-600 mb-1">Danger Zone</h3>
                  <p className="text-xs text-ink-muted mb-3">This action is irreversible.</p>
                  <Button variant="danger" className="gap-2 text-xs">
                    <Trash2 size={13} /> Delete Account
                  </Button>
                </div>
              </>
            )}

            {active === 'notifications' && (
              <>
                <h2 className="font-semibold text-ink">Notification Preferences</h2>
                {[
                  { label: 'Someone likes your project', key: 'likes' },
                  { label: 'Someone follows you', key: 'follows' },
                  { label: 'Comments on your project', key: 'comments' },
                  { label: 'Aura milestones', key: 'aura' },
                  { label: 'Weekly leaderboard digest', key: 'digest' },
                ].map(item => (
                  <div key={item.key} className="flex items-center justify-between py-1">
                    <p className="text-sm text-ink">{item.label}</p>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-9 h-5 rounded-full bg-surface-3 peer-checked:bg-black transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:w-4 after:h-4 after:rounded-full after:bg-white after:transition-transform peer-checked:after:translate-x-4" />
                    </label>
                  </div>
                ))}
              </>
            )}

            {active === 'appearance' && (
              <>
                <h2 className="font-semibold text-ink">Appearance</h2>
                <div>
                  <p className="text-sm font-medium text-ink mb-2">Theme</p>
                  <div className="grid grid-cols-2 gap-3">
                    <button className="flex items-center gap-2 p-3 rounded-xl border border-ink bg-surface-1 text-ink text-sm font-medium">
                      <span>☀️</span> Light
                    </button>
                    <button className="flex items-center gap-2 p-3 rounded-xl border border-surface-3 text-ink-muted hover:border-ink-muted text-sm font-medium">
                      <span>🌙</span> Dark
                    </button>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-ink mb-2">Language</p>
                  <select className="w-full px-3.5 py-2.5 text-sm bg-white border border-surface-3 rounded-xl text-ink focus:outline-none">
                    <option>English (US)</option>
                    <option>Hindi</option>
                    <option>French</option>
                  </select>
                </div>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
