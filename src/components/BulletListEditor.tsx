import { Plus, X } from 'lucide-react';

interface BulletListEditorProps {
  label: string;
  placeholder: string;
  addLabel: string;
  removeLabel: string;
  bullets: string[];
  onChange: (nextBullets: string[]) => void;
}

export function BulletListEditor({
  label,
  placeholder,
  addLabel,
  removeLabel,
  bullets,
  onChange,
}: BulletListEditorProps) {
  const handleUpdate = (idx: number, value: string) => {
    const next = [...bullets];
    next[idx] = value;
    onChange(next);
  };

  const handleRemove = (idx: number) => {
    onChange(bullets.filter((_, index) => index !== idx));
  };

  const handleAdd = () => {
    onChange([...bullets, '']);
  };

  return (
    <div className="bullets-editor">
      <div className="bullets-header">
        <span className="field-label">{label}</span>
        <button type="button" className="btn-link" onClick={handleAdd}>
          <Plus size={14} />
          <span>{addLabel}</span>
        </button>
      </div>

      <div className="bullets-list">
        {bullets.map((bullet, idx) => (
          <div key={idx} className="bullet-input-row">
            <span className="bullet-dot" aria-hidden="true">
              •
            </span>
            <input
              type="text"
              className="input"
              value={bullet}
              placeholder={placeholder}
              onChange={(event) => handleUpdate(idx, event.target.value)}
            />
            <button
              type="button"
              className="icon-btn icon-btn-danger"
              onClick={() => handleRemove(idx)}
              title={removeLabel}
              aria-label={removeLabel}
            >
              <X size={15} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
