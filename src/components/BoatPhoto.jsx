import { useState } from 'react';

const BoatPhoto = ({ src, alt, loading }) => {
  const [failedSrc, setFailedSrc] = useState(null);

  if (!src || src === failedSrc) {
    return <span className="boat-photo-unavailable">Foto no disponible</span>;
  }

  return <img src={src} alt={alt} loading={loading} decoding="async" onError={() => setFailedSrc(src)} />;
};

export default BoatPhoto;
