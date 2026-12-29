const fs = require('fs');
const path = require('path');
const posts = require('./posts');
const writing = require('./writing');

const TEMPLATES_DIR = path.join(__dirname, 'templates');
const OUTPUT_DIR = __dirname;
const POSTS_OUTPUT_DIR = path.join(__dirname, 'posts');

const SITE_ORIGIN = 'https://billtribble.com';
const DEFAULT_OG_IMAGE = 'og-preview.png';
const DEFAULT_OG_ALT = 'Bill Tribble — Musician, creative technologist, designer, DJ, and facilitator';

function escapeHtmlAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function getImageMetadata(relPath) {
  const fullPath = path.join(__dirname, relPath);
  const ext = path.extname(relPath).toLowerCase();
  let type = null;
  if (ext === '.png') type = 'image/png';
  else if (ext === '.jpg' || ext === '.jpeg') type = 'image/jpeg';
  else if (ext === '.webp') type = 'image/webp';

  let width = null;
  let height = null;
  if (fs.existsSync(fullPath)) {
    const buf = fs.readFileSync(fullPath);
    if (type === 'image/png' && buf.length >= 24 &&
        buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4E && buf[3] === 0x47) {
      width = buf.readUInt32BE(16);
      height = buf.readUInt32BE(20);
    } else if (type === 'image/jpeg' && buf.length >= 4 &&
               buf[0] === 0xFF && buf[1] === 0xD8) {
      let offset = 2;
      while (offset < buf.length) {
        if (buf[offset] !== 0xFF) break;
        while (offset < buf.length && buf[offset] === 0xFF) offset++;
        if (offset >= buf.length) break;
        const marker = buf[offset];
        offset++;
        if (marker === 0x01 || (marker >= 0xD0 && marker <= 0xD9)) {
          continue;
        }
        if (marker === 0xDA) {
          break;
        }
        if (offset + 2 > buf.length) break;
        const segLen = buf.readUInt16BE(offset);
        const isSof = (marker >= 0xC0 && marker <= 0xC3) ||
                      (marker >= 0xC5 && marker <= 0xC7) ||
                      (marker >= 0xC9 && marker <= 0xCB) ||
                      (marker >= 0xCD && marker <= 0xCF);
        if (isSof && offset + 7 <= buf.length) {
          height = buf.readUInt16BE(offset + 3);
          width = buf.readUInt16BE(offset + 5);
          break;
        }
        offset += segLen;
      }
    }
  }
  return { type, width, height };
}

function findWritingFeaturedImage(slug) {
  const dir = path.join(__dirname, 'assets', 'images', 'writing', slug);
  if (!fs.existsSync(dir)) return null;
  const candidate = fs.readdirSync(dir).find(f => f.startsWith('img-1.'));
  return candidate ? `assets/images/writing/${slug}/${candidate}` : null;
}

function findReleaseImage(slug) {
  const dir = path.join(__dirname, 'assets', 'images', 'releases');
  if (!fs.existsSync(dir)) return null;
  const exts = ['.jpg', '.jpeg', '.png', '.webp'];
  for (const ext of exts) {
    const filename = `${slug}${ext}`;
    if (fs.existsSync(path.join(dir, filename))) {
      return `assets/images/releases/${filename}`;
    }
  }
  return null;
}

function extractImageAltFromHtml(html, relImagePath) {
  if (!html || !relImagePath) return null;
  const basename = path.basename(relImagePath);
  const imgRegex = /<img\b[^>]*>/gi;
  let match;
  while ((match = imgRegex.exec(html)) !== null) {
    const tag = match[0];
    if (tag.includes(basename)) {
      const altMatch = tag.match(/\balt="([^"]*)"/i) || tag.match(/\balt='([^']*)'/i);
      if (altMatch && altMatch[1].trim()) {
        return altMatch[1].trim();
      }
      return null;
    }
  }
  return null;
}

function extractYoutubeVideoId(post) {
  const sources = [post.youtubeUrl || '', post.content || ''];
  for (const src of sources) {
    const match = src.match(/youtube\.com\/embed\/([A-Za-z0-9_-]{11})\b/);
    if (match) return match[1];
  }
  return null;
}

