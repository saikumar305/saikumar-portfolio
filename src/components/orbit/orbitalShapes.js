export const orbitShapes = [
  { id: "orbit", label: "Orbit" },
  { id: "react", label: "React" },
  { id: "python", label: "Python" },
  { id: "ai", label: "AI" },
  { id: "ml", label: "ML" },
  { id: "go", label: "Go" },
];

const reactAxes = [0, Math.PI / 3, -Math.PI / 3].map((angle) => [Math.cos(angle), Math.sin(angle)]);
const chipPins = [-0.36, -0.12, 0.12, 0.36];
const chipLetters = [
  [-0.41, 0.23, -0.23, -0.23],
  [-0.23, -0.23, -0.05, 0.23],
  [-0.35, 0.07, -0.11, 0.07],
  [0.22, -0.23, 0.22, 0.23],
  [0.08, -0.23, 0.36, -0.23],
  [0.08, 0.23, 0.36, 0.23],
];

const networkLayers = [
  [[-0.76, -0.5], [-0.76, 0], [-0.76, 0.5]],
  [[0, -0.7], [0, -0.23], [0, 0.23], [0, 0.7]],
  [[0.76, -0.32], [0.76, 0.32]],
];
const networkNodes = networkLayers.flat();
const networkEdges = [
  ...networkLayers[0].flatMap((node, index) => networkLayers[1].slice(index, index + 2).map((next) => [...node, ...next])),
  ...networkLayers[1].map((node, index) => [...node, ...networkLayers[2][Math.floor(index / 2)]]),
  [...networkLayers[1][1], ...networkLayers[2][1]],
  [...networkLayers[1][2], ...networkLayers[2][0]],
];

// Python silhouette from https://github.com/simple-icons/simple-icons/blob/develop/icons/python.svg
const pythonPath = `
  M11.858 0c-.978.005-1.913.088-2.736.234C6.7.662 6.26 1.558 6.26 3.21v2.182h5.725v.727H4.111c-1.664 0-3.121 1-3.577 2.903-.526 2.181-.549 3.542 0 5.82.407 1.694 1.379 2.902 3.043 2.902h1.969v-2.616c0-1.89 1.635-3.557 3.576-3.557h5.72c1.591 0 2.862-1.31 2.862-2.91v-5.45c0-1.553-1.309-2.718-2.863-2.977A18 18 0 0 0 11.858 0
  M8.762 1.755c.591 0 1.074.491 1.074 1.095 0 .601-.483 1.087-1.074 1.087A1.08 1.08 0 0 1 7.688 2.85c0-.604.48-1.095 1.074-1.095
  m9.656 4.364v2.543c0 1.971-1.671 3.63-3.577 3.63H9.122c-1.566 0-2.862 1.34-2.862 2.91v5.452c0 1.551 1.349 2.464 2.862 2.91 1.813.532 3.55.628 5.72 0 1.44-.418 2.862-1.258 2.862-2.91V18.47h-5.719v-.727h8.582c1.664 0 2.284-1.16 2.862-2.903.598-1.793.573-3.518 0-5.819-.41-1.656-1.196-2.903-2.862-2.903z
  m-3.216 13.807a1.08 1.08 0 0 1 1.074 1.088c0 .604-.48 1.094-1.074 1.094-.592 0-1.075-.49-1.075-1.094 0-.601.483-1.088 1.075-1.088
`;

