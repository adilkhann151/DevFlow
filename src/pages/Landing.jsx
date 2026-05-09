import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Flame, ArrowRight, Trophy, Users, Star, Zap, Github, Terminal, ArrowUpRight, Shield, Globe } from 'lucide-react'
import { PROJECTS, USERS } from '../data/mockData'
import { useAuth } from '../hooks/useAuth'
import { useRef } from 'react'
import Magnetic from '../components/ui/Magnetic'

const STATS = [
  { label: 'Total Developers', value: '45.2k' },
  { label: 'Projects Uploaded', value: '12.8k' },
  { label: 'Aura Earned', value: '2.4M' },
  { label: 'Active Communities', value: '340+' },
]

const WHY_FEATURES = [
  { icon: <Shield size={24} className="text-ink" />, title: 'Verified Quality', desc: 'Every project goes through a peer-review process ensuring high standards.' },
  { icon: <Globe size={24} className="text-ink" />, title: 'Global Reach', desc: 'Connect with top-tier talent and recruiters from across the globe.' },
  { icon: <Zap size={24} className="text-ink" />, title: 'Instant Deployment', desc: 'Seamlessly link your live environments and code repositories.' },
  { icon: <Trophy size={24} className="text-ink" />, title: 'Merit-Based', desc: 'The Aura economy ensures the best work naturally rises to the top.' },
]

