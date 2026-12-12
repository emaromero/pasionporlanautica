import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import logo from '../assets/img/pasion-por-la-nautica.png';
import '../styles/styles.css';

const navigation = [
  { label: 'Inicio', to: '/', end: true },
  { label: 'Productos', to: '/productos' },
  { label: 'Contacto', to: '/contacto' },
  { label: 'Quién soy', to: '/quien-soy' },
  { label: 'Nuestros trabajos', to: '/nuestros-trabajos' },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="site-header">
      <div className="site-container header-main">
        <NavLink to="/" className="brand-link" onClick={closeMenu} aria-label="Pasión por la Náutica, inicio">
          <img src={logo} alt="Pasión por la Náutica" width="575" height="230" className="brand-logo" />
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
        </nav>
      </div>
    </header>
  );
};

export default Header;
