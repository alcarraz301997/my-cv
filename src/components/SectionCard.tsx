import type { ReactNode } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';

interface SectionCardProps {
  title: string;
  isOpen: boolean;
  onToggleOpen: () => void;
  count?: number;
  visible?: boolean;
  onToggleVisible?: (visible: boolean) => void;
  visibleLabel?: string;
  children: ReactNode;
}

export function SectionCard({
  title,
  isOpen,
  onToggleOpen,
  count,
  visible,
  onToggleVisible,
  visibleLabel,
  children,
}: SectionCardProps) {
  return (
    <section className="section-card">
      <div className="section-card-header">
        <button
          type="button"
          className="section-card-trigger"
          onClick={onToggleOpen}
          aria-expanded={isOpen}
        >
          {isOpen ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
          <span className="section-card-title">{title}</span>
          {typeof count === 'number' ? (
            <span className="badge-count">{count}</span>
          ) : null}
        </button>

        {typeof visible === 'boolean' && onToggleVisible ? (
          <label className="visibility-toggle">
            <input
              type="checkbox"
              checked={visible}
              onChange={(event) => onToggleVisible(event.target.checked)}
            />
            <span>{visibleLabel}</span>
          </label>
        ) : null}
      </div>

      {isOpen ? <div className="section-card-body">{children}</div> : null}
    </section>
  );
}
