import { type HTMLAttributes } from 'react';
import type { ModuleManifest } from '../types';
export interface MgrModuleCardProps extends Omit<HTMLAttributes<HTMLElement>, 'onToggle'> {
    module: ModuleManifest;
    /** Whether this person may change the module state. */
    canManage?: boolean;
    /** Shown while the toggle is in flight. */
    busy?: boolean;
    onToggle?: (name: string, next: boolean) => void;
    onOpen?: (name: string) => void;
}
/**
 * The card for one module in the admin's module list.
 *
 * It shows what the registry says, not what the manifest claims: `state` comes
 * from the registry (`enabled`, `disabled`, `invalid`, `unchecked`), and an
 * `invalid` module says why in `stateDetail`. A first-party module declares no
 * version — it inherits the framework's — so the card omits the field instead of
 * printing an empty line.
 */
export declare function MgrModuleCard({ module, canManage, busy, onToggle, onOpen, className, ...rest }: MgrModuleCardProps): import("react").JSX.Element;
