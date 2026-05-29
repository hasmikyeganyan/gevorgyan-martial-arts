'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ChevronDown, ArrowRight } from 'lucide-react'
import InstagramIcon from '@/components/InstagramIcon'

interface HeroProps {
  heroImage: string | null
}

const ease = [0.25, 0.46, 0.45, 0.94] as [number, number, number, number]

export default function Hero({ heroImage }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      ref={containerRef}
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100svh',
        overflow: 'hidden',
        background: '#0a0a0a',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        /* push content below fixed navbar (72px) + comfortable breathing room */
        paddingTop: 'calc(72px + 40px)',
        paddingBottom: '80px',
      }}
    >
      {/* Background Image with Parallax */}
      <motion.div style={{ position: 'absolute', inset: 0, y: bgY }}>
        {heroImage ? (
          <Image
            src={heroImage}
            alt="Gevorgyan Martial Arts Academy Training"
            fill
            className="object-cover object-center"
            priority
            quality={90}
          />
        ) : (
          <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, #141414 0%, #0a0a0a 100%)' }} />
        )}
      </motion.div>

      {/* Dark Overlays */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(to right, rgba(10,10,10,0.92) 0%, rgba(10,10,10,0.7) 55%, rgba(10,10,10,0.25) 100%)',
      }} />
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(to top, rgba(10,10,10,0.85) 0%, transparent 45%)',
      }} />
      {/* Extra top gradient to ensure nav area stays readable */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '160px',
        background: 'linear-gradient(to bottom, rgba(10,10,10,0.6) 0%, transparent 100%)',
      }} />

      {/* Ambient Glow Orbs */}
      <div style={{
        position: 'absolute',
        top: '25%',
        left: '-8%',
        width: '500px',
        height: '500px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(220,38,38,0.1) 0%, transparent 70%)',
        animation: 'glowPulse 4s ease-in-out infinite',
        pointerEvents: 'none',
      }} />

      {/* Main Content */}
      <motion.div
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 24px',
          opacity,
        }}
      >
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease }}
          style={{
            fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
            fontSize: '0.7rem',
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            color: '#dc2626',
            marginBottom: '16px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <span style={{ display: 'inline-block', width: '28px', height: '1px', background: '#dc2626' }} />
          Gevorgyan Martial Arts Academy · Los Angeles
        </motion.p>

        {/* Headline — tighter size so all 4 lines fit comfortably */}
        {['BUILD', 'DISCIPLINE.', 'CONFIDENCE.', 'STRENGTH.'].map((word, i) => (
          <div key={word} style={{ overflow: 'hidden', marginBottom: i < 3 ? '2px' : '28px' }}>
            <motion.h1
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1.0, delay: 0.45 + i * 0.12, ease }}
              style={{
                fontFamily: 'var(--font-bebas), Impact, sans-serif',
                fontSize: 'clamp(2.8rem, 8vw, 7.5rem)',
                lineHeight: '0.95',
                letterSpacing: '0.02em',
                color: i === 1 ? '#dc2626' : '#f5f2ee',
                margin: 0,
              }}
            >
              {word}
            </motion.h1>
          </div>
        ))}

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0, ease }}
          style={{
            fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
            fontSize: 'clamp(0.85rem, 1.6vw, 1rem)',
            color: '#9a9a9a',
            maxWidth: '440px',
            lineHeight: '1.75',
            marginBottom: '36px',
          }}
        >
          Professional martial arts training for kids and adults. Accepting students
          from age 3 — karate, self-defense, and more in a safe, family-friendly environment.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.15, ease }}
          style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '48px' }}
        >
          <button
            onClick={scrollToContact}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '14px 28px',
              background: '#dc2626',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
              fontSize: '0.85rem',
              fontWeight: 600,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              transition: 'background 0.3s ease, transform 0.2s ease',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = '#991b1b'
              ;(e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-2px)'
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = '#dc2626'
              ;(e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)'
            }}
          >
            Start Training Today
            <ArrowRight size={15} />
          </button>
          <a
            href="https://www.instagram.com/gevorgyan_martialarts_academy/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '14px 28px',
              background: 'transparent',
              color: '#f5f2ee',
              border: '1px solid rgba(245,242,238,0.25)',
              borderRadius: '4px',
              fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
              fontSize: '0.85rem',
              fontWeight: 500,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              transition: 'border-color 0.3s ease, background 0.3s ease',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(245,242,238,0.6)'
              ;(e.currentTarget as HTMLAnchorElement).style.background = 'rgba(245,242,238,0.05)'
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(245,242,238,0.25)'
              ;(e.currentTarget as HTMLAnchorElement).style.background = 'transparent'
            }}
          >
            <InstagramIcon size={15} />
            View Instagram
          </a>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3, ease }}
          style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}
        >
          {[
            { num: '3+', label: 'Starting Age' },
            { num: '6', label: 'Programs' },
            { num: '100%', label: 'Dedication' },
          ].map((stat) => (
            <div key={stat.label}>
              <div style={{
                fontFamily: 'var(--font-bebas), Impact, sans-serif',
                fontSize: '2rem',
                color: '#dc2626',
                lineHeight: 1,
                letterSpacing: '0.05em',
              }}>
                {stat.num}
              </div>
              <div style={{
                fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
                fontSize: '0.65rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: '#6b6b6b',
                marginTop: '4px',
              }}>
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Vertical Academy Name */}
      <div className="hidden lg:block" style={{
        position: 'absolute',
        right: '28px',
        top: '50%',
        transform: 'translateY(-50%) rotate(90deg)',
        transformOrigin: 'center center',
        fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
        fontSize: '0.6rem',
        letterSpacing: '0.3em',
        textTransform: 'uppercase',
        color: 'rgba(245,242,238,0.18)',
        whiteSpace: 'nowrap',
        zIndex: 10,
      }}>
        Gevorgyan Martial Arts Academy
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        style={{
          position: 'absolute',
          bottom: '24px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '6px',
        }}
      >
        <span style={{
          fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
          fontSize: '0.55rem',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: 'rgba(245,242,238,0.28)',
        }}>
          Scroll
        </span>
        <ChevronDown
          size={16}
          color="rgba(245,242,238,0.35)"
          style={{ animation: 'scrollBounce 2s ease-in-out infinite' }}
        />
      </motion.div>
    </section>
  )
}
