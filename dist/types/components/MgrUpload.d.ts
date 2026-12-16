import { type HTMLAttributes } from 'react';
import type { UploadFileState } from '../types';
export interface MgrUploadProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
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
}
export declare function MgrUpload({ id, accept, multiple, maxSizeMb, disabled, invalid, hint, browseLabel, onChange, onReject, className, ...rest }: MgrUploadProps): import("react").JSX.Element;
