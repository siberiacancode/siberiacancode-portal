import { validateDesign } from '@siberiacancode/design';
import { mkdir, writeFile } from 'node:fs/promises';
import process from 'node:process';
import { chromium } from 'playwright';

import { buildKit } from './design-kit.mjs';

const origin = process.argv[2] ?? 'http://localhost:3000';
const output = 'public/design-kit';
const routes = [
  ['Design', '/design/'],
  ['Home', '/'],
  ['Documentation', '/docs/design/'],
  ['Blog', '/blog/']
];
const components = {};
const componentSets = {};
const images = {};
const pages = [];
const definitions = new Map();
const tokens = {};
let sequence = 0;
const id = () => `1:${++sequence}`;
const canvas = (name) => ({ id: id(), name, type: 'CANVAS', children: [] });
const frame = (name, box, children = []) => ({
  id: id(),
  name,
  type: 'FRAME',
  absoluteBoundingBox: box,
  children,
  clipsContent: true
});
const image = (name, box, data) => {
  const ref = id();
  images[ref] = data;
  return {
    id: ref,
    name,
    type: 'RECTANGLE',
    absoluteBoundingBox: box,
    fills: [{ type: 'IMAGE', blendMode: 'NORMAL', imageRef: ref, scaleMode: 'FILL' }]
  };
};

// Keep typography editable. Capture only the painted surface below each group of text layers.
function measure() {
  const controls = {
    'Button / Primary': '.btn.primary',
    'Button / Secondary': '.btn:not(.primary)',
    'Icon button / Theme': '.theme',
    'Icon button / GitHub': '.github',
    Search: 'button.search',
    Brand: 'header a[href="/"]',
    'Package card': '#packages .card',
    'Product card': '#products .card',
    'Article card': '.post',
    Link: '.more',
    Format: 'svg[role=img][aria-label]',
    Badge: 'kbd'
  };
  const rect = ({ x, y, width, height }) => ({
    x: Math.floor(x),
    y: Math.floor(y),
    width: Math.ceil(x + width) - Math.floor(x),
    height: Math.ceil(y + height) - Math.floor(y)
  });
  const rgb = (value) => {
    const [r, g, b] = value.match(/[\d.]+/g).map(Number);
    return { r: r / 255, g: g / 255, b: b / 255 };
  };
  const colors = {};
  for (const name of ['ink', 'bg', 'surface', 'line', 'stroke', 'muted', 'soft', 'hover']) {
    const probe = document.createElement('span');
    probe.style.color = `var(--${name})`;
    document.body.append(probe);
    colors[name] = rgb(getComputedStyle(probe).color);
    probe.remove();
  }
  const groups = new Map();
  for (const [name, selector] of Object.entries(controls)) {
    for (const element of document.querySelectorAll(selector)) {
      const box = rect(element.getBoundingClientRect());
      if (
        !box.width ||
        !box.height ||
        box.x < 0 ||
        box.x + box.width > innerWidth ||
        !element.checkVisibility({ opacityProperty: true, visibilityProperty: true }) ||
        element.closest('[data-kit]')
      )
        continue;
      element.dataset.kit = name;
      groups.set(element, {
        name: name === 'Format' ? `${name} / ${element.ariaLabel}` : name,
        box,
        text: []
      });
    }
  }
  const text = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const element = node.parentElement;
    if (
      !node.textContent.trim() ||
      element.closest('script,style,svg,nextjs-portal,.sr-only,.skip,[hidden]') ||
      !element.checkVisibility({ opacityProperty: true, visibilityProperty: true })
    )
      continue;
    const style = getComputedStyle(element);
    if (!style.color.startsWith('rgb')) continue;
    const range = new Range();
    range.selectNodeContents(node);
    const box = rect(range.getBoundingClientRect());
    if (!box.width || !box.height || box.x < 0 || box.x >= innerWidth || box.y < 0) continue;
    const characters = style.whiteSpace.startsWith('pre')
      ? node.textContent
      : node.textContent.trim().replace(/\s+/g, ' ');
    const owner = groups.get(element.closest('[data-kit]'));
    (owner?.text ?? text).push({
      characters,
      box,
      color: rgb(style.color),
      style: {
        fontFamily: style.fontFamily.includes('Inter') ? 'Inter' : 'monospace',
        fontSize: Number.parseFloat(style.fontSize),
        fontWeight: Number(style.fontWeight),
        lineHeightPx:
          Number.parseFloat(style.lineHeight) || Number.parseFloat(style.fontSize) * 1.2,
        letterSpacing: Number.parseFloat(style.letterSpacing) || 0
      }
    });
  }
  return {
    colors,
    groups: [...groups.values()],
    text,
    width: innerWidth,
    height: document.documentElement.scrollHeight
  };
}