// Proper nouns list to preserve capitalization in sentence case conversion
const PROPER_NOUNS = new Set([
  'japan', 'tokyo', 'vimeo', 'youtube', 'soundcloud', 'tiktok', 'sangha', 'samsara', 'looper', 'spotify',
  'whatsapp', 'bill', 'tribble', 'ministry', 'sound', 'ecstatic', 'dance', 'uk', 'london', 'dj',
  'womb', 'ageha', 'bristol', 'devon', 'somerset', 'moebius', 'jean', 'giraud',
  'shakti', 'buddhists', 'siddhis', 'theravada', 'buddhist', 'daniel', 'ingram',
  'scriptures', 'lucifer', 'kenneth', 'anger', 'garage', 'hermétique', 'holy',
  'portal', 'records', 'tpj', 'theau', 'badrico', 'million', 'movers',
  'crystal', 'temple', 'guides', 'forever', 'nihon', 'actual', 'vibes',
  'ux', 'hopin', 'unmind', 'google', 'adobe', 'canon', 'endlesss', 'deepmind', 'im', 'hybridizer', 'ai', 'llm', 'llms', 'kv'
]);

function toSentenceCase(str) {
  if (!str) return str;
  // Convert first character to uppercase and the rest to lowercase,
  // except for words in the proper nouns list.
  const words = str.trim().split(/\s+/);
  const result = words.map((word, index) => {
    // Strip punctuation to check matching
    const cleanWord = word.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (PROPER_NOUNS.has(cleanWord)) {
      // Capitalize proper nouns correctly
      // e.g. "youtube" -> "YouTube", "japan" -> "Japan"
      if (cleanWord === 'youtube') return 'YouTube';
      if (cleanWord === 'soundcloud') return 'SoundCloud';
      if (cleanWord === 'tiktok') return 'TikTok';
      if (cleanWord === 'whatsapp') return 'WhatsApp';
      if (cleanWord === 'dj') return 'DJ';
      if (cleanWord === 'ux') return 'UX';
      if (cleanWord === 'ai') return 'AI';
      if (cleanWord === 'llm') return 'LLM';
      if (cleanWord === 'llms') return 'LLMs';
      if (cleanWord === 'kv') return 'KV';
      if (cleanWord === 'im') return "I'm";
      return cleanWord.charAt(0).toUpperCase() + cleanWord.slice(1);
    }
    if (index === 0) {
      // Always capitalize the first word's first character
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    }
    return word.toLowerCase();
  });
  return result.join(' ');
}

function preventWidows(html) {
  // Replace the last space before the last word of any tag with flat text content
  // Matches tags like <p>, <h1>-<h6>, <li>, <a> with text content containing no nested HTML
  return html.replace(/(<(p|h[1-6]|li|a)[^>]*>)([^<]+)(<\/\2>)/gi, (match, openTag, tagName, text, closeTag) => {
    const trimmed = text.trim().replace(/\s+/g, ' ');
    const lastSpaceIndex = trimmed.lastIndexOf(' ');
    if (lastSpaceIndex !== -1) {
      const newText = trimmed.substring(0, lastSpaceIndex) + '&nbsp;' + trimmed.substring(lastSpaceIndex + 1);
      return openTag + newText + closeTag;
    }
    return match;
  });
}

