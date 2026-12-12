import { parseCSV } from './catalog';
import { catalogPhotos } from './catalogPhotos';

test('preserves quoted commas, multiline text and escaped quotes', () => {
  const rows = parseCSV('ID,Title,Description\r\n1,"Crucero, 30","Primera línea\nSegunda ""línea"""\r\n');
  expect(rows).toEqual([{ID:'1',Title:'Crucero, 30',Description:'Primera línea\nSegunda "línea"'}]);
});
test('handles BOM, empty cells and blank lines', () => {
  expect(parseCSV('\uFEFFID,Title,Year\n1,Lancha,\n\n')).toEqual([{ID:'1',Title:'Lancha',Year:''}]);
});

test('uses the original local photo for a matching Postimages entry', () => {
  expect(catalogPhotos(' https://i.postimg.cc/pTzRD8PP/3.webp, ')).toEqual([
    require('../assets/img/Crucero Segue 43 Barco  Cummins 300 Hp  Linea De Eje/3.webp'),
  ]);
});

test('omits unavailable Postimages photos and keeps URLs from other hosts', () => {
  expect(catalogPhotos('https://i.postimg.cc/example/1.png, https://example.com/yamaha.webp')).toEqual([
    'https://example.com/yamaha.webp',
  ]);
});
