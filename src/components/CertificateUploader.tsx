import { useRef, useState } from 'react';
import { FileText, Image as ImageIcon, Upload } from 'lucide-react';
import type { UiLabels } from '../constants/i18n';
import { readCertificateAttachment } from '../pdf/pdfService';
import type { CertificateAttachment } from '../types/cv';
import { formatFileSize, reorderItem } from '../utils/cvFormatting';
import { EntryControls } from './EntryControls';
import { SectionCard } from './SectionCard';

interface CertificateUploaderProps {
  attachments: CertificateAttachment[];
  labels: UiLabels;
  onChange: (next: CertificateAttachment[]) => void;
}

export function CertificateUploader({
  attachments,
  labels,
  onChange,
}: CertificateUploaderProps) {
  const [isOpen, setIsOpen] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const totalAttachedPages = attachments.reduce(
    (sum, item) => sum + item.pageCount,
    0
  );

  const handleFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) {
      return;
    }

    setErrorMessage(null);
    const parsed: CertificateAttachment[] = [];

    for (const file of Array.from(fileList)) {
      try {
        const attachment = await readCertificateAttachment(file);
        parsed.push(attachment);
      } catch (err) {
        const code = err instanceof Error ? err.message : '';
        if (code === 'UNSUPPORTED_FILE_TYPE') {
          setErrorMessage(labels.attachments.unsupportedError);
        } else {
          setErrorMessage(labels.attachments.corruptError);
        }
      }
    }

    if (parsed.length > 0) {
      onChange([...attachments, ...parsed]);
    }
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  return (
    <SectionCard
      title={labels.sections.attachments}
      isOpen={isOpen}
      onToggleOpen={() => setIsOpen((prev) => !prev)}
      count={attachments.length}
    >
      <p className="muted-text">{labels.attachments.description}</p>

      <div
        className={`dropzone ${isDragging ? 'dropzone-active' : ''}`}
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setIsDragging(false);
          void handleFiles(event.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            inputRef.current?.click();
          }
        }}
      >
        <Upload size={22} />
        <div className="dropzone-title">{labels.attachments.dropzoneTitle}</div>
        <div className="dropzone-hint">{labels.attachments.dropzoneHint}</div>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept=".pdf,.png,.jpg,.jpeg,application/pdf,image/png,image/jpeg"
          className="sr-only"
          onChange={(event) => void handleFiles(event.target.files)}
        />
      </div>

      {errorMessage ? (
        <div className="alert-error" role="alert">
          {errorMessage}
        </div>
      ) : null}

      {attachments.length === 0 ? (
        <p className="empty-attachments">{labels.attachments.emptyState}</p>
      ) : (
        <div className="attachment-list">
          {attachments.map((att, index) => {
            const isPdf = att.mimeType === 'application/pdf';
            const pageWord =
              att.pageCount === 1
                ? labels.attachments.pageSingular
                : labels.attachments.pagePlural;

            return (
              <div key={att.id} className="attachment-item">
                <div className="attachment-info">
                  <span className="attachment-icon">
                    {isPdf ? <FileText size={18} /> : <ImageIcon size={18} />}
                  </span>
                  <div className="attachment-meta">
                    <div className="attachment-name" title={att.name}>
                      {att.name}
                    </div>
                    <div className="attachment-sub">
                      <span className="file-type-pill">
                        {isPdf ? 'PDF' : att.mimeType === 'image/png' ? 'PNG' : 'JPG'}
                      </span>
                      <span>
                        {att.pageCount} {pageWord}
                      </span>
                      <span>·</span>
                      <span>{formatFileSize(att.sizeBytes)}</span>
                    </div>
                  </div>
                </div>

                <EntryControls
                  index={index}
                  total={attachments.length}
                  onMove={(dir) => onChange(reorderItem(attachments, index, dir))}
                  onRemove={() =>
                    onChange(attachments.filter((_, i) => i !== index))
                  }
                  moveUpLabel={labels.actions.moveUp}
                  moveDownLabel={labels.actions.moveDown}
                  removeLabel={labels.actions.remove}
                />
              </div>
            );
          })}

          <div className="attachment-summary">
            +{totalAttachedPages} {labels.attachments.totalPagesSuffix}
          </div>
        </div>
      )}

      <p className="session-note">{labels.attachments.sessionNote}</p>
    </SectionCard>
  );
}
