'use client'

import Image from 'next/image'
import { Phone, MapPin } from 'lucide-react'
import InstagramIcon from '@/components/InstagramIcon'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Benefits', href: '#benefits' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

interface FooterProps {
  logoImage: string | null
}

export default function Footer({ logoImage }: FooterProps) {
  const handleClick = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer style={{
      background: '#060606',
      borderTop: '1px solid rgba(220,38,38,0.15)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Top gradient line */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: '10%',
        right: '10%',
        height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(220,38,38,0.4), transparent)',
      }} />

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '64px 24px 40px' }}>
        {/* Main footer content */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
          gap: '48px',
          marginBottom: '56px',
        }}>
          {/* Brand */}
          <div>
            <div style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              {logoImage && (
                <div style={{ position: 'relative', width: '56px', height: '56px', flexShrink: 0, borderRadius: '50%', overflow: 'hidden' }}>
                  <Image
                    src={logoImage}
                    alt="Gevorgyan Martial Arts Academy logo"
                    fill
                    className="object-cover"
                    sizes="56px"
                  />
                </div>
              )}
              <div>
                <div style={{
                  fontFamily: 'var(--font-bebas), Impact, sans-serif',
                  fontSize: '2rem',
                  letterSpacing: '0.08em',
                  color: '#f5f2ee',
                  lineHeight: 1,
                }}>
                  GEVORGYAN
                </div>
                <div style={{
                  fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
                  fontSize: '0.6rem',
                  letterSpacing: '0.2em',
                  color: '#dc2626',
                  textTransform: 'uppercase',
                  marginTop: '2px',
                }}>
                  MARTIAL ARTS ACADEMY
                </div>
              </div>
            </div>
            <p style={{
              fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
              fontSize: '0.87rem',
              color: '#6b6b6b',
              lineHeight: '1.7',
              maxWidth: '280px',
              marginBottom: '24px',
            }}>
              Building discipline, confidence, and strength in students of all ages.
              Professional martial arts training in Los Angeles.
            </p>
            <div style={{ display: 'flex', gap: '12px' }}>
              <a
                href="https://www.instagram.com/gevorgyan_martialarts_academy/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '4px',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'border-color 0.3s ease, background 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(220,38,38,0.4)'
                  ;(e.currentTarget as HTMLAnchorElement).style.background = 'rgba(220,38,38,0.08)'
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(255,255,255,0.08)'
                  ;(e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.04)'
                }}
              >
                <InstagramIcon size={16} color="#9a9a9a" />
              </a>
              <a
                href="tel:+17472647919"
                aria-label="Call us"
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '4px',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'border-color 0.3s ease, background 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(220,38,38,0.4)'
                  ;(e.currentTarget as HTMLAnchorElement).style.background = 'rgba(220,38,38,0.08)'
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(255,255,255,0.08)'
                  ;(e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.04)'
                }}
              >
                <Phone size={16} color="#9a9a9a" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{
              fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
              fontSize: '0.7rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#f5f2ee',
              marginBottom: '20px',
            }}>
              Quick Links
            </h4>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleClick(link.href) }}
                  style={{
                    fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
                    fontSize: '0.88rem',
                    color: '#6b6b6b',
                    textDecoration: 'none',
                    transition: 'color 0.3s ease',
                  }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = '#dc2626')}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = '#6b6b6b')}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 style={{
              fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
              fontSize: '0.7rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#f5f2ee',
              marginBottom: '20px',
            }}>
              Contact
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <a
                href="tel:+17472647919"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  textDecoration: 'none',
                }}
              >
                <Phone size={15} color="#dc2626" />
                <span style={{
                  fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
                  fontSize: '0.88rem',
                  color: '#6b6b6b',
                  transition: 'color 0.3s ease',
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLSpanElement).style.color = '#f5f2ee')}
                onMouseLeave={(e) => ((e.currentTarget as HTMLSpanElement).style.color = '#6b6b6b')}
                >
                  (747) 264-7919
                </span>
              </a>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <MapPin size={15} color="#dc2626" />
                <span style={{
                  fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
                  fontSize: '0.88rem',
                  color: '#6b6b6b',
                }}>
                  North Hollywood, CA
                </span>
              </div>
              <a
                href="https://www.instagram.com/gevorgyan_martialarts_academy/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  textDecoration: 'none',
                }}
              >
                <InstagramIcon size={15} color="#dc2626" />
                <span style={{
                  fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
                  fontSize: '0.88rem',
                  color: '#6b6b6b',
                  transition: 'color 0.3s ease',
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLSpanElement).style.color = '#f5f2ee')}
                onMouseLeave={(e) => ((e.currentTarget as HTMLSpanElement).style.color = '#6b6b6b')}
                >
                  @gevorgyan_martialarts_academy
                </span>
              </a>
            </div>
          </div>

          {/* Programs list */}
          <div>
            <h4 style={{
              fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
              fontSize: '0.7rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#f5f2ee',
              marginBottom: '20px',
            }}>
              Programs
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                'Kids Karate',
                'WKF Olympic Karate',
                'Self-Defense Training',
                'Personal Training',
                'Fitness & Conditioning',
                'Adult Martial Arts',
              ].map((prog) => (
                <span
                  key={prog}
                  style={{
                    fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
                    fontSize: '0.85rem',
                    color: '#6b6b6b',
                  }}
                >
                  {prog}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.05)',
          paddingTop: '24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '16px',
        }}>
          <p style={{
            fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
            fontSize: '0.78rem',
            color: '#6b6b6b',
          }}>
            © {new Date().getFullYear()} Gevorgyan Martial Arts Academy. All rights reserved.
          </p>
          <p style={{
            fontFamily: 'var(--font-dm-sans), system-ui, sans-serif',
            fontSize: '0.72rem',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.15)',
          }}>
            North Hollywood · Los Angeles · CA
          </p>
        </div>
      </div>
    </footer>
  )
}
