'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useInView } from 'framer-motion'
import { Award, Baby, BookOpen, Users, BarChart2 } from 'lucide-react'
import { fadeUp, slideLeft, slideRight, stagger } from '@/lib/animations'

const features = [
  {
    icon: Award,
    title: 'Professional Coaching',
    description:
      'Certified instructors with years of competitive and teaching experience. Every class is led with expertise, patience, and genuine care for each student.',
    number: '01',
  },
  {
    icon: Baby,
    title: 'Starting Age 3+',
    description:
      'Our youngest programs are specifically designed for toddlers and preschoolers — age-appropriate, fun, and effective in building early motor skills and discipline.',
    number: '02',
  },
  {
    icon: BookOpen,
    title: 'Values-Based Training',
    description:
      'Every session reinforces respect, humility, perseverance, and personal integrity — the core values of martial arts that extend far beyond the training floor.',
    number: '03',
  },
  {
    icon: Users,
    title: 'Supportive Community',
    description:
      'Join a family of students and parents who encourage each other, celebrate milestones together, and create a genuinely welcoming atmosphere for everyone.',
    number: '04',
  },
  {
    icon: BarChart2,
    title: 'All Skill Levels',
    description:
      'Whether you\'ve never stepped on a mat or you\'re a seasoned competitor, our programs are structured to meet you exactly where you are and push you further.',
    number: '05',
  },
]

export default function WhyChooseUs() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      ref={ref}
      id="why-choose-us"
      className="section-spacing"
      style={{ background: '#0a0a0a', position: 'relative', overflow: 'hidden' }}
    >
      {/* Background accent */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '30%',
        transform: 'translate(-50%, -50%)',
        width: '600px',
        height: '600px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(220,38,38,0.04) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', position: 'relative' }}>

        {/* Two-column layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 480px), 1fr))',
          gap: '72px',
          alignItems: 'start',
        }}>

          {/* LEFT: Header + Features + Badges */}
          <div>
            {/* Header */}
            <motion.div
              variants={slideLeft}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              style={{ marginBottom: '48px' }}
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
                Why Choose Us
              </p>
              <h2 style={{
                fontFamily: 'var(--font-bebas), Impact, sans-serif',
                fontSize: 'clamp(2.8rem, 6vw, 5.5rem)',
                lineHeight: '0.95',
                letterSpacing: '0.02em',
                color: '#f5f2ee',
              }}>
                THE GEVORGYAN
                <br />
                <span style={{ color: '#dc2626' }}>DIFFERENCE.</span>
              </h2>
            </motion.div>

            {/* Features list */}
            <motion.div
              variants={stagger}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              style={{ display: 'flex', flexDirection: 'column' }}
            >
              {features.map((feature, i) => {
                const Icon = feature.icon
                return (
                  <motion.div
                    key={feature.title}
                    variants={fadeUp}
                    whileHover={{ x: 6, transition: { duration: 0.3 } }}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '56px 1fr',
                      gap: '24px',
                      padding: '24px 0',
                      borderBottom: i < features.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                      alignItems: 'flex-start',
                      cursor: 'default',
                    }}
                  >
                    {/* Number */}
                    <div style={{
                      fontFamily: 'var(--font-bebas), Impact, sans-serif',
                      fontSize: '2.8rem',
                      color: 'rgba(220,38,38,0.15)',
                      lineHeight: 1,
                      letterSpacing: '0.02em',
                      paddingTop: '2px',
                    }}>
                      {feature.number}
                    </div>

                    {/* Content */}
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                        <div style={{
                          width: '34px',
                          height: '34px',
                          borderRadius: '4px',
                          background: 'rgba(220,38,38,0.08)',
                          border: '1px solid rgba(220,38,38,0.15)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}>
                          <Icon size={16} color="#dc2626" />
                        </div>
                        <h3 style={{
                          fontFamily: 'var(--font-bebas), Impact, sans-serif',
                          fontSize: '1.4rem',
                          letterSpacing: '0.04em',
                          color: '#f5f2ee',
                          lineHeight: 1,
                        }}>
                          {feature.title}
                        </h3>
                      </div>
                      <p style={{
                        fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
                        fontSize: '0.88rem',
                        lineHeight: '1.7',
                        color: '#6b6b6b',
                      }}>
                        {feature.description}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </motion.div>

            {/* Badges */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              style={{ marginTop: '36px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}
            >
              {['WKF Karate', 'Kids & Adults', 'Ages 3+', 'All Levels', 'Los Angeles'].map((badge) => (
                <span key={badge} style={{
                  fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
                  fontSize: '0.65rem',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: '#9a9a9a',
                  border: '1px solid rgba(255,255,255,0.08)',
                  padding: '6px 14px',
                  borderRadius: '2px',
                }}>
                  {badge}
                </span>
              ))}
            </motion.div>
          </div>

          {/* RIGHT: Photo */}
          <motion.div
            variants={slideRight}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            style={{ position: 'relative' }}
          >
            <motion.div
              className="group"
              whileHover={{ scale: 1.01, transition: { duration: 0.4 } }}
              style={{
                position: 'relative',
                aspectRatio: '4/5',
                borderRadius: '4px',
                overflow: 'hidden',
                cursor: 'default',
              }}
            >
              <Image
                src="/images/g15.jpg"
                alt="Training at Gevorgyan Martial Arts Academy"
                fill
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Base gradient */}
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(10,10,10,0.55) 0%, transparent 55%)',
              }} />
              {/* Crimson overlay on hover */}
              <div
                className="group-hover:opacity-100"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(135deg, rgba(220,38,38,0.18) 0%, transparent 60%)',
                  opacity: 0,
                  transition: 'opacity 0.5s ease',
                }}
              />
              {/* Label on hover */}
              <div
                className="group-hover:opacity-100 group-hover:translate-y-0"
                style={{
                  position: 'absolute',
                  bottom: '20px',
                  left: '20px',
                  opacity: 0,
                  transform: 'translateY(8px)',
                  transition: 'opacity 0.4s ease, transform 0.4s ease',
                }}
              >
                <span style={{
                  fontFamily: 'var(--font-bebas), Impact, sans-serif',
                  fontSize: '1rem',
                  letterSpacing: '0.15em',
                  color: '#f5f2ee',
                }}>
                  Gevorgyan Martial Arts Academy
                </span>
              </div>
            </motion.div>

            {/* Corner accents */}
            <div style={{
              position: 'absolute',
              top: '-8px',
              right: '-8px',
              width: '44px',
              height: '44px',
              borderTop: '2px solid #dc2626',
              borderRight: '2px solid #dc2626',
              borderRadius: '0 4px 0 0',
            }} />
            <div style={{
              position: 'absolute',
              bottom: '-8px',
              left: '-8px',
              width: '44px',
              height: '44px',
              borderBottom: '2px solid #dc2626',
              borderLeft: '2px solid #dc2626',
              borderRadius: '0 0 0 4px',
            }} />
          </motion.div>

        </div>
      </div>
    </section>
  )
}
