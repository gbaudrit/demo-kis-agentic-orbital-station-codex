import manifest from '../orbital-station-puzzle.json';
import './styles.css';

const svg = document.querySelector<SVGSVGElement>('#station')!;
const description = svg.querySelector('#station-description')!;
const assets = import.meta.glob<string>('/src/pieces/*.svg', {
  eager: true,
  import: 'default',
  query: '?url',
});

svg.setAttribute('viewBox', manifest.viewBox);
const [x, y, width, height] = manifest.viewBox.split(' ');
const orderedPieces = [...manifest.pieces].sort((a, b) => a.layer - b.layer);
const names = [];
for (const piece of orderedPieces) {
  const url = assets['/' + piece.path];
  if (!url) continue;

  const image = document.createElementNS(svg.namespaceURI, 'image');
  image.setAttribute('data-piece', piece.id);
  image.setAttribute('x', x);
  image.setAttribute('y', y);
  image.setAttribute('width', width);
  image.setAttribute('height', height);
  image.setAttribute('href', url);
  svg.append(image);
  names.push(piece.name);
}

if (names.length) {
  description.textContent = 'Front-facing view over a dark starfield. Visible components include ' +
    new Intl.ListFormat('en').format(names) + '.';
}
