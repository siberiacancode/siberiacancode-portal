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
  ['Blog', '/blog/'],
  ['Apicraft', '/apicraft/']
];
const components = {};
const componentSets = {};
const images = {};
const pages = [];
const definitions = new Map();
const tokens = {};
let sequence = 0;
const id = () => `2:${++sequence}`;
// Preserve page links when a layout gains or loses layers.
const pageIds = {
  Design: '1:1',
  Home: '1:257',
  Documentation: '1:1168',
  Blog: '1:1481',
  Apicraft: '1:1936',
  'UI kit': '1:1934',
  Components: '1:1935'
};
const canvas = (name) => ({ id: pageIds[name], name, type: 'CANVAS', children: [] });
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
  const order = new Map();
  const dom = document.createTreeWalker(
    document.body,
    NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT
  );
  while (dom.nextNode()) order.set(dom.currentNode, order.size);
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
  // Map layout boundaries, skipping DOM wrappers used only for positioning.
  const sections = {
    header: 'Header',
    'header nav': 'Navigation',
    'header .tools,header [role=navigation]': 'Actions',
    '#nd-docs-layout': 'Documentation',
    '#nd-sidebar': 'Sidebar',
    '#nd-toc': 'Table of contents',
    'main:not(#nd-docs-layout main)': 'Main',
    '#nd-page': 'Article',
    '.article-heading': 'Title',
    '#nd-page .prose': 'Body',
    '.prose figure': 'Code example',
    '.prose table': 'Table',
    '.prose tr': 'Row',
    '.prose p': 'Paragraph',
    '.prose > div[role=tablist]': 'Tabs',
    '.hero': 'Hero',
    '.intro': 'Introduction',
    '.actions': 'Actions',
    '#packages': 'Packages',
    '.bento': 'Package grid',
    '.heading': 'Section heading',
    '#skills': 'Agent skills',
    '.skill-list': 'Categories',
    '.skill-list li': 'Category',
    '.install': 'Installation',
    '.skill-art': 'Particle star',
    '#products': 'Products',
    '.products': 'Product grid',
    '#blog': 'Blog',
    '.posts': 'Posts',
    '#sponsors': 'Sponsorship',
    '.journal-intro': 'Blog introduction',
    '.feed-link': 'RSS',
    '.archive-tools': 'Filters',
    '.highlights': 'Featured',
    '.archive': 'Archive',
    '.archive-post': 'Video',
    '.archive-info,.post-info': 'Details',
    '.clip-meta': 'Duration',
    '.post-cover': 'Cover',
    '.land:not([data-design-surface] .land)': 'Landscape',
    footer: 'Footer',
    '.join': 'Community',
    '.footer-body': 'Directory',
    '.footer-intro': 'Brand',
    '.footer-list': 'Links',
    '[data-design-layer]': 'Design'
  };
  const boundaries = new Map();
  const layers = [];
  const parentOf = (element) => {
    for (let current = element; current; current = current.parentElement) {
      if (boundaries.has(current)) return boundaries.get(current);
    }
    return -1;
  };
  const selectors = Object.keys(sections);
  for (const element of document.querySelectorAll(selectors.join(','))) {
    const bounds = rect(element.getBoundingClientRect());
    if (
      !bounds.width ||
      !bounds.height ||
      !element.checkVisibility({ opacityProperty: true, visibilityProperty: true })
    )
      continue;
    const selector = selectors.find((value) => element.matches(value));
    const heading = element.querySelector('h2,h3')?.textContent.trim();
    let name = element.dataset.designLayer ?? sections[selector];
    if (element.matches('.archive-post'))
      name = `${element.querySelector('.clip-meta') ? 'Video' : 'Article'} · ${heading}`;
    if (element.matches('.footer-list')) name = heading;
    const owner = element.closest('[data-kit]');
    // Instance internals are measured relative to their own component, not the page.
    if (owner) continue;
    const parent = parentOf(element.parentElement);
    const surface = element.matches(
      'header:not([data-design-layer]),footer,.land:not([data-design-surface] .land),main > section:not([data-design-layer]),.archive-post,.post-cover,.skill-art,#nd-sidebar,#nd-toc,#nd-page,.prose figure,.prose table,[data-design-surface]'
    );
    boundaries.set(element, layers.length);
    const stacking = getComputedStyle(element).zIndex;
    layers.push({
      name,
      box: bounds,
      parent,
      surface,
      order: order.get(element),
      stacking: Number(stacking) || 0
    });
  }
  for (const [element, group] of groups) {
    group.order = order.get(element);
    group.parent = parentOf(element);
    group.title = element.querySelector('h2,h3,.post-title')?.textContent.trim();
    const cover = element.querySelector('.post-cover');
    if (cover) group.cover = rect(cover.getBoundingClientRect());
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
    // A wrapped inline run can start halfway across the first line. Its union
    // rectangle starts on the left of the next line, so keep each run separate.
    const fragments = [];
    if (element.closest('.prose p, .skill-panel p') && range.getClientRects().length > 1) {
      for (const word of node.textContent.matchAll(/\S+/g)) {
        range.setStart(node, word.index);
        range.setEnd(node, word.index + word[0].length);
        const bounds = range.getBoundingClientRect();
        const last = fragments.at(-1);
        if (last && last.box.y === Math.floor(bounds.y)) {
          last.characters += ` ${word[0]}`;
          last.box.width = Math.ceil(bounds.right) - last.box.x;
        } else fragments.push({ characters: word[0], box: rect(bounds) });
      }
    } else {
      const characters = style.whiteSpace.startsWith('pre')
        ? node.textContent
        : node.textContent.trim().replace(/\s+/g, ' ');
      fragments.push({ characters, box: rect(range.getBoundingClientRect()) });
    }
    const owner = groups.get(element.closest('[data-kit]'));
    const role = element.matches('.clip-meta')
      ? 'Duration'
      : element.matches('h1,h2,h3,.post-title')
        ? 'Title'
        : element.matches('p')
          ? 'Description'
          : null;
    for (const { characters, box } of fragments) {
      if (!box.width || !box.height || box.x < 0 || box.x >= innerWidth || box.y < 0) continue;
      (owner?.text ?? text).push({
        order: order.get(node),
        characters,
        role,
        parent: parentOf(element),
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
  }
  return {
    colors,
    layers,
    groups: [...groups.values()],
    text,
    width: innerWidth,
    height: document.documentElement.scrollHeight
  };
}

const textLayer = ({ characters, style, color, box, role }, offsetX, offsetY) => ({
  id: id(),
  type: 'TEXT',
  name: role ?? characters.slice(0, 48),
  characters,
  style,
  absoluteBoundingBox: { ...box, x: box.x + offsetX, y: box.y + offsetY },
  fills: [{ type: 'SOLID', color }]
});

async function ogFrame(page, path, ru = false) {
  const box = { x: ru ? 1320 : 0, y: -750, width: 1200, height: 630 };
  const name = `OG · ${ru ? '/ru' : ''}${path}`;
  if (path === '/design/' || path === '/apicraft/') {
    await page.setViewportSize({ width: box.width, height: box.height });
    await page.evaluate(async () => {
      document.documentElement.dataset.og = '';
      await document.fonts.ready;
    });
    await page.screenshot({ path: `public${path.slice(0, -1)}${ru ? '-ru' : ''}-preview.png` });
    const data = await page.evaluate(measure);
    await page.addStyleTag({
      content: 'body *:not(svg *){-webkit-text-fill-color:transparent!important}'
    });
    const art = await surfaces(page, data.layers);
    const og = frame(name, box);
    pageTree(og, data, art);
    return og;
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

// Split the painted background at semantic boundaries, from leaves to parents.
// A card can then be moved with its cover without leaving a second copy behind.
async function surfaces(page, layers) {
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  const shot = await page.screenshot({ fullPage: true });
  return page.evaluate(
    async ({ src, layers, bg }) => {
      const source = new Image();
      source.src = src;
      await source.decode();
      const surface = document.createElement('canvas');
      surface.width = source.width;
      surface.height = source.height;
      const context = surface.getContext('2d');
      context.drawImage(source, 0, 0);
      context.fillStyle = bg;
      const parts = {};
      for (let index = layers.length - 1; index >= 0; index--) {
        const layer = layers[index];
        if (!layer.surface) continue;
        const { x, y, width, height } = layer.box;
        const crop = document.createElement('canvas');
        crop.width = width;
        crop.height = height;
        crop.getContext('2d').drawImage(surface, -x, -y);
        parts[index] = crop.toDataURL('image/jpeg', 0.95);
        context.fillRect(x, y, width, height);
      }
      return { parts, base: surface.toDataURL('image/jpeg', 0.95) };
    },
    { src: `data:image/png;base64,${shot.toString('base64')}`, layers, bg }
  );
}

function pageTree(root, data, art, instances = []) {
  const { x, y } = root.absoluteBoundingBox;
  const frames = data.layers.map((item, index) => {
    const bounds = { ...item.box, x: item.box.x + x, y: item.box.y + y };
    const node = frame(item.name, bounds);
    node.clipsContent = false;
    if (art.parts[index]) node.fills = image('Background', bounds, art.parts[index]).fills;
    return node;
  });
  // DOM order determines reading order; explicit z-index takes precedence
  // for floating headers and background illustrations.
  root.fills = image('Background', root.absoluteBoundingBox, art.base).fills;
  const items = data.layers.map((item, index) => ({ ...item, node: frames[index] }));
  for (const text of data.text) items.push({ ...text, node: textLayer(text, x, y) });

  items.push(...instances);
  items.sort((a, b) => (a.stacking ?? 0) - (b.stacking ?? 0) || a.order - b.order);
  for (const item of items) (frames[item.parent] ?? root).children.push(item.node);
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
      return groups.map(({ box, cover }) => {
        const canvas = document.createElement('canvas');
        canvas.width = box.width;
        canvas.height = box.height;
        canvas.getContext('2d').drawImage(source, -box.x, -box.y);
        if (!cover) return { surface: canvas.toDataURL() };
        const thumbnail = document.createElement('canvas');
        thumbnail.width = cover.width;
        thumbnail.height = cover.height;
        thumbnail.getContext('2d').drawImage(source, -cover.x, -cover.y);
        canvas
          .getContext('2d')
          .clearRect(cover.x - box.x, cover.y - box.y, cover.width, cover.height);
        return { surface: canvas.toDataURL(), cover: thumbnail.toDataURL() };
      });
    },
    { src: `data:image/png;base64,${painted.toString('base64')}`, groups: data.groups }
  );
  const hide = await page.addStyleTag({ content: '[data-kit]{opacity:0!important}' });
  const backdrop = samplesOnly ? null : await surfaces(page, data.layers);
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
    : frame(`${width === 390 ? 'Mobile' : 'Desktop'} · ${theme}`, box);
  const instances = [];
  data.groups.forEach((group, index) => {
    const key = `${group.name} · ${theme} · ${width} · ${state}`;
    if (samplesOnly && definitions.has(key)) return;
    if (state === 'Hover' && group.name.startsWith('Format')) return;
    const bounds = move(group.box);
    const layer = frame(group.name, bounds, group.text.map(label));
    layer.fills = image('Surface', bounds, crops[index].surface).fills;
    if (group.cover) layer.children.unshift(image('Cover', move(group.cover), crops[index].cover));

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
    if (group.title) layer.name = `${group.name} · ${group.title}`;
    instances.push({ parent: group.parent, order: group.order, node: layer });
  });
  if (root) pageTree(root, data, backdrop, instances);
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
      await page.locator('.usage span:has(use[href="#icon-star"])').evaluate((badge) => {
        if (badge.textContent.trim() === 'GitHub')
          badge.replaceChildren(badge.querySelector('svg'));
      });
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
    const localized = await page.goto(new URL(`/ru${path}`, origin).href);
    if (!localized.ok()) throw new Error(`Missing Russian preview for ${path}`);
    await page.waitForSelector('h1');
    await page.waitForLoadState('networkidle');
    board.children.push(await ogFrame(page, path, true));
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
