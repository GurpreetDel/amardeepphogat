import { motion } from 'framer-motion'
import { SectionHeading, Reveal } from './Section'

const DM_URL = 'https://ig.me/m/amardeep_phogat'
const IG_URL = 'https://www.instagram.com/amardeep_phogat/'
const PRICE = '₹5,000'

type Session = {
  emoji: string
  title: string
  blurb: string
  tag: string
}

const sessions: Session[] = [
  {
    emoji: '🏋️',
    title: 'Gym Training Sessions',
    blurb: "Train one-on-one with the sportsman's mindset — strength, hypertrophy and the discipline behind the physique.",
    tag: 'Most Popular',
  },
  {
    emoji: '🎭',
    title: 'Acting Sessions',
    blurb: 'Camera craft, auditions and scene work — lessons from three years of theatre to T-Series frames.',
    tag: 'Craft',
  },
  {
    emoji: '🔥',
    title: 'Fitness Sessions',
    blurb: 'Full-body conditioning, mobility and endurance programming — built for mountains, not just mirrors.',
    tag: 'Training',
  },
  {
    emoji: '🥗',
    title: 'Diet Sessions',
    blurb: 'Meal structures, macros and eating out smart — the exact nutrition principles behind the physique.',
    tag: 'Nutrition',
  },
  {
    emoji: '📸',
    title: 'Modeling & Portfolio Sessions',
    blurb: 'Poses, presence and portfolio strategy — from magazine pages to brand campaigns.',
    tag: 'Modeling',
  },
  {
    emoji: '🎂',
    title: 'Birthday Video Shoutout',
    blurb: 'Book a birthday video from the artist directly — your name, your message, recorded by Amardeep and delivered in your DMs.',
    tag: 'Fan Special',
  },
]

function BookButton({ label }: { label?: string }) {
  return (
    <a
      href={DM_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-2.5 text-xs font-bold tracking-wide text-ink uppercase transition-transform hover:scale-105"
    >
      {label ?? `Book Now — ${PRICE}`}
    </a>
  )
}

export default function Members() {
  return (
    <div className="relative">
      {/* mini nav */}
      <header className="fixed inset-x-0 top-3 z-50 px-4 sm:top-5 sm:px-6">
        <nav className="mx-auto flex max-w-5xl items-center justify-between rounded-full border border-white/10 bg-ink/70 px-5 py-3 shadow-2xl shadow-black/40 backdrop-blur-2xl sm:px-7">
          <a href="#top" className="group flex items-baseline gap-2">
            <span className="text-gradient-gold font-display text-lg font-black tracking-tight italic sm:text-xl">
              Amardeep Phogat
            </span>
            <span className="hidden text-[9px] tracking-[0.3em] text-mist/70 uppercase sm:inline">
              Members 🎬
            </span>
          </a>
          <div className="flex items-center gap-3 sm:gap-4">
            <a
              href="#top"
              className="text-[11px] font-medium tracking-[0.2em] text-white/70 uppercase transition-colors hover:text-gold"
            >
              ← Home
            </a>
            <a
              href={DM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-gold px-5 py-2 text-[11px] font-bold tracking-[0.15em] text-ink uppercase transition-transform hover:scale-105"
            >
              DM to Book
            </a>
          </div>
        </nav>
      </header>

      {/* hero */}
      <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/photos/ig-Cfl7lbtv9De.jpg"
            alt=""
            className="h-full w-full object-cover object-[center_20%] opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/55 to-ink" />
        </div>
        <div className="absolute top-1/4 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-gold/8 blur-[160px]" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="relative z-10 px-6 pt-28 pb-16 text-center"
        >
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/5 px-4 py-1.5 text-[10px] tracking-[0.35em] text-gold uppercase">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" />
            Exclusive Access · Limited Seats
          </p>
          <h1 className="font-display text-5xl leading-[0.95] font-black sm:text-7xl">
            Memberships <br />
            <span className="text-gradient-gold italic">with Amardeep Phogat</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base text-mist sm:text-lg">
            One-on-one sessions with the actor, model and athlete — gym, craft and
            lifestyle. Every session, a flat{' '}
            <span className="font-bold text-gold">{PRICE}</span>. 🎬
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#sessions"
              className="rounded-full bg-gold px-8 py-3 text-sm font-semibold tracking-wide text-ink transition-transform hover:scale-105"
            >
              Browse Sessions
            </a>
            <a
              href={DM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/20 px-8 py-3 text-sm tracking-wide text-white/80 transition-colors hover:border-gold hover:text-gold"
            >
              DM to Book
            </a>
          </div>
        </motion.div>
      </section>

      {/* sessions */}
      <section id="sessions" className="relative scroll-mt-24 bg-ink-2/50 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading kicker="Book & Pay" title={`Sessions — ${PRICE} each`} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sessions.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.05}>
                <article className="flex h-full flex-col rounded-2xl border border-white/8 bg-ink-2 p-6 transition-all duration-500 hover:-translate-y-2 hover:border-gold/40">
                  <div className="flex items-start justify-between">
                    <span className="text-4xl">{s.emoji}</span>
                    <span className="rounded-full border border-gold/30 bg-gold/5 px-3 py-1 text-[10px] tracking-widest text-gold uppercase">
                      {s.tag}
                    </span>
                  </div>
                  <h3 className="font-display mt-4 text-xl font-bold">{s.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-white/60">{s.blurb}</p>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="text-gradient-gold font-display text-3xl font-black">{PRICE}</span>
                    <span className="text-xs text-mist">/ session</span>
                  </div>
                  <BookButton />
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-center text-xs text-mist/60">
            Bookings are confirmed personally over Instagram DM. Payment by UPI or bank
            transfer after confirmation — you'll receive date, time and location details in chat.
          </p>
        </div>
      </section>

      {/* subscribe strip */}
      <section className="border-t border-white/8 bg-ink-2/50 py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-display text-3xl font-black sm:text-5xl">
            Subscribe to <span className="text-gradient-gold italic">Amardeep Phogat</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm text-mist">
            Monthly membership — all content drops, priority replies and member pricing
            on every session. <span className="font-bold text-gold">{PRICE} / month</span>.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={DM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-gold px-8 py-3 text-sm font-bold tracking-wide text-ink uppercase transition-transform hover:scale-105"
            >
              Subscribe — DM "JOIN"
            </a>
            <a
              href={IG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/20 px-8 py-3 text-sm tracking-wide text-white/80 transition-colors hover:border-gold hover:text-gold"
            >
              Contact @amardeep_phogat
            </a>
          </div>
          <p className="mt-10 text-[11px] leading-relaxed text-mist/50">
            Unofficial tribute page. Sessions and subscriptions are booked and confirmed
            directly with Amardeep Phogat via Instagram — this site handles no payments itself.
          </p>
        </div>
      </section>
    </div>
  )
}
