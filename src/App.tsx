import { useEffect, useRef, useState } from 'react';
import {
  Download,
  FileCheck2,
  FileDown,
  FileUp,
  RotateCcw,
  Sparkles,
  Trash,
} from 'lucide-react';
import { CertificateUploader } from './components/CertificateUploader';
import { CvFormEditor } from './components/CvFormEditor';
import { PdfPreviewPane } from './components/PdfPreviewPane';
import { UI_LABELS } from './constants/i18n';
import { createEmptyCv, getSampleCv } from './constants/sampleCv';
import {
  buildCompleteCvPdf,
  generateCvPdfBytes,
  triggerPdfDownload,
} from './pdf/pdfService';
import type { CertificateAttachment, CvData } from './types/cv';
import { buildDownloadFilename } from './utils/cvFormatting';
import {
  exportCvJson,
  loadCvData,
  parseCvJson,
  saveCvData,
} from './utils/storage';

export function App() {
  const [cvData, setCvData] = useState<CvData>(() => loadCvData());
  const [attachments, setAttachments] = useState<CertificateAttachment[]>([]);
  const [mobileTab, setMobileTab] = useState<'editor' | 'preview'>('editor');
  const [isDownloading, setIsDownloading] = useState(false);
  const [statusError, setStatusError] = useState<string | null>(null);
  const importInputRef = useRef<HTMLInputElement | null>(null);

  const labels = UI_LABELS[cvData.language];

  useEffect(() => {
    saveCvData(cvData);
  }, [cvData]);

  const handleDownload = async (includeCertificates: boolean) => {
    setIsDownloading(true);
    setStatusError(null);
    try {
      if (includeCertificates) {
        const result = await buildCompleteCvPdf(cvData, attachments);
        const filename = buildDownloadFilename(
          cvData.personal.fullName,
          attachments.length > 0
        );
        triggerPdfDownload(result.bytes, filename);
      } else {
        const result = await generateCvPdfBytes(cvData);
        const filename = buildDownloadFilename(cvData.personal.fullName, false);
        triggerPdfDownload(result.bytes, filename);
      }
    } catch {
      setStatusError(labels.preview.errorFallback);
    } finally {
      setIsDownloading(false);
    }
  };

  const handleLoadSample = () => {
    setStatusError(null);
    setCvData(getSampleCv(cvData.language));
  };

  const handleClearAll = () => {
    if (!window.confirm(labels.preview.confirmClear)) {
      return;
    }
    setStatusError(null);
    setCvData(createEmptyCv(cvData.language));
    setAttachments([]);
  };

  const handleExportJson = () => {
    const json = exportCvJson(cvData);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'harvard-cv-backup.json';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleImportJson = async (fileList: FileList | null) => {
    const file = fileList?.[0];
    if (!file) {
      return;
    }
    setStatusError(null);
    try {
      const text = await file.text();
      const parsed = parseCvJson(text);
      setCvData(parsed);
    } catch {
      setStatusError(labels.preview.importError);
    } finally {
      if (importInputRef.current) {
        importInputRef.current.value = '';
      }
    }
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark">
            <FileCheck2 size={20} />
          </div>
          <div>
            <div className="brand-title-row">
              <h1 className="brand-title">{labels.appTitle}</h1>
              <span className="privacy-pill">{labels.privacyBadge}</span>
            </div>
            <p className="brand-subtitle">{labels.appSubtitle}</p>
          </div>
        </div>

        <div className="topbar-actions">
          <div className="lang-switch" role="group" aria-label={labels.languageLabel}>
            <button
              type="button"
              className={`lang-btn ${cvData.language === 'en' ? 'lang-btn-active' : ''}`}
              onClick={() => setCvData((prev) => ({ ...prev, language: 'en' }))}
            >
              EN
            </button>
            <button
              type="button"
              className={`lang-btn ${cvData.language === 'es' ? 'lang-btn-active' : ''}`}
              onClick={() => setCvData((prev) => ({ ...prev, language: 'es' }))}
            >
              ES
            </button>
          </div>

          <button type="button" className="btn-ghost" onClick={handleLoadSample}>
            <Sparkles size={15} />
            <span>{labels.loadSample}</span>
          </button>

          <button type="button" className="btn-ghost" onClick={handleExportJson}>
            <FileDown size={15} />
            <span>{labels.exportJson}</span>
          </button>

          <button
            type="button"
            className="btn-ghost"
            onClick={() => importInputRef.current?.click()}
          >
            <FileUp size={15} />
            <span>{labels.importJson}</span>
          </button>
          <input
            ref={importInputRef}
            type="file"
            accept=".json,application/json"
            className="sr-only"
            onChange={(e) => void handleImportJson(e.target.files)}
          />

          <button type="button" className="btn-ghost btn-danger-text" onClick={handleClearAll}>
            <Trash size={15} />
            <span>{labels.clearAll}</span>
          </button>

          {attachments.length > 0 ? (
            <button
              type="button"
              className="btn-secondary"
              disabled={isDownloading}
              onClick={() => void handleDownload(false)}
            >
              <RotateCcw size={15} />
              <span>{labels.downloadCvOnly}</span>
            </button>
          ) : null}

          <button
            type="button"
            className="btn-primary"
            disabled={isDownloading}
            onClick={() => void handleDownload(true)}
          >
            <Download size={16} />
            <span>
              {isDownloading ? labels.generatingPdf : labels.downloadCompletePdf}
            </span>
          </button>
        </div>
      </header>

      {statusError ? (
        <div className="global-alert" role="alert">
          {statusError}
        </div>
      ) : null}

      <div className="mobile-tabs">
        <button
          type="button"
          className={`mobile-tab ${mobileTab === 'editor' ? 'mobile-tab-active' : ''}`}
          onClick={() => setMobileTab('editor')}
        >
          {labels.editorTab}
        </button>
        <button
          type="button"
          className={`mobile-tab ${mobileTab === 'preview' ? 'mobile-tab-active' : ''}`}
          onClick={() => setMobileTab('preview')}
        >
          {labels.previewTab}
        </button>
      </div>

      <main className="workspace">
        <div className={`editor-pane ${mobileTab === 'editor' ? 'pane-visible' : 'pane-hidden-mobile'}`}>
          <CvFormEditor data={cvData} labels={labels} onChange={setCvData} />
          <CertificateUploader
            attachments={attachments}
            labels={labels}
            onChange={setAttachments}
          />
        </div>

        <aside className={`preview-pane ${mobileTab === 'preview' ? 'pane-visible' : 'pane-hidden-mobile'}`}>
          <PdfPreviewPane data={cvData} attachments={attachments} labels={labels} />
        </aside>
      </main>
    </div>
  );
}

export default App;
