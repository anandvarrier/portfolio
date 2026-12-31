import clsx from 'clsx'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ExternalLink, Eye, RotateCcw, Smartphone, Stethoscope, LayoutDashboard } from 'lucide-react'
import { resetDb } from '../../backend/db'
import { BRAND } from '../../brand'

type Pane = 'client' | 'therapist' | 'admin'

const PANES: { id: Pane; label: string; icon: typeof Smartphone; start: string; w: number; h: number }[] = [
  { id: 'client', label: 'Client', icon: Smartphone, start: '/app/demo?entry=family', w: 390, h: 800 },
  { id: 'therapist', label: 'Therapist', icon: Stethoscope, start: '/therapist', w: 1180, h: 740 },
  { id: 'admin', label: 'Admin', icon: LayoutDashboard, start: '/admin', w: 1180, h: 740 },
]

interface Step {
  title: string
  what: string
  watch: string
  go: Partial<Record<Pane, string>>
  focus: Pane
}

const STEPS: Step[] = [
  {
    title: 'Meet the client',
    what: 'This is a parent looking for a child therapist. The client app opens on her home screen with a demo profile already set up.',
    watch: 'Three apps are running on one shared database. Everything you do on the left appears on the right.',
    go: { client: '/app/demo?entry=family', therapist: '/therapist', admin: '/admin' },
    focus: 'client',
  },
  {
    title: 'Find a therapist and book',
    what: 'Open "Matches", pick Sana Qureshi, choose a time slot and confirm. Payment is a mock UPI step.',
    watch: 'Each match shows a plain-language reason for the score. Booking ends on a confirmation screen.',
    go: { client: '/app/matches' },
    focus: 'client',
  },
  {
    title: 'The therapist sees it instantly',
    what: 'Switch to the Therapist pane. Sana\u2019s schedule shows the new session without a refresh.',
    watch: 'The booking appears on the schedule and in the client list. Try the AI note co-pilot on a session note.',
    go: { therapist: '/therapist/schedule' },
    focus: 'therapist',
  },
  {
    title: 'Message each other',
    what: 'Send a message to Sana from the client pane, then reply from the Therapist pane.',
    watch: 'Unread badges and notifications update on the other side as soon as you send.',
    go: { client: '/app/messages/t3', therapist: '/therapist/messages' },
    focus: 'client',
  },
  {
    title: 'Ask for urgent help',
    what: 'In the client pane, open the help button and ask for a call from the on-duty counsellor.',
    watch: 'A crisis flag lands on the Admin crisis desk straight away. Safety is a first-class workflow, not an afterthought.',
    go: { client: '/app', admin: '/admin/crisis' },
    focus: 'admin',
  },
  {
    title: 'Operations view',
    what: 'The admin portal shows all bookings, therapist verification, refunds, employers and the audit log.',
    watch: 'The booking you made is in the bookings list. Press Ctrl+K in the admin pane to use the command palette.',
    go: { admin: '/admin/bookings' },
    focus: 'admin',
  },
]

