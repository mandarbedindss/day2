import React from 'react'
import { NavLink } from 'react-router-dom'
import '../styles/home.css'

const Home = () => {
  return (
    <div className="page home-page">
      <section className="hero">
        <div className="hero-inner fade-in-up">
          <h1 className="hero-title">Build beautiful UIs, faster</h1>
          <p className="hero-sub">A small React starter with responsive navigation and a clean layout so your content shines on any device.</p>
          <div className="hero-ctas">
            <NavLink to="/about" className="btn btn-primary">Learn more</NavLink>
            <NavLink to="/contact" className="btn">Contact us</NavLink>
          </div>
        </div>
        <div className="hero-illus" aria-hidden="true">
          {/* simple visual placeholder */}
          <svg className="hero-svg" width="160" height="120" viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="160" height="120" rx="10" fill="url(#g)" />
            <defs>
              <linearGradient id="g" x1="0" x2="1">
                <stop offset="0" stopColor="#cfe3ff" />
                <stop offset="1" stopColor="#e9f2ff" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </section>

      <section className="features stagger">
        <div className="feature fade-in-up">
          <h3>Responsive</h3>
          <p>Navigation and layout work beautifully on all screens.</p>
        </div>
        <div className="feature fade-in-up">
          <h3>Accessible</h3>
          <p>Keyboard focus and contrast for a better experience.</p>
        </div>
        <div className="feature fade-in-up">
          <h3>Customizable</h3>
          <p>Easy to change styles, colors, and structure to fit your brand.</p>
        </div>
      </section>
    </div>
  )
}

export default Home