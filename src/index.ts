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
 * second copy of the variables. This package ships no colour of its own: the CSS
 * is lifted rule by rule from @ixaya/manager-ui-vue, so changing a token changes
 * both implementations at once.
 *
 * Two layers:
 *   - the substrate (`MgrButton`, `MgrInput`, `MgrTable`…), the atoms and the
 *     furniture every screen needs;
 *   - the Manager layer (`MgrModuleSlot`, `MgrPermissionGate`, `MgrState`,
 *     `MgrDataTable`, `MgrModuleCard`, `MgrSessionList`, `MgrLoginForm`), which
 *     encodes the concepts that only exist here: the modules registry, `can()`,
 *     the REST error envelope, the list response shape and the auth endpoint.
 */
export { MgrBadge, type MgrBadgeProps } from './components/MgrBadge';
export { MgrBreadcrumbs, type MgrBreadcrumbsProps } from './components/MgrBreadcrumbs';
export { MgrButton, type MgrButtonProps } from './components/MgrButton';
export { MgrCard, type MgrCardProps } from './components/MgrCard';
export { MgrCheckbox, type MgrCheckboxProps } from './components/MgrCheckbox';
export { MgrCombobox, type MgrComboboxProps, type MgrComboboxHandle } from './components/MgrCombobox';
export { MgrDataTable, type MgrDataTableProps } from './components/MgrDataTable';
export { MgrDrawer, type MgrDrawerProps } from './components/MgrDrawer';
export { MgrFormField, type MgrFormFieldProps } from './components/MgrFormField';
export { MgrInput, type MgrInputProps } from './components/MgrInput';
export { MgrLoginForm, type MgrLoginFormProps, type MgrLoginCredentials } from './components/MgrLoginForm';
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
export { MgrTable, type MgrTableProps, type MgrTableState } from './components/MgrTable';
export { MgrTabs, type MgrTabsProps } from './components/MgrTabs';
export { MgrTextarea, type MgrTextareaProps } from './components/MgrTextarea';
export { MgrUpload, type MgrUploadProps } from './components/MgrUpload';

export * from './types';
export {
  PermissionsProvider,
  usePermissions,
  usePermissionsGate,
  type PermissionsContext,
  type GateResult,
} from './internal/permissions';
