import React from 'react'
import './tathya.css'

const EventBanners = () => {
  const banners = [
    {
      id: 'krafton',
      kicker: 'GAMING',
      title: 'KRAFTON TOUR',
      tagline: 'DROP · LOOT · WIN',
      href: 'https://www.instagram.com/p/DQi1uFLkx2M/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
      image: '/galler/image.webp',
      label: 'KRAFTON × HILL’FFAIR tour to NIT Hamirpur',
      subtitle: 'TOUR TO NIT HAMIRPUR'
    },
    {
      id: 'rhymes',
      kicker: 'CULTURAL',
      title: 'STAR NIGHT',
      tagline: 'BEATS · VERSE · VIBES',
      href: 'https://www.instagram.com/p/DPG0mpSgt01/?img_index=1',
      image: '/pragatinagpal.jpg',
      label: 'Star Night',
      subtitle: 'LIVE IN CONCERT'
    }
  ]

  return (
    <section className="event-banners" aria-label="Featured events">
      {banners.map((b) => (
        <a key={b.id} className={`banner ${b.id === 'krafton' ? 'banner--krafton' : ''}`} href={b.href} target="_blank" rel="noreferrer noopener">
          <div className="banner-media" aria-hidden="true">
            <img 
              className={b.id === 'rhymes' ? 'banner-img banner-img--face' : 'banner-img'}
              src={b.image} 
              alt="" 
              loading="lazy" 
              onError={(e)=>{ e.currentTarget.src = b.id==='krafton' ? '/img3.jpg' : '/img5.jpg' }} 
            />
            <div className="banner-scrim" />
          </div>
          <div className="banner-content">
            <div className="banner-top">
              <span className="kicker">{b.kicker}</span>
            </div>
            <h2 className="banner-title" aria-label={b.label}>{b.title}</h2>
            {b.subtitle && <p className="banner-subtitle">{b.subtitle}</p>}
            <div className="banner-bottom">
              <span className="tagline">{b.tagline}</span>
              <span className="arrow" aria-hidden>↗</span>
            </div>
            {b.id === 'krafton' && (
              <div className="gaming-hud" aria-hidden>
                <div className="hud-rungs" />
                <div className="hud-chevrons" />
              </div>
            )}
          </div>
        </a>
      ))}
      <div className="event-banners__poster" aria-hidden="true">
        <img src="/IMG_0601(1).png" alt="" loading="lazy" />
      </div>
    </section>
  )
}

export default EventBanners


