import clsx from 'clsx'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowLeft, ArrowUpRight, Check, Globe, LayoutDashboard, Palette, Play, RotateCcw, Smartphone, Stethoscope } from 'lucide-react'
import { useEffect } from 'react'
import { BRAND } from '../../brand'
import { resetDb } from '../../backend/db'
import { useTheme } from '../../theme/context'
import { Swatches } from '../../theme/LookSwitcher'
import { THEMES, loadThemeFonts } from '../../theme/themes'

const APPS = [
  { to: '/app/welcome', title: 'Customer app', desc: 'Match, book, pay, message, check in, join a session. Mobile and desktop.', icon: Smartphone, tone: 'bg-sage-50 text-sage-700', try: 'Try: /app/demo?entry=pride' },
  { to: '/therapist', title: 'Therapist app', desc: 'Schedule, availability, clients, AI note co-pilot, messages, earnings.', icon: Stethoscope, tone: 'bg-campus-soft text-campus', try: 'Signed in as Sana Qureshi' },
  { to: '/admin', title: 'Operations portal', desc: 'Crisis desk, bookings, verification, refunds, employers, analytics.', icon: LayoutDashboard, tone: 'bg-family-soft text-family', try: 'Press Ctrl+K' },
  { to: '/site', title: 'Marketing website', desc: 'Audience pages, live matching demo, employer ROI calculator.', icon: Globe, tone: 'bg-pride-soft text-pride', try: 'Try the matching demo' },
]

const ROLES = [
  { to: '/app/demo?entry=family', label: 'I am a client', hint: 'Customer app with a demo profile', icon: Smartphone },
  { to: '/therapist', label: 'I am a therapist', hint: 'Signed in as Sana Qureshi', icon: Stethoscope },
  { to: '/admin', label: 'I run operations', hint: 'Crisis desk, bookings, refunds', icon: LayoutDashboard },
]

/** First thing a visitor sees in the demo: one obvious path, plus quick role shortcuts. */
function StartHere() {
  return (
    <section aria-labelledby="start-title" className="mt-6 overflow-hidden rounded-3xl bg-ink-900 p-6 text-white shadow-lift sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-widest text-sage-100">Start here · 2 minutes</p>
      <h2 id="start-title" className="mt-2 font-serif text-2xl leading-tight sm:text-3xl">Watch one booking travel through three apps</h2>
      <p className="mt-2 max-w-xl text-white/80">
        A client books a session, the therapist sees it instantly, and the admin portal picks up a safety flag. Follow six short steps with the apps side by side.
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <Link to="/tour" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink-900 hover:bg-sand-100">
          <Play size={15} aria-hidden /> Start the guided tour
        </Link>
        <span className="text-sm text-white/70">or jump straight into a role:</span>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {ROLES.map((r) => {
          const Icon = r.icon
          return (
            <Link key={r.to} to={r.to} className="flex items-center gap-3 rounded-2xl bg-white/10 p-3 ring-1 ring-white/15 transition-colors hover:bg-white/20">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/15"><Icon size={18} aria-hidden /></span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold">{r.label}</span>
                <span className="block truncate text-xs text-white/70">{r.hint}</span>
              </span>
            </Link>
          )
        })}
      </div>
      <p className="mt-4 text-xs text-white/70">All people and data are fictional. Everything you do is saved in your own browser only, and Reset demo data (below) restores the start.</p>
    </section>
  )
}

/** Two looks, switchable live in every app. */
function ThemePicker() {
  const { theme, setTheme } = useTheme()
  useEffect(() => { THEMES.forEach((t) => loadThemeFonts(t.id)) }, [])
  return (
    <section aria-labelledby="theme-title" className="mt-10">
      <h2 id="theme-title" className="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-sage-600"><Palette size={15} aria-hidden /> Choose a look</h2>
      <p className="mt-1 text-ink-500">Both themes re-skin every screen in all four apps. Your choice stays in sync across tabs.</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Theme">
        {THEMES.map((t) => {
          const on = theme === t.id
          return (
            <button
              key={t.id} role="radio" aria-checked={on} onClick={() => setTheme(t.id)}
              className={clsx('flex items-center gap-4 rounded-2xl bg-surface p-4 text-left shadow-soft ring-1 transition-all hover:-translate-y-0.5 hover:shadow-lift', on ? 'ring-2 ring-sage-500' : 'ring-sand-200')}
            >
              <Swatches colors={t.swatches} className="h-8 w-20 shrink-0" />
              <span className="min-w-0 flex-1">
                <span className="block text-lg leading-tight text-ink-900" style={{ fontFamily: `"${t.display}", serif` }}>{t.name}</span>
                <span className="block text-sm text-ink-500">{t.idea}</span>
              </span>
              {on && <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-sage-50 px-2.5 py-1 text-xs font-semibold text-sage-700"><Check size={13} aria-hidden /> In use</span>}
            </button>
          )
        })}
      </div>
    </section>
  )
}

export function Hub() {
  return (
    <div className="min-h-dvh bg-canvas px-5 py-12 sm:py-20">
      <div className="mx-auto max-w-4xl">
        <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 hover:text-ink-900"><ArrowLeft size={14} aria-hidden /> About this project</Link>
        <p className="mt-6 text-sm font-semibold uppercase tracking-widest text-sage-600">Explore the demo</p>
        <h1 className="mt-3 font-serif text-4xl leading-tight text-ink-900 sm:text-6xl">{BRAND.name}</h1>
        <p className="mt-3 max-w-xl text-lg text-ink-500">
          Four connected products on one design system and one shared backend. Pick a guided path or open any app directly.
        </p>
        <StartHere />
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {APPS.map((a, i) => {
            const Icon = a.icon
            return (
              <motion.div key={a.to} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 * i }}>
                <Link
                  to={a.to}
                  className="group flex h-full flex-col rounded-3xl bg-surface p-6 shadow-soft ring-1 ring-sand-200 transition-all hover:-translate-y-0.5 hover:shadow-lift"
                >
                  <div className="flex items-start justify-between">
                    <span className={clsx('grid h-12 w-12 place-items-center rounded-2xl', a.tone)}><Icon size={22} /></span>
                    <ArrowUpRight className="text-ink-300 transition-colors group-hover:text-ink-900" />
                  </div>
                  <p className="mt-5 text-lg font-semibold text-ink-900">{a.title}</p>
                  <p className="mt-1 text-ink-500">{a.desc}</p>
                  <p className="mt-4 text-xs font-semibold text-sage-600">{a.try}</p>
                </Link>
              </motion.div>
            )
          })}
        </div>
        <ThemePicker />
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            onClick={() => { if (confirm('Reset all demo data for every app?')) { resetDb(); location.reload() } }}
            className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-ink-500 ring-1 ring-sand-300 hover:bg-sand-100"
          >
            <RotateCcw size={15} /> Reset demo data
          </button>
        </div>
        <p className="mt-10 text-sm text-ink-500">All people, reviews and registration numbers in this prototype are fictional. Data lives in your browser only.</p>
      </div>
    </div>
  )
}
