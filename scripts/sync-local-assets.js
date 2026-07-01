const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const WEBSITE_PUBLIC = path.join(ROOT, 'andaman-bird-tour', 'public');
const MEDIA_ROOT = path.join(ROOT, 'assets', 'media');
const IMAGES_DEST = path.join(MEDIA_ROOT, 'images');
const VIDEOS_DEST = path.join(MEDIA_ROOT, 'videos');
const MANIFEST_PATH = path.join(ROOT, 'src', 'assets', 'mediaManifest.ts');
const VIDEO_MANIFEST_PATH = path.join(ROOT, 'src', 'assets', 'videoManifest.ts');

const IMAGE_WIDTHS = new Set([800, 1200]);
const VIDEO_FILES = ['andaman-bird-tour.mp4', 'arun-singh-intro.mp4'];

function shouldCopyImage(filename) {
  const match = filename.match(/-(\d+)w\.webp$/i);
  return match ? IMAGE_WIDTHS.has(Number(match[1])) : false;
}

function walkAndCopy(srcDir, destDir, baseDir, copied) {
  if (!fs.existsSync(srcDir)) return;
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const srcPath = path.join(srcDir, entry.name);
    if (entry.isDirectory()) {
      walkAndCopy(srcPath, destDir, baseDir, copied);
      continue;
    }
    if (!shouldCopyImage(entry.name)) continue;
    const rel = path.relative(baseDir, srcPath).replace(/\\/g, '/');
    const destPath = path.join(destDir, rel);
    fs.mkdirSync(path.dirname(destPath), { recursive: true });
    fs.copyFileSync(srcPath, destPath);
    copied.push(rel);
  }
}

function copyVideos(copied) {
  const srcVideos = path.join(WEBSITE_PUBLIC, 'videos');
  fs.mkdirSync(VIDEOS_DEST, { recursive: true });
  for (const file of VIDEO_FILES) {
    const src = path.join(srcVideos, file);
    if (!fs.existsSync(src)) {
      console.warn(`Missing video: ${file}`);
      continue;
    }
    const dest = path.join(VIDEOS_DEST, file);
    fs.copyFileSync(src, dest);
    copied.push(file);
  }
}

function writeImageManifest(keys) {
  keys.sort();
  const lines = keys.map((key) => {
    const reqPath = `../../assets/media/images/${key}`.replace(/\\/g, '/');
    return `  "${key}": require("${reqPath}"),`;
  });
  const content = `/* Auto-generated — run: npm run sync:assets */\n\nexport const LOCAL_IMAGES = {\n${lines.join('\n')}\n} as const;\n\nexport type LocalImageKey = keyof typeof LOCAL_IMAGES;\n`;
  fs.mkdirSync(path.dirname(MANIFEST_PATH), { recursive: true });
  fs.writeFileSync(MANIFEST_PATH, content);
}

function writeVideoManifest(keys) {
  const lines = keys.map((key) => {
    const reqPath = `../../assets/media/videos/${key}`.replace(/\\/g, '/');
    const exportName = key.replace(/\.mp4$/i, '').replace(/[^a-zA-Z0-9]+/g, '_').toUpperCase();
    return `export const VIDEO_${exportName} = require("${reqPath}");\n`;
  });
  const content = `/* Auto-generated — run: npm run sync:assets */\n\n${lines.join('\n')}`;
  fs.writeFileSync(VIDEO_MANIFEST_PATH, content);
}

function main() {
  if (!fs.existsSync(WEBSITE_PUBLIC)) {
    console.error('Website folder not found:', WEBSITE_PUBLIC);
    process.exit(1);
  }

  const imagesSrc = path.join(WEBSITE_PUBLIC, 'images');
  const copiedImages = [];
  walkAndCopy(imagesSrc, IMAGES_DEST, imagesSrc, copiedImages);

  const copiedVideos = [];
  copyVideos(copiedVideos);

  writeImageManifest(copiedImages);
  writeVideoManifest(copiedVideos);

  const imageBytes = copiedImages.reduce((sum, rel) => {
    return sum + fs.statSync(path.join(IMAGES_DEST, rel)).size;
  }, 0);
  const videoBytes = copiedVideos.reduce((sum, file) => {
    return sum + fs.statSync(path.join(VIDEOS_DEST, file)).size;
  }, 0);

  console.log({
    images: copiedImages.length,
    imageSizeMB: Math.round((imageBytes / 1024 / 1024) * 10) / 10,
    videos: copiedVideos.length,
    videoSizeMB: Math.round((videoBytes / 1024 / 1024) * 10) / 10,
  });
}

main();
