import './AboutUs.css'
import { useEffect } from 'react'
import Footer from './Footer/footer.jsx';

export default function AboutUs() {
  const handleAagamanClick = () => {
    window.open('https://www.instagram.com/p/DOlUC_GiePo/?img_index=1', '_blank', 'noopener,noreferrer');
  };

  const handleDandiyaClick = () => {
    window.open('https://www.instagram.com/p/DPMj86pElHP/?img_index=1', '_blank', 'noopener,noreferrer');
  };

  const handleMysticalGatheringClick = () => {
    window.open('https://www.instagram.com/p/DO3d-kuEgTL/?img_index=1', '_blank', 'noopener,noreferrer');
  };

  // Explore handler for Campus Star image
  const handleCampusStarClick = () => {
    window.open('https://www.instagram.com/p/DP4TccUEtp5/?hl=en&img_index=1', '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="aboutus-page" aria-label="About Us">
      <div className="aboutus-hero">
        <h1 className="aboutus-title">HILL'FFAIR 2025</h1>
        <h2 className="aboutus-subtitle">Astitva: Roots Beyond Mirage</h2>
      </div>
      <div className=" text-lg text-justify pt-0 max-w-5xl m-auto mb-12">
        Hill'ffair, an annual cultural festival at NIT Hamirpur, started as a college fest and has grown into a grand ensemble of diverse events, performances, and artistic showcases. It nurtures the artistic and cultural pulse among students, encouraging talent and creativity. Hill'ffair serves as a cultural melting pot, featuring traditional performances and contemporary art forms, fostering connections through shared experiences. It explores and celebrates culture in various forms, including music, dance, drama, and the fine arts.The festival is built on innovative ideas, sparking new inspirations among students. Each edition is unique, aligning with its historical roots while embracing evolution. Sponsored endeavors, workshops, and showcases engage participants, audience, and organizers in a collective cultural destiny. Hillffair embodies the energetic spirit of unification and collaboration, solidifying its place as an integral part of NIT Hamirpur’s students’ cultural life. Its commitment to celebrating cultural diversity and artistic talent makes it a cherished and eagerly anticipated event.
      </div>

      {/* Two-part paragraphs section */}
        <div className="max-w-5xl m-auto mb-6 aboutus-textbg">
          <h3 className="aboutus-heading">About Theme</h3>
        </div>
        <div className="max-w-5xl m-auto mb-12">
          <p className="text-lg text-justify">
          Astitva: Roots Beyond Mirage – Hill’ffair 2k25 is calling you to look beyond illusions and reconnect with the essence of who we truly are.
This year’s theme, Astitva, celebrates identity — the enduring link between our roots and the ever-evolving world around us.Imagine the wisdom of ancient traditions meeting the pulse of modern creativity, the rhythm of tribal beats blending with contemporary melodies, the craft of our ancestors merging seamlessly with today’s innovation.
Hill’ffair 2k25 isn’t just about seeking what’s real; it’s about rediscovering the truth that lies beneath the surface.It’s an exploration of how our heritage continues to shape our spirit, reminding us that while time changes everything, our essence remains eternal.
As you journey through this festival, immerse yourself in the story of Astitva — a celebration of authenticity, resilience, and belonging.
Here, every moment invites you to look beyond the mirage and embrace the roots that define us.
In Astitva, we find ourselves — grounded in truth, growing through time.
          </p>
          <p className="text-lg text-justify">
            
          </p>
        </div>

      <div className="grid grid-cols-2 gap-8 max-w-5xl m-auto my-24" style={{ height: 'auto' }} >
        <div className="aboutus-card-wrapper overflow-hidden rounded-lg relative col-span-2">
          <img src='/campus star.jpg' alt='Campus Star' style={{ width: '100%', height: '400px', objectFit: 'cover' }} />
          <span style={{ position: 'absolute', left: '14px', top: '14px', background: 'rgba(0,0,0,0.55)', color: '#fff', padding: '6px 10px', borderRadius: '8px', fontWeight: 600, fontFamily: 'ChettaVissto', fontSize: '1.5rem' }}>CAMPUS STAR</span>
          <button 
            onClick={handleCampusStarClick} 
            className="explore-btn" 
            style={{ bottom: '14px', left: '14px' }}
          >
            Explore
          </button>
        </div>
  <div className="aboutus-card-wrapper row-span-2 h-full overflow-hidden rounded-lg relative">
          <img src='/Aagman.jpg' alt='Aagaman' style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <span style={{ position: 'absolute', left: '14px', top: '14px', background: 'rgba(0,0,0,0.55)', color: '#fff', padding: '6px 10px', borderRadius: '8px', fontWeight: 600, fontFamily: 'ChettaVissto', fontSize: '1.5rem' }}>Aagman</span>
          <button 
            onClick={handleAagamanClick} 
            className="explore-btn" 
            style={{ bottom: '14px', left: '14px' }}
          >
            Explore
          </button>
        </div>
        
  <div className="aboutus-card-wrapper overflow-hidden rounded-lg relative">
          <img src='/Dandiya.jpg' alt='Dandiya' style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <span style={{ position: 'absolute', left: '10px', top: '10px', background: 'rgba(0,0,0,0.55)', color: '#fff', padding: '6px 10px', borderRadius: '8px', fontWeight: 600, fontFamily: 'ChettaVissto', fontSize: '1.5rem' }}>Dandiya Mohatsav</span>
          <button 
            onClick={handleDandiyaClick} 
            className="explore-btn" 
            style={{ bottom: '10px', left: '10px', fontSize: '12px', padding: '6px 12px' }}
          >
            Explore
          </button>
        </div>
        
  <div className="aboutus-card-wrapper overflow-hidden rounded-lg relative">
          <img src='/mysticalgathering.jpg' alt='Mystical Gathering' style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <span style={{ position: 'absolute', left: '14px', top: '14px', background: 'rgba(0,0,0,0.55)', color: '#fff', padding: '6px 10px', borderRadius: '8px', fontWeight: 600, fontFamily: 'ChettaVissto', fontSize: '1.5rem' }}>Mystical Gathering</span>
          <button 
          onClick={handleMysticalGatheringClick} 
          className="explore-btn" 
          style={{ bottom: '14px', left: '14px', fontSize: '12px', padding: '6px 12px' }}
          >
          Explore
          </button>
          </div>
      </div>

      <div className="aboutus-video mt-16 mb-8" aria-label="Hill'ffair 2025 Video">
        <div className="aboutus-video-frame">
          <iframe
            src="https://www.youtube.com/embed/WYrd4RhLc9E?si=n6c4DmH72J6BRLhM"
            title="Hill'ffair 2025 | Walkup Video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </div>

      <div className="aboutus-spacer" />
      <Footer/>
    </section>
  )
}