import fs from 'fs';
import path from 'path';

const POSTS_DIR = path.join(process.cwd(), 'content', 'posts');

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    return { data: {}, content: raw.trim() };
  }

  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    let val = line.slice(idx + 1).trim();
    if (val.startsWith('[') && val.endsWith(']')) {
      val = val
        .slice(1, -1)
        .split(',')
        .map((s) => s.trim().replace(/^['"]|['"]$/g, ''))
        .filter(Boolean);
    } else {
      val = val.replace(/^['"]|['"]$/g, '');
    }
    data[key] = val;
  }

  return { data, content: match[2].trim() };
}

/**
 * Parse a subset of Markdown into structured blocks so React can render safely
 * without raw HTML injection.
 */
export function parseMarkdownBlocks(markdown) {
  const lines = markdown.split(/\r?\n/);
  const blocks = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (!line.trim()) {
      i += 1;
      continue;
    }

    // Fenced code block
    if (line.trim().startsWith('```')) {
      const lang = line.trim().slice(3).trim();
      const codeLines = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i += 1;
      }
      i += 1;
      blocks.push({ type: 'code', lang, text: codeLines.join('\n') });
      continue;
    }

    // Standalone image block: ![alt](src) optionally followed by a caption line
    const imgMatch = line.trim().match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/);
    if (imgMatch) {
      const alt = imgMatch[1];
      const src = imgMatch[2];
      let caption = '';
      if (i + 1 < lines.length && /^caption:\s*/i.test(lines[i + 1].trim())) {
        caption = lines[i + 1].trim().replace(/^caption:\s*/i, '');
        i += 1;
      }
      blocks.push({ type: 'image', alt, src, caption });
      i += 1;
      continue;
    }

    // Heading
    const headingMatch = line.match(/^(#{2,3})\s+(.+)$/);
    if (headingMatch) {
      blocks.push({
        type: 'heading',
        level: headingMatch[1].length,
        text: headingMatch[2].trim(),
      });
      i += 1;
      continue;
    }

    // Blockquote
    if (line.trim().startsWith('> ')) {
      const quoteLines = [];
      while (i < lines.length && lines[i].trim().startsWith('> ')) {
        quoteLines.push(lines[i].trim().slice(2));
        i += 1;
      }
      blocks.push({ type: 'quote', text: quoteLines.join(' ') });
      continue;
    }

    // Ordered list (supports continuation lines and nested bullet sub-items)
    if (/^\d+\.\s+/.test(line.trim())) {
      const items = [];
      while (i < lines.length) {
        const cur = lines[i];
        if (!cur.trim()) {
          if (i + 1 < lines.length && /^\d+\.\s+/.test(lines[i + 1].trim())) {
            i += 1;
            continue;
          }
          break;
        }
        if (/^\d+\.\s+/.test(cur.trim())) {
          items.push({
            text: cur.trim().replace(/^\d+\.\s+/, ''),
            body: [],
            subitems: [],
          });
          i += 1;
          continue;
        }
        if (/^[\t ]+[-*]\s+/.test(cur) && items.length > 0) {
          items[items.length - 1].subitems.push(cur.trim().replace(/^[-*]\s+/, ''));
          i += 1;
          continue;
        }
        if (items.length > 0 && !cur.match(/^#{2,3}\s+/) && !cur.trim().startsWith('![')) {
          items[items.length - 1].body.push(cur.trim());
          i += 1;
          continue;
        }
        break;
      }
      blocks.push({ type: 'olist', items });
      continue;
    }

    // Unordered list
    if (/^[-*]\s+/.test(line.trim())) {
      const items = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ''));
        i += 1;
      }
      blocks.push({ type: 'list', items });
      continue;
    }

    // Paragraph
    const paraLines = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith('```') &&
      !lines[i].trim().match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/) &&
      !lines[i].match(/^#{2,3}\s+/) &&
      !lines[i].trim().startsWith('> ') &&
      !/^[-*]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i += 1;
    }
    blocks.push({ type: 'paragraph', text: paraLines.join(' ') });
  }

  return blocks;
}

export function getAllPosts() {
  if (!fs.existsSync(POSTS_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith('.md'));

  const posts = files.map((file) => {
    const slug = file.replace(/\.md$/, '');
    const raw = fs.readFileSync(path.join(POSTS_DIR, file), 'utf8');
    const { data, content } = parseFrontmatter(raw);
    const words = content.split(/\s+/).filter(Boolean).length;
    const readingMinutes = Math.max(1, Math.round(words / 200));

    return {
      slug,
      title: data.title || slug,
      date: data.date || data.pubDate || '',
      summary: data.summary || data.excerpt || data.description || '',
      tags: Array.isArray(data.tags) ? data.tags : [],
      readingMinutes,
    };
  });

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug) {
  if (!slug || !/^[a-z0-9-]+$/i.test(slug)) {
    return null;
  }
  const filePath = path.join(POSTS_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) {
    return null;
  }

  const raw = fs.readFileSync(filePath, 'utf8');
  const { data, content } = parseFrontmatter(raw);
  const words = content.split(/\s+/).filter(Boolean).length;

  return {
    slug,
    title: data.title || slug,
    date: data.date || data.pubDate || '',
    summary: data.summary || data.excerpt || data.description || '',
    tags: Array.isArray(data.tags) ? data.tags : [],
    readingMinutes: Math.max(1, Math.round(words / 200)),
    blocks: parseMarkdownBlocks(content),
  };
}
