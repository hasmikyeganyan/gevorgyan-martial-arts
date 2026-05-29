'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Phone, MapPin, ArrowRight } from 'lucide-react'
import InstagramIcon from '@/components/InstagramIcon'
import { fadeUp, slideLeft, slideRight, stagger } from '@/lib/animations'

const contactItems = [
  {
    icon: Phone,
    label: 'Phone',
    value: '(747) 264-7919',
    href: 'tel:+17472647919',
    note: 'Call or text anytime',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'North Hollywood, CA',
    href: null,
    note: 'Los Angeles area',
  },
  {
    icon: InstagramIcon,
    label: 'Instagram',
    value: '@gevorgyan_martialarts_academy',
    href: 'https://www.instagram.com/gevorgyan_martialarts_academy/',
    note: 'Follow us for updates',
  },
]

export default function Contact() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      ref={ref}
      id="contact"
      className="section-spacing"
      style={{
        background: 'linear-gradient(180deg, #0a0a0a 0%, #0d0d0d 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background glow */}
      <div style={{
        position: 'absolute',
        bottom: '-20%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '800px',
        height: '400px',
        background: 'radial-gradient(ellipse, rgba(220,38,38,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Top accent */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: '10%',
        right: '10%',
        height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(220,38,38,0.3), transparent)',
      }} />

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', position: 'relative' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 480px), 1fr))',
          gap: '80px',
          alignItems: 'center',
        }}>
          {/* Left: Heading + CTA */}
          <motion.div
            variants={slideLeft}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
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
              Get Started
            </p>
            <h2 style={{
              fontFamily: 'var(--font-bebas), Impact, sans-serif',
              fontSize: 'clamp(2.6rem, 6vw, 5rem)',
              lineHeight: '0.95',
              letterSpacing: '0.02em',
              color: '#f5f2ee',
              marginBottom: '24px',
            }}>
              READY TO BEGIN
              <br />
              YOUR MARTIAL
              <br />
              <span style={{ color: '#dc2626' }}>ARTS JOURNEY?</span>
            </h2>
            <p style={{
              fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
              fontSize: '1rem',
              color: '#6b6b6b',
              lineHeight: '1.7',
              marginBottom: '44px',
              maxWidth: '420px',
            }}>
              Whether you&apos;re enrolling a child or starting your own training,
              our team is ready to answer your questions and help you take the
              first step.
            </p>

            {/* Primary CTAs */}
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '48px' }}>
              <a
                href="tel:+17472647919"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '16px 32px',
                  background: '#dc2626',
                  color: '#fff',
                  textDecoration: 'none',
                  borderRadius: '4px',
                  fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  transition: 'background 0.3s ease, transform 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background = '#991b1b'
                  ;(e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-2px)'
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background = '#dc2626'
                  ;(e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)'
                }}
              >
                <Phone size={16} />
                Call Now
              </a>
              <a
                href="https://www.instagram.com/gevorgyan_martialarts_academy/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '16px 32px',
                  background: 'transparent',
                  color: '#f5f2ee',
                  border: '1px solid rgba(245,242,238,0.2)',
                  borderRadius: '4px',
                  fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
                  fontSize: '0.9rem',
                  fontWeight: 500,
                  letterSpacing: '0.08em',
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
                <InstagramIcon size={16} />
                Message on Instagram
              </a>
            </div>

            {/* Phone number highlight */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              padding: '20px 24px',
              background: 'rgba(220,38,38,0.06)',
              border: '1px solid rgba(220,38,38,0.12)',
              borderRadius: '4px',
              maxWidth: '360px',
            }}>
              <Phone size={20} color="#dc2626" />
              <div>
                <div style={{
                  fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
                  fontSize: '0.65rem',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: '#6b6b6b',
                  marginBottom: '4px',
                }}>
                  Direct Line
                </div>
                <a
                  href="tel:+17472647919"
                  style={{
                    fontFamily: 'var(--font-bebas), Impact, sans-serif',
                    fontSize: '1.5rem',
                    letterSpacing: '0.08em',
                    color: '#f5f2ee',
                    textDecoration: 'none',
                    transition: 'color 0.3s ease',
                  }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = '#dc2626')}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = '#f5f2ee')}
                >
                  (747) 264-7919
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Contact Items */}
          <motion.div
            variants={slideRight}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            <motion.div
              variants={stagger}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}
            >
              {contactItems.map((item) => {
                const Icon = item.icon
                const content = (
                  <motion.div
                    key={item.label}
                    variants={fadeUp}
                    whileHover={{ x: 6, transition: { duration: 0.3 } }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '20px',
                      padding: '28px 24px',
                      background: '#141414',
                      border: '1px solid rgba(255,255,255,0.05)',
                      borderRadius: '6px',
                      textDecoration: 'none',
                      transition: 'border-color 0.3s ease, background 0.3s ease',
                      cursor: item.href ? 'pointer' : 'default',
                    }}
                    onMouseEnter={(e) => {
                      if (item.href) {
                        (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(220,38,38,0.3)'
                        ;(e.currentTarget as HTMLDivElement).style.background = '#191919'
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (item.href) {
                        (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.05)'
                        ;(e.currentTarget as HTMLDivElement).style.background = '#141414'
                      }
                    }}
                  >
                    <div style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '6px',
                      background: 'rgba(220,38,38,0.08)',
                      border: '1px solid rgba(220,38,38,0.15)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}>
                      <Icon size={20} color="#dc2626" />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{
                        fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
                        fontSize: '0.65rem',
                        letterSpacing: '0.15em',
                        textTransform: 'uppercase',
                        color: '#6b6b6b',
                        marginBottom: '4px',
                      }}>
                        {item.label}
                      </div>
                      <div style={{
                        fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
                        fontSize: '1rem',
                        fontWeight: 500,
                        color: '#f5f2ee',
                        marginBottom: '2px',
                      }}>
                        {item.value}
                      </div>
                      <div style={{
                        fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
                        fontSize: '0.78rem',
                        color: '#6b6b6b',
                      }}>
                        {item.note}
                      </div>
                    </div>
                    {item.href && (
                      <ArrowRight size={16} color="rgba(220,38,38,0.5)" />
                    )}
                  </motion.div>
                )

                if (item.href) {
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      style={{ textDecoration: 'none', display: 'block' }}
                    >
                      {content}
                    </a>
                  )
                }
                return content
              })}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
