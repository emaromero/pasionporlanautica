import { parseCSV } from './catalog';

test('preserves quoted commas, multiline text and escaped quotes', () => {
  const rows = parseCSV('ID,Title,Description\r\n1,"Crucero, 30","Primera línea\nSegunda ""línea"""\r\n');
  expect(rows).toEqual([{ID:'1',Title:'Crucero, 30',Description:'Primera línea\nSegunda "línea"'}]);
});
test('handles BOM, empty cells and blank lines', () => {
  expect(parseCSV('\uFEFFID,Title,Year\n1,Lancha,\n\n')).toEqual([{ID:'1',Title:'Lancha',Year:''}]);
});
