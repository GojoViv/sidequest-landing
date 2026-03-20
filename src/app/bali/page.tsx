'use client'

import { useState } from 'react'
import { motion, AnimatePresence, type Variants } from 'framer-motion'
import { Mountain, Users, Globe, Check, ChevronDown, ArrowRight, X } from 'lucide-react'

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
}
const fadeTransition = { duration: 0.55, ease: 'easeOut' as const }
const stagger = { show: { transition: { staggerChildren: 0.1 } } }

const SEATS = 12

const questPins = [
  { id: 'bali',     name: 'Bali',     label: 'SQ 01', status: 'open', x: 73, y: 63, tagline: 'Open — May 2026' },
  { id: 'colombia', name: 'Colombia', label: 'SQ 02', status: 'soon', x: 22, y: 57, tagline: 'Summer 2026' },
  { id: 'nepal',    name: 'Nepal',    label: 'SQ 03', status: 'soon', x: 64, y: 42, tagline: 'Sept 2026' },
  { id: 'morocco',  name: 'Morocco',  label: 'SQ 04', status: 'soon', x: 44, y: 39, tagline: 'Dec 2026' },
  { id: 'egypt',    name: 'Egypt',    label: 'SQ 05', status: 'soon', x: 52, y: 43, tagline: 'Mar 2027' },
  { id: 'jordan',   name: 'Jordan',   label: 'SQ 06', status: 'soon', x: 55, y: 44, tagline: 'Jan 2027' },
  { id: 'kenya',    name: 'Kenya',    label: 'SQ 07', status: 'soon', x: 56, y: 61, tagline: 'Feb 2027' },
  { id: 'japan',    name: 'Japan',    label: 'SQ 08', status: 'soon', x: 80, y: 38, tagline: 'Apr 2027' },
]

