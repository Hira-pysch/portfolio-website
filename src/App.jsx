import { motion } from 'framer-motion'
import {
  BookOpen,
  Code2,
  ExternalLink,
  Mail,
  Menu,
  Music,
  Palette,
  Smartphone,
  Sparkles,
  Volleyball,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { IMAGES } from './config/images.js'

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About Me' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

const SOCIAL = {
  facebook: 'https://www.facebook.com/toni.literato.provadora/',
  github: 'https://github.com/Hira-pysch',
  email: 'mailto:shinjilabs@email.com',
}
const orbitSkills = [
  // Inner orbit (4 skills — 22s ÷ 4 = 5.5s apart)
  { name: 'HTML',         icon: Code2,      orbitR: '175px', speed: '22s', delay: '0s',      size: '80px' },
  { name: 'CSS',          icon: Palette,    orbitR: '175px', speed: '22s', delay: '-5.5s',   size: '80px' },
  { name: 'JavaScript',   icon: Code2,      orbitR: '175px', speed: '22s', delay: '-11s',    size: '88px' },
  { name: 'Tailwind',     icon: Palette,    orbitR: '175px', speed: '22s', delay: '-16.5s',  size: '80px' },

  // Outer orbit (5 skills — 28s ÷ 5 = 5.6s apart)
  { name: 'React Native', icon: Smartphone, orbitR: '215px', speed: '28s', delay: '0s',      size: '92px' },
  { name: 'C#',           icon: Code2,      orbitR: '215px', speed: '28s', delay: '-5.6s',   size: '76px' },
  { name: 'Java',         icon: BookOpen,   orbitR: '215px', speed: '28s', delay: '-11.2s',  size: '80px' },
  { name: 'Laravel',      icon: Code2,      orbitR: '215px', speed: '28s', delay: '-16.8s',  size: '84px' },
  { name: 'PHP',          icon: Code2,      orbitR: '215px', speed: '28s', delay: '-22.4s',  size: '76px' },
]

const interests = [
  { label: 'Designing', icon: Palette },
  { label: 'Sports', icon: Volleyball },
  { label: 'Anime', icon: Sparkles },
  { label: 'Music', icon: Music },
]

const aboutParagraphs = [
  "I'm a student developer who enjoys creating visually appealing and interactive digital experiences. While I'm still learning and improving every day, I'm passionate about exploring web development, mobile applications, and creative design.",
  "I may not know everything yet, but I believe growth comes from continuous learning, experimenting, and building projects step by step. I enjoy turning ideas into functional systems while combining creativity with technology.",
  'My goal is to keep improving my skills, discover new technologies, and create projects that inspire both visually and technically.',
]

const projects = [
  {
    title: 'Badminton Booking App',
    tag: 'Mobile Application',
    desc: 'A booking system for scheduling badminton courts and managing reservations with a clean UI, sports-friendly flow, and practical booking logic.',
    image: IMAGES.projectBadminton,
    stack: ['React Native', 'JavaScript', 'Laravel'],
    liveDemo: '#',
    github: 'https://github.com/Hira-pysch/badminton-booking-app',
  },
  {
    title: 'Portfolio Website',
    tag: 'Web Development',
    desc: 'Anime-inspired portfolio showcasing creativity and frontend development skills with a Bleach-themed UI, motion design, and responsive layout.',
    image: IMAGES.projectPortfolio,
    stack: ['React', 'Tailwind CSS', 'Framer Motion'],
    liveDemo: '#',
    github: 'https://github.com/Hira-pysch/portfolio-website',
  },
]

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.7 },
}

function BackgroundLayers() {
  const kanji = [
    { char: '魂', top: '8%', left: '5%' },
    { char: '滅', top: '15%', right: '8%' },
    { char: '死', top: '55%', left: '3%' },
    { char: '斬', top: '70%', right: '5%' },
    { char: '護', top: '40%', left: '12%' },
    { char: '力', top: '85%', left: '20%' },
  ]

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      <div className="absolute inset-0 bg-linear-to-b from-slate-950 via-slate-900 to-black" />
      <div className="absolute inset-0 bg-spirit-grid" />
      <div className="glowing-lines" />
      <div className="japanese-bg">
        {kanji.map((k) => (
          <span key={k.char} style={{ top: k.top, left: k.left, right: k.right }}>
            {k.char}
          </span>
        ))}
      </div>
      <div className="absolute top-1/4 -left-40 w-96 h-96 bg-orange-500/20 blur-[130px] rounded-full bankai-glow" />
      <div
        className="absolute bottom-1/4 -right-40 w-96 h-96 bg-cyan-500/15 blur-[130px] rounded-full bankai-glow"
        style={{ animationDelay: '2s' }}
      />
    </div>
  )
}

