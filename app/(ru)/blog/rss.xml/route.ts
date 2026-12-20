import { posts } from '@/lib/blog';
import { absoluteUrl, SITE_NAME } from '@/lib/site';

export const dynamic = 'force-static';

function escapeXml(text: string) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

export function GET() {
  const items = posts.map(({ url, data }) => {
    const link = absoluteUrl(`${url}/`);
    return `<item>
    <title>${escapeXml(data.title)}</title>
    <link>${link}</link>
    <guid>${link}</guid>
    <description>${escapeXml(data.description)}</description>
    <pubDate>${new Date(data.date).toUTCString()}</pubDate>
 </item>`;
  });
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
 <rss version="2.0"><channel>
 <title>${SITE_NAME} Blog</title>
 <link>${absoluteUrl('/en/blog/')}</link>
 <description>News and guides from ${SITE_NAME}</description>
 <language>en</language>
 ${items.join('\n')}
 </channel></rss>`,
    { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } }
  );
}