export default function BaliPage() {
  const [applyOpen, setApplyOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [hoveredPin, setHoveredPin] = useState<string | null>(null)
  const [notifyDone, setNotifyDone] = useState(false)

  async function handleApply(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitting(true)
    const fd = new FormData(e.currentTarget)
    try {
      await fetch('/api/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: fd.get('firstName'), lastName: fd.get('lastName'),
          email: fd.get('email'), school: fd.get('school'),
          year: fd.get('year'), why: fd.get('why'),
        }),
      })
    } finally {
      setSubmitted(true)
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#fafaf8] text-[#1a1a1a]">

      {/* NAV */}
      <nav className="fixed top-0 inset-x-0 z-50 h-16 flex items-center justify-between px-6 md:px-12 bg-[#fafaf8]/90 backdrop-blur-sm border-b border-[#e8e4dc]">
        <div className="flex items-center gap-3">
          <span className="text-lg font-bold tracking-tight">SideQuest</span>
          <span className="hidden sm:block text-xs font-semibold px-2.5 py-1 rounded-full bg-[#c2410c]/10 text-[#c2410c] uppercase tracking-wide">Bali 2026</span>
        </div>
        <div className="flex items-center gap-5">
          <a href="#experience" className="hidden md:block text-sm text-[#777] hover:text-[#1a1a1a] transition-colors">Experience</a>
          <a href="#included" className="hidden md:block text-sm text-[#777] hover:text-[#1a1a1a] transition-colors">Included</a>
          <button onClick={() => setApplyOpen(true)} className="px-5 py-2 bg-[#c2410c] text-white text-sm font-semibold rounded-full hover:bg-[#a83509] transition-colors">Apply</button>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#fdf6ec] via-[#fafaf8] to-[#fafaf8] pointer-events-none" />
        <div className="absolute top-0 inset-x-0 h-[600px] bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(194,65,12,0.09)_0%,transparent_70%)] pointer-events-none" />

        <motion.div className="relative max-w-4xl mx-auto" variants={stagger} initial="hidden" animate="show">
          <motion.div variants={fadeUp} transition={fadeTransition} className="inline-flex items-center gap-2 mb-8">
            <span className="w-2 h-2 rounded-full bg-[#c2410c] animate-pulse" />
            <span className="text-sm font-semibold text-[#c2410c] uppercase tracking-widest">{SEATS} of 15 seats remaining</span>
          </motion.div>

          <motion.h1 variants={fadeUp} transition={fadeTransition} className="text-5xl md:text-7xl font-bold leading-[1.05] tracking-tight text-balance mb-6">
            Your MBA gave you<br />
            <em className="not-italic text-[#c2410c]">the credential.</em><br />
            Bali gives you<br />the cohort.
          </motion.h1>

          <motion.p variants={fadeUp} transition={fadeTransition} className="text-lg md:text-xl text-[#666] max-w-xl mx-auto mb-10 leading-relaxed">
            15 seats. 9 days. Wharton&apos;s first cohort.<br />
            <span className="text-[#aaa] text-base">May 8–17, 2026 · $1,550 · Flights not included.</span>
          </motion.p>

          <motion.div variants={fadeUp} transition={fadeTransition} className="flex flex-col sm:flex-row gap-3 justify-center">
            <button onClick={() => setApplyOpen(true)} className="group flex items-center justify-center gap-2 px-8 py-4 bg-[#c2410c] text-white font-semibold rounded-full hover:bg-[#a83509] transition-all">
              Apply Now <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <a href="#experience" className="flex items-center justify-center gap-2 px-8 py-4 border border-[#d4cfc8] text-[#555] font-medium rounded-full hover:border-[#c2410c] hover:text-[#c2410c] transition-all">
              See the Experience <ChevronDown className="w-4 h-4" />
            </a>
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="relative mt-20 flex flex-col items-center gap-4">
          <p className="text-xs text-[#bbb] uppercase tracking-widest font-medium">Open to students from</p>
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
            {['Wharton', 'HBS', 'GSB', 'Booth', 'Columbia'].map(s => (
              <span key={s} className="text-sm font-bold text-[#bbb] hover:text-[#666] transition-colors cursor-default">{s}</span>
            ))}
          </div>
        </motion.div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce opacity-40">
          <ChevronDown className="w-5 h-5" />
        </div>
      </section>

      {/* WHAT IS SIDEQUEST */}
      <section className="py-24 md:py-36 px-6 bg-[#111] text-white">
        <motion.div className="max-w-4xl mx-auto" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}>
          <motion.p variants={fadeUp} transition={fadeTransition} className="text-xs text-[#c2410c] uppercase tracking-widest font-semibold mb-6">What is SideQuest</motion.p>
          <motion.h2 variants={fadeUp} transition={fadeTransition} className="text-4xl md:text-6xl font-bold leading-tight mb-8 text-balance">
            Not a tour.<br />Not a conference.<br /><span className="text-[#666]">Something you&apos;ll actually remember.</span>
          </motion.h2>
          <motion.p variants={fadeUp} transition={fadeTransition} className="text-xl text-[#999] max-w-2xl leading-relaxed">
            A curated cohort of 15 MBAs — from Wharton, HBS, GSB and beyond — going somewhere the textbook doesn&apos;t reach.
            Nine days of real access, real adventure, and the depth you can&apos;t engineer at a networking event.
          </motion.p>
        </motion.div>
      </section>

      {/* PILLARS */}
      <section id="experience" className="py-24 md:py-32 px-6">
        <motion.div className="max-w-6xl mx-auto" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}>
          <motion.p variants={fadeUp} transition={fadeTransition} className="text-xs text-[#c2410c] uppercase tracking-widest font-semibold mb-4">The Experience</motion.p>
          <motion.h2 variants={fadeUp} transition={fadeTransition} className="text-3xl md:text-5xl font-bold mb-16 tracking-tight">Three reasons the cohort comes back changed.</motion.h2>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Globe, label: 'Access', title: 'Go Deep', body: "Enterprise immersion. Founder sessions. Real conversations inside organisations the case studies are written about — not the polished version." },
              { icon: Mountain, label: 'Adventure', title: 'Go Hard', body: "Mount Batur at 3AM. Manta rays at Manta Point. ATVs through jungle. Surfing Canggu. Savaya as the closing night. Nothing optional." },
              { icon: Users, label: 'Cohort', title: 'Go Together', body: "Nine days builds what nine months of networking events can't. Fourteen people who will be in your life, your deals, and your corner for the next twenty years." },
            ].map((p, i) => (
              <motion.div key={i} variants={fadeUp} transition={fadeTransition} className="group p-8 rounded-2xl border border-[#e8e4dc] hover:border-[#c2410c]/40 hover:bg-[#fef9f5] transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-[#c2410c]/10 flex items-center justify-center mb-6 group-hover:bg-[#c2410c]/15 transition-colors">
                  <p.icon className="w-5 h-5 text-[#c2410c]" />
                </div>
                <p className="text-xs text-[#aaa] uppercase tracking-widest font-semibold mb-2">{p.label}</p>
                <h3 className="text-2xl font-bold mb-3">{p.title}</h3>
                <p className="text-[#666] leading-relaxed">{p.body}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 4 MOMENTS */}
      <section className="py-24 md:py-32 px-6 bg-[#f5f0e8]">
        <motion.div className="max-w-6xl mx-auto" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}>
          <motion.p variants={fadeUp} transition={fadeTransition} className="text-xs text-[#c2410c] uppercase tracking-widest font-semibold mb-4">Four Moments</motion.p>
          <motion.h2 variants={fadeUp} transition={fadeTransition} className="text-3xl md:text-5xl font-bold mb-16 tracking-tight">The trip in four scenes.</motion.h2>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              { num: '01', tag: 'Day 4 · Ubud', title: 'Batur at Sunrise', body: '3AM. 1,717m. Volcanic rock underfoot. The summit as the sky turns from black to orange. Then Toya Devasya hot springs on the way down.' },
              { num: '02', tag: 'Day 6 · Nusa Penida', title: 'Manta Point', body: 'Open ocean off Nusa Penida. A private boat. Manta rays with fifteen-foot wingspans moving beneath you. One of the most challenging snorkel sites in Asia.' },
              { num: '03', tag: 'Day 5 · Ubud', title: 'The Immersion Day', body: "The MBA case study — except it's real, the founder is in the room, and your cohort has to solve an actual problem in three hours." },
              { num: '04', tag: 'Day 9 · Uluwatu', title: 'Savaya, Closing Night', body: "Cliff edge. Uluwatu. The group that built something real over nine days. The last night. You'll understand when you're there." },
            ].map((m, i) => (
              <motion.div key={i} variants={fadeUp} transition={fadeTransition} className="relative p-8 md:p-10 rounded-2xl bg-white border border-[#e8e4dc] hover:border-[#c2410c]/30 transition-all duration-300 overflow-hidden">
                <div className="absolute top-6 right-8 text-7xl font-bold text-[#f0ebe3] select-none leading-none">{m.num}</div>
                <p className="text-xs text-[#c2410c] font-semibold uppercase tracking-wide mb-3">{m.tag}</p>
                <h3 className="text-2xl font-bold mb-4">{m.title}</h3>
                <p className="text-[#666] leading-relaxed relative z-10">{m.body}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ITINERARY STRIP */}
      <section className="py-16 px-6 border-y border-[#e8e4dc] overflow-x-auto">
        <div className="max-w-6xl mx-auto">
          <div className="flex gap-0 min-w-max md:min-w-0 md:grid md:grid-cols-5">
            {[
              { days: 'Days 1–5', phase: 'Ubud', items: ['ATV + Temples + Waterfalls', 'Mt. Batur Sunrise Hike', 'Enterprise Immersion Day'] },
              { days: 'Day 6', phase: 'Nusa Penida', items: ['Private boat from Sanur', 'Manta ray snorkeling', 'Kelingking Beach'] },
              { days: 'Days 7–8', phase: 'Canggu', items: ['Founder Session', 'Surf Lessons', 'Luna Beach Club'] },
              { days: 'Day 9', phase: 'Uluwatu', items: ['Uluwatu Temple + Kecak', 'Savaya Closing Night', ''] },
              { days: 'Day 10', phase: 'Departure', items: ['Breakfast', 'Airport Transfers', ''] },
            ].map((p, i) => (
              <div key={i} className="flex-shrink-0 w-48 md:w-auto border-r last:border-r-0 border-[#e8e4dc] px-6 first:pl-0 last:pr-0">
                <p className="text-xs text-[#bbb] font-medium mb-1">{p.days}</p>
                <p className="text-xs font-bold text-[#c2410c] uppercase tracking-wide mb-3">{p.phase}</p>
                <ul className="space-y-1.5">
                  {p.items.filter(Boolean).map((item, j) => <li key={j} className="text-xs text-[#777] leading-snug">{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INCLUDED + PRICING */}
      <section id="included" className="py-24 md:py-32 px-6">
        <motion.div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-start" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}>
          <div>
            <motion.p variants={fadeUp} transition={fadeTransition} className="text-xs text-[#c2410c] uppercase tracking-widest font-semibold mb-4">What&apos;s Included</motion.p>
            <motion.h2 variants={fadeUp} transition={fadeTransition} className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">Everything except the flight.</motion.h2>
            <motion.p variants={fadeUp} transition={fadeTransition} className="text-[#777] text-lg leading-relaxed mb-10">Book your flight to Denpasar (DPS). We handle everything the moment you land.</motion.p>

            <motion.ul variants={stagger} className="space-y-3">
              {[
                'All accommodation (Ubud · Canggu · Uluwatu)',
                'Private chef — breakfast daily + 7 dinners',
                'Fine dining × 2 (Locavore + Merah Putih)',
                'All activity and entrance fees',
                'Private boat charter — Nusa Penida',
                'All inter-city and airport transfers',
                'Enterprise immersion + founder session',
                'On-site masseuse — book your own slots',
                'Dedicated concierge throughout',
                'SideQuest sarong (yes, this matters)',
              ].map((item, i) => (
                <motion.li key={i} variants={fadeUp} transition={fadeTransition} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#c2410c]/10 flex items-center justify-center mt-0.5 shrink-0">
                    <Check className="w-3 h-3 text-[#c2410c]" />
                  </div>
                  <span className="text-[#555] leading-snug">{item}</span>
                </motion.li>
              ))}
            </motion.ul>
          </div>

          <motion.div variants={fadeUp} transition={fadeTransition} className="md:sticky md:top-24">
            <div className="rounded-2xl border-2 border-[#c2410c]/25 bg-white p-8 md:p-10 shadow-sm">
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-5xl font-bold">$1,550</span>
                <span className="text-[#aaa]">USD</span>
              </div>
              <p className="text-[#aaa] text-sm mb-8">Per person · Flights not included</p>

              <div className="space-y-3 mb-8 pb-8 border-b border-[#f0ebe3]">
                {[
                  ['Dates', 'May 8–17, 2026'],
                  ['Duration', '9 days · 8 nights'],
                  ['Cohort size', '15 people max'],
                  ['Seats remaining', `${SEATS} of 15`],
                ].map(([label, val]) => (
                  <div key={label} className="flex justify-between text-sm">
                    <span className="text-[#aaa]">{label}</span>
                    <span className={`font-semibold ${label === 'Seats remaining' ? 'text-[#c2410c]' : ''}`}>{val}</span>
                  </div>
                ))}
              </div>

              <button onClick={() => setApplyOpen(true)} className="w-full py-4 bg-[#c2410c] text-white font-semibold rounded-full hover:bg-[#a83509] transition-colors">
                Submit Application
              </button>
              <p className="text-center text-xs text-[#bbb] mt-3">We review every application. You&apos;ll hear back within 48 hours.</p>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* QUEST MAP */}
      <section className="py-24 md:py-32 px-6 bg-[#0f0f0f] text-white">
        <motion.div className="max-w-6xl mx-auto" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}>
          <motion.p variants={fadeUp} transition={fadeTransition} className="text-xs text-[#c2410c] uppercase tracking-widest font-semibold mb-4">The Quest Map</motion.p>
          <motion.h2 variants={fadeUp} transition={fadeTransition} className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">
            Bali is the first SideQuest.<br /><span className="text-[#555]">It won&apos;t be the last.</span>
          </motion.h2>
          <motion.p variants={fadeUp} transition={fadeTransition} className="text-[#777] text-lg mb-16 max-w-xl leading-relaxed">
            Every semester, a new cohort. A new country. A new set of people who went somewhere together that changed how they think.
          </motion.p>

          {/* Map */}
          <motion.div variants={fadeUp} transition={fadeTransition} className="relative w-full rounded-2xl overflow-hidden bg-[#0a0a0a] border border-[#1e1e1e]" style={{ paddingBottom: '48%' }}>
            <div className="absolute inset-0" style={{
              backgroundImage: 'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
              backgroundSize: '10% 10%'
            }} />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_50%,rgba(194,65,12,0.04)_0%,transparent_70%)]" />

            {questPins.map((q) => (
              <div
                key={q.id}
                className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                style={{ left: `${q.x}%`, top: `${q.y}%` }}
                onMouseEnter={() => setHoveredPin(q.id)}
                onMouseLeave={() => setHoveredPin(null)}
              >
                <div className={`relative flex items-center justify-center ${q.status === 'open' ? 'w-4 h-4' : 'w-2.5 h-2.5'}`}>
                  {q.status === 'open' && <div className="absolute inset-0 rounded-full bg-[#c2410c] animate-ping-slow opacity-50" />}
                  <div className={`rounded-full z-10 ${q.status === 'open' ? 'w-4 h-4 bg-[#c2410c]' : 'w-2.5 h-2.5 bg-[#333]'}`} />
                </div>

                {hoveredPin === q.id && (
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
                    <div className="bg-white text-[#1a1a1a] rounded-lg px-3 py-2 shadow-2xl text-xs whitespace-nowrap">
                      <p className="font-bold">{q.name}</p>
                      <p className={q.status === 'open' ? 'text-[#c2410c] font-semibold' : 'text-[#888]'}>{q.tagline}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Legend */}
            <div className="absolute bottom-4 left-4 flex items-center gap-4 text-xs text-[#555]">
              <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-[#c2410c]" /><span>Open</span></div>
              <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-[#333]" /><span>Coming soon</span></div>
            </div>
          </motion.div>

          {/* Notify */}
          <motion.div variants={fadeUp} transition={fadeTransition} className="mt-10 max-w-md">
            {!notifyDone ? (
              <>
                <p className="text-[#666] text-sm mb-4">Be first to know when a new SideQuest drops.</p>
                <form onSubmit={(e) => { e.preventDefault(); setNotifyDone(true) }} className="flex gap-3">
                  <input type="email" required placeholder="your@email.com" className="flex-1 px-4 py-3 rounded-full bg-[#1a1a1a] border border-[#2a2a2a] text-white placeholder-[#555] text-sm focus:outline-none focus:border-[#c2410c] transition-colors" />
                  <button type="submit" className="px-5 py-3 bg-white text-[#1a1a1a] font-semibold rounded-full text-sm hover:bg-[#f0ebe3] transition-colors whitespace-nowrap">Notify me</button>
                </form>
              </>
            ) : (
              <div className="flex items-center gap-2 text-[#555]">
                <Check className="w-4 h-4 text-[#c2410c]" />
                <span className="text-sm">You&apos;re on the list.</span>
              </div>
            )}
          </motion.div>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 px-6 border-t border-[#e8e4dc]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-bold text-lg mb-1">SideQuest</p>
            <p className="text-sm text-[#aaa]">A Metastart venture · thesidequest.co</p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-sm text-[#aaa]">
            <a href="mailto:hello@thesidequest.co" className="hover:text-[#1a1a1a] transition-colors">hello@thesidequest.co</a>
            <a href="https://instagram.com/thesidequest" target="_blank" rel="noopener noreferrer" className="hover:text-[#1a1a1a] transition-colors">Instagram</a>
            <button onClick={() => setApplyOpen(true)} className="hover:text-[#c2410c] transition-colors font-semibold">Apply for Bali →</button>
          </div>
        </div>
      </footer>

      {/* APPLY MODAL */}
      <AnimatePresence>
        {applyOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={(e) => { if (e.target === e.currentTarget) setApplyOpen(false) }}
          >
            <motion.div
              initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 40 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-lg bg-white rounded-2xl p-8 md:p-10 max-h-[90vh] overflow-y-auto"
            >
              <button onClick={() => setApplyOpen(false)} className="absolute top-5 right-5 p-1.5 rounded-full hover:bg-[#f5f5f5] transition-colors">
                <X className="w-4 h-4 text-[#aaa]" />
              </button>

              {!submitted ? (
                <>
                  <p className="text-xs text-[#c2410c] uppercase tracking-widest font-semibold mb-2">Bali 2026</p>
                  <h2 className="text-2xl font-bold mb-2">Apply for SideQuest</h2>
                  <p className="text-[#888] text-sm leading-relaxed mb-8">{SEATS} seats remaining. We review every application and reply within 48 hours.</p>

                  <form onSubmit={handleApply} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      {['firstName', 'lastName'].map((n) => (
                        <div key={n}>
                          <label className="block text-xs font-semibold text-[#666] uppercase tracking-wide mb-1.5">{n === 'firstName' ? 'First name' : 'Last name'}</label>
                          <input name={n} required className="w-full px-4 py-3 rounded-xl border border-[#e8e4dc] focus:outline-none focus:border-[#c2410c] text-sm transition-colors" placeholder={n === 'firstName' ? 'Maya' : 'Patel'} />
                        </div>
                      ))}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#666] uppercase tracking-wide mb-1.5">Email</label>
                      <input name="email" type="email" required className="w-full px-4 py-3 rounded-xl border border-[#e8e4dc] focus:outline-none focus:border-[#c2410c] text-sm transition-colors" placeholder="maya@wharton.upenn.edu" />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#666] uppercase tracking-wide mb-1.5">School</label>
                      <select name="school" required className="w-full px-4 py-3 rounded-xl border border-[#e8e4dc] focus:outline-none focus:border-[#c2410c] text-sm bg-white text-[#1a1a1a] transition-colors">
                        <option value="">Select your school</option>
                        {['Wharton (UPenn)', 'Harvard Business School', 'Stanford GSB', 'Chicago Booth', 'Columbia Business School', 'Kellogg (Northwestern)', 'Tuck (Dartmouth)', 'Other'].map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#666] uppercase tracking-wide mb-1.5">MBA Year</label>
                      <select name="year" className="w-full px-4 py-3 rounded-xl border border-[#e8e4dc] focus:outline-none focus:border-[#c2410c] text-sm bg-white text-[#1a1a1a] transition-colors">
                        <option value="">Select year</option>
                        {['MBA 2026', 'MBA 2027', 'MBA 2028', 'Alumni'].map(y => <option key={y} value={y}>{y}</option>)}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#666] uppercase tracking-wide mb-1.5">
                        Why do you want to join this cohort? <span className="normal-case font-normal text-[#bbb]">(optional)</span>
                      </label>
                      <textarea name="why" rows={3} className="w-full px-4 py-3 rounded-xl border border-[#e8e4dc] focus:outline-none focus:border-[#c2410c] text-sm transition-colors resize-none" placeholder="One or two sentences is plenty." />
                    </div>

                    <button type="submit" disabled={submitting} className="w-full py-4 bg-[#c2410c] text-white font-semibold rounded-full hover:bg-[#a83509] transition-colors disabled:opacity-60 mt-2">
                      {submitting ? 'Submitting...' : 'Submit Application'}
                    </button>
                  </form>
                </>
              ) : (
                <div className="py-8 text-center">
                  <div className="w-14 h-14 rounded-full bg-[#c2410c]/10 flex items-center justify-center mx-auto mb-6">
                    <Check className="w-7 h-7 text-[#c2410c]" />
                  </div>
                  <h2 className="text-2xl font-bold mb-3">Application received.</h2>
                  <p className="text-[#888] leading-relaxed max-w-sm mx-auto">We&apos;ll review your application and get back to you within 48 hours. Check your inbox.</p>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
