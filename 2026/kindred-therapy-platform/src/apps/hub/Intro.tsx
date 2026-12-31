import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowRight, Brain, EyeOff, Globe, HeartHandshake, LayoutDashboard, LifeBuoy, Play, ShieldCheck, Smartphone, Stethoscope, Users } from 'lucide-react'
import { BRAND } from '../../brand'

const STATS = [
  { n: '10.6%', t: 'of Indian adults have a mental illness', src: 'NMHS-1' },
  { n: '84%', t: 'of them get no treatment', src: 'NMHS-1' },
  { n: '42 lakh+', t: 'calls handled by Tele-MANAS, so people reach out when the door is easy to open', src: 'Tele-MANAS' },
]

const PRODUCTS = [
  { icon: Smartphone, tone: 'bg-sage-50 text-sage-700', title: 'Client app', body: 'Answer a short intake, get matches with a plain-language reason for each, book, pay with UPI, message, check in on mood and join sessions.' },
  { icon: Stethoscope, tone: 'bg-campus-soft text-campus', title: 'Therapist app', body: 'Schedule, availability, client records, an AI note co-pilot that drafts and a human who signs, secure messages and earnings.' },
  { icon: LayoutDashboard, tone: 'bg-family-soft text-family', title: 'Operations portal', body: 'Crisis desk, bookings, therapist verification, refunds, employer accounts, analytics and an audit log.' },
  { icon: Globe, tone: 'bg-pride-soft text-pride', title: 'Marketing website', body: 'Pages for families, students, LGBTQIA+ people and employers, with a live matching demo and an employer ROI calculator.' },
]

const IDEAS = [
  { icon: Brain, title: 'Matching that explains itself', body: 'Every match score comes with the reasons behind it, so people can trust or override it.' },
  { icon: Users, title: 'Built for how India books therapy', body: 'Parent-and-teen consent, regional languages, rupee pricing, UPI and shared-phone privacy.' },
  { icon: LifeBuoy, title: 'Safety is a workflow', body: 'A crisis sheet, Tele-MANAS links and a live admin crisis desk. Typing a crisis phrase triggers help, not a chatbot reply.' },
  { icon: EyeOff, title: 'Discreet by design', body: 'Quick exit with Esc twice, a discreet mode and affirming-care filters for people who need privacy.' },
  { icon: ShieldCheck, title: 'AI with a human in charge', body: 'AI drafts session notes. The clinician reviews and signs every one.' },
  { icon: HeartHandshake, title: 'One shared system', body: 'The three apps read and write the same data, so a change in one shows up in the others straight away.' },
]

