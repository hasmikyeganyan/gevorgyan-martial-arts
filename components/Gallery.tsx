'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useInView } from 'framer-motion'
import InstagramIcon from '@/components/InstagramIcon'
import { fadeUp, scaleIn, staggerFast } from '@/lib/animations'

interface GalleryProps {
  images: string[]
}

export default function Gallery({ images }: GalleryProps) {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      ref={ref}
      id="gallery"
      className="section-spacing"
      style={{ background: '#0a0a0a', position: 'relative' }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>

        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          style={{
            marginBottom: '48px',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '24px',
          }}
        >
          <div>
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
              Gallery
            </p>
            <h2 style={{
              fontFamily: 'var(--font-bebas), Impact, sans-serif',
              fontSize: 'clamp(2.8rem, 6vw, 5.5rem)',
              lineHeight: '0.95',
              letterSpacing: '0.02em',
              color: '#f5f2ee',
            }}>
              LIFE AT THE
              <br />
              <span style={{ color: '#dc2626' }}>ACADEMY.</span>
            </h2>
          </div>
          <a
            href="https://www.instagram.com/gevorgyan_martialarts_academy/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '12px 24px',
              background: 'transparent',
              color: '#f5f2ee',
              border: '1px solid rgba(255,255,255,0.15)',
              borderRadius: '4px',
              fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
              fontSize: '0.8rem',
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              transition: 'border-color 0.3s ease, color 0.3s ease',
              whiteSpace: 'nowrap',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.borderColor = '#dc2626'
              ;(e.currentTarget as HTMLAnchorElement).style.color = '#dc2626'
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(255,255,255,0.15)'
              ;(e.currentTarget as HTMLAnchorElement).style.color = '#f5f2ee'
            }}
          >
            <InstagramIcon size={15} />
            Follow on Instagram
          </a>
        </motion.div>

        {/* Image Grid — uniform portrait cells, no empty space */}
        {images.length > 0 && (
          <motion.div
            variants={staggerFast}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2"
          >
            {images.map((src, index) => (
              <motion.div
                key={src}
                variants={scaleIn}
                className="group"
                style={{
                  position: 'relative',
                  aspectRatio: '4 / 5',
                  overflow: 'hidden',
                  borderRadius: '4px',
                  background: '#141414',
                }}
              >
                <Image
                  src={src}
                  alt={`Gevorgyan Martial Arts Academy — photo ${index + 1}`}
                  fill
                  style={{ objectFit: 'cover', objectPosition: 'center top', transition: 'transform 0.6s ease' }}
                  className="group-hover:scale-105"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
                {/* Hover overlay */}
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(10,10,10,0.65) 0%, transparent 55%)',
                  opacity: 0,
                  transition: 'opacity 0.4s ease',
                }} className="group-hover:opacity-100" />
                <div style={{
                  position: 'absolute',
                  bottom: '12px',
                  left: '12px',
                  opacity: 0,
                  transition: 'opacity 0.4s ease',
                }} className="group-hover:opacity-100">
                  <span style={{
                    fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
                    fontSize: '0.6rem',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: 'rgba(245,242,238,0.85)',
                  }}>
                    GMA
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Instagram CTA */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          style={{ textAlign: 'center', marginTop: '48px' }}
        >
          <a
            href="https://www.instagram.com/gevorgyan_martialarts_academy/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '14px 32px',
              background: '#dc2626',
              color: '#fff',
              textDecoration: 'none',
              borderRadius: '4px',
              fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
              fontSize: '0.85rem',
              fontWeight: 600,
              letterSpacing: '0.1em',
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
            <InstagramIcon size={16} />
            @gevorgyan_martialarts_academy
          </a>
        </motion.div>

      </div>
    </section>
  )
}
