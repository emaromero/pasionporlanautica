import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import logo from '../assets/img/pasion-por-la-nautica.png';
import '../styles/styles.css';

const navigation = [
  { label: 'Inicio', to: '/', end: true },
  { label: 'Embarcaciones', to: '/productos' },
  { label: 'Servicios', to: '/nuestros-trabajos' },
  { label: 'Sobre Luis', to: '/quien-soy' },
  { label: 'Contacto', to: '/contacto' },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="site-header">
      <div className="header-topline">
        <div className="site-container header-topline-inner">
          <span><i className="fas fa-location-dot" aria-hidden="true"></i> San Fernando, Buenos Aires</span>
          <a href="tel:+5491144702726"><i className="fas fa-phone" aria-hidden="true"></i> Atención personalizada · +54 9 11 4470-2726</a>
        </div>
      </div>

      <div className="site-container header-main">
        <NavLink to="/" className="brand-link" onClick={closeMenu} aria-label="Pasión por la Náutica, inicio">
          <img src={logo} alt="Pasión por la Náutica" className="brand-logo" />
          <span className="brand-caption">
            <strong>Pasión por la Náutica</strong>
            Venta · Servicios · Asesoramiento
          </span>
        </NavLink>

        <button
          className="nav-toggle"
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-controls="primary-navigation"
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
        >
          <i className={isOpen ? 'fas fa-xmark' : 'fas fa-bars'} aria-hidden="true"></i>
        </button>

        <nav id="primary-navigation" className={'main-nav' + (isOpen ? ' is-open' : '')} aria-label="Navegación principal">
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={closeMenu}
              className={({ isActive }) => 'nav-link' + (isActive ? ' active-link' : '')}
            >
              {item.label}
            </NavLink>
          ))}
          <NavLink to="/contacto" className="nav-cta" onClick={closeMenu}>
            Hablemos <i className="fas fa-arrow-right" aria-hidden="true"></i>
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Header;
