import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

const { document } = JSON.parse(readFileSync('public/design-kit/document.json', 'utf8'));

function child(frame, name) {
  const result = frame.children.find((layer) => layer.name === name);
  expect(result, `${frame.name} should contain ${name}`).toBeDefined();
  return result;
}

for (const page of document.children.filter((page) =>
  ['Apicraft', 'Blog', 'Design', 'Documentation', 'Home'].includes(page.name)
)) {
  it(`keeps the English layouts and both OG languages on ${page.name}`, () => {
    const previews = page.children.filter((layer) => layer.name.startsWith('OG'));
    expect(previews).toHaveLength(2);
    expect(previews[1].name).toBe(previews[0].name.replace('OG · /', 'OG · /ru/'));
    expect(page.children).toHaveLength(6);
  });
  for (const screen of page.children.filter((layer) => !layer.name.startsWith('OG'))) {
    it(`groups ${page.name} · ${screen.name} by page region`, () => {
      expect(screen.children.every((layer) => layer.type === 'FRAME')).toBe(true);
      child(screen, 'Header');
      const main = child(screen, page.name === 'Documentation' ? 'Documentation' : 'Main');
      if (['Blog', 'Home'].includes(page.name)) child(screen, 'Footer');
      if (page.name === 'Documentation') child(main, 'Article');
      if (page.name === 'Design') child(child(main, 'Hero'), 'Content');
      if (page.name === 'Apicraft') {
        child(child(main, 'Hero'), 'Content');
        const examples = child(main, 'Examples');
        child(examples, 'OpenAPI');
        child(examples, 'TypeScript');
      }
      if (page.name === 'Home') child(child(main, 'Packages'), 'Package grid');
      if (page.name === 'Blog') {
        child(main, 'Featured');
        const archive = child(main, 'Archive');
        const videos = archive.children.filter((item) => item.name.startsWith('Video ·'));
        expect(videos.length).toBeGreaterThan(0);
        for (const video of videos) {
          child(video, 'Cover');
          const details = child(video, 'Details');
          child(details, 'Title');
          child(details, 'Duration');
        }
      }
    });
  }
}
