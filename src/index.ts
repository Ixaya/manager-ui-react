/**
 * @ixaya/manager-ui-react — the interface of Ixaya Manager, for React 19.
 *
 * Styles come in two files, both required:
 *
 *   import '@ixaya/manager-design-tokens/css'   // the tokens: colour, type, space, motion
 *   import '@ixaya/manager-ui-react/css'        // the components
 *
 * They are separate on purpose. The tokens are their own package and their own
 * release; a host that already loads them (or themes them) should not get a
 * second copy of the variables.
 *
 * Two layers, the same two as @ixaya/manager-ui-vue:
 *   - the substrate (`MgrButton`, `MgrInput`, `MgrTable`…), the atoms and the
 *     furniture every screen needs;
 *   - the Manager layer (`MgrModuleSlot`, `MgrPermissionGate`, `MgrState`,
 *     `MgrDataTable`, `MgrModuleCard`, `MgrSessionList`, `MgrLoginForm`), which
 *     encodes the concepts that only exist here: the modules registry, `can()`,
 *     the REST error envelope, the list response shape and the auth endpoint.
 *
 * Props are the Vue props word for word. `v-model` arrives as `value` +
 * `onChange`; every other event `x` arrives as `onX`.
 */
import './styles/components.css';
export { MgrBadge, type MgrBadgeProps } from './components/MgrBadge';
export { MgrBreadcrumbs, type MgrBreadcrumbsProps } from './components/MgrBreadcrumbs';
export { MgrButton, type MgrButtonProps } from './components/MgrButton';
export { MgrCard, type MgrCardProps } from './components/MgrCard';
export { MgrCheckbox, type MgrCheckboxProps } from './components/MgrCheckbox';
export { MgrCombobox, type MgrComboboxHandle, type MgrComboboxProps } from './components/MgrCombobox';
export { MgrDataTable, type MgrDataTableProps } from './components/MgrDataTable';
export { MgrDrawer, type MgrDrawerProps } from './components/MgrDrawer';
export { MgrFormField, type MgrFormFieldProps } from './components/MgrFormField';
export { MgrInput, type MgrInputProps } from './components/MgrInput';
export { MgrLoginForm, type MgrLoginFormProps } from './components/MgrLoginForm';
export { MgrMenu, type MgrMenuProps } from './components/MgrMenu';
export { MgrModal, type MgrModalProps } from './components/MgrModal';
export { MgrModuleCard, type MgrModuleCardProps } from './components/MgrModuleCard';
export { MgrModuleSlot, type MgrModuleSlotProps } from './components/MgrModuleSlot';
export { MgrPagination, type MgrPaginationProps } from './components/MgrPagination';
export { MgrPermissionGate, type MgrPermissionGateProps } from './components/MgrPermissionGate';
export { MgrRadio, type MgrRadioProps } from './components/MgrRadio';
export { MgrRadioGroup, type MgrRadioGroupProps } from './components/MgrRadioGroup';
export { MgrSelect, type MgrSelectProps } from './components/MgrSelect';
export { MgrSessionList, type MgrSessionListProps } from './components/MgrSessionList';
export { MgrSpinner, type MgrSpinnerProps } from './components/MgrSpinner';
export { MgrState, type MgrStateProps } from './components/MgrState';
export { MgrTable, type MgrTableCellContext, type MgrTableProps } from './components/MgrTable';
export { MgrTabs, type MgrTabsProps } from './components/MgrTabs';
export { MgrTextarea, type MgrTextareaProps } from './components/MgrTextarea';
export { MgrUpload, type MgrUploadProps } from './components/MgrUpload';

export * from './types';
export {
  PermissionsProvider,
  PermissionsContext,
  usePermissionsGate,
  type PermissionsContext as PermissionsContextValue,
  type GateResult,
} from './internal/permissions';
export { useField, type FieldBinding, type FieldContextValue } from './internal/field';
