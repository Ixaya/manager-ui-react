import type { ModuleRegistry } from '../types';
import '../styles/parts.css';
import '../styles/MgrModuleSlot.css';
export interface MgrModuleSlotProps {
    slot: string;
    registry: ModuleRegistry;
    variant?: 'nav' | 'list' | 'inline';
    /** Names the navigation landmark. Give each slot on a page its own. */
    label?: string;
    /** What a host calls the slot in prose when it is empty. */
    emptyText?: string;
    onSelect?: (id: string) => void;
    className?: string;
}
/**
 * Mounts what the modules registry declares for one slot of the template.
 *
 * The template names a slot (`admin.nav.secondary`, `admin.content.top`) and
 * gets back whatever the active modules put there — the template never knows
 * which module drew it. Entries are sorted by `order` and then by label, so two
 * modules that both say `order: 10` still land in a stable, predictable place.
 *
 * An empty `nav` renders nothing: an empty navigation box is a hole that reads
 * as a failure. An empty `list` says it is empty, because in a content slot the
 * absence is the information.
 */
export declare function MgrModuleSlot({ slot, registry, variant, label, emptyText, onSelect, className, }: MgrModuleSlotProps): import("react").DetailedReactHTMLElement<{
    className: string;
    'aria-label': string | undefined;
}, HTMLElement> | null;