const textLayer = ({ characters, style, color, box }, offsetX, offsetY) => ({
  id: id(),
  type: 'TEXT',
  name: characters.slice(0, 48),
  characters,
  style,
  absoluteBoundingBox: { ...box, x: box.x + offsetX, y: box.y + offsetY },
  fills: [{ type: 'SOLID', color }]
});

async function ogFrame(page, path) {
  const box = { x: 0, y: -750, width: 1200, height: 630 };
  const name = `OG · ${path}`;
  if (path === '/design/') {
    await page.setViewportSize({ width: box.width, height: box.height });
    await page.evaluate(async () => {
      document.documentElement.dataset.og = '';
      await document.fonts.ready;
    });
    await page.screenshot({ path: 'public/design-preview.png' });
    const data = await page.evaluate(measure);
    await page.addStyleTag({
      content: 'body *:not(svg *){-webkit-text-fill-color:transparent!important}'
    });
    const artwork = await page.screenshot();
    return frame(name, box, [
      image('Artwork', box, `data:image/png;base64,${artwork.toString('base64')}`),
      ...data.text.map((text) => textLayer(text, box.x, box.y))
    ]);
  }
  const url = new URL(
    await page.locator('meta[property="og:image"]').first().getAttribute('content')
  );
  const card = await page.request.get(new URL(url.pathname, origin).href);
  if (!card.ok()) throw new Error(`Missing OG ${url.pathname}`);
  return frame(name, box, [
    image('Open Graph', box, `data:image/png;base64,${(await card.body()).toString('base64')}`)
  ]);
}

async function capture(page, theme, width, x, state = 'Default') {
  const samplesOnly = width === 768 || state === 'Hover';
  await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
  await page.evaluate(async (mode) => {
    document.documentElement.className = mode;
    for (const img of document.images) img.loading = 'eager';
    await Promise.all([...document.images].map((img) => img.decode().catch(() => {})));
    await document.fonts.ready;
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  }, theme);
  // Ask Chromium to render the real hover styles without scrolling cards into view.
  if (state === 'Hover') {
    const session = await page.context().newCDPSession(page);
    await session.send('DOM.enable');
    await session.send('CSS.enable');
    const doc = await session.send('DOM.getDocument');
    const controls = await session.send('DOM.querySelectorAll', {
      nodeId: doc.root.nodeId,
      selector: 'header a,header button,.btn,.card,.post,.more'
    });
    for (const nodeId of controls.nodeIds) {
      await session.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: ['hover'] });
    }
  }
  const data = await page.evaluate(measure);
  tokens[theme] = data.colors;
  const noText = await page.addStyleTag({
    content:
      'body *:not(svg *){-webkit-text-fill-color:transparent!important;text-shadow:none!important}'
  });
  const painted = await page.screenshot({ fullPage: true });
  const crops = await page.evaluate(
    async ({ src, groups }) => {
      const source = new Image();
      source.src = src;
      await source.decode();
      return groups.map(({ box }) => {
        const canvas = document.createElement('canvas');
        canvas.width = box.width;
        canvas.height = box.height;
        canvas.getContext('2d').drawImage(source, -box.x, -box.y);
        return canvas.toDataURL();
      });
    },
    { src: `data:image/png;base64,${painted.toString('base64')}`, groups: data.groups }
  );
  const hide = await page.addStyleTag({ content: '[data-kit]{opacity:0!important}' });
  const backdrop = samplesOnly
    ? null
    : await page.screenshot({ fullPage: true, type: 'jpeg', quality: 92 });
  await hide.evaluate((el) => el.remove());
  await noText.evaluate((el) => el.remove());
  await page.evaluate(() =>
    document.querySelectorAll('[data-kit]').forEach((el) => el.removeAttribute('data-kit'))
  );
  const box = { x, y: 0, width, height: data.height };
  const move = (rect) => ({ ...rect, x: rect.x + x });
  const label = (text) => textLayer(text, x, 0);
  const root = samplesOnly
    ? null
    : frame(`${width === 390 ? 'Mobile' : 'Desktop'} · ${theme}`, box, [
        image('Artwork', box, `data:image/jpeg;base64,${backdrop.toString('base64')}`),
        ...data.text.map(label)
      ]);
  data.groups.forEach((group, index) => {
    const key = `${group.name} · ${theme} · ${width} · ${state}`;
    if (samplesOnly && definitions.has(key)) return;
    if (state === 'Hover' && group.name.startsWith('Format')) return;
    const bounds = move(group.box);
    const layer = frame(group.name, bounds, [
      image('Surface', bounds, crops[index]),
      ...group.text.map(label)
    ]);

    if (!definitions.has(key)) {
      const component = structuredClone(layer);
      component.type = 'COMPONENT';
      component.name = key;
      definitions.set(key, component);
      components[component.id] = { key: component.id, name: key, description: '' };
    }
    if (samplesOnly) return;
    layer.type = 'INSTANCE';
    layer.componentId = definitions.get(key).id;
    layer.id = id();
    layer.children.forEach((child) => {
      child.id = id();
    });
    root.children.push(layer);
  });
  return root;
}

