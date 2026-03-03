import './Sponsors.css'
import Footer from './Footer/footer.jsx';

export default function Sponsors() {
  return (
    <section className="sponsors-page" aria-label="Sponsors">
      <div className="sponsors-hero">
        <h1 className="sponsors-title">Our Sponsors</h1>
        <div className="sponsor-badge title" role="note" aria-label="Title Sponsor">Title Sponsor</div>
        <div className="sponsor-logo-circle title" aria-label="Title sponsor logo">
          <img src="/pinki.png" alt="Title Sponsor" className="sponsor-logo sponsor-logo--title" />
        </div>
        <div className="sponsor-badge gold" role="note" aria-label="Golden Sponsor">Golden Sponsor</div>
        <div className="sponsor-logo-circle" aria-label="Golden sponsor logo">
          <img src="/gold.png" alt="SBI" className="sponsor-logo sponsor-logo--gold" />
        </div>
        <div className="sponsor-badge silver" role="note" aria-label="Silver Sponsor">Silver Sponsor</div>
        <div className="sponsor-logo-circle secondary" aria-label="Silver sponsor logo">
          <img src="/sjvn.png" alt="Silver Sponsor" className="sponsor-logo sponsor-logo--silver" />
        </div>
        <div className="sponsor-badge gaming" role="note" aria-label="Gaming Sponsor">Gaming Sponsor</div>
        <div className="sponsor-logo-circle gaming" aria-label="Gaming sponsor logo">
          <img src="/krafton.svg" alt="Gaming Sponsor" className="sponsor-logo sponsor-logo--gaming" />
        </div>
        <h2 className="other-sponsors-title">Other Sponsors</h2>
        <div className="sponsors-grid--circles" aria-label="Sponsors list">
          <div className="sponsor-logo-circle small" aria-label="Sponsor 1">
            <img src="/ntpc.png" alt="Sponsor 1" className="sponsor-logo sponsor-logo--small" />
          </div>
          <div className="sponsor-logo-circle small" aria-label="Sponsor 2">
            <img src="/direct.png" alt="Sponsor 2" className="sponsor-logo sponsor-logo--small" />
          </div>
          <div className="sponsor-logo-circle small" aria-label="Sponsor 3">
            <img src="/himch.png" alt="Sponsor 3" className="sponsor-logo sponsor-logo--small" />
          </div>
          <div className="sponsor-logo-circle small" aria-label="Sponsor 4">
            <img src="/unipro.png" alt="Sponsor 4" className="sponsor-logo sponsor-logo--small" />
          </div>
        </div>
      </div>
      <Footer/>
    </section>
  )
}

