import { Helmet } from 'react-helmet-async';
import Header from '../components/Header';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import aboutImage from '../assets/img/CRUCEROS-nautica-luis-antonio-img-1.png';
import '../styles/styles.css';

const QuienSoy = () => {
  return (
    <>
      <Helmet>
        <title>Sobre Luis | Más de 40 años de experiencia náutica</title>
        <meta name="description" content="Conocé la trayectoria de Luis Antonio: más de 40 años de experiencia en venta, construcción, mantenimiento y servicios para embarcaciones en San Fernando." />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Sobre Luis | Pasión por la Náutica" />
        <meta property="og:description" content="Experiencia y asesoramiento personal para acompañarte en el mundo náutico." />
        <meta property="og:image" content="https://www.pasionporlanautica.com/og-pasion-por-la-nautica.png" />
        <meta property="og:url" content="https://www.pasionporlanautica.com/quien-soy" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="es_AR" />
        <link rel="canonical" href="https://www.pasionporlanautica.com/quien-soy" />
      </Helmet>

      <Header />

      <main>
        <section className="page-hero">
          <div className="site-container">
            <p className="eyebrow">Una vida dedicada a la náutica</p>
            <h1>Experiencia que se construye navegando</h1>
            <p>Conocé la historia, el oficio y la pasión que están detrás de Pasión por la Náutica.</p>
          </div>
        </section>

        <section className="about-section section-space">
          <div className="site-container">
            <div className="row align-items-center g-5">
              <div className="col-lg-6">
                <img src={aboutImage} className="img-fluid" alt="Embarcación de la selección de Pasión por la Náutica" loading="lazy" />
              </div>
              <div className="col-lg-6">
                <h2 className="mb-4">Te cuento quién soy</h2>
                <p>
                  Con más de 40 años de experiencia en el apasionante mundo de la náutica, he dedicado mi vida a perfeccionar cada área que compone este universo. Desde la construcción de embarcaciones hasta su mantenimiento integral, mi recorrido abarca un conocimiento profundo y práctico en carpintería naval, pintura, electricidad, mecánica y más.
                </p>
                <p>
                  Mi formación ha sido forjada a través del trabajo constante y la pasión por el oficio. Conozco cada rincón de una embarcación porque he trabajado en todos ellos: desde su estructura hasta los detalles más finos de tapicería o lonería. Este dominio me permite no solo garantizar un servicio técnico de calidad, sino también asesorarte con total confianza si estás buscando comprar o vender una embarcación.
                </p>
                <p>
                  Mi misión es ayudarte a concretar tus sueños en el agua, ya sea construyendo, manteniendo o eligiendo la embarcación perfecta para vos. Porque más que una inversión, una embarcación es un estilo de vida. Y acompañarte en ese camino es, para mí, una verdadera pasión por la náutica.
                </p>
                <a href="https://wa.me/5491144702726?text=Hola%20Luis%2C%20quisiera%20hacerte%20una%20consulta." className="button-primary mt-3" target="_blank" rel="noopener noreferrer">
                  Hablemos <i className="fas fa-arrow-right" aria-hidden="true"></i>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="experience-section section-space">
          <div className="site-container">
            <div className="section-heading">
              <p className="eyebrow">Trayectoria y compromiso</p>
              <h2>Mi Experiencia</h2>
              <p>Conocimiento técnico y mirada comercial para acompañarte en cada etapa.</p>
            </div>
            <div className="row text-center g-3">
              <div className="col-md-4">
                <div className="experience-item">
                  <h3 className="experience-number">40+</h3>
                  <p>Años dedicados al mundo náutico.</p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="experience-item">
                  <h3 className="experience-number">5</h3>
                  <p>Áreas de especialización: venta, mecánica, electricidad, lonería y tapicería.</p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="experience-item">
                  <h3 className="experience-number">100%</h3>
                  <p>Compromiso con la satisfacción del cliente.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
};

export default QuienSoy;
