const groups = {
  Button: ['Button / Primary', 'Button / Secondary'],
  IconButton: ['Icon button / Theme', 'Icon button / GitHub', 'Search'],
  Brand: ['Brand'],
  Link: ['Link'],
  PackageCard: ['Package card'],
  ProductCard: ['Product card'],
  ArticleCard: ['Article card'],
  Icons: [
    'Format / React',
    'Format / Vue',
    'Format / Tailwind CSS',
    'Format / CSS',
    'Format / HTML'
  ]
};
const box = (x, y, width, height) => ({ x, y, width, height });
const fill = (color) => [{ type: 'SOLID', color }];
const hex = (color) =>
  `#${[color.r, color.g, color.b]
    .map((n) =>
      Math.round(n * 255)
        .toString(16)
        .padStart(2, '0')
    )
    .join('')}`;

export function buildKit({
  kit,
  library,
  definitions,
  components,
  componentSets,
  tokens,
  frame,
  id
}) {
  const light = tokens.light;
  const panel = (name, bounds, color = light.bg) => ({
    ...frame(name, bounds),
    fills: fill(color)
  });
  function label(parent, text, x, y, size = 18, weight = 500, color = light.ink, width = 400) {
    parent.children.push({
      id: id(),
      name: text,
      type: 'TEXT',
      characters: text,
      absoluteBoundingBox: box(x, y, width, Math.ceil(size * 1.5)),
      fills: fill(color),
      style: {
        fontFamily: 'Inter',
        fontSize: size,
        fontWeight: weight,
        lineHeightPx: Math.ceil(size * 1.3)
      }
    });
  }
  function position(node, x, y) {
    const dx = x - node.absoluteBoundingBox.x;
    const dy = y - node.absoluteBoundingBox.y;
    for (const child of [node, ...node.children]) {
      const b = child.absoluteBoundingBox;
      child.absoluteBoundingBox = box(b.x + dx, b.y + dy, b.width, b.height);
    }
  }
  function instance(component, x, y) {
    const sample = structuredClone(component);
    sample.type = 'INSTANCE';
    sample.componentId = component.id;
    sample.id = id();
    sample.children.forEach((child) => {
      child.id = id();
    });
    position(sample, x, y);
    return sample;
  }
  function sheet(name, x, y, width) {
    const board = panel(`UI kit · ${name}`, box(x, y, width, 1), light.surface);
    const card = panel(name, box(x + 24, y + 24, width - 48, 1));
    board.children.push(card);
    kit.children.push(board);
    label(card, name, x + 72, y + 64, 32, 700);
    return {
      card,
      finish(bottom) {
        card.absoluteBoundingBox.height = bottom - y + 24;
        board.absoluteBoundingBox.height = bottom - y + 72;
        return bottom + 152;
      }
    };
  }

  const foundation = sheet('Tokens', 0, 0, 980);
  const card = foundation.card;
  label(card, 'Colors', 72, 140, 26, 650);
  let y = 200;
  for (const mode of ['light', 'dark']) {
    const palette = panel(mode, box(72, y, 836, 480), tokens[mode].bg);
    card.children.push(palette);
    label(palette, mode === 'dark' ? 'Dark' : 'Light', 96, y + 20, 22, 650, tokens[mode].ink);
    Object.entries(tokens[mode]).forEach(([name, color], index) => {
      const x = 96 + (index % 2) * 404;
      const top = y + 80 + Math.floor(index / 2) * 94;
      const chip = panel(`--${name}`, box(x, top, 68, 68), color);
      chip.cornerRadius = 10;
      chip.strokes = fill(tokens[mode].stroke);
      chip.strokeWeight = 1;
      chip.fills[0].boundVariables = { color: { type: 'VARIABLE_ALIAS', id: name } };
      palette.children.push(chip);
      label(palette, `--${name}`, x + 88, top + 6, 20, 600, tokens[mode].ink, 250);
      label(palette, hex(color), x + 88, top + 36, 16, 450, tokens[mode].muted, 250);
    });
    y += 500;
  }
  label(card, 'Radius', 72, y + 20, 26, 650);
  for (const [index, radius] of [0, 2, 4, 12, 32].entries()) {
    const x = 72 + index * 162;
    const square = panel(`Radius ${radius}`, box(x, y + 84, 120, 64), light.ink);
    square.cornerRadius = radius;
    card.children.push(square);
    label(card, `${radius} px`, x, y + 164);
  }
  y += 248;
  label(card, 'Typography · Inter', 72, y, 26, 650);
  y += 70;
  for (const [name, size, weight] of [
    ['Heading', 48, 650],
    ['Title', 32, 600],
    ['Subtitle', 24, 600],
    ['Body', 16, 400],
    ['Button', 14, 500],
    ['Caption', 12, 400]
  ]) {
    label(card, name, 72, y, size, weight);
    label(card, `${size} px  /  ${weight}`, 570, y + 8, 18, 500, light.muted, 260);
    y += Math.max(64, size * 2);
  }
  foundation.finish(y);

  const columns = [0, 0];
  let libraryY = 0;
  for (const [family, names] of Object.entries(groups)) {
    const variants = [...definitions.values()].filter((item) =>
      names.includes(item.name.split(' · ')[0])
    );
    if (!variants.length) continue;
    const maxWidth = Math.max(...variants.map((n) => n.absoluteBoundingBox.width));
    const maxHeight = Math.max(...variants.map((n) => n.absoluteBoundingBox.height));
    const cellWidth = Math.max(300, maxWidth + 64);
    const cellHeight = Math.max(110, maxHeight + 64);
    const column = columns[0] <= columns[1] ? 0 : 1;
    const x = 1060 + column * 2700;
    const width = 260 + 3 * cellWidth;
    const sheetTop = columns[column];
    const board = sheet(family, x, sheetTop, width);
    let top = sheetTop + 136;

    const set = frame(
      family,
      box(0, libraryY, 3 * cellWidth, Math.ceil(variants.length / 3) * cellHeight)
    );
    set.type = 'COMPONENT_SET';
    set.clipsContent = false;
    componentSets[set.id] = { key: set.id, name: family, description: '' };
    variants.forEach((variant, index) => {
      position(
        variant,
        (index % 3) * cellWidth + 32,
        libraryY + Math.floor(index / 3) * cellHeight + 32
      );
      const [name, mode, viewport, state] = variant.name.split(' · ');
      variant.name = `Variant=${name.split(' / ').at(-1)}, Theme=${mode}, Width=${viewport}, State=${state}`;
      components[variant.id].name = variant.name;
      components[variant.id].componentSetId = set.id;
      set.children.push(variant);
    });
    library.children.push(set);
    libraryY += set.absoluteBoundingBox.height + 100;

    function table(title, heads, rows) {
      label(board.card, title, x + 72, top, 26, 650);
      top += 60;
      heads.forEach((name, index) =>
        label(board.card, name, x + 220 + index * cellWidth, top, 17, 600, light.muted, cellWidth)
      );
      top += 44;
      for (const row of rows) {
        const palette = tokens[row.mode];
        const line = panel(row.name, box(x + 56, top, width - 112, cellHeight), palette.bg);
        line.strokes = fill(palette.line);
        line.strokeWeight = 1;
        board.card.children.push(line);
        label(line, row.name, x + 72, top + cellHeight / 2 - 12, 16, 600, palette.ink, 135);
        row.keys.forEach((key, index) => {
          const component = definitions.get(key);
          const left = x + 220 + index * cellWidth;
          if (!component) {
            label(line, 'Hidden', left, top + cellHeight / 2 - 12, 15, 450, palette.muted, 110);
            return;
          }
          const b = component.absoluteBoundingBox;
          const cy = top + Math.floor((cellHeight - b.height) / 2);
          if (heads[index] === 'Focus visible') {
            const outline = frame('Focus ring', box(left - 4, cy - 4, b.width + 8, b.height + 8));
            outline.strokes = fill(palette.ink);
            outline.strokeWeight = 2;
            line.children.push(outline);
          }
          line.children.push(instance(component, left, cy));
        });
        top += cellHeight;
      }
      top += 40;
    }
    const states = family === 'Icons' ? ['Default'] : ['Default', 'Hover', 'Focus visible'];
    for (const mode of ['light', 'dark']) {
      table(
        `Variants · ${mode === 'light' ? 'Light' : 'Dark'}`,
        states,
        names.map((name) => ({
          name: name.split(' / ').at(-1),
          mode,
          keys: states.map(
            (state) => `${name} · ${mode} · 1440 · ${state === 'Hover' ? 'Hover' : 'Default'}`
          )
        }))
      );
    }
    table(
      'Responsive',
      ['Desktop · 1440 px', 'Tablet · 768 px', 'Mobile · 390 px'],
      names.map((name) => ({
        name: name.split(' / ').at(-1),
        mode: 'light',
        keys: [1440, 768, 390].map((w) => `${name} · light · ${w} · Default`)
      }))
    );
    columns[column] = board.finish(top);
  }
}
