import { useEffect } from 'react';
import { X } from 'lucide-react';
import { DirectoryEntry } from '../utils/community';

interface DirectoryModalProps {
  entry: DirectoryEntry | null;
  onClose: () => void;
}

export function DirectoryModal({ entry, onClose }: DirectoryModalProps) {
  useEffect(() => {
    if (!entry) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [entry, onClose]);

  if (!entry) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#14261A]/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="directory-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md border border-[#C6D0BA] bg-[#FAF8F2] p-6 sm:p-7 shadow-lg"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#4B684E]">{entry.section}</p>
            <h3
              id="directory-modal-title"
              className="mt-1 font-display text-2xl leading-snug text-[#172D1F]"
            >
              {entry.label}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${entry.label}`}
            className="flex h-8 w-8 shrink-0 items-center justify-center text-[#4D5D4F] transition-colors hover:bg-[#E7ECE1] hover:text-[#172D1F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3525] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-4 text-sm font-medium leading-relaxed text-[#172D1F]">{entry.summary}</p>
        <p className="mt-2.5 text-sm leading-relaxed text-[#4D5D4F]">{entry.detail}</p>

        <div className="mt-6 flex justify-end border-t border-[#D4DAC7] pt-4">
          <button
            type="button"
            onClick={onClose}
            className="bg-[#1C3525] px-4 py-2 text-xs font-medium text-[#F4F2E8] transition-colors hover:bg-[#14261A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3525] whitespace-nowrap cursor-pointer"
          >
            Close note
          </button>
        </div>
      </div>
    </div>
  );
}