function SectionLabel({ children }) {
  return (
    <motion.p
      {...fadeUp}
      className="uppercase tracking-[0.4em] text-orange-400 text-sm font-semibold mb-3"
    >
      {children}
    </motion.p>
  )
}

function Particles() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {Array.from({ length: 24 }, (_, i) => (
        <span
          key={i}
          className="particle"
          style={{
            left: `${(i * 13 + 4) % 98}%`,
            width: i % 4 === 0 ? 5 : 3,
            height: i % 4 === 0 ? 5 : 3,
            background: i % 2 === 0 ? '#22d3ee' : '#f97316',
            boxShadow: `0 0 10px ${i % 2 === 0 ? '#22d3ee' : '#f97316'}`,
            animationDelay: `${(i * 0.55) % 14}s`,
            animationDuration: `${7 + (i % 7)}s`,
          }}
        />
      ))}
    </div>
  )
}

function SlashDivider() {
  return (
    <div className="py-14 flex justify-center">
      <div className="slash-divider w-full max-w-xs" />
    </div>
  )
}

const portraitSize =
  'w-64 h-[380px] sm:w-72 sm:h-[420px] md:w-80 md:h-[460px]'

  function ZangetsuSword() {
    return (
      <svg
        viewBox="0 0 200 500"
        className="sword-glow w-32 sm:w-36 md:w-40 h-auto relative z-10"
        aria-hidden
      >
        <defs>
          <linearGradient id="bladeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="40%" stopColor="#94a3b8" />
            <stop offset="60%" stopColor="#f8fafc" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
          <linearGradient id="handleGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="50%" stopColor="#64748b" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
          <filter id="bladeGlow">
            <feGaussianBlur stdDeviation="3" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          <filter id="ringGlow">
            <feGaussianBlur stdDeviation="4" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
  
        {/* ── BLADE ── */}
        <g filter="url(#bladeGlow)">
          {/* blade glow line */}
          <line x1="100" y1="20" x2="100" y2="320"
            stroke="#22d3ee" strokeWidth="4" opacity="0.2" strokeLinecap="round"/>
          {/* main blade shape */}
          <path
            d="M 92 320 L 88 200 L 93 20 L 100 8 L 107 20 L 112 200 L 108 320 Z"
            fill="url(#bladeGrad)"
            stroke="#475569" strokeWidth="0.5"
          />
          {/* edge shine */}
          <line x1="93" y1="20" x2="89" y2="310"
            stroke="#f8fafc" strokeWidth="1" opacity="0.6"/>
          {/* tip glow */}
          <ellipse cx="100" cy="12" rx="4" ry="6"
            fill="#22d3ee" opacity="0.5" filter="url(#bladeGlow)"/>
        </g>
  
        {/* ── GUARD / RING ── */}
        <g filter="url(#ringGlow)">
          {/* ring circle */}
          <circle cx="100" cy="330" r="52"
            fill="none" stroke="#94a3b8" strokeWidth="1.5" opacity="0.9"/>
          <circle cx="100" cy="330" r="52"
            fill="none" stroke="#22d3ee" strokeWidth="0.5" opacity="0.3"/>
          {/* guard crosspiece */}
          <rect x="82" y="316" width="36" height="10" rx="2"
            fill="#1e293b" stroke="#94a3b8" strokeWidth="1.2"/>
          <rect x="86" y="318" width="28" height="6" rx="1"
            fill="#334155"/>
          {/* ring connector dots */}
          <circle cx="100" cy="278" r="3" fill="#64748b" stroke="#94a3b8" strokeWidth="0.8"/>
          <circle cx="100" cy="382" r="3" fill="#64748b" stroke="#94a3b8" strokeWidth="0.8"/>
          <circle cx="148" cy="330" r="3" fill="#64748b" stroke="#94a3b8" strokeWidth="0.8"/>
          <circle cx="52" cy="330" r="3" fill="#64748b" stroke="#94a3b8" strokeWidth="0.8"/>
        </g>
  
        {/* ── HANDLE ── */}
        <g>
          {/* handle body */}
          <rect x="91" y="326" width="18" height="110" rx="4"
            fill="url(#handleGrad)" stroke="#475569" strokeWidth="1"/>
          {/* wrapping lines */}
          {[0,1,2,3,4,5,6,7,8,9,10,11,12].map(i => (
            <g key={i}>
              <line
                x1="91" y1={336 + i * 8}
                x2="109" y2={332 + i * 8}
                stroke="#1e293b" strokeWidth="1.5" opacity="0.8"
              />
              <line
                x1="91" y1={340 + i * 8}
                x2="109" y2={336 + i * 8}
                stroke="#64748b" strokeWidth="0.8" opacity="0.5"
              />
            </g>
          ))}
          {/* pommel */}
          <ellipse cx="100" cy="438" rx="10" ry="6"
            fill="#1e293b" stroke="#94a3b8" strokeWidth="1.2"/>
          <ellipse cx="100" cy="436" rx="6" ry="4"
            fill="#334155"/>
        </g>
  
        {/* ── CENTER GLOW (where blade meets guard) ── */}
        <circle cx="100" cy="320" r="6"
          fill="rgba(34,211,238,0.6)" filter="url(#bladeGlow)"/>
        <circle cx="100" cy="320" r="3"
          fill="#ffffff" opacity="0.8"/>
      </svg>
    )
  }

