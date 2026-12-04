import { ArrowDown, ArrowUp, Trash2 } from 'lucide-react';

interface EntryControlsProps {
  index: number;
  total: number;
  onMove: (direction: 'up' | 'down') => void;
  onRemove: () => void;
  moveUpLabel: string;
  moveDownLabel: string;
  removeLabel: string;
}

export function EntryControls({
  index,
  total,
  onMove,
  onRemove,
  moveUpLabel,
  moveDownLabel,
  removeLabel,
}: EntryControlsProps) {
  return (
    <div className="entry-controls">
      <button
        type="button"
        className="icon-btn"
        onClick={() => onMove('up')}
        disabled={index === 0}
        title={moveUpLabel}
        aria-label={moveUpLabel}
      >
        <ArrowUp size={15} />
      </button>
      <button
        type="button"
        className="icon-btn"
        onClick={() => onMove('down')}
        disabled={index === total - 1}
        title={moveDownLabel}
        aria-label={moveDownLabel}
      >
        <ArrowDown size={15} />
      </button>
      <button
        type="button"
        className="icon-btn icon-btn-danger"
        onClick={onRemove}
        title={removeLabel}
        aria-label={removeLabel}
      >
        <Trash2 size={15} />
      </button>
    </div>
  );
}
