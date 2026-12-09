import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import Header from '../components/Header';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import '../styles/styles.css';

const Contacto = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [formStatus, setFormStatus] = useState(null);

  const handleChange = (event) => {
    const field = event.target.name;
    setFormStatus(null);
    setFormData((current) => ({ ...current, [field]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const name = formData.name.trim();
    const query = formData.message.trim();
    if (!name || !query) {
      setFormStatus({ type: 'warning', message: 'Completá tu nombre y tu consulta.' });
      event.currentTarget.elements.namedItem(!name ? 'name' : 'message').focus();
      return;
    }

    const message = [
      'Hola Luis, quisiera hacer una consulta.',
      'Nombre: ' + name,
      formData.phone.trim() ? 'Teléfono: ' + formData.phone.trim() : '',
      formData.email ? 'Email: ' + formData.email : '',
      'Consulta: ' + query,
    ].filter(Boolean).join('\n');

    const whatsappUrl = 'https://wa.me/5491144702726?text=' + encodeURIComponent(message);
    const whatsappWindow = window.open(whatsappUrl, '_blank');
    if (whatsappWindow) {
      whatsappWindow.opener = null;
      setFormStatus({ type: 'success', message: 'Se abrió WhatsApp con tu consulta preparada. Revisá el mensaje y presioná Enviar para contactarnos.' });
    } else {
      setFormStatus({ type: 'warning', message: 'Podés abrir WhatsApp con tu consulta desde este enlace.', url: whatsappUrl });
    }
  };

  return (
    <>
      <Helmet>
        <title>Contacto | Pasión por la Náutica</title>
        <meta name="description" content="Contactá a Pasión por la Náutica para consultar por embarcaciones, servicios y asesoramiento. Estamos en San Fernando, Buenos Aires." />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Contacto | Pasión por la Náutica" />
        <meta property="og:description" content="Hablemos sobre tu próxima embarcación o el servicio náutico que necesitás." />
        <meta property="og:image" content="https://www.pasionporlanautica.com/og-pasion-por-la-nautica.png" />
        <meta property="og:url" content="https://www.pasionporlanautica.com/contacto" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="es_AR" />
        <link rel="canonical" href="https://www.pasionporlanautica.com/contacto" />
      </Helmet>

      <Header />

      <main>
        <section className="page-hero">
          <div className="site-container">
            <p className="eyebrow">Estamos para acompañarte</p>
            <h1>Hablemos de náutica</h1>
            <p>Contanos qué estás buscando o qué necesita tu embarcación. Te responderemos personalmente.</p>
          </div>
        </section>

        <section className="contact-section">
          <div className="site-container contact-grid">
            <aside className="contact-panel">
              <p className="eyebrow">Contacto directo</p>
              <h2>Una conversación puede ser el comienzo de tu próxima travesía.</h2>
              <p>Elegí el medio que te resulte más cómodo. Estamos en San Fernando, Buenos Aires.</p>

              <div className="contact-detail">
                <span className="contact-detail-icon"><i className="fab fa-whatsapp" aria-hidden="true"></i></span>
                <span><strong>WhatsApp</strong><a href="https://wa.me/5491144702726" target="_blank" rel="noopener noreferrer">+54 9 11 4470-2726</a></span>
              </div>
              <div className="contact-detail">
                <span className="contact-detail-icon"><i className="fas fa-phone" aria-hidden="true"></i></span>
                <span><strong>Teléfono</strong><a href="tel:+5491150297778">+54 9 11 5029-7778</a></span>
              </div>
              <div className="contact-detail">
                <span className="contact-detail-icon"><i className="fas fa-envelope" aria-hidden="true"></i></span>
                <span><strong>Email</strong><a href="mailto:luisantonio.nautica1@gmail.com">luisantonio.nautica1@gmail.com</a></span>
              </div>
              <div className="contact-detail">
                <span className="contact-detail-icon"><i className="fas fa-location-dot" aria-hidden="true"></i></span>
                <span><strong>Ubicación</strong><span>San Fernando, Buenos Aires</span></span>
              </div>
            </aside>

            <div className="contact-form-panel">
              <h2>Dejanos tu consulta</h2>
              <p>Completá el formulario y se abrirá WhatsApp con el mensaje listo para enviar.</p>

              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label" htmlFor="contact-name">Nombre *</label>
                    <input id="contact-name" className="form-control" type="text" name="name" autoComplete="name" value={formData.name} onChange={handleChange} placeholder="Tu nombre" required />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label" htmlFor="contact-phone">Teléfono</label>
                    <input id="contact-phone" className="form-control" type="tel" name="phone" autoComplete="tel" value={formData.phone} onChange={handleChange} placeholder="Tu teléfono" />
                  </div>
                  <div className="col-12">
                    <label className="form-label" htmlFor="contact-email">Email</label>
                    <input id="contact-email" className="form-control" type="email" name="email" autoComplete="email" value={formData.email} onChange={handleChange} placeholder="nombre@correo.com" />
                  </div>
                  <div className="col-12">
                    <label className="form-label" htmlFor="contact-message">¿En qué podemos ayudarte? *</label>
                    <textarea id="contact-message" className="form-control" name="message" value={formData.message} onChange={handleChange} placeholder="Contanos qué estás buscando..." required></textarea>
                  </div>
                  <div className="col-12">
                    <button type="submit" className="button-whatsapp">
                      <i className="fab fa-whatsapp" aria-hidden="true"></i> Continuar por WhatsApp
                    </button>
                  </div>
                </div>
              </form>

              {formStatus && (
                <p className={`alert alert-${formStatus.type} mt-3 mb-0`} role="status">
                  {formStatus.message}
                  {formStatus.url && <> <a href={formStatus.url} className="alert-link">Abrir WhatsApp</a></>}
                </p>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
};

export default Contacto;
