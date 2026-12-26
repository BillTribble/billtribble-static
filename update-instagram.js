const fs = require('fs');
const path = require('path');
const https = require('https');

const ACCESS_TOKEN = process.env.INSTAGRAM_ACCESS_TOKEN;
const IG_USER_ID = process.env.INSTAGRAM_USER_ID || '17841405868234609';
const GRAPH_VERSION = process.env.INSTAGRAM_GRAPH_VERSION || 'v25.0';
const INSTAGRAM_JSON_PATH = path.join(__dirname, 'assets/instagram.json');
const INSTAGRAM_IMAGES_DIR = path.join(__dirname, 'assets/images/instagram');
const MAX_POSTS = 6;

function ensureDirectoryExistence(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

function httpGet(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        if (res.statusCode !== 200) {
          reject(new Error(`HTTP Error ${res.statusCode}: ${data}`));
        } else {
          resolve(JSON.parse(data));
        }
      });
    }).on('error', reject);
  });
}

function downloadImage(url, dest, redirects = 0) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location && redirects < 5) {
        res.resume();
        downloadImage(res.headers.location, dest, redirects + 1).then(resolve, reject);
        return;
      }
      if (res.statusCode !== 200) {
        res.resume();
        reject(new Error(`Failed to download image: HTTP Status ${res.statusCode}`));
        return;
      }
      const file = fs.createWriteStream(dest);
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve();
      });
      file.on('error', (err) => {
        fs.unlink(dest, () => {});
        reject(err);
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
}

async function fetchEdge(edge) {
  const fields = 'id,caption,media_type,media_url,permalink,thumbnail_url,timestamp';
  const url = `https://graph.facebook.com/${GRAPH_VERSION}/${IG_USER_ID}/${edge}?fields=${fields}&limit=12&access_token=${encodeURIComponent(ACCESS_TOKEN)}`;
  const response = await httpGet(url);
  return Array.isArray(response.data) ? response.data : [];
}

async function run() {
  if (!ACCESS_TOKEN) {
    console.error('Error: INSTAGRAM_ACCESS_TOKEN environment variable is missing.');
    process.exit(1);
  }

  try {
    console.log('Fetching latest authored and collab media from Instagram Graph API...');
    const [ownPosts, collabPosts] = await Promise.all([
      fetchEdge('media'),
      fetchEdge('collaborative_media').catch((err) => {
        console.warn('Warning: Could not fetch collaborative_media:', err.message);
        return [];
      })
    ]);

    const byId = new Map();
    for (const post of [...ownPosts, ...collabPosts]) {
      if (post && post.id && !byId.has(post.id)) {
        byId.set(post.id, post);
      }
    }

    const merged = Array.from(byId.values())
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

    if (merged.length === 0) {
      console.log('No Instagram posts found.');
      return;
    }

    const posts = merged.slice(0, MAX_POSTS);
    ensureDirectoryExistence(INSTAGRAM_IMAGES_DIR);

    const savedPosts = [];
    for (const post of posts) {
      const imgUrl = post.media_type === 'VIDEO'
        ? (post.thumbnail_url || post.media_url)
        : (post.media_url || post.thumbnail_url);

      if (!imgUrl) {
        console.warn(`Skipping post ${post.id}: no image URL returned.`);
        continue;
      }

      const imgName = `${post.id}.jpg`;
      const imgDest = path.join(INSTAGRAM_IMAGES_DIR, imgName);

      console.log(`Downloading image for post ${post.id} (${post.timestamp})...`);
      try {
        await downloadImage(imgUrl, imgDest);
        savedPosts.push({
          id: post.id,
          caption: post.caption || '',
          permalink: post.permalink,
          media_type: post.media_type,
          local_image_url: `assets/images/instagram/${imgName}`,
          timestamp: post.timestamp
        });
      } catch (err) {
        console.error(`Failed to download image for post ${post.id}:`, err.message);
      }
    }

    fs.writeFileSync(INSTAGRAM_JSON_PATH, JSON.stringify(savedPosts, null, 2));
    console.log(`Saved ${savedPosts.length} Instagram posts to ${INSTAGRAM_JSON_PATH}`);
  } catch (err) {
    console.error('Failed to update Instagram feed:', err.message);
    process.exit(1);
  }
}

run();