const browser = await chromium.launch();
try {
  for (const [name, path] of routes) {
    const page = await browser.newPage({ reducedMotion: 'reduce' });
    const response = await page.goto(new URL(path, origin).href, { timeout: 90000 });
    if (!response.ok()) throw new Error(`${path} ${response.status()}`);
    await page.waitForSelector('h1');
    await page.waitForLoadState('networkidle');
    if (path === '/') {
      await page.waitForSelector('.usage use[href="#icon-star"]', { state: 'attached' });
      await page.waitForFunction(() => {
        const canvas = document.querySelector('#bloom');
        return canvas
          .getContext('2d')
          .getImageData(0, 0, canvas.width, canvas.height)
          .data.some((value) => value > 0);
      });
    }
    await page.addStyleTag({ content: '* {transition:none!important;animation:none!important}' });
    const board = canvas(name);
    pages.push(board);
    let x = 0;
    for (const theme of ['dark', 'light']) {
      for (const width of [1440, 390]) {
        board.children.push(await capture(page, theme, width, x));
        x += width + 120;
      }
    }
    await capture(page, 'light', 768, 0);
    await capture(page, 'light', 1440, 0, 'Hover');
    await capture(page, 'dark', 1440, 0, 'Hover');
    board.children.push(await ogFrame(page, path));
    await page.close();
    process.stdout.write(`${name}: ${board.children.length} frames\n`);
  }
} finally {
  await browser.close();
}

const kit = canvas('UI kit');
const library = canvas('Components');
pages.push(kit, library);
buildKit({ kit, library, definitions, components, componentSets, tokens, frame, id });
const file = {
  name: 'SiberiaCanCode',
  document: { id: '0:0', name: 'Portal', type: 'DOCUMENT', children: pages },
  components,
  componentSets
};
const variables = {};
const collection = {
  id: 'theme',
  name: 'Theme',
  defaultModeId: 'dark',
  modes: ['dark', 'light'].map((modeId) => ({ modeId, name: modeId }))
};
for (const name of Object.keys(tokens.dark)) {
  variables[name] = {
    id: name,
    name,
    variableCollectionId: 'theme',
    resolvedType: 'COLOR',
    valuesByMode: { dark: tokens.dark[name], light: tokens.light[name] },
    codeSyntax: { WEB: `var(--${name})` }
  };
}
const response = (meta) => ({ status: 200, error: false, meta });
const colors = response({ variables, variableCollections: { theme: collection } });
const fills = response({ images });
const result = validateDesign(file, colors, fills);
if (!result.valid) throw new Error(JSON.stringify(result.issues.slice(0, 5)));
await mkdir(output, { recursive: true });
for (const [name, data] of Object.entries({ document: file, variables: colors, images: fills })) {
  await writeFile(`${output}/${name}.json`, JSON.stringify(data));
}