function SwordSkillsArena() {
  return (
    <motion.div {...fadeUp} className="sword-arena">
      <div className="orbit-ring" />
      <div className="orbit-ring orbit-ring-inner" />

      {orbitSkills.map((skill, i) => (
        <div
          key={`thread-${skill.name}`}
          className="soul-thread"
          style={{
            '--thread-angle': `${i * (360 / orbitSkills.length)}deg`,
            '--thread-len': skill.orbitR,
          }}
        />
      ))}

      {orbitSkills.map((skill) => {
        const Icon = skill.icon
        return (
          <div
            key={skill.name}
            className="skill-orb z-20"
            style={{
              '--orbit-r': skill.orbitR,
              '--orbit-speed': skill.speed,
              '--orbit-delay': skill.delay,
              '--orb-size': skill.size,
            }}
          >
            <div className="skill-orb-inner">
              <Icon size={20} className="text-orange-400" />
              <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-center leading-tight">
                {skill.name}
              </span>
            </div>
          </div>
        )
      })}

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
        <ZangetsuSword />
        <p className="mt-3 text-xs uppercase tracking-[0.35em] text-cyan-400/80 font-semibold">
          Zanpakutō
        </p>
      </div>
    </motion.div>
  )
}

function HeroPortrait() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay: 0.15 }}
      className="relative flex justify-center items-center min-h-[400px] sm:min-h-[440px] md:min-h-[500px] w-full px-2"
    >
      <div className="absolute w-80 h-80 md:w-[28rem] md:h-[28rem] rounded-full bg-linear-to-br from-orange-500/25 to-cyan-500/15 blur-3xl bankai-glow" />
      <div className="aura-ring rounded-full scale-110 md:scale-125" />
      <div className="aura-ring aura-ring-2 rounded-full scale-125 md:scale-150" />

      <div className={`relative mx-auto ${portraitSize}`}>
        <div
          className={`hidden md:block absolute top-0 right-full mr-3 lg:mr-6 z-0 portrait-frame border-2 border-orange-500/35 shadow-xl -rotate-12 opacity-50 ${portraitSize}`}
        >
          <div className="portrait-frame-inner relative w-full h-full overflow-hidden bg-slate-900">
            <img src={IMAGES.heroBack1} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-orange-900/25" />
          </div>
        </div>

        <div
          className={`hidden md:block absolute top-0 left-full ml-3 lg:ml-6 z-0 portrait-frame border-2 border-cyan-500/35 shadow-xl rotate-12 opacity-45 ${portraitSize}`}
        >
          <div className="portrait-frame-inner relative w-full h-full overflow-hidden bg-slate-900">
            <img src={IMAGES.heroBack2} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-cyan-900/25" />
          </div>
        </div>

        <div className="relative z-10 portrait-frame border-2 border-orange-500/50 shadow-[0_0_80px_rgba(249,115,22,0.35)] w-full h-full">
          <div className="portrait-frame-inner relative w-full h-full overflow-hidden bg-slate-900">
            <img src={IMAGES.heroMain} alt="Hira" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-slate-950/80 via-transparent to-orange-900/10" />
          </div>
        </div>
      </div>
    </motion.div>
  )
}

