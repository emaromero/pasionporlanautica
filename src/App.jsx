import { Routes, Route, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Home from './pages/Home';
import Productos from './pages/Productos';
import Contacto from './pages/Contacto';
import QuienSoy from './pages/QuienSoy';
import NuestrosTrabajos from './pages/NuestrosTrabajos';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/productos" element={<Productos />} />
      <Route path="/contacto" element={<Contacto />} />
      <Route path="/quien-soy" element={<QuienSoy />} />
      <Route path="/nuestros-trabajos" element={<NuestrosTrabajos />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

const NotFound = () => (
  <>
    <Helmet>
      <title>Página no encontrada | Pasión por la Náutica</title>
      <meta name="robots" content="noindex" />
    </Helmet>
    <Header />
    <main>
      <section className="page-hero">
        <div className="site-container">
          <p className="eyebrow">Error 404</p>
          <h1>Esta página no está disponible</h1>
          <p>El contenido que buscás puede haberse movido. Volvé al inicio para seguir navegando.</p>
          <Link to="/" className="button-light mt-4">Volver al inicio</Link>
        </div>
      </section>
    </main>
    <Footer />
    <WhatsAppButton />
  </>
);

export default App;
