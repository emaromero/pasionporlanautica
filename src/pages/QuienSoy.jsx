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
        <meta property="og:image" content="https://www.pasionporlanautica.com/assets/img/pasion-por-la-nautica.png" />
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
                <p className="eyebrow">Hola, soy Luis Antonio</p>
                <h2 className="mb-4">Más de 40 años en el mundo de la náutica</h2>
                <p>
                  Con más de 40 años de experiencia en el apasionante mundo de la náutica, he dedicado mi vida a perfeccionar cada área que compone este universo. Desde la construcción de embarcaciones hasta su mantenimiento integral, mi recorrido abarca un conocimiento profundo y práctico en carpintería naval, pintura, electricidad, mecánica y más.
                </p>
                <p>
                  Mi formación se construyó a través del trabajo constante y la pasión por el oficio. Conozco cada rincón de una embarcación porque he trabajado en todos ellos: desde su estructura hasta los detalles de tapicería o lonería. Este recorrido me permite ofrecer un servicio técnico de calidad y asesorarte con confianza si estás buscando comprar o vender una embarcación.
                </p>
                <p>
                  Mi misión es ayudarte a concretar tus proyectos en el agua, ya sea manteniendo, mejorando o eligiendo la embarcación adecuada para vos. Porque más que una inversión, una embarcación es un estilo de vida. Acompañarte en ese camino es, para mí, una verdadera pasión por la náutica.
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
              <h2>Una experiencia integral</h2>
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
                  <h3 className="experience-number">1 a 1</h3>
                  <p>Asesoramiento cercano y personalizado para cada proyecto.</p>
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
