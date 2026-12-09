import { useEffect, useMemo, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useSearchParams } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import { loadProducts } from '../utils/catalog';
import '../styles/styles.css';

import fallbackCruceros from '../assets/img/CRUCEROS-nautica-luis-antonio-img-1.png';
import fallbackLanchas from '../assets/img/LANCHAS-nautica-luis-antonio-img-2.png';
import fallbackMotos from '../assets/img/MOTOS-nautica-luis-antonio-img-3.png';
import fallbackAccesorios from '../assets/img/ACCESORIOS-nautica-luis-antonio-img-4.png';

const categories = [
  { id: 'all', label: 'Todas' },
  { id: 'cruceros', label: 'Cruceros' },
  { id: 'lanchas', label: 'Lanchas' },
  { id: 'motos', label: 'Motos acuáticas' },
  { id: 'accesorios', label: 'Accesorios' },
];

const fallbackByCategory = {
  cruceros: fallbackCruceros,
  lanchas: fallbackLanchas,
  motos: fallbackMotos,
  accesorios: fallbackAccesorios,
};

const categoryLabel = (category) => {
  const found = categories.find((item) => item.id === category);
  return found ? found.label : 'Embarcación';
};

const cleanDescription = (description) => (description || '')
  .replace(/<br\s*\/?>/gi, '\n')
  .replace(/<\/p>/gi, '\n')
  .replace(/<li[^>]*>/gi, '• ')
  .replace(/<\/li>/gi, '\n')
  .replace(/<[^>]*>/g, '')
  .replace(/&nbsp;/gi, ' ')
  .replace(/&amp;/gi, '&')
  .trim();

