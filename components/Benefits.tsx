'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Star, Brain, Heart, ShieldCheck } from 'lucide-react'
import { fadeUp, scaleIn, staggerFast } from '@/lib/animations'

const benefits = [
  {
    icon: Star,
    title: 'Builds Confidence',
    description:
      'Children develop genuine self-belief through mastery, belt progression, and the encouragement of a supportive coaching team. They walk taller — in class and in life.',
    stat: '★ Confidence',
  },
  {
    icon: Brain,
    title: 'Improves Focus & Discipline',
    description:
      'The structured nature of martial arts trains young minds to concentrate, follow instructions, and persist through challenges — skills that directly improve school performance.',
    stat: '★ Discipline',
  },
  {
    icon: Heart,
    title: 'Respect & Self-Control',
    description:
      'Every class reinforces the core martial arts values of respect for instructors, peers, and self. Students learn to manage emotions and treat others with courtesy.',
    stat: '★ Respect',
  },
  {
    icon: ShieldCheck,
    title: 'Safe & Structured Environment',
    description:
      'Our academy provides a welcoming, supervised space where every student is seen, supported, and challenged appropriately for their age and ability level.',
    stat: '★ Safety',
  },
]

export default function Benefits() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      ref={ref}
      id="benefits"
      className="section-spacing"
      style={{
        background: 'linear-gradient(180deg, #0a0a0a 0%, #0f0f0f 50%, #0a0a0a 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background pattern */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.025) 1px, transparent 0)',
        backgroundSize: '40px 40px',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', position: 'relative' }}>
        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          style={{ textAlign: 'center', marginBottom: '72px' }}
        >
          <p style={{
            fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
            fontSize: '0.7rem',
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            color: '#dc2626',
            marginBottom: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
          }}>
            <span style={{ display: 'inline-block', width: '28px', height: '1px', background: '#dc2626' }} />
            For Parents
            <span style={{ display: 'inline-block', width: '28px', height: '1px', background: '#dc2626' }} />
          </p>
          <h2 style={{
            fontFamily: 'var(--font-bebas), Impact, sans-serif',
            fontSize: 'clamp(2.8rem, 6vw, 5.5rem)',
            lineHeight: '0.95',
            letterSpacing: '0.02em',
            color: '#f5f2ee',
            marginBottom: '20px',
          }}>
            WHY MARTIAL ARTS
            <br />
            <span style={{ color: '#dc2626' }}>TRANSFORMS KIDS.</span>
          </h2>
          <p style={{
            fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
            fontSize: '1rem',
            color: '#6b6b6b',
            lineHeight: '1.7',
            maxWidth: '540px',
            margin: '0 auto',
          }}>
            Parents choose Gevorgyan Martial Arts Academy because they see real, lasting
            changes in their children — on and off the mat.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={staggerFast}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 260px), 1fr))',
            gap: '24px',
          }}
        >
          {benefits.map((benefit) => {
            const Icon = benefit.icon
            return (
              <motion.div
                key={benefit.title}
                variants={scaleIn}
                whileHover={{ y: -6, transition: { duration: 0.3 } }}
                style={{
                  background: '#141414',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: '6px',
                  padding: '36px 28px',
                  textAlign: 'center',
                  transition: 'border-color 0.4s ease, box-shadow 0.4s ease, background 0.3s ease',
                  cursor: 'default',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLDivElement
                  el.style.borderColor = 'rgba(201,168,76,0.35)'
                  el.style.boxShadow = '0 0 30px rgba(201,168,76,0.06), 0 20px 50px rgba(0,0,0,0.4)'
                  el.style.background = '#191919'
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLDivElement
                  el.style.borderColor = 'rgba(255,255,255,0.06)'
                  el.style.boxShadow = 'none'
                  el.style.background = '#141414'
                }}
              >
                {/* Icon */}
                <div style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  background: 'rgba(201,168,76,0.08)',
                  border: '1px solid rgba(201,168,76,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 24px',
                }}>
                  <Icon size={26} color="#c9a84c" />
                </div>

                {/* Title */}
                <h3 style={{
                  fontFamily: 'var(--font-bebas), Impact, sans-serif',
                  fontSize: '1.5rem',
                  letterSpacing: '0.04em',
                  color: '#f5f2ee',
                  marginBottom: '14px',
                  lineHeight: 1.1,
                }}>
                  {benefit.title}
                </h3>

                {/* Description */}
                <p style={{
                  fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
                  fontSize: '0.87rem',
                  lineHeight: '1.75',
                  color: '#6b6b6b',
                }}>
                  {benefit.description}
                </p>

                {/* Divider */}
                <div style={{
                  width: '40px',
                  height: '1px',
                  background: 'rgba(201,168,76,0.3)',
                  margin: '20px auto 0',
                }} />
              </motion.div>
            )
          })}
        </motion.div>

        {/* Parent reassurance banner */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          style={{
            marginTop: '64px',
            padding: '36px 40px',
            background: 'rgba(220,38,38,0.05)',
            border: '1px solid rgba(220,38,38,0.12)',
            borderRadius: '6px',
            display: 'flex',
            alignItems: 'center',
            gap: '24px',
            flexWrap: 'wrap',
          }}
        >
          <ShieldCheck size={36} color="#dc2626" style={{ flexShrink: 0 }} />
          <div>
            <h4 style={{
              fontFamily: 'var(--font-bebas), Impact, sans-serif',
              fontSize: '1.5rem',
              letterSpacing: '0.04em',
              color: '#f5f2ee',
              marginBottom: '6px',
            }}>
              A Place Parents Trust
            </h4>
            <p style={{
              fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
              fontSize: '0.9rem',
              color: '#6b6b6b',
              lineHeight: '1.6',
              maxWidth: '680px',
            }}>
              Our instructors are professional, experienced, and genuinely invested in every student&apos;s success.
              Classes are structured with clear boundaries, positive reinforcement, and a zero-tolerance policy
              for bullying or unsafe behavior.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