const STREAMING_ICONS = {
  bandcamp: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M0 18.75l7.437-13.5H24l-7.438 13.5H0z"/></svg>`,
  spotify: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>`,
  appleMusic: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.994 6.124a9.23 9.23 0 00-.24-2.19c-.317-1.31-1.062-2.31-2.18-3.043a5.022 5.022 0 00-1.877-.726 10.496 10.496 0 00-1.564-.15c-.04-.003-.083-.01-.124-.013H5.986c-.152.01-.303.017-.455.026-.747.043-1.49.123-2.193.4-1.336.53-2.3 1.452-2.865 2.78-.192.448-.292.925-.363 1.408-.056.392-.088.785-.1 1.18 0 .032-.007.062-.01.093v12.223c.01.14.017.283.027.424.05.815.154 1.624.497 2.373.65 1.42 1.738 2.353 3.234 2.801.42.127.856.187 1.293.228.555.053 1.11.06 1.667.06h11.03a12.5 12.5 0 001.57-.1c.822-.106 1.596-.35 2.295-.81a5.046 5.046 0 001.88-2.207c.186-.42.293-.87.37-1.324.113-.675.138-1.358.137-2.04-.002-3.8 0-7.595-.003-11.393zm-6.423 3.99v5.712c0 .417-.058.827-.244 1.206-.29.59-.76.962-1.388 1.14-.35.1-.706.157-1.07.173-.95.045-1.773-.6-1.943-1.536a1.88 1.88 0 011.038-2.022c.323-.16.67-.25 1.018-.324.378-.082.758-.153 1.134-.24.274-.063.457-.23.51-.516a.904.904 0 00.02-.193c0-1.815 0-3.63-.002-5.443a.725.725 0 00-.026-.185c-.04-.15-.15-.243-.304-.234-.16.01-.318.035-.475.066-.76.15-1.52.303-2.28.456l-2.325.47-1.374.278c-.016.003-.032.01-.048.013-.277.077-.377.203-.39.49-.002.042 0 .086 0 .13-.002 2.602 0 5.204-.003 7.805 0 .42-.047.836-.215 1.227-.278.64-.77 1.04-1.434 1.233-.35.1-.71.16-1.075.172-.96.036-1.755-.6-1.92-1.544-.14-.812.23-1.685 1.154-2.075.357-.15.73-.232 1.108-.31.287-.06.575-.116.86-.177.383-.083.583-.323.6-.714v-.15c0-2.96 0-5.922.002-8.882 0-.123.013-.25.042-.37.07-.285.273-.448.546-.518.255-.066.515-.112.774-.165.733-.15 1.466-.296 2.2-.444l2.27-.46c.67-.134 1.34-.27 2.01-.403.22-.043.442-.088.663-.106.31-.025.523.17.554.482.008.073.012.148.012.223.002 1.91.002 3.822 0 5.732z"/></svg>`,
  youtubeMusic: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.376 0 0 5.376 0 12s5.376 12 12 12 12-5.376 12-12S18.624 0 12 0zm0 19.104c-3.924 0-7.104-3.18-7.104-7.104S8.076 4.896 12 4.896s7.104 3.18 7.104 7.104-3.18 7.104-7.104 7.104zm0-13.332c-3.432 0-6.228 2.796-6.228 6.228S8.568 18.228 12 18.228s6.228-2.796 6.228-6.228S15.432 5.772 12 5.772zM9.684 15.54V8.46L15.816 12l-6.132 3.54z"/></svg>`,
  tidal: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.012 3.992L8.008 7.996 4.004 3.992 0 7.996 4.004 12l4.004-4.004L12.012 12l-4.004 4.004 4.004 4.004 4.004-4.004L12.012 12l4.004-4.004-4.004-4.004zM16.042 7.996l3.979-3.979L24 7.996l-3.979 3.979z"/></svg>`,
  qobuz: `<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" d="M42.1 33.6 A20.5 20.5 0 1 0 33.6 42.1"/><circle cx="24" cy="24" r="5.2" fill="none" stroke="currentColor" stroke-width="4.2"/><path fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" d="M32.5 32.5 L44.5 44.5"/></svg>`
};

const STREAMING_SERVICES = [
  { key: 'spotifyUrl', icon: 'spotify', label: 'Spotify' },
  { key: 'appleMusicUrl', icon: 'appleMusic', label: 'Apple Music' },
  { key: 'youtubeMusicUrl', icon: 'youtubeMusic', label: 'YouTube Music' },
  { key: 'tidalUrl', icon: 'tidal', label: 'Tidal' },
  { key: 'qobuzUrl', icon: 'qobuz', label: 'Qobuz' }
];

