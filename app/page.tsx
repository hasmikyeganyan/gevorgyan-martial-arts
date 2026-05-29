import fs from 'fs'
import path from 'path'
import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Programs from '@/components/Programs'
import Benefits from '@/components/Benefits'
import WhyChooseUs from '@/components/WhyChooseUs'
import Gallery from '@/components/Gallery'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

interface ImageSet {
  logoImage: string | null
  heroImage: string | null
  aboutImage: string | null
  galleryImages: string[]
}

function readImages(): ImageSet {
  const imagesDir = path.join(process.cwd(), 'public', 'images')
  let files: string[] = []
  try {
    files = fs.readdirSync(imagesDir)
  } catch {
    return { logoImage: null, heroImage: null, aboutImage: null, galleryImages: [] }
  }

  const logoImage = files.includes('logo.jpg') ? '/images/logo.jpg' : null

  // Hero: prefer .png, fall back to .jpg
  const heroFile = ['hero.png', 'hero.jpg', 'hero.jpeg', 'hero.webp'].find((f) => files.includes(f))
  const heroImage = heroFile ? `/images/${heroFile}` : null

  const aboutImage = files.includes('about.jpg') ? '/images/about.jpg' : null

  // Gallery: strictly g1–g14 in numeric order, nothing else
  const galleryImages = Array.from({ length: 17 }, (_, i) => i + 1)
    .map((n) => {
      const match = files.find((f) => new RegExp(`^g${n}\\.(jpg|jpeg|png|webp|avif)$`, 'i').test(f))
      return match ? `/images/${match}` : null
    })
    .filter((f): f is string => f !== null)

  return { logoImage, heroImage, aboutImage, galleryImages }
}

function Divider() {
  return (
    <div
      aria-hidden
      style={{ position: 'relative', height: '32px', background: '#0a0a0a', flexShrink: 0 }}
    >
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '5%',
          right: '5%',
          height: '1px',
          background:
            'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.07) 20%, rgba(220,38,38,0.25) 50%, rgba(255,255,255,0.07) 80%, transparent 100%)',
        }}
      />
    </div>
  )
}

export default function Home() {
  const { logoImage, heroImage, aboutImage, galleryImages } = readImages()

  return (
    <>
      <Navigation logoImage={logoImage} />
      <main>
        <Hero heroImage={heroImage} />
        <Divider />
        <About aboutImage={aboutImage} />
        <Divider />
        <Programs />
        <Divider />
        <Benefits />
        <Divider />
        <WhyChooseUs />
        <Divider />
        <Gallery images={galleryImages} />
        <Divider />
        <Contact />
      </main>
      <Footer logoImage={logoImage} />
    </>
  )
}