function ContactTerminal() {
  const channels = [
    {
      id: 'FB-01',
      label: 'Facebook',
      value: 'toni.literato.provadora',
      href: SOCIAL.facebook,
      icon: ExternalLink,
    },
    {
      id: 'GH-02',
      label: 'GitHub',
      value: 'Hira-pysch',
      href: SOCIAL.github,
      icon: Code2,
    },
    {
      id: 'EM-03',
      label: 'Email',
      value: 'shinjilabs@email.com',
      href: SOCIAL.email,
      icon: Mail,
    },
  ]

  return (
    <motion.div {...fadeUp} className="transmission-panel rounded-lg max-w-2xl mx-auto">
      <div className="px-6 py-4 border-b border-cyan-500/20 flex items-center justify-between bg-black/30">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
          <span className="text-xs uppercase tracking-[0.3em] text-cyan-400 font-mono">
            Soul Society — Transmission
          </span>
        </div>
        <span className="text-[10px] text-slate-500 font-mono uppercase">
          Status: Online<span className="terminal-blink">_</span>
        </span>
      </div>

      <div className="p-4 font-mono text-xs text-slate-500 border-b border-cyan-500/10">
        &gt; Initializing contact protocol...
        <br />
        &gt; Select channel to establish connection_
      </div>

      {channels.map((ch) => {
        const Icon = ch.icon
        return (
          <a
            key={ch.id}
            href={ch.href}
            target={ch.href.startsWith('http') ? '_blank' : undefined}
            rel="noreferrer"
            className="terminal-row group"
          >
            <span className="text-orange-400/80 text-xs w-14 shrink-0">{ch.id}</span>
            <Icon size={18} className="text-cyan-400 shrink-0 group-hover:text-orange-400 transition-colors" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white uppercase tracking-wider">{ch.label}</p>
              <p className="text-xs text-slate-500 truncate group-hover:text-cyan-300/80 transition-colors">
                {ch.value}
              </p>
            </div>
            <span className="text-[10px] uppercase tracking-widest text-cyan-500/60 group-hover:text-orange-400 transition-colors">
              Connect →
            </span>
          </a>
        )
      })}
    </motion.div>
  )
}

