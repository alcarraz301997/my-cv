import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import type { UiLabels } from '../constants/i18n';
import { buildCompleteCvPdf } from '../pdf/pdfService';
import type { CertificateAttachment, CvData } from '../types/cv';

interface PdfPreviewPaneProps {
  data: CvData;
  attachments: CertificateAttachment[];
  labels: UiLabels;
}

export function PdfPreviewPane({
  data,
  attachments,
  labels,
}: PdfPreviewPaneProps) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [counts, setCounts] = useState({
    cvPageCount: 1,
    attachedPageCount: 0,
    totalPageCount: 1,
  });
  const [isBuilding, setIsBuilding] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let createdUrl: string | null = null;

    const timer = window.setTimeout(async () => {
      setIsBuilding(true);
      setHasError(false);
      try {
        const result = await buildCompleteCvPdf(data, attachments);
        if (cancelled) {
          return;
        }
        const copy = new Uint8Array(result.bytes.byteLength);
        copy.set(result.bytes);
        const blob = new Blob([copy.buffer], { type: 'application/pdf' });
        createdUrl = URL.createObjectURL(blob);

        setPreviewUrl((prev) => {
          if (prev) {
            URL.revokeObjectURL(prev);
          }
          return createdUrl;
        });
        setCounts({
          cvPageCount: result.cvPageCount,
          attachedPageCount: result.attachedPageCount,
          totalPageCount: result.totalPageCount,
        });
      } catch {
        if (!cancelled) {
          setHasError(true);
        }
      } finally {
        if (!cancelled) {
          setIsBuilding(false);
        }
      }
    }, 320);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [data, attachments]);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  return (
    <div className="preview-shell">
      <div className="preview-toolbar">
        <div>
          <h2 className="preview-title">{labels.preview.title}</h2>
          <p className="preview-hint">{labels.preview.refreshHint}</p>
        </div>

        <div className="preview-stats">
          {isBuilding ? (
            <span className="building-pill">
              <Loader2 size={14} className="spin" />
              <span>{labels.generatingPdf}</span>
            </span>
          ) : null}
          <span className="stat-pill">
            {labels.preview.cvPagesLabel}: {counts.cvPageCount}
          </span>
          <span className="stat-pill">
            {labels.preview.attachedPagesLabel}: {counts.attachedPageCount}
          </span>
          <span className="stat-pill stat-pill-strong">
            {labels.preview.totalOutputLabel}: {counts.totalPageCount}
          </span>
        </div>
      </div>

      {hasError ? (
        <div className="preview-fallback">{labels.preview.errorFallback}</div>
      ) : previewUrl ? (
        <iframe
          title={labels.preview.title}
          src={`${previewUrl}#toolbar=1&navpanes=0`}
          className="pdf-iframe"
        />
      ) : (
        <div className="preview-loading">
          <Loader2 size={24} className="spin" />
          <span>{labels.generatingPdf}</span>
        </div>
      )}
    </div>
  );
}