const fade = (i = 0) => ({ initial: { opacity: 0, y: 14 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-40px' }, transition: { delay: 0.05 * i, duration: 0.4 } })

/** Landing page at "/": explains the project before anyone enters the demo. */
export function Intro() {
  return (
    <div className="min-h-dvh bg-canvas text-ink-900">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5">
        <span className="font-serif text-xl">{BRAND.name}</span>
        <Link to="/explore" className="text-sm font-semibold text-ink-500 hover:text-ink-900">Skip to the demo</Link>
      </header>

      <main>
        <section className="mx-auto max-w-5xl px-5 pb-12 pt-8 sm:pt-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-sage-600">Product case study · Working prototype</p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-[1.05] sm:text-6xl">{BRAND.tagline}</h1>
          <p className="mt-5 max-w-2xl text-lg text-ink-500">
            {BRAND.name} is a concept for an India-first therapy platform. It helps people find a verified therapist who speaks their language, book in minutes and meet online, with safety and privacy designed in from the start.
          </p>
          <p className="mt-3 max-w-2xl text-ink-500">
            This is a clickable, working prototype of the whole product: a client app, a therapist app, an operations portal and a marketing website, all connected.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link to="/tour" className="inline-flex h-12 items-center gap-2 rounded-full bg-ink-900 px-6 text-sm font-semibold text-white hover:bg-ink-700">
              <Play size={16} aria-hidden /> Start the 2-minute guided tour
            </Link>
            <Link to="/explore" className="inline-flex h-12 items-center gap-2 rounded-full px-6 text-sm font-semibold text-ink-900 ring-1 ring-sand-300 hover:bg-sand-100">
              Explore all apps <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
        </section>

        <section aria-labelledby="problem" className="border-y border-sand-200 bg-surface">
          <div className="mx-auto max-w-5xl px-5 py-12">
            <h2 id="problem" className="text-sm font-semibold uppercase tracking-widest text-sage-600">The problem</h2>
            <p className="mt-2 max-w-2xl font-serif text-2xl sm:text-3xl">Millions need support, and the options on offer are hard to trust.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {STATS.map((s, i) => (
                <motion.div key={s.n} {...fade(i)} className="rounded-2xl bg-canvas p-5 ring-1 ring-sand-200">
                  <p className="font-serif text-4xl text-sage-700">{s.n}</p>
                  <p className="mt-2 text-ink-700">{s.t}</p>
                  <p className="mt-2 text-xs text-ink-500">Source: {s.src}</p>
                </motion.div>
              ))}
            </div>
            <p className="mt-6 max-w-3xl text-ink-500">
              Existing apps either bury people in long lists, match them without explanation, ignore parents booking for teenagers, put queer users at risk on shared phones, or let AI companions miss emergencies. {BRAND.name} is designed around those gaps.
            </p>
          </div>
        </section>

        <section aria-labelledby="products" className="mx-auto max-w-5xl px-5 py-12">
          <h2 id="products" className="text-sm font-semibold uppercase tracking-widest text-sage-600">What is in the demo</h2>
          <p className="mt-2 max-w-2xl font-serif text-2xl sm:text-3xl">Four products on one design system and one shared database.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {PRODUCTS.map((p, i) => {
              const Icon = p.icon
              return (
                <motion.div key={p.title} {...fade(i)} className="rounded-3xl bg-surface p-6 shadow-soft ring-1 ring-sand-200">
                  <span className={`grid h-11 w-11 place-items-center rounded-2xl ${p.tone}`}><Icon size={20} aria-hidden /></span>
                  <h3 className="mt-4 text-lg font-semibold">{p.title}</h3>
                  <p className="mt-1 text-ink-500">{p.body}</p>
                </motion.div>
              )
            })}
          </div>
        </section>

        <section aria-labelledby="ideas" className="border-y border-sand-200 bg-surface">
          <div className="mx-auto max-w-5xl px-5 py-12">
            <h2 id="ideas" className="text-sm font-semibold uppercase tracking-widest text-sage-600">Key design decisions</h2>
            <div className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
              {IDEAS.map((d, i) => {
                const Icon = d.icon
                return (
                  <motion.div key={d.title} {...fade(i)}>
                    <Icon size={20} className="text-sage-700" aria-hidden />
                    <h3 className="mt-2 font-semibold">{d.title}</h3>
                    <p className="mt-1 text-ink-500">{d.body}</p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        <section aria-labelledby="how" className="mx-auto max-w-5xl px-5 py-12">
          <h2 id="how" className="text-sm font-semibold uppercase tracking-widest text-sage-600">How to explore</h2>
          <ol className="mt-4 grid gap-4 sm:grid-cols-3">
            {[
              ['1', 'Take the guided tour', 'Six short steps show one booking moving from client to therapist to admin, with the apps side by side.'],
              ['2', 'Open any app', 'Use the client, therapist or admin app directly. Try the Look button to switch between two themes.'],
              ['3', 'Break things freely', 'Data is saved in your own browser only. Reset demo data any time to start again.'],
            ].map(([n, t, b]) => (
              <li key={n} className="rounded-2xl bg-surface p-5 ring-1 ring-sand-200">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-ink-900 text-sm font-semibold text-white">{n}</span>
                <h3 className="mt-3 font-semibold">{t}</h3>
                <p className="mt-1 text-sm text-ink-500">{b}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/tour" className="inline-flex h-12 items-center gap-2 rounded-full bg-ink-900 px-6 text-sm font-semibold text-white hover:bg-ink-700"><Play size={16} aria-hidden /> Start the guided tour</Link>
            <Link to="/explore" className="inline-flex h-12 items-center gap-2 rounded-full px-6 text-sm font-semibold ring-1 ring-sand-300 hover:bg-sand-100">Explore all apps <ArrowRight size={16} aria-hidden /></Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-sand-200">
        <div className="mx-auto max-w-5xl space-y-2 px-5 py-8 text-sm text-ink-500">
          <p>Built with React 19, TypeScript, Tailwind CSS v4 and Motion. The demo runs on a mock backend stored in your browser. A shared live backend is the next step.</p>
          <p>This is a design and engineering portfolio prototype, not a medical service. All people, reviews and registration numbers are fictional.</p>
          <p>If you or someone you know is in crisis in India, call {BRAND.crisisLine.name} on {BRAND.crisisLine.number}.</p>
        </div>
      </footer>
    </div>
  )
}
