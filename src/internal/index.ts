/**
 * The small shared machinery: ids, the field context, the radio group context,
 * focus trapping, click-outside, `can()` and the enter transition.
 *
 * In Vue these are composables fed by provide/inject. In React the same
 * contracts are contexts and hooks, and they keep the promises the components
 * depend on: an id that is stable across renders, a focus trap that returns
 * focus, and a permission gate that fails closed.
 */

export { useMgrId } from './ids';
export { FieldContext, useField, type FieldContextValue } from './field';
export { RadioGroupContext, useRadioGroupContext, type RadioGroupContextValue } from './radioGroup';
export { useClickOutside } from './useClickOutside';
export { useFocusTrap } from './useFocusTrap';
export { useEnterTransition } from './useEnterTransition';
export {
  PermissionsProvider,
  usePermissions,
  usePermissionsGate,
  type PermissionsContext,
  type GateResult,
} from './permissions';
