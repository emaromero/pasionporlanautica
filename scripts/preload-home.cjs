const fs = require('node:fs');
const path = require('node:path');

const output = path.join(__dirname, '..', 'build');
const indexPath = path.join(output, 'index.html');
const { files } = JSON.parse(fs.readFileSync(path.join(output, 'asset-manifest.json'), 'utf8'));
const index = fs.readFileSync(indexPath, 'utf8');

const preload = (name, media) => {
  const href = files['static/media/' + name + '.webp'];
  if (!href) throw new Error('Missing homepage image: ' + name);
  return `<link rel="preload" as="image" type="image/webp" href="${href}" media="${media}" fetchpriority="high">`;
};

fs.writeFileSync(path.join(output, 'app.html'), index);
fs.writeFileSync(indexPath, index.replace('</head>', [
  preload('hero-mobile', '(width <= 600px)'),
  preload('hero-desktop', '(width > 600px)'),
  '</head>',
].join('')));
