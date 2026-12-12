import { NavLink } from 'react-router-dom';
import footerLogo from '../assets/img/pasion-por-la-nautica-1.png';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="site-container footer-main">
        <div className="footer-brand">
          <NavLink to="/" aria-label="Pasión por la Náutica, inicio">
            <img src={footerLogo} alt="Pasión por la Náutica" width="575" height="230" loading="lazy" />
          </NavLink>
          <p>Experiencia, asesoramiento y servicios para acompañarte en cada etapa de tu vida náutica.</p>
          <div className="social-icons" aria-label="Redes sociales">
            <a href="https://www.instagram.com/pasionporlanautica/" className="social-link" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <i className="fab fa-instagram" aria-hidden="true"></i>
            </a>
            <a href="https://www.youtube.com/@PasionporlaNautica" className="social-link" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              <i className="fab fa-youtube" aria-hidden="true"></i>
            </a>
            <a href="https://wa.me/5491144702726" className="social-link" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <i className="fab fa-whatsapp" aria-hidden="true"></i>
            </a>
          </div>
        </div>

        <div>
          <h2 className="footer-heading">Explorá</h2>
          <ul className="footer-links">
            <li><NavLink to="/">Inicio</NavLink></li>
            <li><NavLink to="/productos">Embarcaciones</NavLink></li>
            <li><NavLink to="/nuestros-trabajos">Servicios</NavLink></li>
            <li><NavLink to="/quien-soy">Sobre Luis</NavLink></li>
            <li><NavLink to="/contacto">Contacto</NavLink></li>
          </ul>
        </div>

        <div>
          <h2 className="footer-heading">Contacto</h2>
          <div className="footer-contact-list">
            <div className="footer-contact-item">
              <i className="fas fa-phone" aria-hidden="true"></i>
              <a href="tel:+5491150297778">+54 9 11 5029-7778</a>
            </div>
            <div className="footer-contact-item">
              <i className="fab fa-whatsapp" aria-hidden="true"></i>
              <a href="https://wa.me/5491144702726" target="_blank" rel="noopener noreferrer">+54 9 11 4470-2726</a>
            </div>
            <div className="footer-contact-item">
              <i className="fas fa-envelope" aria-hidden="true"></i>
              <a href="mailto:luisantonio.nautica1@gmail.com">luisantonio.nautica1@gmail.com</a>
            </div>
            <div className="footer-contact-item">
              <i className="fas fa-location-dot" aria-hidden="true"></i>
              <span>San Fernando, Buenos Aires</span>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="site-container footer-bottom-inner">
          <span>© {new Date().getFullYear()} Pasión por la Náutica. Todos los derechos reservados.</span>
          <a href="https://cloverdigital.com.ar/" target="_blank" rel="noopener noreferrer">Diseño y desarrollo por Clover Digital</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