// Go wordmark from https://github.com/simple-icons/simple-icons/blob/develop/icons/go.svg
const goPath = `
  M1.811 10.231c-.047 0-.058-.023-.035-.059l.246-.315c.023-.035.081-.058.128-.058h4.172c.046 0 .058.035.035.07l-.199.303c-.023.036-.082.07-.117.07z
  M.047 11.306c-.047 0-.059-.023-.035-.058l.245-.316c.023-.035.082-.058.129-.058h5.328c.047 0 .07.035.058.07l-.093.28c-.012.047-.058.07-.105.07z
  m2.828 1.075c-.047 0-.059-.035-.035-.07l.163-.292c.023-.035.07-.07.117-.07h2.337c.047 0 .07.035.07.082l-.023.28c0 .047-.047.082-.082.082z
  m12.129-2.36c-.736.187-1.239.327-1.963.514-.176.046-.187.058-.34-.117-.174-.199-.303-.327-.548-.444-.737-.362-1.45-.257-2.115.175-.795.514-1.204 1.274-1.192 2.22.011.935.654 1.706 1.577 1.835.795.105 1.46-.175 1.987-.77.105-.13.198-.27.315-.434H10.47c-.245 0-.304-.152-.222-.35.152-.362.432-.97.596-1.274a.315.315 0 01.292-.187h4.253c-.023.316-.023.631-.07.947a4.983 4.983 0 01-.958 2.29c-.841 1.11-1.94 1.8-3.33 1.986-1.145.152-2.209-.07-3.143-.77-.865-.655-1.356-1.52-1.484-2.595-.152-1.274.222-2.419.993-3.424.83-1.086 1.928-1.776 3.272-2.02 1.098-.2 2.15-.07 3.096.571.62.41 1.063.97 1.356 1.648.07.105.023.164-.117.2
  m3.868 6.461c-1.064-.024-2.034-.328-2.852-1.029a3.665 3.665 0 01-1.262-2.255c-.21-1.32.152-2.489.947-3.529.853-1.122 1.881-1.706 3.272-1.95 1.192-.21 2.314-.095 3.33.595.923.63 1.496 1.484 1.648 2.605.198 1.578-.257 2.863-1.344 3.962-.771.783-1.718 1.273-2.805 1.495-.315.06-.63.07-.934.106z
  m2.78-4.72c-.011-.153-.011-.27-.034-.387-.21-1.157-1.274-1.81-2.384-1.554-1.087.245-1.788.935-2.045 2.033-.21.912.234 1.835 1.075 2.21.643.28 1.285.244 1.905-.07.923-.48 1.425-1.228 1.484-2.233z
`;

function nearSegment(x, y, [startX, startY, endX, endY], radius) {
  const dx = endX - startX;
  const dy = endY - startY;
  const along = Math.max(0, Math.min(1, ((x - startX) * dx + (y - startY) * dy) / (dx * dx + dy * dy)));
  return (x - startX - along * dx) ** 2 + (y - startY - along * dy) ** 2 <= radius ** 2;
}

function reactMask(x, y) {
  if (x * x + y * y <= 0.13 ** 2) return true;
  return reactAxes.some(([cosine, sine]) => {
    const across = (x * cosine + y * sine) / 0.98;
    const rise = (-x * sine + y * cosine) / 0.39;
    return Math.abs(across * across + rise * rise - 1) < 0.12;
  });
}

function chipMask(x, y) {
  const horizontal = Math.abs(x);
  const vertical = Math.abs(y);
  const cornerX = horizontal - 0.49;
  const cornerY = vertical - 0.49;
  const edge = Math.hypot(Math.max(cornerX, 0), Math.max(cornerY, 0)) + Math.min(Math.max(cornerX, cornerY), 0);
  const alongSide = horizontal >= 0.57 && horizontal <= 0.85 && chipPins.some((pin) => Math.abs(y - pin) < 0.027);
  const alongTop = vertical >= 0.57 && vertical <= 0.85 && chipPins.some((pin) => Math.abs(x - pin) < 0.027);
  return Math.abs(edge - 0.1) < 0.026 || alongSide || alongTop
    || chipLetters.some((segment) => nearSegment(x, y, segment, 0.032));
}

function networkMask(x, y) {
  return networkNodes.some(([nodeX, nodeY]) => (x - nodeX) ** 2 + (y - nodeY) ** 2 < 0.095 ** 2)
    || networkEdges.some((segment) => nearSegment(x, y, segment, 0.019));
}

function pathMask(pathData, scale) {
  const sampler = document.createElement("canvas").getContext("2d");
  const shape = new Path2D(pathData);
  return (x, y) => sampler.isPointInPath(shape, x * scale + 12, y * scale + 12);
}

const masks = { react: reactMask, ai: chipMask, ml: networkMask };
const wordmarks = {
  python: { path: pythonPath, scale: 13.5 },
  go: { path: goPath, scale: 12.6 },
};

export function createShapeParticles(shape, count) {
  const wordmark = wordmarks[shape];
  const contains = wordmark ? pathMask(wordmark.path, wordmark.scale) : masks[shape];
  const dots = [];
  const step = 0.023;
  for (let row = -44; row <= 44; row += 1) {
    const y = row * step;
    for (let column = -44; column <= 44; column += 1) {
      const x = (column + (row % 2 === 0 ? 0 : 0.5)) * step;
      if (contains(x, y)) dots.push([x, y]);
    }
  }

  const particles = new Float32Array(count * 3);
  for (let index = 0; index < count; index += 1) {
    const [x, y] = dots[Math.floor(index * dots.length / count)];
    const offset = index * 3;
    particles[offset] = x;
    particles[offset + 1] = y;
    particles[offset + 2] = (((index * 37) % 97) / 96 - 0.5) * 0.19;
  }
  return particles;
}
