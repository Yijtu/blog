import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { profile } from '../data/profile';

const escapeXml = (s: string) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

export const GET: APIRoute = async ({ site }) => {
  const origin = (site?.toString() ?? 'https://yijtu.github.io').replace(/\/$/, '');
  const [ideas, logs, works] = await Promise.all([
    getCollection('ideas', ({ data }) => !data.draft),
    getCollection('log', ({ data }) => !data.draft),
    getCollection('works'),
  ]);

  const entries = [
    ...logs.map((l) => ({
      title: `[日志] ${l.data.title}`,
      link: `${origin}/log/${l.id}`,
      desc: l.data.summary ?? l.data.title,
      date: l.data.date,
    })),
    ...ideas.map((i) => ({
      title: `[想法] ${i.data.title}`,
      link: `${origin}/ideas/${i.id}`,
      desc: i.data.summary,
      date: i.data.date,
    })),
    ...works.map((w) => ({
      title: `[作品] ${w.data.title}`,
      link: `${origin}/works/${w.id}`,
      desc: w.data.summary,
      date: new Date(`${w.data.year}-06-01`),
    })),
  ].sort((a, b) => b.date.getTime() - a.date.getTime());

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(profile.siteTitle)}</title>
    <link>${origin}</link>
    <description>${escapeXml(profile.siteDescription)}</description>
    <language>zh-CN</language>
    ${entries
      .map(
        (e) => `<item>
      <title>${escapeXml(e.title)}</title>
      <link>${escapeXml(e.link)}</link>
      <guid>${escapeXml(e.link)}</guid>
      <pubDate>${e.date.toUTCString()}</pubDate>
      <description>${escapeXml(e.desc)}</description>
    </item>`
      )
      .join('\n    ')}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
