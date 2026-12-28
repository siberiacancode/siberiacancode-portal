import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';

const channel = 'https://www.youtube.com/@siberiacancode/videos';
const manifest = 'lib/videos.json';

async function download(url) {
  const target = new URL(url);
  if (target.hostname === 'www.youtube.com') {
    target.searchParams.set('hl', 'ru');
    target.searchParams.set('gl', 'RU');
  }
  const response = await fetch(target, {
    headers: { 'Accept-Language': 'ru' },
    signal: AbortSignal.timeout(8000)
  });
  if (!response.ok) throw new Error(`${response.status} for ${url}`);
  return response;
}

async function latestVideos() {
  const html = await (await download(channel)).text();
  const data = JSON.parse(html.split('var ytInitialData = ')[1].split(';</script>')[0]);
  const tabs = data.contents.twoColumnBrowseResultsRenderer.tabs;
  const grid = tabs.find((tab) => tab.tabRenderer?.selected).tabRenderer.content.richGridRenderer;
  const videos = [];
  for (const item of grid.contents) {
    const video = item.richItemRenderer?.content?.lockupViewModel;
    const id = video?.contentId;
    const title = video?.metadata?.lockupMetadataViewModel?.title?.content;
    const overlays = video?.contentImage?.thumbnailViewModel?.overlays ?? [];
    const duration = overlays.find((overlay) => overlay.thumbnailBottomOverlayViewModel)
      ?.thumbnailBottomOverlayViewModel.badges[0]?.thumbnailBadgeViewModel?.text;
    if (!title || !/^[\w-]{11}$/.test(id ?? '') || !/^\d+(?::\d\d){1,2}$/.test(duration ?? ''))
      continue;
    videos.push({ id, title, duration });
    if (videos.length === 12) break;
  }
  if (videos.length < 3) throw new Error('Missing video metadata');
  return videos;
}

async function videoDescription(id) {
  const html = await (await download(`https://www.youtube.com/watch?v=${id}`)).text();
  const match =
    html.match(/"attributedDescription":\s*\{\s*"content":\s*("(?:[^"\\]|\\.)*")/) ??
    html.match(/"shortDescription":\s*("(?:[^"\\]|\\.)*")/);
  if (!match) throw new Error('Missing YouTube description');
  const intro = JSON.parse(match[1]).split(/\n\s*\n/)[0];
  return intro
    .split('\n')
    .filter((line) => !/https?:\/\/|^\d+:\d+/.test(line))
    .join(' ')
    .trim();
}

try {
  const videos = await latestVideos();
  const previous = JSON.parse(await readFile(manifest, 'utf8').catch(() => '[]'));
  await Promise.all(
    videos.map(async (video) => {
      const saved = previous.find(({ id }) => id === video.id);
      if (saved?.title && !/\s/.test(video.title.trim())) video.title = saved.title;
      video.description = await videoDescription(video.id).catch((error) => {
        console.warn('Using saved description', video.id, error.message);
        return saved?.description ?? '';
      });
    })
  );
  await mkdir('public/videos', { recursive: true });
  const results = await Promise.allSettled(
    videos.map(async ({ id }) => {
      const path = `public/videos/${id}.jpg`;
      if (
        await stat(path).then(
          (file) => file.size > 0,
          () => false
        )
      )
        return;
      const url = `https://i.ytimg.com/vi/${id}/`;
      const image = await download(`${url}maxresdefault.jpg`).catch(() =>
        download(`${url}hqdefault.jpg`)
      );
      if (!image.headers.get('content-type')?.startsWith('image/jpeg'))
        throw new Error('Invalid thumbnail');
      await writeFile(path, new Uint8Array(await image.arrayBuffer()));
    })
  );
  const ready = videos.filter((video, index) => {
    const result = results[index];
    if (result.status === 'fulfilled') return true;
    console.warn('Skipping thumbnail', video.id, result.reason);
    return false;
  });
  if (ready.length < 3) throw new Error('Missing thumbnails');
  await writeFile(manifest, `${JSON.stringify(ready, null, 2)}\n`);
  console.log(`Saved ${ready.length} YouTube videos`);
} catch (error) {
  console.warn('Using saved YouTube videos.', error.message);
}
