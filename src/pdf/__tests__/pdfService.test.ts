import { PDFDocument } from 'pdf-lib';
import { describe, expect, it } from 'vitest';
import { getSampleCv } from '../../constants/sampleCv';
import {
  buildCompleteCvPdf,
  generateCvPdfBytes,
  mergeCvAndCertificates,
  readCertificateAttachment,
  resolveCertificateMime,
} from '../pdfService';

// Valid 1x1 red PNG image bytes
const TINY_PNG_BYTES = Uint8Array.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d, 0x49,
  0x48, 0x44, 0x52, 0x00, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0x01, 0x08, 0x02,
  0x00, 0x00, 0x00, 0x90, 0x77, 0x53, 0xde, 0x00, 0x00, 0x00, 0x0c, 0x49, 0x44,
  0x41, 0x54, 0x08, 0xd7, 0x63, 0xf8, 0xcf, 0xc0, 0x00, 0x00, 0x03, 0x01, 0x01,
  0x00, 0x18, 0xdd, 0x8d, 0xb0, 0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44,
  0xae, 0x42, 0x60, 0x82,
]);

async function createSamplePdfBytes(pageCount: number): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  for (let i = 0; i < pageCount; i += 1) {
    const page = doc.addPage([612, 792]);
    page.drawText(`Certificate page ${i + 1}`, { x: 50, y: 700, size: 14 });
  }
  return doc.save();
}

describe('resolveCertificateMime', () => {
  it('detects supported mime types and extensions', () => {
    expect(resolveCertificateMime('cert.pdf', 'application/pdf')).toBe(
      'application/pdf'
    );
    expect(resolveCertificateMime('diploma.PNG', '')).toBe('image/png');
    expect(resolveCertificateMime('badge.jpeg', 'image/jpg')).toBe(
      'image/jpeg'
    );
    expect(resolveCertificateMime('notes.txt', 'text/plain')).toBeNull();
  });
});

describe('Harvard CV PDF generation and certificate merging', () => {
  it('generates a valid selectable Harvard CV PDF in English and Spanish', async () => {
    const cvEn = await generateCvPdfBytes(getSampleCv('en'));
    const headerEn = new TextDecoder().decode(cvEn.bytes.slice(0, 5));
    expect(headerEn).toBe('%PDF-');
    expect(cvEn.pageCount).toBeGreaterThanOrEqual(1);

    const cvEs = await generateCvPdfBytes({
      ...getSampleCv('es'),
      pageFormat: 'A4',
      fontFamily: 'Helvetica',
    });
    const parsedEs = await PDFDocument.load(cvEs.bytes);
    expect(parsedEs.getPageCount()).toBeGreaterThanOrEqual(1);
  });

  it('appends PDF and PNG certificates in order after CV pages', async () => {
    const cvBytes = await createSamplePdfBytes(1);
    const twoPageCertBytes = await createSamplePdfBytes(2);

    const merged = await mergeCvAndCertificates(
      cvBytes,
      [
        {
          id: 'att-1',
          name: 'aws-cert.pdf',
          mimeType: 'application/pdf',
          sizeBytes: twoPageCertBytes.byteLength,
          bytes: twoPageCertBytes,
          pageCount: 2,
        },
        {
          id: 'att-2',
          name: 'workshop.png',
          mimeType: 'image/png',
          sizeBytes: TINY_PNG_BYTES.byteLength,
          bytes: TINY_PNG_BYTES,
          pageCount: 1,
        },
      ],
      'LETTER'
    );

    expect(merged.cvPageCount).toBe(1);
    expect(merged.attachedPageCount).toBe(3);
    expect(merged.totalPageCount).toBe(4);

    const mergedDoc = await PDFDocument.load(merged.bytes);
    expect(mergedDoc.getPageCount()).toBe(4);
  });

  it('builds complete CV + certificates PDF end-to-end', async () => {
    const certBytes = await createSamplePdfBytes(1);
    const result = await buildCompleteCvPdf(getSampleCv('en'), [
      {
        id: 'att-1',
        name: 'degree.pdf',
        mimeType: 'application/pdf',
        sizeBytes: certBytes.byteLength,
        bytes: certBytes,
        pageCount: 1,
      },
    ]);

    expect(result.attachedPageCount).toBe(1);
    expect(result.totalPageCount).toBe(result.cvPageCount + 1);
  });

  it('validates uploaded certificate files and rejects unsupported or corrupt inputs', async () => {
    const validPdf = await createSamplePdfBytes(2);
    const pdfFile = new File([Uint8Array.from(validPdf)], 'diploma.pdf', {
      type: 'application/pdf',
    });
    const parsedPdf = await readCertificateAttachment(pdfFile);
    expect(parsedPdf.pageCount).toBe(2);
    expect(parsedPdf.mimeType).toBe('application/pdf');

    const pngFile = new File([TINY_PNG_BYTES], 'award.png', {
      type: 'image/png',
    });
    const parsedPng = await readCertificateAttachment(pngFile);
    expect(parsedPng.pageCount).toBe(1);
    expect(parsedPng.mimeType).toBe('image/png');

    const txtFile = new File(['hello'], 'readme.txt', { type: 'text/plain' });
    await expect(readCertificateAttachment(txtFile)).rejects.toThrow(
      'UNSUPPORTED_FILE_TYPE'
    );

    const corruptPdf = new File(['not a pdf'], 'broken.pdf', {
      type: 'application/pdf',
    });
    await expect(readCertificateAttachment(corruptPdf)).rejects.toThrow(
      'CORRUPT_OR_ENCRYPTED_FILE'
    );
  });
});
