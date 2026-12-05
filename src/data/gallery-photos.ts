import type { ImageMetadata } from 'astro';
import { resolveImage } from '../lib/cms';

export interface GalleryPhoto {
  id: string; category: string; stage: 'finished' | 'before' | 'progress' | 'project' | 'comparison';
  title: string; alt: string; src: ImageMetadata;
  before?: { src: ImageMetadata; alt: string };
}

// One JSON file per photo in src/content/gallery. Editors add, edit and remove
// these in Pages CMS ("Photo gallery"); the allowed values match .pages.yml.
export const galleryPhotoCategories = ['lawn-care', 'landscaping', 'garden-beds'] as const;
export const galleryPhotoStages = ['finished', 'comparison', 'before', 'progress', 'project'] as const;

interface GalleryEntry {
  title?: string; category?: string; stage?: string; image?: string; alt?: string;
  beforeImage?: string | null; beforeAlt?: string | null; date?: string | null;
}
const files = import.meta.glob<GalleryEntry>('../content/gallery/*.json', { eager: true, import: 'default' });

const entries = Object.entries(files).map(([path, entry]) => {
  const file = path.split('/').pop()!.replace(/\.json$/, '');
  const fail = (message: string): never => { throw new Error(`Gallery photo "${file}": ${message} Fix it in Pages CMS → Photo gallery.`); };
  const title = entry.title?.trim() || fail('add a title.');
  const category = galleryPhotoCategories.find(value => value === entry.category) ?? fail('choose a category.');
  if (!entry.image) fail('choose a photo.');
  const src = resolveImage(entry.image!);
  const before = entry.beforeImage
    ? { src: resolveImage(entry.beforeImage), alt: entry.beforeAlt?.trim() || `${title} — before` }
    : undefined;
  // A photo with a "before" picture always displays as a before-and-after pair.
  const stage = before ? 'comparison' : galleryPhotoStages.find(value => value === entry.stage) ?? 'finished';
  const photo: GalleryPhoto = { id: file.replace(/^\d{3}-/, ''), category, stage, title, alt: entry.alt?.trim() || title, src, before };
  // Newest first. New entries are named YYYY-MM-DD-title, which covers a blank date.
  const date = String(entry.date || file.match(/^\d{4}-\d{2}-\d{2}/)?.[0] || '');
  return { file, date, photo };
});
entries.sort((a, b) => b.date.localeCompare(a.date) || a.file.localeCompare(b.file));

export const galleryPhotos: GalleryPhoto[] = entries.map(entry => entry.photo);
