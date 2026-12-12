import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import BoatPhoto from '../components/BoatPhoto';
import WhatsAppButton from '../components/WhatsAppButton';
import { loadProducts } from '../utils/catalog';
import '../styles/styles.css';

import heroImage from '../assets/web/hero-desktop.webp';
import heroMobileImage from '../assets/web/hero-mobile.webp';
import bannerCrucerosSmall from '../assets/web/cruceros-720.webp';
import bannerCruceros from '../assets/web/cruceros-1200.webp';
import bannerLanchasSmall from '../assets/web/lanchas-720.webp';
import bannerLanchas from '../assets/web/lanchas-1200.webp';
import bannerMotosSmall from '../assets/web/motos-720.webp';
import bannerMotos from '../assets/web/motos-1200.webp';
import bannerAccesoriosSmall from '../assets/web/accesorios-720.webp';
import bannerAccesorios from '../assets/web/accesorios-1200.webp';
import servicePainting from '../assets/web/pintura.webp';
import serviceMechanics from '../assets/web/mecanica.webp';
import serviceUpholstery from '../assets/web/loneria.webp';
import serviceElectrical from '../assets/web/electricidad.webp';

const categories = [
  { title: 'Cruceros', category: 'cruceros', image: bannerCruceros, imageSmall: bannerCrucerosSmall, description: 'Confort y navegación para disfrutar cada travesía.' },
  { title: 'Lanchas', category: 'lanchas', image: bannerLanchas, imageSmall: bannerLanchasSmall, description: 'Opciones para salir al agua y vivir nuevas experiencias.' },
  { title: 'Motos acuáticas', category: 'motos', image: bannerMotos, imageSmall: bannerMotosSmall, description: 'Potencia, libertad y diversión sobre el agua.' },
  { title: 'Accesorios', category: 'accesorios', image: bannerAccesorios, imageSmall: bannerAccesoriosSmall, description: 'Equipamiento y soluciones para tu embarcación.' },
];

const services = [
  { title: 'Pintura náutica', image: servicePainting, description: 'Terminaciones y trabajos de pintura pensados para el entorno marino.' },
  { title: 'Mecánica y service', image: serviceMechanics, description: 'Mantenimiento, diagnóstico y reparación de motores.' },
  { title: 'Lonería y tapicería', image: serviceUpholstery, description: 'Renovación de interiores, cobertores y terminaciones.' },
  { title: 'Electricidad y electrónica', image: serviceElectrical, description: 'Instalación y reparación de sistemas eléctricos y electrónicos.' },
];