function renderReleaseActions(post) {
  const buttons = [];
  if (post.bandcampUrl) {
    buttons.push(
      `<a href="${post.bandcampUrl}" target="_blank" rel="noopener noreferrer" class="release-btn-primary">${STREAMING_ICONS.bandcamp}<span>Bandcamp</span></a>`
    );
  }
  for (const svc of STREAMING_SERVICES) {
    const url = post[svc.key];
    if (url) {
      buttons.push(
        `<a href="${url}" target="_blank" rel="noopener noreferrer" class="release-btn-icon" aria-label="Listen on ${svc.label}" title="${svc.label}">${STREAMING_ICONS[svc.icon]}</a>`
      );
    }
  }
  if (!buttons.length) return '';
  return `<div class="release-actions" role="group" aria-label="Buy or stream ${post.title}">${buttons.join('')}</div>`;
}

function renderPostContent(post) {
  const actionsHtml = renderReleaseActions(post);
  if (!actionsHtml) return post.content;
  if (post.buttonsPosition === 'after-first-video') {
    const closeIdx = post.content.indexOf('</figure>');
    if (closeIdx !== -1) {
      const insertAt = closeIdx + '</figure>'.length;
      return post.content.slice(0, insertAt) + '\n' + actionsHtml + post.content.slice(insertAt);
    }
  }
  return actionsHtml + '\n' + post.content;
}

