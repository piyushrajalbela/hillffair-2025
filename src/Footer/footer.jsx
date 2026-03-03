import React from "react";
import "./footer.css";



const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-main">
        {/* Column 1 */}
        <div className="footer-sections">
          <h4>GET IN TOUCH</h4>
          <div className="footer-inline">
            <span>hillffair@nith.ac.in</span>
            <div className="social-icons">
              <a href="https://www.instagram.com/hillffair_nith/" target="blank"><i className="fab fa-instagram"></i></a>
              <a href="https://www.linkedin.com/company/hillffair-nit-hamirpur/posts/?feedView=all" target="blank"><i className="fab fa-linkedin-in"></i></a>
              <a href="https://www.facebook.com/hillffair" target="blank"><i className="fab fa-facebook-f"></i></a>
            </div>
          </div>
        </div>

        {/* Column 2 */}
        <div className="footer-section">
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#gallery">Gallery</a></li>
            <li><a href="#teams">Teams</a></li>
          </ul>
        </div>

        {/* Column 3 */}
        <div className="footer-section">
          <ul>
              <li><a href="https://www.instagram.com/p/DOlUC_GiePo/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==">Aagman</a></li>
            <li><a href="https://www.instagram.com/p/DO3d-kuEgTL/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==">Mystical Gathering</a></li>
            <li><a href="https://www.instagram.com/p/DPMj86pElHP/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==">Dandiya Night</a></li>
            <li><a href="https://www.instagram.com/p/DP4TccUEtp5/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==">Campus Star</a></li>

          </ul>
        </div>

        {/* Column 4 */}
        <div className="footer-section">
          <ul>
             <li><a href="https://www.instagram.com/p/DPG0mpSgt01/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==">Rhythm & Rhymes</a></li>
             <li><a href="https://www.instagram.com/p/DQi1uFLkx2M/?utm_source=ig_web_copy_link">Hillffair X Krafton</a></li>
             <li><a href="https://www.instagram.com/pixonoids.nith/">Instagram</a></li>
           <li><a href="https://github.com/pixonoids">Github</a></li>
             
           
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <a href="https://www.instagram.com/pixonoids.nith/"><p>COPYRIGHT PIXONOIDS 2025</p></a>
      </div>
    </footer>
  );
};

export default Footer;