function useIsDesktop() {
  const [yes, setYes] = useState(() => typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const on = () => setYes(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return yes
}

/** Renders an app at its design width and scales it down to fit the column, so desktop apps stay legible. */
function Frame({ pane, src, scaled }: { pane: (typeof PANES)[number]; src: string; scaled: boolean }) {
  const box = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)
  useEffect(() => {
    const el = box.current
    if (!el || !scaled) return
    const ro = new ResizeObserver(([e]) => {
      const w = e.contentRect.width
      if (w > 0) setScale(Math.min(1, w / pane.w))
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [pane.w, scaled])

  if (!scaled) {
    return (
      <iframe title={`${pane.label} app`} src={src} className="h-[72dvh] w-full rounded-3xl border-0 bg-white shadow-lift ring-1 ring-sand-300" />
    )
  }
  return (
    <div ref={box} className="w-full">
      <div className="relative overflow-hidden rounded-3xl bg-white shadow-lift ring-1 ring-sand-300" style={{ height: pane.h * scale }}>
        <iframe
          title={`${pane.label} app`}
          src={src}
          style={{ width: pane.w, height: pane.h, transform: `scale(${scale})`, transformOrigin: '0 0', border: 0 }}
        />
      </div>
    </div>
  )
}

export function Tour() {
  const desktop = useIsDesktop()
  const [step, setStep] = useState(0)
  const [focus, setFocus] = useState<Pane>('client')
  const [side, setSide] = useState<'therapist' | 'admin'>('therapist')
  const [urls, setUrls] = useState<Record<Pane, string>>({ client: PANES[0].start, therapist: PANES[1].start, admin: PANES[2].start })
  const [keys, setKeys] = useState<Record<Pane, number>>({ client: 0, therapist: 0, admin: 0 })

  const focusPane = useCallback((p: Pane) => {
    setFocus(p)
    if (p !== 'client') setSide(p)
  }, [])

  const runStep = useCallback((i: number) => {
    const s = STEPS[i]
    setStep(i)
    setUrls((u) => ({ ...u, ...s.go }) as Record<Pane, string>)
    setKeys((k) => {
      const next = { ...k }
      for (const p of Object.keys(s.go) as Pane[]) next[p] += 1
      return next
    })
    focusPane(s.focus)
  }, [focusPane])

  const restart = () => {
    resetDb()
    setUrls({ client: PANES[0].start, therapist: PANES[1].start, admin: PANES[2].start })
    setKeys((k) => ({ client: k.client + 1, therapist: k.therapist + 1, admin: k.admin + 1 }))
    setStep(0)
    focusPane('client')
  }

  const s = STEPS[step]
  const rightPane = PANES.find((p) => p.id === side)!
  const visible = (p: Pane) => (desktop ? p === 'client' || p === side : p === focus)

  return (
    <div className="min-h-dvh bg-canvas px-4 py-6 sm:px-6 lg:py-8">
      <div className="mx-auto max-w-[1500px]">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link to="/explore" className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold text-ink-700 ring-1 ring-sand-300 hover:bg-sand-100">
              <ArrowLeft size={15} aria-hidden /> All apps
            </Link>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-sage-600">Guided live tour</p>
              <h1 className="font-serif text-2xl leading-tight text-ink-900 sm:text-3xl">{BRAND.name}: three apps, one database</h1>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <a href="/app/demo?entry=family" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 font-semibold text-ink-700 ring-1 ring-sand-300 hover:bg-sand-100">Client <ExternalLink size={13} aria-hidden /></a>
            <a href="/therapist" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 font-semibold text-ink-700 ring-1 ring-sand-300 hover:bg-sand-100">Therapist <ExternalLink size={13} aria-hidden /></a>
            <a href="/admin" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 font-semibold text-ink-700 ring-1 ring-sand-300 hover:bg-sand-100">Admin <ExternalLink size={13} aria-hidden /></a>
            <button onClick={() => { if (confirm('Reset demo data and restart the tour?')) restart() }} className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 font-semibold text-ink-500 hover:bg-sand-100">
              <RotateCcw size={14} aria-hidden /> Restart
            </button>
          </div>
        </header>

        <section aria-label="Tour steps" className="mt-5 rounded-3xl bg-surface p-4 shadow-soft ring-1 ring-sand-200 sm:p-5">
          <ol className="flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Steps">
            {STEPS.map((st, i) => (
              <li key={st.title} className="shrink-0">
                <button
                  role="tab" aria-selected={i === step} onClick={() => runStep(i)}
                  className={clsx('flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold transition-colors', i === step ? 'bg-ink-900 text-white' : 'text-ink-500 ring-1 ring-sand-300 hover:bg-sand-100')}
                >
                  <span className={clsx('grid h-5 w-5 place-items-center rounded-full text-xs', i === step ? 'bg-white/20' : 'bg-sand-100 text-ink-700')}>{i + 1}</span>
                  <span className="hidden sm:inline">{st.title}</span>
                </button>
              </li>
            ))}
          </ol>
          <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_1fr_auto] lg:items-start">
            <div>
              <h2 className="font-serif text-xl text-ink-900">{step + 1}. {s.title}</h2>
              <p className="mt-1 text-ink-700"><b className="text-ink-900">Do this: </b>{s.what}</p>
            </div>
            <p className="rounded-2xl bg-sage-50 p-3 text-sm text-sage-900 ring-1 ring-sage-100"><Eye size={14} className="mr-1.5 inline -translate-y-px" aria-hidden /><b>Watch for: </b>{s.watch}</p>
            <div className="flex items-center gap-2">
              <button disabled={step === 0} onClick={() => runStep(step - 1)} className="inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-sm font-semibold text-ink-700 ring-1 ring-sand-300 hover:bg-sand-100 disabled:opacity-40">
                <ArrowLeft size={15} aria-hidden /> Back
              </button>
              <button disabled={step === STEPS.length - 1} onClick={() => runStep(step + 1)} className="inline-flex h-10 items-center gap-1.5 rounded-full bg-ink-900 px-4 text-sm font-semibold text-white hover:bg-ink-700 disabled:opacity-40">
                Next <ArrowRight size={15} aria-hidden />
              </button>
            </div>
          </div>
        </section>

        {!desktop && (
          <div className="mt-4 flex gap-2" role="tablist" aria-label="Which app to show">
            {PANES.map((p) => {
              const Icon = p.icon
              return (
                <button key={p.id} role="tab" aria-selected={focus === p.id} onClick={() => focusPane(p.id)}
                  className={clsx('inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold', focus === p.id ? 'bg-sage-600 text-white' : 'text-ink-700 ring-1 ring-sand-300 hover:bg-sand-100')}>
                  <Icon size={15} aria-hidden /> {p.label}
                </button>
              )
            })}
          </div>
        )}

        <div className={clsx('mt-4', desktop && 'grid grid-cols-[320px_minmax(0,1fr)] items-start gap-5')}>
          {PANES.map((p) => {
            const show = visible(p.id)
            return (
              <div key={p.id} className={clsx(!show && 'hidden', desktop && p.id !== 'client' && 'col-start-2 row-start-1', desktop && p.id === 'client' && 'col-start-1 row-start-1')}>
                {desktop && (
                  <div className="mb-2 flex items-center justify-between">
                    {p.id === 'client' ? (
                      <p className="text-sm font-semibold text-ink-700">Client app</p>
                    ) : (
                      <div className="flex gap-1.5" role="tablist" aria-label="Staff app">
                        {(['therapist', 'admin'] as const).map((t) => (
                          <button key={t} role="tab" aria-selected={side === t} onClick={() => focusPane(t)}
                            className={clsx('rounded-full px-3 py-1 text-sm font-semibold', side === t ? 'bg-sage-600 text-white' : 'text-ink-700 ring-1 ring-sand-300 hover:bg-sand-100')}>
                            {t === 'therapist' ? 'Therapist app' : 'Admin portal'}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
                <Frame key={`${p.id}-${keys[p.id]}`} pane={p} src={urls[p.id]} scaled={desktop} />
              </div>
            )
          })}
        </div>
        <p className="mt-4 text-sm text-ink-500">
          {desktop ? `Showing ${rightPane.label.toLowerCase()} next to the client. ` : ''}
          Data is stored in your browser only and every person here is fictional. Sync works between these panes because they share one browser database; the live backend version is on the roadmap.
        </p>
      </div>
    </div>
  )
}
