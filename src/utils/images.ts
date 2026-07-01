import type { ImageSource } from 'expo-image';

import { LOCAL_IMAGES } from '@/assets/mediaManifest';
import { IMAGE_BASE_URL } from '@/services/api/endpoints';

const AVAILABLE_WIDTHS = [480, 800, 1200] as const;

function snapWidth(width: number): (typeof AVAILABLE_WIDTHS)[number] {
  const exact = AVAILABLE_WIDTHS.find((value) => value === width);
  if (exact) return exact;
  const larger = AVAILABLE_WIDTHS.find((value) => value >= width);
  return larger ?? 800;
}

function resolveMediaFilename(path: string, width: number): string {
  const clean = path.replace(/^\//, '');

  if (/-\d+w\.webp$/i.test(clean)) {
    return clean;
  }

  const webpPath = clean.replace(/\.(jpe?g|png)$/i, '.webp');
  return webpPath.replace(/\.webp$/i, `-${snapWidth(width)}w.webp`);
}

function lookupLocalAsset(filename: string): number | undefined {
  const direct = LOCAL_IMAGES[filename as keyof typeof LOCAL_IMAGES];
  if (direct) return direct;

  for (const width of AVAILABLE_WIDTHS) {
    const sized = filename.replace(/-\d+w\.webp$/i, `-${width}w.webp`);
    const asset = LOCAL_IMAGES[sized as keyof typeof LOCAL_IMAGES];
    if (asset) return asset;
  }

  const base = filename.replace(/-\d+w\.webp$/i, '.webp');
  return LOCAL_IMAGES[base as keyof typeof LOCAL_IMAGES];
}

function remoteImageUrl(path: string, width = 800): string {
  const filename = resolveMediaFilename(path, width);
  return `${IMAGE_BASE_URL}/images/${filename}`;
}

export function resolveImageSource(path: string, width = 800): ImageSource | number {
  const filename = resolveMediaFilename(path, width);
  const local = lookupLocalAsset(filename);

  if (local) {
    return local;
  }

  return { uri: remoteImageUrl(path, width) };
}

/** @deprecated Prefer resolveImageSource for bundled local assets */
export function imageUrl(path: string, width = 800): string {
  const filename = resolveMediaFilename(path, width);
  const local = lookupLocalAsset(filename);

  if (local) {
    const { Image } = require('react-native') as typeof import('react-native');
    return Image.resolveAssetSource(local).uri;
  }

  return remoteImageUrl(path, width);
}

export function imageUrlFallback(path: string): string {
  const clean = path.replace(/^\//, '');
  const webp = clean.replace(/\.(jpe?g|png)$/i, '.webp');

  for (const candidate of [clean, webp, resolveMediaFilename(path, 800)]) {
    const local = lookupLocalAsset(candidate);
    if (local) {
      const { Image } = require('react-native') as typeof import('react-native');
      return Image.resolveAssetSource(local).uri;
    }
  }

  return `${IMAGE_BASE_URL}/images/${clean}`;
}