const Home = () => {
  const [latestProducts, setLatestProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  useEffect(() => {
    let isMounted = true;

    loadProducts()
      .then((products) => {
        if (isMounted) setLatestProducts(products.slice(-3).reverse());
      })
      .catch((error) => {
        console.error('No se pudieron cargar los últimos ingresos:', error);
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <>
      <Helmet>
        <title>Pasión por la Náutica | Embarcaciones y servicios en San Fernando</title>
        <meta name="description" content="Venta y asesoramiento de cruceros, lanchas y motos acuáticas. Más de 40 años de experiencia en servicios náuticos en San Fernando, Buenos Aires." />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Pasión por la Náutica | Experiencia que te acompaña" />
        <meta property="og:description" content="Embarcaciones, asesoramiento y servicios náuticos en San Fernando. Más de 40 años de experiencia." />
        <meta property="og:image" content="https://www.pasionporlanautica.com/og-pasion-por-la-nautica.png" />
        <meta property="og:url" content="https://www.pasionporlanautica.com/" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="es_AR" />
        <link rel="canonical" href="https://www.pasionporlanautica.com/" />
      </Helmet>

      <Header />

      <main>
        <section className="home-hero">
          <div className="home-hero-media">
            <picture>
              <source media="(max-width: 600px)" srcSet={heroMobileImage} />
              <img src={heroImage} alt="Embarcación navegando, Pasión por la Náutica" fetchpriority="high" decoding="async" />
            </picture>
          </div>
          <div className="home-hero-overlay"></div>
          <div className="home-hero-content">
            <div className="home-hero-content-inner">
              <p className="eyebrow">Venta · Servicios · Asesoramiento náutico</p>
              <h1>Tu próxima historia empieza <span>en el agua.</span></h1>
              <p className="home-hero-description">
                Encontrá tu próxima embarcación y navegá con la tranquilidad de contar con experiencia y asesoramiento en cada decisión.
              </p>
              <div className="hero-actions">
                <Link to="/productos" className="button-primary">Explorar embarcaciones <i className="fas fa-arrow-right" aria-hidden="true"></i></Link>
                <Link to="/contacto" className="button-secondary">Hacer una consulta</Link>
              </div>
              <div className="hero-note">
                <span className="hero-note-mark"><i className="fas fa-compass" aria-hidden="true"></i></span>
                <span>Más de 40 años acompañando a quienes eligen vivir la náutica.</span>
              </div>
            </div>
          </div>
        </section>

        <section className="trust-strip" aria-label="Nuestra propuesta">
          <div className="site-container trust-grid">
            <div className="trust-item">
              <span className="trust-icon"><i className="fas fa-award" aria-hidden="true"></i></span>
              <span><strong>Más de 40 años</strong><small>Experiencia en el mundo náutico</small></span>
            </div>
            <div className="trust-item">
              <span className="trust-icon"><i className="fas fa-anchor" aria-hidden="true"></i></span>
              <span><strong>Asesoramiento integral</strong><small>Antes y después de tu compra</small></span>
            </div>
            <div className="trust-item">
              <span className="trust-icon"><i className="fas fa-location-dot" aria-hidden="true"></i></span>
              <span><strong>San Fernando</strong><small>Corazón de la náutica argentina</small></span>
            </div>
          </div>
        </section>

        <section className="category-section section-space">
          <div className="site-container">
            <div className="section-heading">
              <p className="eyebrow">Encontrá lo que buscás</p>
              <h2>Un mundo de opciones para navegar</h2>
              <p>Explorá las categorías y descubrí embarcaciones y productos para tu próxima experiencia en el agua.</p>
            </div>
            <div className="category-grid">
              {categories.map((category) => (
                <Link key={category.category} to={'/productos?category=' + category.category} className="category-card" aria-label={'Ver ' + category.title}>
                  <img
                    src={category.imageSmall}
                    srcSet={`${category.imageSmall} 720w, ${category.image} 1200w`}
                    sizes="(max-width: 600px) calc(100vw - 32px), (max-width: 1050px) 50vw, 300px"
                    alt={category.title}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="category-card-content">
                    <small>Explorar categoría</small>
                    <strong>{category.title}<i className="fas fa-arrow-right" aria-hidden="true"></i></strong>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="latest-section section-space">
          <div className="site-container">
            <div className="section-head-row">
              <div className="section-heading">
                <p className="eyebrow">Novedades del catálogo</p>
                <h2>Últimos ingresos</h2>
                <p>Conocé las embarcaciones que se incorporaron recientemente.</p>
              </div>
              <Link to="/productos" className="text-link">Ver todo el catálogo <i className="fas fa-arrow-right" aria-hidden="true"></i></Link>
            </div>

            <div className="boat-grid">
              {isLoading ? (
                <div className="catalog-empty">Estamos cargando los últimos ingresos…</div>
              ) : latestProducts.length ? (
                latestProducts.map((product) => (
                  <article className="boat-card" key={product.id}>
                    <Link to={'/productos?category=' + product.category + '&id=' + encodeURIComponent(product.id)} aria-label={'Ver ' + product.title}>
                      <div className="boat-card-image">
                        <BoatPhoto src={product.coverImage} alt={product.title} loading="lazy" />
                      </div>
                      <div className="boat-card-body">
                        <span className="boat-card-category">{product.category || 'Embarcación'}</span>
                        <h3>{product.title}</h3>
                        <span className="boat-card-link">Ver embarcación <i className="fas fa-arrow-right" aria-hidden="true"></i></span>
                      </div>
                    </Link>
                  </article>
                ))
              ) : (
                <div className="catalog-empty">Estamos actualizando los ingresos. Escribinos y te contamos qué opciones hay disponibles.</div>
              )}
            </div>
          </div>
        </section>

        <section className="services-section section-space">
          <div className="site-container">
            <div className="section-heading">
              <p className="eyebrow">Cuidado y experiencia</p>
              <h2>Todo para disfrutar tu embarcación</h2>
              <p>Una mirada integral de la náutica: trabajos, mantenimiento y asesoramiento para que puedas enfocarte en navegar.</p>
            </div>
            <div className="services-grid">
              {services.map((service) => (
                <article className="service-card" key={service.title}>
                  <img src={service.image} alt={service.title} loading="lazy" decoding="async" />
                  <div className="service-card-body">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="text-center mt-5">
              <Link to="/nuestros-trabajos" className="button-primary">Conocé nuestros servicios <i className="fas fa-arrow-right" aria-hidden="true"></i></Link>
            </div>
          </div>
        </section>

        <section className="video-section">
          <div className="site-container">
            <div className="section-heading">
              <p className="eyebrow">Pasión por navegar</p>
              <h2>La náutica se vive, se comparte y se disfruta</h2>
              <p>Acercate a este mundo y conocé más sobre nuestra propuesta.</p>
            </div>
            <div className="video-frame">
              {isVideoPlaying ? (
                <iframe
                  ref={(player) => player?.focus()}
                  src="https://www.youtube-nocookie.com/embed/3J9yc-VdUkU?autoplay=1"
                  title="Video de Pasión por la Náutica"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : (
                <button type="button" className="video-play" onClick={() => setIsVideoPlaying(true)}>
                  <span className="video-play-icon" aria-hidden="true">▶</span>
                  Reproducir video
                </button>
              )}
            </div>
          </div>
        </section>

        <section className="section-space-sm">
          <div className="site-container text-center">
            <p className="eyebrow">Estamos para ayudarte</p>
            <div className="section-heading">
              <h2>¿Estás pensando en tu próxima embarcación?</h2>
              <p>Contanos qué estás buscando. Te acompañamos con experiencia y asesoramiento personalizado.</p>
            </div>
            <Link to="/contacto" className="button-primary">Conversemos <i className="fas fa-arrow-right" aria-hidden="true"></i></Link>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
};

export default Home;