function ProjectCard({ project, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      className="project-tilt group"
    >
      <div className="project-tilt-inner rounded-2xl overflow-hidden border border-white/10 bg-slate-900/70 backdrop-blur-md shadow-2xl">
        <div className="relative h-52 sm:h-56 overflow-hidden bg-slate-800">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/20 to-transparent" />
          <span className="absolute top-4 left-4 px-3 py-1 text-[10px] uppercase tracking-[0.25em] bg-black/60 border border-orange-500/40 text-orange-400">
            {project.tag}
          </span>
        </div>

        <div className="p-8">
          <h3 className="font-display text-3xl md:text-4xl tracking-wide text-white mb-3 group-hover:text-spirit transition-colors">
            {project.title}
          </h3>
          <p className="text-slate-400 leading-8 mb-5">{project.desc}</p>

          <div className="flex flex-wrap gap-2 mb-8">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 text-[10px] uppercase tracking-wider border border-cyan-500/20 rounded-full text-cyan-300/90 bg-cyan-500/5"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={project.liveDemo}
              className="inline-flex items-center gap-2 px-6 py-3 bg-linear-to-r from-orange-500 to-orange-600 text-sm font-semibold uppercase tracking-wider rounded-sm hover:scale-105 transition-transform"
            >
              Live Demo
              <ExternalLink size={16} />
            </a>
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 border border-cyan-400/50 text-sm font-semibold uppercase tracking-wider rounded-sm hover:bg-cyan-500/10 transition"
            >
              GitHub
              <Code2 size={16} />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const scrollTo = (e, href) => {
    e.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <div className="text-white overflow-x-hidden min-h-screen">
      <BackgroundLayers />
      <Particles />

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-black/30 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <a
            href="#home"
            onClick={(e) => scrollTo(e, '#home')}
            className="font-display text-3xl tracking-[0.2em] text-spirit"
          >
            TONI
          </a>

          <ul className="hidden md:flex gap-10 text-xs uppercase tracking-[0.2em] font-medium">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => scrollTo(e, link.href)}
                  className="nav-link text-slate-300 hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="md:hidden p-2 text-orange-400"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-black/95 border-t border-orange-500/20 px-6 py-8 space-y-6 text-center uppercase tracking-[0.25em] text-sm">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => scrollTo(e, link.href)}
                className="block hover:text-orange-400 transition"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* HERO */}
      <section
        id="home"
        className="relative min-h-screen flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-16 px-6 lg:px-20 pt-28 pb-16 max-w-7xl mx-auto z-10"
      >
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          className="flex-1 text-center lg:text-left max-w-xl"
        >
          <h1 className="font-display text-7xl sm:text-8xl md:text-9xl leading-none tracking-wide text-white name-glow">
            H I R A
          </h1>

          <p className="mt-6 text-slate-300 text-base sm:text-lg leading-relaxed">
            <span className="text-orange-400">Student Developer</span>
            <span className="text-slate-500 mx-2">•</span>
            <span className="text-cyan-300/90">Creative Designer</span>
            <span className="text-slate-500 mx-2">•</span>
            <span className="text-white/90">Anime Enthusiast</span>
          </p>

          <div className="flex flex-wrap gap-3 mt-6 justify-center lg:justify-start">
            {interests.map((item) => {
              const Icon = item.icon
              return (
                <span
                  key={item.label}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-xs uppercase tracking-wider text-slate-300"
                >
                  <Icon size={14} className="text-orange-400" />
                  {item.label}
                </span>
              )
            })}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-10 justify-center lg:justify-start">
            <a
              href="#projects"
              onClick={(e) => scrollTo(e, '#projects')}
              className="px-10 py-4 bg-linear-to-r from-orange-500 to-orange-600 font-semibold uppercase tracking-wider text-sm rounded-sm hover:scale-105 transition-transform shadow-[0_0_30px_rgba(249,115,22,0.35)]"
            >
              View Projects
            </a>
            <a
              href="#contact"
              onClick={(e) => scrollTo(e, '#contact')}
              className="px-10 py-4 border border-cyan-400/50 font-semibold uppercase tracking-wider text-sm rounded-sm hover:bg-cyan-500/10 transition"
            >
              Contact Me
            </a>
          </div>

          <div className="flex flex-wrap gap-4 mt-10 justify-center lg:justify-start">
            <a
              href={SOCIAL.facebook}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-5 py-3 border border-white/10 rounded-sm hover:border-orange-400 hover:text-orange-400 transition text-sm uppercase tracking-wider"
            >
              <ExternalLink size={18} />
              Facebook
            </a>
            <a
              href={SOCIAL.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-5 py-3 border border-white/10 rounded-sm hover:border-cyan-400 hover:text-cyan-400 transition text-sm uppercase tracking-wider"
            >
              <Code2 size={18} />
              GitHub
            </a>
            <a
              href={SOCIAL.email}
              className="flex items-center gap-2 px-5 py-3 border border-white/10 rounded-sm hover:border-orange-400 hover:text-orange-400 transition text-sm uppercase tracking-wider"
            >
              <Mail size={18} />
              Email
            </a>
          </div>
        </motion.div>

        <div className="flex-1 w-full max-w-lg">
          <HeroPortrait />
        </div>
      </section>

      <SlashDivider />

      {/* ABOUT */}
      <section id="about" className="py-20 px-6 lg:px-20 max-w-7xl mx-auto z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div {...fadeUp}>
            <SectionLabel>About Me</SectionLabel>
            <h2 className="font-display text-5xl md:text-6xl tracking-wide text-white mb-8 leading-none">
              STUDENT DEVELOPER
              <span className="block text-orange-400 mt-1">&amp; CREATIVE THINKER</span>
            </h2>
            <p className="text-slate-300 leading-9 text-lg whitespace-pre-line border-l-2 border-orange-500/40 pl-6">
              {aboutParagraphs.join('\n\n')}
            </p>
          </motion.div>

          <motion.div {...fadeUp} transition={{ delay: 0.15 }} className="relative">
            <div className="captain-card rounded-xl overflow-hidden p-1">
              <img
                src={IMAGES.about}
                alt="About Hira"
                className="w-full h-[420px] md:h-[480px] object-cover rounded-lg"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-linear-to-t from-black/90 to-transparent">
                <p className="font-display text-2xl tracking-[0.2em] text-white">HIRA</p>
                <p className="text-xs uppercase tracking-[0.3em] text-cyan-400 mt-1">
                  13th Division — Creative Unit
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <SlashDivider />

      {/* SKILLS */}
      <section id="skills" className="py-20 px-6 relative z-10 overflow-hidden">
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <SectionLabel>Skills</SectionLabel>
          <motion.h2 {...fadeUp} className="font-display text-5xl md:text-6xl tracking-wide">
            TECH STACK <span className="text-cyan-400">&amp;</span> ABILITIES
          </motion.h2>
          <p className="text-slate-500 mt-4 text-sm">
            Powers connected to the blade with no ranks, only mastery in progress.
          </p>
        </div>

        <SwordSkillsArena />

        <motion.div {...fadeUp} className="mt-12 mx-auto max-w-2xl grid grid-cols-1 sm:grid-cols-2 gap-4">

  {/* Java Fundamentals */}
  <div className="flex items-center gap-4 px-6 py-4 rounded-lg border border-orange-500/25 bg-slate-900/60 backdrop-blur hover:border-orange-500/60 transition-all duration-300">
    <BookOpen className="text-orange-400 shrink-0" size={22}/>
    <div>
      <p className="text-[10px] uppercase tracking-widest text-orange-400/70">Certificate</p>
      <p className="font-semibold text-sm">Java Fundamentals</p>
      <p className="text-[10px] text-slate-400 mt-0.5">2024</p>
    </div>
  </div>

  {/* Geek Up DevCon */}
  <div className="flex items-center gap-4 px-6 py-4 rounded-lg border border-orange-500/25 bg-slate-900/60 backdrop-blur hover:border-orange-500/60 transition-all duration-300">
    <BookOpen className="text-orange-400 shrink-0" size={22}/>
    <div>
      <p className="text-[10px] uppercase tracking-widest text-orange-400/70">Event & Certificate</p>
      <p className="font-semibold text-sm">Geek Up — DEVCON</p>
      <p className="text-[10px] text-slate-400 mt-0.5">2025</p>
    </div>
  </div>

  {/* GDSC Member */}
  <div className="flex items-center gap-4 px-6 py-4 rounded-lg border border-orange-500/25 bg-slate-900/60 backdrop-blur hover:border-orange-500/60 transition-all duration-300">
    <BookOpen className="text-orange-400 shrink-0" size={22}/>
    <div>
      <p className="text-[10px] uppercase tracking-widest text-orange-400/70">Membership</p>
      <p className="font-semibold text-sm">GDSC Member</p>
      <p className="text-[10px] text-slate-400 mt-0.5">2023</p>
    </div>
  </div>
    {/* New Year New Skills */}
  <div className="flex items-center gap-4 px-6 py-4 rounded-lg border border-orange-500/25 bg-slate-900/60 backdrop-blur hover:border-orange-500/60 transition-all duration-300">
    <BookOpen className="text-orange-400 shrink-0" size={22}/>
    <div>
      <p className="text-[10px] uppercase tracking-widest text-orange-400/70">Workshop</p>
      <p className="font-semibold text-sm">New Year New Skills: Web Dev Tutorial</p>
      <p className="text-[10px] text-slate-400 mt-0.5">2024</p>
    </div>
  </div>
</motion.div>
      </section>

      <SlashDivider />

      {/* ─── PROJECTS ─── */}
      <section id="projects" className="py-20 px-6 lg:px-20 max-w-7xl mx-auto z-10">
        <div className="text-center mb-14">
          <p className="uppercase tracking-[0.4em] text-orange-400 text-sm font-semibold mb-3">
            Projects
          </p>
          <motion.h2 {...fadeUp} className="font-display text-5xl md:text-6xl tracking-wide">
            FEATURED <span className="text-orange-400">WORK</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </section>

      <SlashDivider />

      {/* CONTACT */}
      <section id="contact" className="py-20 px-6 lg:px-20 pb-28 z-10">
        <div className="text-center mb-12">
          <SectionLabel>Contact</SectionLabel>
          <motion.h2 {...fadeUp} className="font-display text-5xl md:text-6xl tracking-wide mb-3">
            OPEN <span className="text-cyan-400">CHANNEL</span>
          </motion.h2>
          <p className="text-slate-500 text-sm">Transmission panel - select a line to connect.</p>
        </div>

        <ContactTerminal />
      </section>

      <footer className="border-t border-white/5 py-8 text-center text-slate-500 text-sm uppercase tracking-[0.3em] z-10 relative">
        <p className="font-display text-lg text-slate-400 tracking-[0.4em] mb-2">HIRA</p>
        <p>ALL RIGHTS RESERVED TO TONI PROVZ · {new Date().getFullYear()}</p>
      </footer>
    </div>
  )
}

export default App
