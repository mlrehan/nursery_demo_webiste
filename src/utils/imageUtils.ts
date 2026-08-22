import type React from 'react';
import { nurseryImages } from '../data/nurseryConfig';

// Fallback lookup dictionary mapping filename or path to bundled imports
export const DEFAULT_MEDIA_ASSETS_MAP: Record<string, string> = {
  'hero_nursery_children_1787119109178.jpg': nurseryImages.hero,
  '/uploads/hero_nursery_children_1787119109178.jpg': nurseryImages.hero,
  'babies_nursery_room_1787119125675.jpg': nurseryImages.babies,
  '/uploads/babies_nursery_room_1787119125675.jpg': nurseryImages.babies,
  'toddlers_creative_play_1787119138752.jpg': nurseryImages.toddlers,
  '/uploads/toddlers_creative_play_1787119138752.jpg': nurseryImages.toddlers,
  'preschool_collaborative_learning_1787119153619.jpg': nurseryImages.preschool,
  '/uploads/preschool_collaborative_learning_1787119153619.jpg': nurseryImages.preschool,
  'nursery_outdoor_nature_1787119181913.jpg': nurseryImages.outdoor,
  '/uploads/nursery_outdoor_nature_1787119181913.jpg': nurseryImages.outdoor,
  'nursery_healthy_meals_1787119197066.jpg': nurseryImages.meals,
  '/uploads/nursery_healthy_meals_1787119197066.jpg': nurseryImages.meals,
  'nursery_educator_interaction_1787119218031.jpg': nurseryImages.educator,
  '/uploads/nursery_educator_interaction_1787119218031.jpg': nurseryImages.educator,
};

/**
 * Resolves an image URL safely with fallback
 */
export function resolveImageUrl(url?: string | null, defaultFallback: string = nurseryImages.hero): string {
  if (!url || typeof url !== 'string' || url.trim() === '') {
    return defaultFallback;
  }

  // Trim and check direct map
  const cleanUrl = url.trim();
  if (DEFAULT_MEDIA_ASSETS_MAP[cleanUrl]) {
    return DEFAULT_MEDIA_ASSETS_MAP[cleanUrl];
  }

  // Check by filename
  const filename = cleanUrl.split('/').pop() || '';
  if (DEFAULT_MEDIA_ASSETS_MAP[filename]) {
    return DEFAULT_MEDIA_ASSETS_MAP[filename];
  }

  return cleanUrl;
}

/**
 * Image error handler fallback
 */
export function handleImageError(
  event: React.SyntheticEvent<HTMLImageElement, Event>,
  fallbackSrc: string = nurseryImages.hero
) {
  const target = event.currentTarget;
  if (target && target.src !== fallbackSrc) {
    target.onerror = null; // prevent loop
    target.src = fallbackSrc;
  }
}

/**
 * Format bytes to readable string (e.g. 1.2 MB)
 */
export function formatBytes(bytes: number, decimals: number = 1): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}
