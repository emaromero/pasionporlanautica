import { catalogCover, catalogPhotos } from './catalogPhotos';

const CATALOG_CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQJhOSqtywRe4J6Tc0heKGJdKDJwk54d3STNQbWevrkXcbsu7nxWJkIgu_DOmSw0Gt299y6sA1CTw6f/pub?output=csv';

export function parseCSV(source) {
  const rows = [];
  let row = [];
  let field = '';
  let quoted = false;

  for (let index = 0; index < source.length; index += 1) {
    const character = source[index];

    if (character === '"') {
      if (quoted && source[index + 1] === '"') {
        field += '"';
        index += 1;
      } else {
        quoted = !quoted;
      }
    } else if (character === ',' && !quoted) {
      row.push(field);
      field = '';
    } else if ((character === '\n' || character === '\r') && !quoted) {
      if (character === '\r' && source[index + 1] === '\n') index += 1;
      row.push(field);
      if (row.some((cell) => cell.trim() !== '')) rows.push(row);
      row = [];
      field = '';
    } else {
      field += character;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    if (row.some((cell) => cell.trim() !== '')) rows.push(row);
  }

  const headers = (rows.shift() || []).map((header) => header.replace(/^\uFEFF/, '').trim());

  return rows.map((values) => {
    const record = {};
    headers.forEach((header, index) => {
      record[header] = (values[index] || '').trim();
    });
    return record;
  });
}

const CACHE_TTL_MS = 60_000;
let cachedProducts = null;
let cacheTimestamp = 0;
let inFlightRequest = null;

export async function loadProducts() {
  if (cachedProducts && Date.now() - cacheTimestamp < CACHE_TTL_MS) {
    return cachedProducts;
  }

  if (inFlightRequest) {
    return inFlightRequest;
  }

  inFlightRequest = (async () => {
    const response = await fetch(CATALOG_CSV_URL, {
      headers: { Accept: 'text/csv' },
      cache: 'no-store',
    });

    if (!response.ok) {
      throw new Error('No pudimos conectar con el catálogo. Intentá nuevamente en unos minutos.');
    }

    const csv = await response.text();
    const rows = parseCSV(csv);

    if (!rows.length) {
      throw new Error('El catálogo no tiene embarcaciones disponibles para mostrar.');
    }

    const products = rows.map((item, index) => {
      const images = catalogPhotos(item.Images);
      return {
        id: item.ID || String(index + 1),
        title: item.Title || 'Embarcación sin título',
        category: (item.Category || '').toLowerCase().trim(),
        description: item.Description || '',
        images,
        coverImage: catalogCover(images),
        brand: item.Brand || '',
        model: item.Model || '',
        year: item.Year || '',
        engineYear: item.EngineYear || '',
        engineType: item.EngineType || '',
        engineBrand: item.EngineBrand || '',
        engineCount: item.EngineCount || '',
        power: item.Power || '',
        usageHours: item.UsageHours || '',
        fuelCapacity: item.FuelCapacity || '',
        material: item.Material || '',
        beam: item.Beam || '',
        length: item.Length || '',
      };
    });

    cachedProducts = products;
    cacheTimestamp = Date.now();
    return products;
  })();

  try {
    return await inFlightRequest;
  } finally {
    inFlightRequest = null;
  }
}
