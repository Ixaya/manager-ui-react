import { type ReactNode } from 'react';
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
/**
 * A drop area that never swallows a file without saying why.
 *
 * A file over the limit or of the wrong type is listed with its reason and sent
 * to `onReject`; the ones that pass go to `onChange`. The native `<input
 * type="file">` covers the whole zone, so the whole zone is clickable and
 * keyboard-reachable without a second control.
 */
export declare function MgrUpload({ id, accept, multiple, maxSizeMb, disabled, invalid, hint, browseLabel, onChange, onReject, className, }: MgrUploadProps): import("react").JSX.Element;