export default function Landing() {
  const { user, setShowAuthModal } = useAuth()
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  })
  
  const yText = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0])

  return (
    <div className="relative min-h-screen bg-white selection:bg-black selection:text-white overflow-hidden">
      
      {/* Global Noise Overlay */}
      <div className="pointer-events-none fixed inset-0 z-50 h-full w-full opacity-[0.035] mix-blend-difference" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>

      {/* Premium Navbar */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-white/60 backdrop-blur-2xl border-b border-surface-2/50 transition-all">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-black flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.1)]">
              <span className="text-white font-display font-bold text-sm">D</span>
            </div>
            <span className="font-display font-bold text-lg text-ink tracking-tight">DevFlow</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <Link to="/explore" className="text-sm font-medium text-ink-muted hover:text-ink transition-colors">Explore</Link>
            <Link to="/leaderboard" className="text-sm font-medium text-ink-muted hover:text-ink transition-colors">Leaderboard</Link>
          </div>
          <div className="flex items-center gap-4">
            {user ? (
              <Link to="/dashboard" className="flex items-center gap-1.5 px-5 py-2 bg-black text-white text-sm font-bold rounded-xl hover:bg-gray-900 transition-all hover:shadow-[0_4px_14px_rgba(0,0,0,0.2)]">
                Dashboard <ArrowRight size={14} />
              </Link>
            ) : (
              <>
                <button onClick={() => setShowAuthModal(true)} className="text-sm font-bold text-ink hover:text-ink-muted transition-colors">Log in</button>
                <button onClick={() => setShowAuthModal(true)} className="flex items-center gap-1.5 px-5 py-2 bg-black text-white text-sm font-bold rounded-xl hover:bg-gray-900 transition-all hover:shadow-[0_4px_14px_rgba(0,0,0,0.2)]">
                  Sign up
                </button>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section ref={heroRef} className="relative pt-24 pb-20 md:pt-32 md:pb-24 px-6 min-h-[85vh] flex items-center border-b border-surface-2 bg-gradient-to-b from-white to-[#fcfcfd]">
        
        {/* Abstract Hero Backgrounds */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_20%,#000_80%,transparent_100%)] opacity-50"></div>
        
        {/* Soft Radial Aura Blobs */}
        <div className="absolute top-[-5%] left-[-10%] w-[45%] h-[45%] bg-[#F5B041] rounded-full mix-blend-multiply filter blur-[140px] opacity-[0.15]"></div>
        <div className="absolute top-[15%] right-[-5%] w-[40%] h-[50%] bg-[#FFD27D] rounded-full mix-blend-multiply filter blur-[140px] opacity-[0.12]"></div>
        <div className="absolute bottom-[-10%] left-[20%] w-[50%] h-[40%] bg-[#F5B041] rounded-full mix-blend-overlay filter blur-[120px] opacity-[0.10]"></div>
        
        {/* Floating Aura Particles */}
        <motion.div animate={{ y: [-20, 20, -20], x: [-10, 10, -10], opacity: [0.3, 0.6, 0.3] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} className="absolute top-[20%] left-[15%] w-3 h-3 rounded-full bg-[#F5B041] blur-[2px] opacity-40"></motion.div>
        <motion.div animate={{ y: [20, -20, 20], x: [10, -10, 10], opacity: [0.2, 0.5, 0.2] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }} className="absolute top-[60%] left-[8%] w-4 h-4 rounded-full bg-[#FFD27D] blur-[4px] opacity-30"></motion.div>
        <motion.div animate={{ y: [-15, 15, -15], x: [15, -15, 15], opacity: [0.2, 0.4, 0.2] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 2 }} className="absolute top-[30%] right-[12%] w-2 h-2 rounded-full bg-[#F5B041] blur-[1px] opacity-50"></motion.div>
        <motion.div animate={{ y: [15, -15, 15], opacity: [0.1, 0.3, 0.1] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 3 }} className="absolute bottom-[20%] right-[25%] w-5 h-5 rounded-full bg-[#FFD27D] blur-[6px] opacity-20"></motion.div>
        
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          
          {/* Left Text Content */}
          <motion.div style={{ y: yText, opacity }} className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-white/50 backdrop-blur-md border border-surface-2 shadow-sm text-ink text-xs font-bold px-4 py-1.5 rounded-full mb-8"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-black opacity-30"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-black"></span>
              </span>
              <span>The premier developer network</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-5xl md:text-7xl lg:text-[5rem] font-extrabold text-ink leading-[1.1] tracking-tight mb-6 pb-2"
            >
              Showcase your craft.
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-gray-500 to-gray-300 mt-2 pb-2">
                Build your legacy.
              </span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-ink-muted mb-10 leading-relaxed font-medium max-w-xl"
            >
              Join the elite top 1% of developers. Share projects, earn Aura from peers, and rise to the top of the global leaderboard.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-4"
            >
              <Magnetic>
                <button
                  onClick={() => user ? window.location.href='/dashboard' : setShowAuthModal(true)}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-black text-white font-bold rounded-2xl hover:bg-gray-900 transition-all hover:shadow-[0_8px_20px_rgba(0,0,0,0.15)] hover:-translate-y-0.5"
                >
                  {user ? 'Go to Dashboard' : 'Join DevFlow'} <ArrowRight size={18} />
                </button>
              </Magnetic>
              <Magnetic>
                <Link
                  to="/explore"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-white/40 backdrop-blur-md border border-surface-2 text-ink font-bold rounded-2xl hover:bg-white hover:border-surface-3 transition-all shadow-sm"
                >
                  Explore Projects
                </Link>
              </Magnetic>
            </motion.div>
          </motion.div>

          {/* Right Hero UI Mockups */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative h-[600px] hidden lg:block perspective-1000"
          >
            {/* Main Showcase Card */}
            <motion.div 
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-0 top-10 w-[450px] bg-white/80 backdrop-blur-2xl border border-surface-2 p-[1px] rounded-[2rem] shadow-[0_20px_60px_rgba(245,176,65,0.06)] rotate-y-[-5deg] rotate-x-[5deg] transform-style-3d z-20"
            >
              <div className="bg-white rounded-[calc(2rem-1px)] p-6 h-full w-full">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-6 relative">
                  <img src={PROJECTS[0].thumbnail} className="w-full h-full object-cover" alt="" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                    <span className="text-white font-bold text-lg">{PROJECTS[0].title}</span>
                    <div className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-bold border border-white/30 flex items-center gap-1">
                      <Flame size={12} className="text-orange-400" /> {PROJECTS[0].auraGiven}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 mb-4">
                  <img src={PROJECTS[0].author.avatar} className="w-8 h-8 rounded-full border border-surface-2" alt="" />
                  <div>
                    <p className="text-sm font-bold text-ink">{PROJECTS[0].author.name}</p>
                    <p className="text-xs text-ink-subtle">@{PROJECTS[0].author.username}</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Background floating element 1 */}
            <motion.div 
              animate={{ y: [10, -15, 10] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute left-0 top-[40%] w-[280px] bg-white/60 backdrop-blur-2xl border border-white p-5 rounded-3xl shadow-[0_15px_40px_rgba(245,176,65,0.05)] z-30"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-ink-muted uppercase tracking-wider">Top Creator</span>
                <Trophy size={16} className="text-amber-500" />
              </div>
              <div className="flex items-center gap-4">
                <div className="relative">
                  <img src={USERS[1].avatar} className="w-12 h-12 rounded-full border-2 border-white shadow-sm" alt="" />
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-black rounded-full border-2 border-white flex items-center justify-center">
                    <span className="text-white text-[8px] font-bold">#1</span>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-bold text-ink">{USERS[1].name}</p>
                  <p className="text-xs font-medium text-ink-muted flex items-center gap-1"><Flame size={12} className="text-orange-500"/> {USERS[1].aura} Aura</p>
                </div>
              </div>
            </motion.div>

            {/* Background floating element 2 */}
            <motion.div 
              animate={{ y: [-5, 15, -5] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute right-10 -bottom-10 w-[240px] bg-black text-white p-5 rounded-3xl shadow-[0_20px_40px_rgba(0,0,0,0.2)] z-10"
            >
              <div className="flex items-center gap-2 mb-3">
                <Terminal size={16} className="text-gray-400" />
                <span className="text-xs font-bold text-gray-300">Build Success</span>
              </div>
              <div className="space-y-2 mb-4">
                <div className="h-1.5 w-full bg-gray-800 rounded-full"><div className="h-full w-[100%] bg-white rounded-full"></div></div>
                <div className="h-1.5 w-full bg-gray-800 rounded-full"><div className="h-full w-[80%] bg-gray-400 rounded-full"></div></div>
              </div>
              <p className="text-xs font-medium text-gray-400">Deployed to production in 1.2s</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* --- FLOATING STATS SECTION --- */}
      <section className="relative -mt-16 z-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white/80 backdrop-blur-xl border border-surface-2 shadow-[0_8px_30px_rgba(0,0,0,0.04)] rounded-[2rem] p-8 md:p-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-surface-2/50">
              {STATS.map((stat, i) => (
                <div key={i} className={`flex flex-col items-center justify-center ${i % 2 === 0 ? 'border-none md:border-solid' : 'border-none'}`}>
                  <span className="font-display text-3xl md:text-4xl font-extrabold text-ink mb-2">{stat.value}</span>
                  <span className="text-xs md:text-sm font-semibold text-ink-muted uppercase tracking-wider">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- TRENDING PROJECTS (Horizontal Scroll) --- */}
      <section className="py-32 bg-[#fcfcfd]">
        <div className="max-w-7xl mx-auto px-6 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="font-display text-4xl font-extrabold text-ink tracking-tight mb-4">Trending Masterpieces</h2>
            <p className="text-ink-muted text-lg max-w-xl font-medium">Explore the highest-rated projects currently dominating the Aura Leaderboard.</p>
          </div>
          <Link to="/explore" className="inline-flex items-center gap-1.5 text-sm font-bold text-ink hover:text-ink-muted transition-colors border-b-2 border-ink pb-1">
            View all <ArrowRight size={16} />
          </Link>
        </div>

        {/* Scrollable Container */}
        <div className="w-full overflow-x-auto pb-12 pt-4 px-6 snap-x snap-mandatory scrollbar-hide">
          <div className="flex gap-8 w-max mx-auto md:mx-0 md:pl-6 max-w-7xl">
            {PROJECTS.map((p, i) => (
              <motion.div 
                key={p.id}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="snap-center shrink-0 w-[300px] md:w-[400px] group bg-white rounded-[2rem] border border-surface-2 overflow-hidden hover:shadow-[0_20px_50px_rgba(245,176,65,0.06)] hover:border-[#FFD27D]/30 transition-all duration-500"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-surface-1">
                  <img src={p.thumbnail} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <Link to={`/project/${p.id}`} className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center text-ink opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0 hover:bg-black hover:text-white hover:scale-110">
                    <ArrowUpRight size={20} />
                  </Link>
                </div>
                <div className="p-6">
                  <h3 className="font-display font-bold text-xl text-ink mb-2 line-clamp-1 group-hover:text-black transition-colors">{p.title}</h3>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {p.techs.slice(0,3).map(t => (
                      <span key={t} className="text-[10px] font-bold text-ink-muted bg-surface-1 border border-surface-2 px-2 py-1 rounded-md uppercase tracking-wider">{t}</span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-surface-2">
                    <div className="flex items-center gap-2">
                      <img src={p.author.avatar} alt="" className="w-8 h-8 rounded-full border border-surface-2" />
                      <span className="text-sm font-bold text-ink">{p.author.name}</span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-[#fff8f0] border border-[#ffe4cc] px-3 py-1.5 rounded-xl">
                      <Flame size={14} className="text-orange-500" />
                      <span className="text-sm font-bold text-orange-700">{p.auraGiven}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- WHY DEVFLOW? (Features Grid) --- */}
      <section className="py-32 px-6 border-y border-surface-2 relative bg-white isolate">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f8f9fb_1px,transparent_1px),linear-gradient(to_bottom,#f8f9fb_1px,transparent_1px)] bg-[size:2rem_2rem] -z-10"></div>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="font-display text-4xl md:text-5xl font-extrabold text-ink mb-6 tracking-tight">Built for excellence</h2>
            <p className="text-ink-muted text-xl max-w-2xl mx-auto font-medium">The infrastructure designed specifically to elevate your portfolio and connect you with top opportunities.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="bg-white/70 backdrop-blur-md rounded-[2rem] p-8 border border-surface-2 shadow-sm hover:shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-surface-1 rounded-2xl flex items-center justify-center mb-6 border border-surface-2 shadow-sm">
                  {f.icon}
                </div>
                <h3 className="font-display font-bold text-xl text-ink mb-3 tracking-tight">{f.title}</h3>
                <p className="text-sm text-ink-muted leading-relaxed font-medium">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FEATURED CREATORS --- */}
      <section className="py-32 bg-[#fcfcfd]">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="font-display text-4xl md:text-5xl font-extrabold text-ink mb-6 tracking-tight">The Top 1% Creators</h2>
          <p className="text-ink-muted text-lg max-w-2xl mx-auto mb-16 font-medium">Follow the legends shaping the future of the web.</p>
          
          <div className="flex flex-wrap justify-center gap-8 md:gap-12">
            {USERS.slice(0, 5).map((u, i) => (
              <motion.div
                key={u.id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col items-center group cursor-pointer"
              >
                <div className="relative mb-4">
                  <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-surface-2 to-surface-3 group-hover:from-black group-hover:to-gray-600 transition-colors duration-300">
                    <img src={u.avatar} className="w-full h-full rounded-full object-cover border-4 border-white" alt="" />
                  </div>
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-white px-3 py-1 rounded-full border border-surface-2 shadow-sm flex items-center gap-1 z-10">
                    <Flame size={12} className="text-orange-500" />
                    <span className="text-[10px] font-bold text-ink">{u.aura}</span>
                  </div>
                </div>
                <h3 className="font-bold text-ink">{u.name}</h3>
                <p className="text-xs font-medium text-ink-muted">@{u.username}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FINAL CTA --- */}
      <section className="py-32 px-6 relative isolate border-t border-surface-2 bg-white">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto bg-black rounded-[3rem] p-12 md:p-24 shadow-2xl text-center relative overflow-hidden"
        >
          {/* Abstract glows inside CTA */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff1a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff1a_1px,transparent_1px)] bg-[size:2rem_2rem] opacity-20 pointer-events-none"></div>
          <div className="absolute -top-32 -left-32 w-80 h-80 bg-[#F5B041] rounded-full filter blur-[140px] opacity-[0.15]"></div>
          <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-[#FFD27D] rounded-full filter blur-[140px] opacity-[0.10]"></div>

          <div className="relative z-10">
            <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight mb-8">It's time to build.</h2>
            <p className="text-xl text-gray-400 mb-12 max-w-xl mx-auto font-medium">
              Your next big opportunity starts with a single upload. Join thousands of elite creators today.
            </p>
            <div className="flex justify-center">
              {user ? (
                <Magnetic strength={0.3}>
                  <Link to="/upload" className="inline-flex items-center gap-2 px-10 py-5 bg-white text-black font-extrabold text-lg rounded-2xl hover:bg-gray-100 transition-all hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:-translate-y-1">
                    Upload Project <ArrowRight size={20} />
                  </Link>
                </Magnetic>
              ) : (
                <Magnetic strength={0.3}>
                  <button onClick={() => setShowAuthModal(true)} className="inline-flex items-center gap-2 px-10 py-5 bg-white text-black font-extrabold text-lg rounded-2xl hover:bg-gray-100 transition-all hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:-translate-y-1">
                    Join Free <ArrowRight size={20} />
                  </button>
                </Magnetic>
              )}
            </div>
          </div>
        </motion.div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-white py-12 px-6 border-t border-surface-2">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-black flex items-center justify-center">
              <span className="text-white font-display font-bold text-xs">D</span>
            </div>
            <span className="font-display font-bold text-lg text-ink">DevFlow</span>
          </div>
          <p className="text-sm font-medium text-ink-muted">
            © {new Date().getFullYear()} DevFlow Inc. Masterfully crafted.
          </p>
          <div className="flex items-center gap-4 text-ink-muted">
            <a href="#" className="p-2 hover:bg-surface-2 rounded-lg transition-colors"><Github size={20} className="text-ink" /></a>
          </div>
        </div>
      </footer>
    </div>
  )
}
