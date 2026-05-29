'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Shield, Trophy, Target, User, Dumbbell, Users, ArrowRight } from 'lucide-react'
import { fadeUp, scaleIn, stagger } from '@/lib/animations'

const programs = [
  {
    icon: Shield,
    title: 'Kids Karate',
    tag: 'Ages 3–12',
    description:
      'A fun, structured program designed to introduce young children to martial arts fundamentals — building focus, coordination, and confidence from the very first class.',
    color: '#dc2626',
  },
  {
    icon: Trophy,
    title: 'WKF Olympic Karate',
    tag: 'Competitive',
    description:
      'Train in the Olympic discipline of Karate under World Karate Federation standards. Ideal for students looking to compete at regional, national, or international levels.',
    color: '#c9a84c',
  },
  {
    icon: Target,
    title: 'Self-Defense Training',
    tag: 'All Ages',
    description:
      'Practical, real-world self-defense techniques grounded in martial arts principles. Build situational awareness, reaction time, and the confidence to stay safe.',
    color: '#dc2626',
  },
  {
    icon: User,
    title: 'Personal Training',
    tag: 'Private Sessions',
    description:
      'One-on-one sessions tailored to your specific goals — whether you want to accelerate belt progression, refine technique, or prepare for competition.',
    color: '#c9a84c',
  },
  {
    icon: Dumbbell,
    title: 'Fitness & Conditioning',
    tag: 'All Levels',
    description:
      'Martial-arts-based fitness training that improves strength, flexibility, endurance, and agility. A full-body workout rooted in discipline and athletic performance.',
    color: '#dc2626',
  },
  {
    icon: Users,
    title: 'Adult Martial Arts',
    tag: 'Beginner–Advanced',
    description:
      'Group classes for adults at every level. Train alongside a motivated community, develop mental resilience, and experience the lifelong benefits of martial arts.',
    color: '#c9a84c',
  },
]

export default function Programs() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      ref={ref}
      id="programs"
      className="section-spacing"
      style={{ background: '#0a0a0a', position: 'relative', overflow: 'hidden' }}
    >
      {/* Background accent */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(220,38,38,0.3), transparent)',
      }} />

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          style={{ marginBottom: '72px', maxWidth: '640px' }}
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
            gap: '12px',
          }}>
            <span style={{ display: 'inline-block', width: '28px', height: '1px', background: '#dc2626' }} />
            Training Programs
          </p>
          <h2 style={{
            fontFamily: 'var(--font-bebas), Impact, sans-serif',
            fontSize: 'clamp(2.8rem, 6vw, 5.5rem)',
            lineHeight: '0.95',
            letterSpacing: '0.02em',
            color: '#f5f2ee',
            marginBottom: '20px',
          }}>
            FIND YOUR
            <br />
            <span style={{ color: '#dc2626' }}>TRAINING PATH.</span>
          </h2>
          <p style={{
            fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
            fontSize: '1rem',
            color: '#6b6b6b',
            lineHeight: '1.7',
          }}>
            We offer a range of programs for every age, skill level, and goal.
            Whatever your starting point — we have a path for you.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 340px), 1fr))',
            gap: '24px',
          }}
        >
          {programs.map((program) => {
            const Icon = program.icon
            return (
              <motion.div
                key={program.title}
                variants={scaleIn}
                whileHover={{ y: -6, transition: { duration: 0.3 } }}
                className="border-crimson-glow"
                style={{
                  background: '#141414',
                  borderRadius: '6px',
                  padding: '36px 32px',
                  position: 'relative',
                  overflow: 'hidden',
                  cursor: 'default',
                  transition: 'background 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.background = '#191919'
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.background = '#141414'
                }}
              >
                {/* Top accent line */}
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '2px',
                  background: `linear-gradient(90deg, ${program.color}, transparent)`,
                  opacity: 0,
                  transition: 'opacity 0.4s ease',
                }} className="card-accent-line" />

                {/* Icon + Tag */}
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '24px' }}>
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '6px',
                    background: `rgba(${program.color === '#dc2626' ? '220,38,38' : '201,168,76'}, 0.1)`,
                    border: `1px solid rgba(${program.color === '#dc2626' ? '220,38,38' : '201,168,76'}, 0.2)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <Icon size={22} color={program.color} />
                  </div>
                  <span style={{
                    fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
                    fontSize: '0.65rem',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: program.color,
                    border: `1px solid ${program.color}33`,
                    padding: '4px 10px',
                    borderRadius: '2px',
                  }}>
                    {program.tag}
                  </span>
                </div>

                {/* Title */}
                <h3 style={{
                  fontFamily: 'var(--font-bebas), Impact, sans-serif',
                  fontSize: '1.6rem',
                  letterSpacing: '0.04em',
                  color: '#f5f2ee',
                  marginBottom: '12px',
                  lineHeight: 1.1,
                }}>
                  {program.title}
                </h3>

                {/* Description */}
                <p style={{
                  fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
                  fontSize: '0.88rem',
                  lineHeight: '1.75',
                  color: '#6b6b6b',
                  marginBottom: '28px',
                }}>
                  {program.description}
                </p>

                {/* Learn more */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: program.color,
                }}>
                  Learn More
                  <ArrowRight size={14} />
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          style={{ textAlign: 'center', marginTop: '64px' }}
        >
          <p style={{
            fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
            fontSize: '0.95rem',
            color: '#6b6b6b',
            marginBottom: '24px',
          }}>
            Not sure which program is right for you or your child?
          </p>
          <a
            href="tel:+17472647919"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '14px 32px',
              background: 'transparent',
              color: '#f5f2ee',
              border: '1px solid rgba(245,242,238,0.2)',
              borderRadius: '4px',
              fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
              fontSize: '0.85rem',
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              transition: 'border-color 0.3s ease, background 0.3s ease',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.borderColor = '#dc2626'
              ;(e.currentTarget as HTMLAnchorElement).style.color = '#dc2626'
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(245,242,238,0.2)'
              ;(e.currentTarget as HTMLAnchorElement).style.color = '#f5f2ee'
            }}
          >
            Call Us for a Free Consultation
            <ArrowRight size={15} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