function ensureDirectoryExistence(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

function loadTemplate(name) {
  return fs.readFileSync(path.join(TEMPLATES_DIR, `${name}.html`), 'utf8');
}

function compilePage(templateName, title, description, contentReplacements = {}, isNested = false, ogOptions = {}) {
  const baseUrl = isNested ? '../' : './';
  const formattedTitle = toSentenceCase(title);
  const ogType = ogOptions.type || 'website';
  const ogUrl = ogOptions.url || `${SITE_ORIGIN}/`;
  const rawImage = ogOptions.image || DEFAULT_OG_IMAGE;
  const ogImageAlt = ogOptions.imageAlt || DEFAULT_OG_ALT;

  let ogImage;
  let meta;
  if (/^https?:\/\//i.test(rawImage)) {
    ogImage = rawImage;
    meta = {
      type: ogOptions.imageType || null,
      width: ogOptions.imageWidth || null,
      height: ogOptions.imageHeight || null
    };
  } else {
    const cleanPath = rawImage.replace(/^\.?\//, '');
    ogImage = `${SITE_ORIGIN}/${cleanPath}`;
    meta = getImageMetadata(cleanPath);
  }

  const ogImageMetaLines = [];
  if (meta.type) {
    ogImageMetaLines.push(`  <meta property="og:image:type" content="${meta.type}">`);
  }
  if (meta.width && meta.height) {
    ogImageMetaLines.push(`  <meta property="og:image:width" content="${meta.width}">`);
    ogImageMetaLines.push(`  <meta property="og:image:height" content="${meta.height}">`);
  }
  ogImageMetaLines.push(`  <meta property="og:image:alt" content="${escapeHtmlAttr(ogImageAlt)}">`);

  const header = loadTemplate('partials/header')
    .replaceAll('{{title}}', formattedTitle)
    .replaceAll('{{title_attr}}', escapeHtmlAttr(formattedTitle))
    .replaceAll('{{description_attr}}', escapeHtmlAttr(description))
    .replaceAll('{{og_type}}', ogType)
    .replaceAll('{{og_url}}', ogUrl)
    .replaceAll('{{og_image}}', ogImage)
    .replace('{{og_image_meta}}', ogImageMetaLines.join('\n'))
    .replaceAll('{{og_image_alt}}', escapeHtmlAttr(ogImageAlt));
  const footer = loadTemplate('partials/footer');

  let pageTemplate = loadTemplate(templateName)
    .replace('{{header}}', header)
    .replace('{{footer}}', footer);

  // Apply custom content replacements first so {{base_url}} resolves inside injected sections too
  let mergedReplacements = {
    '{{extra_head}}': '',
    '{{after_mailing_list}}': '',
    ...contentReplacements
  };
  for (const [key, value] of Object.entries(mergedReplacements)) {
    pageTemplate = pageTemplate.split(key).join(value);
  }

  // Replace base_url placeholder
  pageTemplate = pageTemplate.split('{{base_url}}').join(baseUrl);

  // Convert header title tags to sentence case
  let finalHtml = pageTemplate.replace(/<h1 class="entry-title">([^<]+)<\/h1>/gi, (match, hText) => {
    return `<h1 class="entry-title">${toSentenceCase(hText)}</h1>`;
  });
  finalHtml = finalHtml.replace(/<h1 class="category-page-title">([^<]+)<\/h1>/gi, (match, hText) => {
    return `<h1 class="category-page-title">${toSentenceCase(hText)}</h1>`;
  });
  finalHtml = finalHtml.replace(/<h2 class="entry-title">([^<]+)<\/h2>/gi, (match, hText) => {
    return `<h2 class="entry-title">${toSentenceCase(hText)}</h2>`;
  });
  finalHtml = finalHtml.replace(/<h2 class="section-title">([^<]+)<\/h2>/gi, (match, hText) => {
    return `<h2 class="section-title">${toSentenceCase(hText)}</h2>`;
  });
  finalHtml = finalHtml.replace(/<h3 class="progress-title">([^<]+)<\/h3>/gi, (match, hText) => {
    return `<h3 class="progress-title">${toSentenceCase(hText)}</h3>`;
  });

  // Prevent widows
  finalHtml = preventWidows(finalHtml);

  return finalHtml;
}

function build() {
  console.log('Compiling static pages...');
  const sitemapEntries = [];
  const toAbsoluteUrl = (imgPath) => /^https?:\/\//i.test(imgPath)
    ? imgPath
    : `${SITE_ORIGIN}/${imgPath.replace(/^\.?\//, '')}`;
  const addSitemapEntry = (url, image, title) => {
    sitemapEntries.push({ url, image: toAbsoluteUrl(image), title });
  };

  // 1. Compile Homepage
  const homeHtml = compilePage('home', 'Home', 'Musician, DJ, and facilitator.', {}, false, {
    url: `${SITE_ORIGIN}/`
  });
  fs.writeFileSync(path.join(OUTPUT_DIR, 'index.html'), homeHtml);
  addSitemapEntry(`${SITE_ORIGIN}/`, DEFAULT_OG_IMAGE, 'Bill Tribble — Musician, Creative Technologist & Designer');
  console.log('Compiled: index.html');

  // 2. Compile Contact Page
  const contactHtml = compilePage('contact', 'Contact', 'Get in touch with Bill Tribble.', {}, false, {
    url: `${SITE_ORIGIN}/contact`,
    image: 'og-contact-preview.png',
    imageAlt: 'Contact Bill Tribble'
  });
  fs.writeFileSync(path.join(OUTPUT_DIR, 'contact.html'), contactHtml);
  console.log('Compiled: contact.html');

  const postsLoopHtml = posts.map(post => {
    const featuredImageHtml = post.featuredImage 
      ? `<a class="post-featured-image-link" href="./posts/${post.slug}.html">
           <img src="${post.featuredImage}" class="post-featured-image" alt="${post.title}" />
         </a>`
      : '';
    return `
      <div class="post-item">
        <h2 class="entry-title"><a href="./posts/${post.slug}.html">${toSentenceCase(post.title)}</a></h2>
        <div class="post-meta"><span class="post-date">${post.date}</span></div>
        ${featuredImageHtml}
        <div class="entry-content">${renderPostContent(post)}</div>
      </div>
    `;
  }).join('\n');

  const actualvibesHtml = compilePage('actualvibes', 'Actual vibes records', 'Release catalogue and ambient experiments.', {
    '{{posts_loop}}': postsLoopHtml
  }, false, {
    url: `${SITE_ORIGIN}/actualvibes`,
    image: 'og-actualvibes-preview.png',
    imageAlt: 'Actual Vibes Records — Music for conscious dance and deep listening'
  });
  fs.writeFileSync(path.join(OUTPUT_DIR, 'actualvibes.html'), actualvibesHtml);
  console.log('Compiled: actualvibes.html');

  // 5. Compile Design & Portfolio Page
  const writingLoopHtml = writing.map(post => {
    const img = findWritingFeaturedImage(post.slug);
    const featuredImageHtml = img
      ? `<a class="post-featured-image-link" href="./posts/${post.slug}.html">
           <img src="${img}" class="post-featured-image" alt="${post.title}" />
         </a>`
      : '';
    return `
      <div class="post-item">
        <h2 class="entry-title"><a href="./posts/${post.slug}.html">${toSentenceCase(post.title)}</a></h2>
        ${featuredImageHtml}
        <p>${post.excerpt}</p>
      </div>
    `;
  }).join('\n');

  const designHtml = compilePage('design', 'Designer & creative technologist', 'Design, writing and creative technology projects by Bill Tribble.', {
    '{{writing_loop}}': writingLoopHtml
  }, false, {
    url: `${SITE_ORIGIN}/design`,
    image: 'og-design-preview.png',
    imageAlt: 'Bill Tribble — Designer and creative technologist portfolio'
  });
  fs.writeFileSync(path.join(OUTPUT_DIR, 'design.html'), designHtml);
  addSitemapEntry(`${SITE_ORIGIN}/design`, 'og-design-preview.png', 'Designer & creative technologist – Bill Tribble');
  addSitemapEntry(`${SITE_ORIGIN}/actualvibes`, 'og-actualvibes-preview.png', 'Actual vibes records – Bill Tribble');
  addSitemapEntry(`${SITE_ORIGIN}/contact`, 'og-contact-preview.png', 'Contact – Bill Tribble');
  console.log('Compiled: design.html');

  const blogHtml = compilePage('blog', 'Blog', 'Writing on AI, design, and creative technology by Bill Tribble.', {
    '{{writing_loop}}': writingLoopHtml
  }, false, {
    url: `${SITE_ORIGIN}/blog`,
    image: 'og-blog-preview.png',
    imageAlt: 'Bill Tribble — Blog: writing on AI, design, and creative technology'
  });
  fs.writeFileSync(path.join(OUTPUT_DIR, 'blog.html'), blogHtml);
  addSitemapEntry(`${SITE_ORIGIN}/blog`, 'og-blog-preview.png', 'Blog – Bill Tribble');
  console.log('Compiled: blog.html');

  // 6. Compile Individual Post Pages
  ensureDirectoryExistence(POSTS_OUTPUT_DIR);
  posts.forEach(post => {
    const postFeaturedImageHtml = post.featuredImage
      ? `<img src="../${post.featuredImage}" class="post-featured-image" alt="${post.title}" />\n`
      : '';
    const ytId = extractYoutubeVideoId(post);
    const ogImage = post.ogImage || post.featuredImage || findReleaseImage(post.slug) ||
      (ytId ? `https://i.ytimg.com/vi/${ytId}/maxresdefault.jpg` : DEFAULT_OG_IMAGE);
    const postUrl = `${SITE_ORIGIN}/posts/${post.slug}`;
    const formattedTitle = toSentenceCase(post.title);
    const postHtml = compilePage('post', post.title, `Story and media for ${post.title}`, {
      '{{post_title}}': formattedTitle,
      '{{post_date}}': post.date,
      '{{post_content}}': postFeaturedImageHtml + renderPostContent(post)
    }, true, {
      type: 'article',
      url: postUrl,
      image: ogImage,
      imageAlt: post.featuredImageAlt || `${formattedTitle} – Bill Tribble`
    });
    fs.writeFileSync(path.join(POSTS_OUTPUT_DIR, `${post.slug}.html`), postHtml);
    addSitemapEntry(postUrl, ogImage, `${formattedTitle} – Bill Tribble`);
    console.log(`Compiled: posts/${post.slug}.html`);
  });

  // 7. Compile Writing Post Pages
  const estimateReadMinutes = (html) => {
    const clean = html
      .replace(/<section class="site-contact-card"[\s\S]*?<\/section>/gi, ' ')
      .replace(/<section class="post-embed-section"[\s\S]*?<\/section>/gi, ' ')
      .replace(/<div class="dialogue-speaker">[\s\S]*?<\/div>/gi, ' ')
      .replace(/<figcaption[^>]*>[\s\S]*?<\/figcaption>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&[a-z#0-9]+;/gi, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    const words = clean ? clean.split(' ').length : 0;
    return Math.max(1, Math.round(words / 220));
  };

  const WRITING_FONTS_HEAD = `  <link href="https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,400..700;1,8..60,400..700&display=swap" rel="stylesheet">`;

  writing.forEach(post => {
    const description = post.excerpt || `${post.title} – writing by Bill Tribble`;
    const ogImage = post.ogImage || post.featuredImage || findWritingFeaturedImage(post.slug) || DEFAULT_OG_IMAGE;
    const imageAlt = post.featuredImageAlt || extractImageAltFromHtml(post.content, ogImage) || toSentenceCase(post.title);
    const postUrl = `${SITE_ORIGIN}/posts/${post.slug}`;
    const formattedTitle = toSentenceCase(post.title);
    const readMin = estimateReadMinutes(post.content);
    const postMetaHtml = post.date
      ? `<span class="post-date">${post.date}</span><span class="post-meta-sep" aria-hidden="true">&middot;</span><span class="post-read-time">${readMin} min read</span>`
      : `<span class="post-read-time">${readMin} min read</span>`;

    const relatedPosts = post.category === 'ai'
      ? writing.filter(w => w.slug !== post.slug && w.category === 'ai')
      : writing.filter(w => w.slug !== post.slug).slice(0, 2);

    let relatedHtml = '';
    if (relatedPosts.length > 0) {
      const cardsHtml = relatedPosts.map(other => {
        const otherImg = other.featuredImage || findWritingFeaturedImage(other.slug);
        const otherTitle = toSentenceCase(other.title);
        const otherDate = other.date ? `<span class="related-post-date">${other.date}</span>` : '';
        const otherExcerpt = other.excerpt ? `<p class="related-post-excerpt">${other.excerpt}</p>` : '';
        const otherThumb = otherImg
          ? `<div class="related-post-media"><img src="../${otherImg}" alt="${escapeHtmlAttr(other.featuredImageAlt || otherTitle)}" loading="lazy" /></div>`
          : '';
        return `          <a class="related-post-card" href="./${other.slug}.html">
            ${otherThumb}
            <div class="related-post-body">
              ${otherDate}
              <h3 class="related-post-title">${otherTitle}</h3>
              ${otherExcerpt}
            </div>
          </a>`;
      }).join('\n');

      const singleClass = relatedPosts.length === 1 ? ' is-single' : '';
      relatedHtml = `      <section class="related-posts-section" aria-labelledby="related-posts-heading">
        <h2 class="section-title" id="related-posts-heading">You might also like</h2>
        <div class="related-posts-grid${singleClass}">
${cardsHtml}
        </div>
      </section>`;
    }

    let postHtml = compilePage('writing-post', post.title, description, {
      '{{post_title}}': formattedTitle,
      '{{post_meta}}': postMetaHtml,
      '{{post_content}}': post.content,
      '{{extra_head}}': WRITING_FONTS_HEAD,
      '{{after_mailing_list}}': relatedHtml
    }, true, {
      type: 'article',
      url: postUrl,
      image: ogImage,
      imageAlt
    });
    fs.writeFileSync(path.join(POSTS_OUTPUT_DIR, `${post.slug}.html`), postHtml);
    addSitemapEntry(postUrl, ogImage, `${formattedTitle} – Bill Tribble`);
    console.log(`Compiled: posts/${post.slug}.html (writing, ${readMin} min read)`);
  });

  // 8. Generate sitemap.xml (public pages and posts only)
  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...sitemapEntries.map(entry => [
      '  <url>',
      `    <loc>${escapeHtmlAttr(entry.url)}</loc>`,
      '    <image:image>',
      `      <image:loc>${escapeHtmlAttr(entry.image)}</image:loc>`,
      `      <image:title>${escapeHtmlAttr(entry.title)}</image:title>`,
      '    </image:image>',
      '  </url>'
    ].join('\n')),
    '</urlset>',
    ''
  ].join('\n');
  fs.writeFileSync(path.join(OUTPUT_DIR, 'sitemap.xml'), sitemapXml);
  console.log(`Compiled: sitemap.xml (${sitemapEntries.length} public URLs)`);

  console.log('Build completed successfully!');
}

build();
