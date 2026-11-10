import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const HERO_SLIDES = [
  {
    image: '/images/C1.jpg',
    alt: 'Single-estate Giriulla pineapple harvest',
  },
  {
    image: '/images/B2.jpg',
    alt: 'Pineapple field cultivation under tropical sunshine',
  },
  {
    image: '/images/P1.jpg',
    alt: 'Export-grade Ceylon golden sweet pineapples',
  },
]

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const handleNext = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)
  }, [])

  const handlePrev = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
  }, [])

  // Auto-advance carousel slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext()
    }, 5000)
    return () => clearInterval(timer)
  }, [handleNext])

  return (
    <section id="home" className="hero-cover-section">
      {/* ── Background Photo Carousel (C1, B2, P1) ── */}
      <div className="hero-carousel-viewport">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.image}
            className={`hero-carousel-slide ${idx === currentSlide ? 'is-active' : ''}`}
            aria-hidden={idx !== currentSlide}
          >
            <img
              src={slide.image}
              alt={slide.alt}
              className="hero-carousel-img"
              loading={idx === 0 ? 'eager' : 'lazy'}
            />
          </div>
        ))}
      </div>

      {/* Dark gradient overlay for typography readability */}
      <div className="hero-cover-overlay" />

      {/* ── Side Navigation Arrows (Pure Arrow Marks) ── */}
      <button
        type="button"
        className="hero-nav-arrow arrow-prev"
        onClick={handlePrev}
        aria-label="Previous slide"
      >
        <ChevronLeft size={44} strokeWidth={2.5} />
      </button>

      <button
        type="button"
        className="hero-nav-arrow arrow-next"
        onClick={handleNext}
        aria-label="Next slide"
      >
        <ChevronRight size={44} strokeWidth={2.5} />
      </button>

      {/* ── Centered Hero Content with Thick White Border ANANAS ── */}
      <div className="container-width hero-cover-content">
        <h1 className="hero-ananas-outline">ANANAS</h1>
        <p className="hero-cover-lede">
          The single-estate pineapple brand of Globura Pvt Ltd. Grown slow under tropical Sri Lankan sunshine, picked ripe, and supplied direct to commercial markets worldwide.
        </p>
        <div className="hero-cover-actions">
          <Link to="/contact" className="btn btn-gold hero-cta-btn">
            Order in Bulk
          </Link>
          <Link to="/services" className="btn hero-btn-bordered">
            Our Services
          </Link>
        </div>
      </div>

      {/* ── Carousel Slide Indicators ── */}
      <div className="hero-carousel-indicators" role="tablist" aria-label="Carousel slide indicator">
        {HERO_SLIDES.map((_, idx) => (
          <button
            key={idx}
            type="button"
            className={`hero-indicator-dot ${idx === currentSlide ? 'is-active' : ''}`}
            onClick={() => setCurrentSlide(idx)}
            aria-label={`Switch to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
