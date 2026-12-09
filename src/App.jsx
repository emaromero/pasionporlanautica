import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Home from './pages/Home';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

const Productos = lazy(() => import('./pages/Productos'));
const Contacto = lazy(() => import('./pages/Contacto'));
const QuienSoy = lazy(() => import('./pages/QuienSoy'));
const NuestrosTrabajos = lazy(() => import('./pages/NuestrosTrabajos'));

function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Suspense fallback={<main className="loading-state" role="status">Cargando página…</main>}>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/productos" element={<Productos />} />
      <Route path="/contacto" element={<Contacto />} />
      <Route path="/quien-soy" element={<QuienSoy />} />
      <Route path="/nuestros-trabajos" element={<NuestrosTrabajos />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
    </Suspense>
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
