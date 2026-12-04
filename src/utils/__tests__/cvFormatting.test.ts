import { describe, expect, it } from 'vitest';
import { getSampleCv } from '../../constants/sampleCv';
import {
  buildDownloadFilename,
  cleanBullets,
  formatContactItems,
  formatDateRange,
  formatFileSize,
  reorderItem,
} from '../cvFormatting';
import { exportCvJson, normalizeCvData, parseCvJson } from '../storage';

describe('cvFormatting helpers', () => {
  it('filters empty contact fields and preserves order', () => {
    const items = formatContactItems({
      fullName: 'Ada Lovelace',
      location: 'London, UK',
      phone: '   ',
      email: 'ada@example.com',
      linkedin: '',
      website: 'github.com/ada',
      summary: '',
    });

    expect(items).toEqual(['London, UK', 'ada@example.com', 'github.com/ada']);
  });

  it('formats start and end dates cleanly', () => {
    expect(formatDateRange('Jan 2022', 'May 2024')).toBe('Jan 2022 – May 2024');
    expect(formatDateRange('2024', '')).toBe('2024');
    expect(formatDateRange('', 'Present')).toBe('Present');
    expect(formatDateRange('  ', '  ')).toBe('');
  });

  it('trims bullets and drops blank entries', () => {
    expect(cleanBullets(['  Built API  ', '', '   ', 'Shipped UI'])).toEqual([
      'Built API',
      'Shipped UI',
    ]);
  });

  it('reorders items safely without mutating the original array', () => {
    const original = ['a', 'b', 'c'];
    expect(reorderItem(original, 1, 'up')).toEqual(['b', 'a', 'c']);
    expect(reorderItem(original, 1, 'down')).toEqual(['a', 'c', 'b']);
    expect(reorderItem(original, 0, 'up')).toEqual(['a', 'b', 'c']);
    expect(original).toEqual(['a', 'b', 'c']);
  });

  it('formats download filenames with and without certificates', () => {
    expect(buildDownloadFilename('Valeria Mendoza Rojas', false)).toBe(
      'valeria-mendoza-rojas-cv-harvard.pdf'
    );
    expect(buildDownloadFilename('Valeria Mendoza Rojas', true)).toBe(
      'valeria-mendoza-rojas-cv-harvard-with-certificates.pdf'
    );
    expect(buildDownloadFilename('   ', false)).toBe('cv-harvard.pdf');
  });

  it('formats file sizes in B, KB, and MB', () => {
    expect(formatFileSize(512)).toBe('512 B');
    expect(formatFileSize(2048)).toBe('2.0 KB');
    expect(formatFileSize(1572864)).toBe('1.50 MB');
  });
});

describe('storage normalization and JSON import/export', () => {
  it('roundtrips CV data via exportCvJson and parseCvJson', () => {
    const sample = getSampleCv('es');
    const json = exportCvJson(sample);
    const parsed = parseCvJson(json);

    expect(parsed.language).toBe('es');
    expect(parsed.personal.fullName).toBe(sample.personal.fullName);
    expect(parsed.education).toHaveLength(sample.education.length);
  });

  it('normalizes malformed payloads safely and rejects invalid JSON structure', () => {
    const normalized = normalizeCvData({
      language: 'fr',
      pageFormat: 'A4',
      personal: { fullName: 'Test User' },
    });

    expect(normalized.language).toBe('en');
    expect(normalized.pageFormat).toBe('A4');
    expect(normalized.personal.fullName).toBe('Test User');
    expect(normalized.education).toEqual([]);

    expect(() => parseCvJson('{"notCv": true}')).toThrow();
  });
});
