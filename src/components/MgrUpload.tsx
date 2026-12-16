import { useRef, useState, type ChangeEvent, type DragEvent, type ReactNode } from 'react';
import { cx } from '../internal/cx';
import { useField } from '../internal/field';
import { useMgrId } from '../internal/ids';
import type { UploadFileState } from '../types';
import '../styles/parts.css';
import '../styles/MgrUpload.css';

export interface MgrUploadProps {
  id?: string;
  accept?: string;
  multiple?: boolean;
  /** Per-file ceiling in megabytes. A file over it is named, not silently dropped. */
  maxSizeMb?: number;
  disabled?: boolean;
  invalid?: boolean;
  /** Words under the drop area, e.g. "PNG or PDF, up to 10 MB each". */
  hint?: string;
  browseLabel?: string;
  onChange?: (files: File[]) => void;
  onReject?: (files: UploadFileState[]) => void;
  className?: string;
  children?: ReactNode;
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} kB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/**
 * A drop area that never swallows a file without saying why.
 *
 * A file over the limit or of the wrong type is listed with its reason and sent
 * to `onReject`; the ones that pass go to `onChange`. The native `<input
 * type="file">` covers the whole zone, so the whole zone is clickable and
 * keyboard-reachable without a second control.
 */
export function MgrUpload({
  id,
  accept,
  multiple = false,
  maxSizeMb = 10,
  disabled = false,
  invalid = false,
  hint = '',
  browseLabel = 'browse',
  onChange,
  onReject,
  className,
}: MgrUploadProps) {
  const generated = useMgrId();
  const field = useField(`${generated}-upload`);
  const inputId = id ?? field.id;
  const isInvalid = invalid || field.invalid;
  const [entries, setEntries] = useState<UploadFileState[]>([]);
  const [dragging, setDragging] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  const acceptedTypes = (accept ?? '')
    .split(',')
    .map((type) => type.trim())
    .filter(Boolean);

  function matchesAccept(file: File): boolean {
    if (acceptedTypes.length === 0) return true;
    return acceptedTypes.some((rule) => {
      if (rule.startsWith('.')) return file.name.toLowerCase().endsWith(rule.toLowerCase());
      if (rule.endsWith('/*')) return file.type.startsWith(rule.slice(0, -1));
      return file.type === rule;
    });
  }

  function add(list: FileList | null): void {
    if (!list || disabled) return;
    const accepted: File[] = [];
    const rejected: UploadFileState[] = [];
    const next: UploadFileState[] = [...entries];

    Array.from(list).forEach((file) => {
      if (file.size > maxSizeMb * 1024 * 1024) {
        const entry: UploadFileState = { file, status: 'rejected', reason: `Larger than ${maxSizeMb} MB` };
        rejected.push(entry);
        next.push(entry);
        return;
      }
      if (!matchesAccept(file)) {
        const entry: UploadFileState = { file, status: 'rejected', reason: 'Not an accepted file type' };
        rejected.push(entry);
        next.push(entry);
        return;
      }
      accepted.push(file);
      next.push({ file, status: 'ready' });
    });

    setEntries(next);
    if (rejected.length > 0) onReject?.(rejected);
    if (accepted.length > 0) onChange?.(accepted);
  }

  function onInput(event: ChangeEvent<HTMLInputElement>): void {
    add(event.target.files);
    if (input.current) input.current.value = '';
  }

  function onDrop(event: DragEvent<HTMLDivElement>): void {
    setDragging(false);
    add(event.dataTransfer?.files ?? null);
  }

  const list = entries.filter((entry) => entry.status === 'ready');
  const rejectedEntries = entries.filter((entry) => entry.status === 'rejected');

  return (
    <div className={cx('mgr-upload', className)}>
      <div
        className={cx(
          'mgr-upload__zone',
          isInvalid && 'mgr-upload__zone--invalid',
          dragging && 'mgr-upload__zone--dragging',
        )}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={(event) => {
          event.preventDefault();
          setDragging(false);
        }}
        onDrop={(event) => {
          event.preventDefault();
          onDrop(event);
        }}
      >
        <input
          ref={input}
          id={inputId}
          className="mgr-upload__input"
          type="file"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          aria-invalid={isInvalid || undefined}
          aria-labelledby={field.present ? undefined : `${generated}-title`}
          aria-describedby={field.describedBy}
          onChange={onInput}
        />
        <svg className="mgr-upload__mark" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path
            d="M12 16V5m0 0L8 9m4-4 4 4M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <p id={`${generated}-title`} className="mgr-upload__title">
          Drop files here, or <span className="mgr-upload__browse">{browseLabel}</span>
        </p>
        {hint && <p className="mgr-upload__hint">{hint}</p>}
      </div>

      {list.length > 0 && (
        <ul className="mgr-upload__list">
          {list.map((entry) => (
            <li key={`${entry.file.name}-${entry.file.size}`} className="mgr-upload__item">
              <span className="mgr-upload__name">{entry.file.name}</span>
              <span className="mgr-upload__size">{formatSize(entry.file.size)}</span>
              <button
                className="mgr-upload__remove"
                type="button"
                aria-label={`Remove ${entry.file.name}`}
                onClick={() => setEntries((current) => current.filter((item) => item !== entry))}
              >
                <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                  <path d="M4.5 4.5 11.5 11.5M11.5 4.5 4.5 11.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}

      {rejectedEntries.length > 0 && (
        <p className="mgr-error" role="alert">
          {rejectedEntries.map((entry) => `${entry.file.name}: ${entry.reason}`).join('. ')}
        </p>
      )}
    </div>
  );
}
