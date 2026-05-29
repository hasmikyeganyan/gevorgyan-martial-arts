'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Shield, Users, Star, Zap } from 'lucide-react'
import { fadeUp, slideLeft, slideRight, stagger } from '@/lib/animations'

interface AboutProps {
  aboutImage: string | null
}

const highlights = [
  { icon: Shield, text: 'Certified Professional Coaches' },
  { icon: Users, text: 'Training for All Ages — Starting from Age 3' },
  { icon: Star, text: 'Values-Based Martial Arts Philosophy' },
  { icon: Zap, text: 'All Skill Levels Welcome' },
]

export default function About({ aboutImage }: AboutProps) {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      ref={ref}
      id="about"
      className="section-spacing"
      style={{ background: '#0a0a0a', position: 'relative', overflow: 'hidden' }}
    >
      {/* Background watermark */}
      <div style={{
        position: 'absolute',
        top: '50%',
        right: '-2%',
        transform: 'translateY(-50%)',
        fontFamily: 'var(--font-bebas), Impact, sans-serif',
        fontSize: 'clamp(8rem, 20vw, 18rem)',
        color: 'rgba(255,255,255,0.015)',
        lineHeight: 1,
        userSelect: 'none',
        pointerEvents: 'none',
        letterSpacing: '-0.02em',
      }}>
        GMA
      </div>

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', position: 'relative' }}>
        {/* Section Label */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          style={{ marginBottom: '64px' }}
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
            About the Academy
          </p>
          <h2 style={{
            fontFamily: 'var(--font-bebas), Impact, sans-serif',
            fontSize: 'clamp(2.8rem, 6vw, 5.5rem)',
            lineHeight: '0.95',
            letterSpacing: '0.02em',
            color: '#f5f2ee',
          }}>
            WHERE CHAMPIONS
            <br />
            <span style={{ color: '#dc2626' }}>ARE BUILT.</span>
          </h2>
        </motion.div>

        {/* Two-column layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 480px), 1fr))',
          gap: '80px',
          alignItems: 'center',
        }}>
          {/* Left: Text */}
          <motion.div
            variants={slideLeft}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            <p style={{
              fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
              fontSize: '1.05rem',
              lineHeight: '1.8',
              color: '#9a9a9a',
              marginBottom: '24px',
            }}>
              At Gevorgyan Martial Arts Academy, we believe martial arts is about more than
              physical technique. It&apos;s a lifelong practice that shapes character,
              sharpens the mind, and builds unshakeable confidence in students of all ages.
            </p>
            <p style={{
              fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
              fontSize: '1.05rem',
              lineHeight: '1.8',
              color: '#9a9a9a',
              marginBottom: '40px',
            }}>
              Our academy welcomes children, teenagers, and adults into a structured,
              supportive environment where respect, discipline, and personal growth are
              taught alongside every kick and kata. Trusted by families across the
              Los Angeles area.
            </p>

            {/* Highlight bullets */}
            <motion.div
              variants={stagger}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '40px' }}
            >
              {highlights.map(({ icon: Icon, text }) => (
                <motion.div
                  key={text}
                  variants={fadeUp}
                  style={{ display: 'flex', alignItems: 'center', gap: '14px' }}
                >
                  <div style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '4px',
                    background: 'rgba(220,38,38,0.1)',
                    border: '1px solid rgba(220,38,38,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    <Icon size={16} color="#dc2626" />
                  </div>
                  <span style={{
                    fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
                    fontSize: '0.92rem',
                    color: '#d4d4d4',
                    fontWeight: 500,
                  }}>
                    {text}
                  </span>
                </motion.div>
              ))}
            </motion.div>

            {/* Quote block */}
            <div style={{
              borderLeft: '3px solid #c9a84c',
              paddingLeft: '20px',
              marginTop: '8px',
            }}>
              <p style={{
                fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
                fontSize: '1rem',
                fontStyle: 'italic',
                color: '#c9a84c',
                lineHeight: '1.7',
              }}>
                &ldquo;The true aim of martial arts is not the perfection of a physical technique,
                but the perfection of character.&rdquo;
              </p>
              <p style={{
                fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
                fontSize: '0.72rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: '#6b6b6b',
                marginTop: '10px',
              }}>
                — Gichin Funakoshi, Founder of Shotokan Karate
              </p>
            </div>
          </motion.div>

          {/* Right: Image */}
          <motion.div
            variants={slideRight}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            style={{ position: 'relative' }}
          >
            <motion.div
              className="group"
              whileHover={{ scale: 1.01, transition: { duration: 0.4 } }}
              style={{ position: 'relative', aspectRatio: '4/5', borderRadius: '4px', overflow: 'hidden', cursor: 'default' }}
            >
              {aboutImage ? (
                <Image
                  src={aboutImage}
                  alt="Martial arts training at Gevorgyan Academy"
                  fill
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              ) : (
                <div style={{
                  width: '100%',
                  height: '100%',
                  background: 'linear-gradient(135deg, #141414 0%, #252525 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{
                      fontFamily: 'var(--font-bebas), Impact, sans-serif',
                      fontSize: '4rem',
                      color: 'rgba(220,38,38,0.3)',
                    }}>GMA</div>
                  </div>
                </div>
              )}
              {/* Base gradient */}
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(10,10,10,0.5) 0%, transparent 55%)',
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
              {/* Academy label on hover */}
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

            {/* Crimson corner accents */}
            <div style={{
              position: 'absolute',
              top: '-8px',
              right: '-8px',
              width: '50px',
              height: '50px',
              borderTop: '2px solid #dc2626',
              borderRight: '2px solid #dc2626',
              borderRadius: '0 4px 0 0',
            }} />
            <div style={{
              position: 'absolute',
              bottom: '-8px',
              left: '-8px',
              width: '50px',
              height: '50px',
              borderBottom: '2px solid #dc2626',
              borderLeft: '2px solid #dc2626',
              borderRadius: '0 0 0 4px',
            }} />

            {/* Stats badge */}
            <div style={{
              position: 'absolute',
              bottom: '24px',
              right: '-20px',
              background: '#dc2626',
              padding: '16px 22px',
              borderRadius: '4px',
              boxShadow: '0 8px 30px rgba(0,0,0,0.5)',
            }} className="hidden lg:block">
              <div style={{
                fontFamily: 'var(--font-bebas), Impact, sans-serif',
                fontSize: '2rem',
                color: '#fff',
                lineHeight: 1,
              }}>AGE 3+</div>
              <div style={{
                fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
                fontSize: '0.65rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.75)',
                marginTop: '4px',
              }}>All Welcome</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
