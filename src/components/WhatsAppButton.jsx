const WhatsAppButton = () => {
  const message = encodeURIComponent('Hola Luis, quería hacerte una consulta sobre una embarcación o servicio náutico.');
  return (
    <a
      href={'https://wa.me/5491144702726?text=' + message}
      className="whatsapp-float"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Consultar por WhatsApp"
    >
      <i className="fab fa-whatsapp" aria-hidden="true"></i>
      <span>Hablemos por WhatsApp</span>
    </a>
  );
};

export default WhatsAppButton;
