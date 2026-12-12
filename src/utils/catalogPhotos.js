import mediterranean440 from '../assets/web/mediterranean-440.webp';
import mediterranean440Card from '../assets/web/mediterranean-440-card.webp';
import yamahaPhoto1 from '../assets/web/yamaha-vx-deluxe-01.webp';
import yamahaPhoto2 from '../assets/web/yamaha-vx-deluxe-02.webp';
import yamahaPhoto3 from '../assets/web/yamaha-vx-deluxe-03.webp';
import yamahaPhoto4 from '../assets/web/yamaha-vx-deluxe-04.webp';
import yamahaPhoto5 from '../assets/web/yamaha-vx-deluxe-05.webp';
import yamahaCard from '../assets/web/yamaha-vx-deluxe-card.webp';

const mediterranean380 = [
  require('../assets/img/Lancha Crucero Mediterranean 380 Offshore 2x Yamaha 300 Hp/1.webp'),
  require('../assets/img/Lancha Crucero Mediterranean 380 Offshore 2x Yamaha 300 Hp/2.webp'),
  require('../assets/img/Lancha Crucero Mediterranean 380 Offshore 2x Yamaha 300 Hp/3.webp'),
  require('../assets/img/Lancha Crucero Mediterranean 380 Offshore 2x Yamaha 300 Hp/4.webp'),
  require('../assets/img/Lancha Crucero Mediterranean 380 Offshore 2x Yamaha 300 Hp/5.webp'),
  require('../assets/img/Lancha Crucero Mediterranean 380 Offshore 2x Yamaha 300 Hp/6.webp'),
  require('../assets/img/Lancha Crucero Mediterranean 380 Offshore 2x Yamaha 300 Hp/7.webp'),
  require('../assets/img/Lancha Crucero Mediterranean 380 Offshore 2x Yamaha 300 Hp/8.webp'),
  require('../assets/img/Lancha Crucero Mediterranean 380 Offshore 2x Yamaha 300 Hp/9.webp'),
  require('../assets/img/Lancha Crucero Mediterranean 380 Offshore 2x Yamaha 300 Hp/10.webp'),
  require('../assets/img/Lancha Crucero Mediterranean 380 Offshore 2x Yamaha 300 Hp/11.webp'),
  require('../assets/img/Lancha Crucero Mediterranean 380 Offshore 2x Yamaha 300 Hp/12.webp'),
];

const segue43 = [
  require('../assets/img/Crucero Segue 43 Barco  Cummins 300 Hp  Linea De Eje/1.webp'),
  require('../assets/img/Crucero Segue 43 Barco  Cummins 300 Hp  Linea De Eje/2.webp'),
  require('../assets/img/Crucero Segue 43 Barco  Cummins 300 Hp  Linea De Eje/3.webp'),
  require('../assets/img/Crucero Segue 43 Barco  Cummins 300 Hp  Linea De Eje/4.webp'),
  require('../assets/img/Crucero Segue 43 Barco  Cummins 300 Hp  Linea De Eje/5.webp'),
  require('../assets/img/Crucero Segue 43 Barco  Cummins 300 Hp  Linea De Eje/6.webp'),
  require('../assets/img/Crucero Segue 43 Barco  Cummins 300 Hp  Linea De Eje/7.webp'),
  require('../assets/img/Crucero Segue 43 Barco  Cummins 300 Hp  Linea De Eje/8.webp'),
  require('../assets/img/Crucero Segue 43 Barco  Cummins 300 Hp  Linea De Eje/9.webp'),
  require('../assets/img/Crucero Segue 43 Barco  Cummins 300 Hp  Linea De Eje/10.webp'),
  require('../assets/img/Crucero Segue 43 Barco  Cummins 300 Hp  Linea De Eje/11.webp'),
  require('../assets/img/Crucero Segue 43 Barco  Cummins 300 Hp  Linea De Eje/12.webp'),
];

const recoveredPhotos = {
  '/RVQqrr5v/1.webp': mediterranean380[0],
  '/90PXj9kL/10.webp': mediterranean380[9],
  '/d3cQX657/11.webp': mediterranean380[10],
  '/7PSZ7vLS/12.webp': mediterranean380[11],
  '/PrkNFX76/2.webp': mediterranean380[1],
  '/sfWvcQTQ/3.webp': mediterranean380[2],
  '/2yny8M1F/4.webp': mediterranean380[3],
  '/8CsCrjFC/5.webp': mediterranean380[4],
  '/YCr0MXMY/6.webp': mediterranean380[5],
  '/DwxZZqwD/7.webp': mediterranean380[6],
  '/hGwt8cx1/8.webp': mediterranean380[7],
  '/fL9TBpfn/9.webp': mediterranean380[8],
  '/t4vqyprG/1.webp': segue43[0],
  '/wjMzwn9f/10.webp': segue43[9],
  '/8zYS9w51/11.webp': segue43[10],
  '/wBsppJyD/12.webp': segue43[11],
  '/hGJSt6wz/2.webp': segue43[1],
  '/pTzRD8PP/3.webp': segue43[2],
  '/k5k76w3j/4.webp': segue43[3],
  '/8cGDw5CM/5.webp': segue43[4],
  '/L5VSWpq7/6.webp': segue43[5],
  '/SQLmRWZr/7.webp': segue43[6],
  '/QxXhTHwr/8.webp': segue43[7],
  '/gkNdqGbL/9.webp': segue43[8],
  '/cHPBYHQS/0.jpg': mediterranean440,
  '/cH9D6gym/1-Yamaha-Wave-Runner-VX-Deluxe-1100.png': yamahaPhoto1,
  '/0NCXRXVh/3.png': yamahaPhoto2,
  '/W3bW2mKz/Yamaha-Wave-Runner-VX-Deluxe-1100-2.png': yamahaPhoto3,
  '/SK41PbfW/Yamaha-Wave-Runner-VX-Deluxe-1100-3.png': yamahaPhoto4,
  '/qvyZQvyJ/Yamaha-Wave-Runner-VX-Deluxe-1100-4.png': yamahaPhoto5,
};

export function catalogPhotos(source = '') {
  return source.split(',').map((item) => {
    const url = item.trim();
    const postimagesPath = /^https?:\/\/i\.postimg\.(?:cc|org)(\/[^?#]*)/i.exec(url);
    return postimagesPath ? recoveredPhotos[postimagesPath[1]] : url;
  }).filter(Boolean);
}

const cardByCover = new Map([
  [mediterranean440, mediterranean440Card],
  [yamahaPhoto1, yamahaCard],
]);

export function catalogCover(images) {
  return cardByCover.get(images[0]) || images[0];
}
