import { pdf } from '@react-pdf/renderer';
import { PDFDocument, PageSizes } from 'pdf-lib';
import type {
  CertificateAttachment,
  CvData,
  PageFormat,
  SupportedCertificateMime,
} from '../types/cv';
import { createId } from '../utils/cvFormatting';
import { createHarvardCvDocument } from './HarvardCvDocument';

export interface GeneratedPdfResult {
  bytes: Uint8Array;
  cvPageCount: number;
  attachedPageCount: number;
  totalPageCount: number;
}

const IMAGE_PAGE_MARGIN = 28;

export function resolveCertificateMime(
  fileName: string,
  mimeType: string
): SupportedCertificateMime | null {
  const normalizedMime = mimeType.toLowerCase().trim();
  if (normalizedMime === 'application/pdf') {
    return 'application/pdf';
  }
  if (normalizedMime === 'image/png') {
    return 'image/png';
  }
  if (normalizedMime === 'image/jpeg' || normalizedMime === 'image/jpg') {
    return 'image/jpeg';
  }

  const lowerName = fileName.toLowerCase();
  if (lowerName.endsWith('.pdf')) {
    return 'application/pdf';
  }
  if (lowerName.endsWith('.png')) {
    return 'image/png';
  }
  if (lowerName.endsWith('.jpg') || lowerName.endsWith('.jpeg')) {
    return 'image/jpeg';
  }
  return null;
}

function getBasePageDimensions(pageFormat: PageFormat): [number, number] {
  return pageFormat === 'A4' ? [...PageSizes.A4] : [...PageSizes.Letter];
}

async function embedCertificateImage(
  doc: PDFDocument,
  mimeType: 'image/png' | 'image/jpeg',
  bytes: Uint8Array
) {
  return mimeType === 'image/png' ? doc.embedPng(bytes) : doc.embedJpg(bytes);
}

async function blobToUint8Array(blob: Blob): Promise<Uint8Array> {
  if (typeof blob.arrayBuffer === 'function') {
    return new Uint8Array(await blob.arrayBuffer());
  }
  return new Promise<Uint8Array>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (reader.result instanceof ArrayBuffer) {
        resolve(new Uint8Array(reader.result));
      } else {
        reject(new Error('Failed to read binary data'));
      }
    };
    reader.onerror = () =>
      reject(reader.error ?? new Error('Failed to read binary data'));
    reader.readAsArrayBuffer(blob);
  });
}

export async function readCertificateAttachment(
  file: File
): Promise<CertificateAttachment> {
  const mimeType = resolveCertificateMime(file.name, file.type);
  if (!mimeType) {
    throw new Error('UNSUPPORTED_FILE_TYPE');
  }

  const bytes = await blobToUint8Array(file);

  try {
    if (mimeType === 'application/pdf') {
      const pdfDoc = await PDFDocument.load(bytes);
      return {
        id: createId('att'),
        name: file.name,
        mimeType,
        sizeBytes: bytes.byteLength,
        bytes,
        pageCount: pdfDoc.getPageCount(),
      };
    }

    const probeDoc = await PDFDocument.create();
    await embedCertificateImage(probeDoc, mimeType, bytes);

    return {
      id: createId('att'),
      name: file.name,
      mimeType,
      sizeBytes: bytes.byteLength,
      bytes,
      pageCount: 1,
    };
  } catch {
    throw new Error('CORRUPT_OR_ENCRYPTED_FILE');
  }
}

export async function generateCvPdfBytes(
  data: CvData
): Promise<{ bytes: Uint8Array; pageCount: number }> {
  const instance = pdf(createHarvardCvDocument(data));
  const blob = await instance.toBlob();
  const bytes = await blobToUint8Array(blob);
  const parsed = await PDFDocument.load(bytes);

  return {
    bytes,
    pageCount: parsed.getPageCount(),
  };
}

export async function mergeCvAndCertificates(
  cvBytes: Uint8Array,
  attachments: CertificateAttachment[],
  pageFormat: PageFormat
): Promise<GeneratedPdfResult> {
  const mergedDoc = await PDFDocument.create();
  const cvDoc = await PDFDocument.load(cvBytes);
  const cvPages = await mergedDoc.copyPages(cvDoc, cvDoc.getPageIndices());
  for (const page of cvPages) {
    mergedDoc.addPage(page);
  }

  let attachedPageCount = 0;

  for (const attachment of attachments) {
    if (attachment.mimeType === 'application/pdf') {
      const certDoc = await PDFDocument.load(attachment.bytes);
      const certPages = await mergedDoc.copyPages(
        certDoc,
        certDoc.getPageIndices()
      );
      for (const page of certPages) {
        mergedDoc.addPage(page);
      }
      attachedPageCount += certPages.length;
      continue;
    }

    const image = await embedCertificateImage(
      mergedDoc,
      attachment.mimeType,
      attachment.bytes
    );
    const [baseWidth, baseHeight] = getBasePageDimensions(pageFormat);
    const isLandscape = image.width > image.height;
    const pageWidth = isLandscape ? baseHeight : baseWidth;
    const pageHeight = isLandscape ? baseWidth : baseHeight;

    const page = mergedDoc.addPage([pageWidth, pageHeight]);
    const maxWidth = pageWidth - IMAGE_PAGE_MARGIN * 2;
    const maxHeight = pageHeight - IMAGE_PAGE_MARGIN * 2;
    const scale = Math.min(maxWidth / image.width, maxHeight / image.height);
    const drawWidth = image.width * scale;
    const drawHeight = image.height * scale;

    page.drawImage(image, {
      x: (pageWidth - drawWidth) / 2,
      y: (pageHeight - drawHeight) / 2,
      width: drawWidth,
      height: drawHeight,
    });
    attachedPageCount += 1;
  }

  const mergedBytes = await mergedDoc.save();
  return {
    bytes: mergedBytes,
    cvPageCount: cvPages.length,
    attachedPageCount,
    totalPageCount: cvPages.length + attachedPageCount,
  };
}

export async function buildCompleteCvPdf(
  data: CvData,
  attachments: CertificateAttachment[]
): Promise<GeneratedPdfResult> {
  const { bytes: cvBytes, pageCount } = await generateCvPdfBytes(data);
  if (attachments.length === 0) {
    return {
      bytes: cvBytes,
      cvPageCount: pageCount,
      attachedPageCount: 0,
      totalPageCount: pageCount,
    };
  }
  return mergeCvAndCertificates(cvBytes, attachments, data.pageFormat);
}

export function triggerPdfDownload(bytes: Uint8Array, filename: string): void {
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  const blob = new Blob([copy.buffer], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
