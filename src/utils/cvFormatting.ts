import type { PersonalInfo } from '../types/cv';

export function createId(prefix = 'item'): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function formatContactItems(personal: PersonalInfo): string[] {
  return [
    personal.location,
    personal.phone,
    personal.email,
    personal.linkedin,
    personal.website,
  ]
    .map((value) => value.trim())
    .filter((value) => value.length > 0);
}

export function formatDateRange(startDate: string, endDate: string): string {
  const start = startDate.trim();
  const end = endDate.trim();
  if (start && end) {
    return `${start} – ${end}`;
  }
  return start || end;
}

export function cleanBullets(bullets: string[]): string[] {
  return bullets.map((item) => item.trim()).filter((item) => item.length > 0);
}

export function reorderItem<T>(
  items: T[],
  index: number,
  direction: 'up' | 'down'
): T[] {
  const targetIndex = direction === 'up' ? index - 1 : index + 1;
  if (index < 0 || index >= items.length || targetIndex < 0 || targetIndex >= items.length) {
    return items;
  }
  const next = [...items];
  const [moved] = next.splice(index, 1);
  next.splice(targetIndex, 0, moved);
  return next;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) {
    return `${bytes} B`;
  }
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function buildDownloadFilename(fullName: string, includesCertificates: boolean): string {
  const slug = fullName
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  const base = slug ? `${slug}-cv-harvard` : 'cv-harvard';
  return includesCertificates ? `${base}-with-certificates.pdf` : `${base}.pdf`;
}