const normalize = (value) => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const imageError = (event) => {
  const img = event.currentTarget;
  if (!img.dataset.failed) {
    img.dataset.failed = 'true';
    img.src = fallbackCruceros;
  }
};

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [selectedImage, setSelectedImage] = useState(0);
  const [brand, setBrand] = useState('');
  const [year, setYear] = useState('');
  const [sort, setSort] = useState('default');
  const [shareStatus, setShareStatus] = useState('');
  const gallery = useRef(null);

  const requestedId = searchParams.get('id');
  const selectedProduct = useMemo(
    () => products.find((product) => product.id === requestedId) || null,
    [products, requestedId]
  );

  const requestedCategory = (searchParams.get('category') || '').toLowerCase();
  const category = categories.some((item) => item.id === requestedCategory)
    ? requestedCategory
    : selectedProduct
      ? selectedProduct.category
      : 'all';

  const available = products.filter(p => category === 'all' || p.category === category);
  const brands = [...new Set(available.map(p => p.brand).filter(Boolean))].sort((a,b) => a.localeCompare(b,'es'));
  const years = [...new Set(available.map(p => p.year).filter(Boolean))].sort((a,b) => b.localeCompare(a,'es',{numeric:true}));

  const filteredProducts = useMemo(() => {
    const terms = normalize(search).split(/\s+/).filter(Boolean);

    const result = products.filter((product) => {
      const matchesCategory = category === 'all' || product.category === category;
      const searchableText = normalize([product.title, product.brand, product.model, product.description, product.year, product.engineBrand].join(' '));
      return matchesCategory && (!brand || product.brand === brand) && (!year || product.year === year) && terms.every(term => searchableText.includes(term));
    });
    if (sort === 'name') result.sort((a,b) => a.title.localeCompare(b.title,'es'));
    if (sort === 'year') result.sort((a,b) => (Number(b.year)||0)-(Number(a.year)||0));
    return result;
  }, [products, category, search, brand, year, sort]);

  useEffect(() => {
    let isMounted = true;

    loadProducts()
      .then((data) => {
        if (isMounted) setProducts(data);
      })
      .catch((loadError) => {
        if (isMounted) setError(loadError.message || 'No pudimos cargar el catálogo.');
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    setSelectedImage(0);
    setShareStatus('');
    window.scrollTo(0, 0);
  }, [requestedId]);

  const changeCategory = (nextCategory) => {
    setBrand('');
    setYear('');
    setSearchParams(nextCategory === 'all' ? {} : { category: nextCategory });
  };

  const backToCatalog = () => {
    setSearchParams(category === 'all' ? {} : { category });
  };

  const shareProduct = async () => {
    const url = new URL('/productos?id=' + encodeURIComponent(selectedProduct.id), window.location.origin).href;
    try {
      if (navigator.share) await navigator.share({title: selectedProduct.title, url});
      else if (navigator.clipboard) { await navigator.clipboard.writeText(url); setShareStatus('Enlace copiado'); }
      else setShareStatus(url);
    } catch (err) { if (err.name !== 'AbortError') setShareStatus(url); }
  };

  const seoTitle = selectedProduct
    ? selectedProduct.title + ' | Pasión por la Náutica'
    : 'Embarcaciones en venta | Pasión por la Náutica';
  const seoDescription = selectedProduct
    ? (cleanDescription(selectedProduct.description).slice(0, 155) || 'Consultá por esta embarcación y recibí asesoramiento personalizado en San Fernando.')
    : 'Explorá cruceros, lanchas, motos acuáticas y accesorios. Catálogo de Pasión por la Náutica en San Fernando, Buenos Aires.';
  const seoImage = selectedProduct && selectedProduct.images[0] && selectedProduct.images[0].startsWith('http')
    ? selectedProduct.images[0]
    : 'https://www.pasionporlanautica.com/og-pasion-por-la-nautica.png';
  const relatedExists = selectedProduct && products.some(p => p.id !== selectedProduct.id && p.category === selectedProduct.category);
  const seoUrl = selectedProduct
    ? 'https://www.pasionporlanautica.com/productos?id=' + encodeURIComponent(selectedProduct.id)
    : 'https://www.pasionporlanautica.com/productos';

  const renderDetails = (product) => {
    const images = product.images.length ? product.images : [fallbackByCategory[product.category] || fallbackCruceros];
    const specs = [
      ['Marca', product.brand],
      ['Modelo', product.model],
      ['Año', product.year],
      ['Motor', [product.engineBrand, product.engineType].filter(Boolean).join(' · ')],
      ['Cantidad de motores', product.engineCount],
      ['Potencia', product.power],
      ['Año del motor', product.engineYear],
      ['Horas de uso', product.usageHours],
      ['Capacidad del tanque', product.fuelCapacity],
      ['Material', product.material],
      ['Manga', product.beam],
      ['Eslora', product.length],
    ].filter((item) => item[1]);

    const whatsappMessage = encodeURIComponent('Hola Luis, quisiera consultar por ' + product.title + '. ¿Me podés brindar más información?');

    return (
      <section className="product-details">
        <div className="site-container">
          <button type="button" className="product-back" onClick={backToCatalog}>
            <i className="fas fa-arrow-left" aria-hidden="true"></i> Volver al catálogo
          </button>

          <div className="product-detail-layout">
            <div>
              <button type="button" className="product-gallery-main gallery-launch" onClick={() => gallery.current?.showModal()} aria-label="Ampliar fotografía">
                <img src={images[selectedImage] || images[0]} alt={product.title + ' - fotografía ' + (selectedImage + 1)} onError={imageError} />
                <span className="gallery-expand">Ampliar · {selectedImage + 1}/{images.length}</span>
              </button>
              <dialog ref={gallery} className="boat-lightbox" onKeyDown={event => {
                if (event.key === 'ArrowRight') setSelectedImage(i => (i + 1) % images.length);
                if (event.key === 'ArrowLeft') setSelectedImage(i => (i + images.length - 1) % images.length);
              }}>
                <button type="button" className="gallery-close" onClick={() => gallery.current.close()} aria-label="Cerrar galería">×</button>
                <img src={images[selectedImage] || images[0]} alt={product.title} onError={imageError} />
                <div className="gallery-controls">
                  <button type="button" onClick={() => setSelectedImage(i => (i + images.length - 1) % images.length)} aria-label="Foto anterior">←</button>
                  <span>{selectedImage + 1} / {images.length}</span>
                  <button type="button" onClick={() => setSelectedImage(i => (i + 1) % images.length)} aria-label="Foto siguiente">→</button>
                </div>
              </dialog>
              {images.length > 1 && (
                <div className="product-gallery-thumbs" aria-label="Más fotografías de la embarcación">
                  {images.map((image, index) => (
                    <button
                      type="button"
                      key={image + index}
                      className={selectedImage === index ? 'active' : ''}
                      onClick={() => setSelectedImage(index)}
                      aria-label={'Ver fotografía ' + (index + 1)}
                      aria-pressed={selectedImage === index}
                    >
                      <img src={image} alt="" loading="lazy" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="product-detail-copy">
              <p className="eyebrow">{categoryLabel(product.category)}</p>
              <h1>{product.title}</h1>
              <p className="product-detail-description">{cleanDescription(product.description) || 'Consultanos para conocer más detalles de esta embarcación.'}</p>

              {specs.length > 0 && (
                <>
                  <h2 className="h6 fw-bold mb-3" style={{ color: 'var(--navy)' }}>Características</h2>
                  <div className="product-spec-grid">
                    {specs.map((spec) => (
                      <div className="product-spec" key={spec[0]}>
                        <small>{spec[0]}</small>
                        <strong>{spec[1]}</strong>
                      </div>
                    ))}
                  </div>
                </>
              )}

              <a className="button-whatsapp" href={'https://wa.me/5491144702726?text=' + whatsappMessage} target="_blank" rel="noopener noreferrer">
                <i className="fab fa-whatsapp" aria-hidden="true"></i> Consultar por esta embarcación
              </a>
              <button type="button" className="share-boat" onClick={shareProduct}><i className="fas fa-share-nodes" aria-hidden="true"></i> Compartir ficha</button>
              {shareStatus && <p role="status" className="product-contact-note">{shareStatus}</p>}
              <p className="product-contact-note">Te responderemos para ampliar la información y coordinar una consulta.</p>
              {relatedExists && <section className="related-boats" aria-label="Otras embarcaciones similares">
                <h2 className="h5">También te puede interesar</h2>
                {products.filter(p => p.id !== product.id && p.category === product.category).slice(0,3).map(p => (
                  <Link key={p.id} to={'/productos?id=' + encodeURIComponent(p.id)} className="related-boat">
                    <img src={p.images[0] || fallbackByCategory[p.category] || fallbackCruceros} alt="" loading="lazy" onError={imageError} />
                    <span>{p.title}</span>
                    <i className="fas fa-arrow-right" aria-hidden="true"></i>
                  </Link>
                ))}
              </section>}
            </div>
          </div>
        </div>
      </section>
    );
  };

  return (
    <>
      <Helmet>
        <title>{seoTitle}</title>
        <meta name="description" content={seoDescription} />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={seoTitle} />
        <meta property="og:description" content={seoDescription} />
        <meta property="og:image" content={seoImage} />
        <meta property="og:url" content={seoUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="es_AR" />
        <link rel="canonical" href={seoUrl} />
      </Helmet>

      <Header />

      <main>
        {!selectedProduct && <section className="page-hero">
          <div className="site-container">
            <p className="eyebrow">Catálogo de embarcaciones</p>
            <h1>Encontrá tu próxima forma de navegar</h1>
            <p>Explorá las opciones disponibles y consultanos para recibir asesoramiento personalizado.</p>
          </div>
        </section>}

        <section className="section-space">
          <div className="site-container">
            {!selectedProduct && (
              <>
                <div className="catalog-toolbar">
                  <div className="filter-buttons" aria-label="Filtrar por categoría">
                    {categories.map((item) => (
                      <button
                        type="button"
                        key={item.id}
                        className={'btn filter-btn' + (category === item.id ? ' active' : '')}
                        onClick={() => changeCategory(item.id)}
                        aria-pressed={category === item.id}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                  <label className="catalog-search">
                    <i className="fas fa-search" aria-hidden="true"></i>
                    <input
                      type="search"
                      value={search}
                      onChange={(event) => setSearch(event.target.value)}
                      placeholder="Buscar embarcación..."
                      aria-label="Buscar embarcación"
                    />
                  </label>
                </div>
                <div className="catalog-refine">
                  <label>Marca<select value={brand} onChange={e => setBrand(e.target.value)}><option value="">Todas</option>{brands.map(b => <option key={b}>{b}</option>)}</select></label>
                  <label>Año<select value={year} onChange={e => setYear(e.target.value)}><option value="">Todos</option>{years.map(y => <option key={y}>{y}</option>)}</select></label>
                  <label>Ordenar<select value={sort} onChange={e => setSort(e.target.value)}><option value="default">Orden del catálogo</option><option value="year">Año más reciente</option><option value="name">Nombre A–Z</option></select></label>
                  <button type="button" className="share-boat" onClick={() => {setSearch(''); setBrand(''); setYear(''); setSort('default'); changeCategory('all');}}>Limpiar filtros</button>
                </div>
                {!isLoading && !error && <p className="catalog-result-count">{filteredProducts.length} resultado(s)</p>}
              </>
            )}

            {isLoading ? (
              <div className="loading-state"><span className="spinner-border" role="status" aria-hidden="true"></span> Cargando catálogo…</div>
            ) : error ? (
              <div className="error-state">{error} Podés escribirnos por WhatsApp para consultar por disponibilidad.</div>
            ) : selectedProduct ? (
              renderDetails(selectedProduct)
            ) : requestedId ? (
              <div className="error-state">No encontramos esa embarcación. <button type="button" className="product-back" onClick={backToCatalog}>Volver al catálogo</button></div>
            ) : filteredProducts.length ? (
              <div className="boat-grid">
                {filteredProducts.map((product) => (
                  <Link to={'/productos?id=' + encodeURIComponent(product.id)} className="boat-card" key={product.id}>
                    <div className="boat-card-image">
                      <img
                        src={product.images[0] || fallbackByCategory[product.category] || fallbackCruceros}
                        alt={product.title}
                        loading="lazy"
                        decoding="async"
                        onError={imageError}
                      />
                    </div>
                    <div className="boat-card-body">
                      <span className="boat-card-category">{categoryLabel(product.category)}</span>
                      <h3>{product.title}</h3>
                      <p className="boat-summary">{[product.year, product.length, product.power].filter(Boolean).join(' · ')}</p>
                      <span className="boat-card-link">Ver detalles <i className="fas fa-arrow-right" aria-hidden="true"></i></span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="catalog-empty">
                No encontramos embarcaciones con esos filtros. Probá con otra búsqueda o consultanos directamente.
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
};

export default Products;
