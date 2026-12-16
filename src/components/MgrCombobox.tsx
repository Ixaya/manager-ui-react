import {
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type KeyboardEvent,
  type Ref,
} from 'react';
import { cx } from '../internal/cx';
import { useClickOutside } from '../internal/useClickOutside';
import { useField } from '../internal/field';
import { useMgrId } from '../internal/ids';
import type { ComboboxOption, ControlSize } from '../types';
import '../styles/parts.css';
import '../styles/MgrCombobox.css';

export interface MgrComboboxHandle {
  /** Vue's `defineExpose({ focus })`. */
  focus: () => void;
}

export interface MgrComboboxProps {
  options: ComboboxOption[];
  id?: string;
  name?: string;
  size?: ControlSize;
  placeholder?: string;
  /** The value, `v-model` in Vue. `onChange` receives the value, not the event. */
  value?: string | number | null;
  onChange?: (value: string | number | null) => void;
  disabled?: boolean;
  invalid?: boolean;
  emptyText?: string;
  /** What the results region is counting, e.g. "customers". */
  resultsNoun?: string;
  className?: string;
  ref?: Ref<MgrComboboxHandle>;
}

/**
 * A list you can type into, with the whole keyboard contract.
 *
 * The input is the combobox (`aria-expanded`, `aria-controls`,
 * `aria-activedescendant`); focus never leaves it while the list is open, so
 * typing keeps working and Escape returns the value that was there. Disabled
 * options are skipped by the arrows, not by the eye.
 */
export function MgrCombobox({
  options,
  id,
  name,
  size = 'md',
  placeholder = '',
  value = null,
  onChange,
  disabled = false,
  invalid = false,
  emptyText = 'No matches',
  resultsNoun = 'results',
  className,
  ref,
}: MgrComboboxProps) {
  const generated = useMgrId();
  const field = useField(`${generated}-combobox`);
  const root = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const listbox = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(-1);

  const listboxId = `${generated}-listbox`;
  const optionId = (index: number): string => `${generated}-option-${index}`;
  const inputId = id ?? field.id;
  const isInvalid = invalid || field.invalid;

  const selected = options.find((option) => option.value === value) ?? null;
  const displayValue = open ? query : (selected?.label ?? '');

  const filtered = (() => {
    const needle = query.trim().toLowerCase();
    if (!open || needle === '') return options;
    return options.filter((option) => option.label.toLowerCase().includes(needle));
  })();

  const activeId =
    open && activeIndex >= 0 && filtered[activeIndex] ? optionId(activeIndex) : undefined;

  const closeList = useCallback((): void => {
    setOpen(false);
    setQuery('');
    setActiveIndex(-1);
  }, []);

  useClickOutside(root, open, closeList);

  useImperativeHandle(ref, () => ({ focus: () => input.current?.focus() }), []);

  /** First option from `from` in `direction` that is not disabled. */
  const firstEnabled = useCallback(
    (from: number, direction: 1 | -1): number => {
      for (let index = from + direction; index >= 0 && index < filtered.length; index += direction) {
        if (!filtered[index]?.disabled) return index;
      }
      return from;
    },
    [filtered],
  );

  const scrollActiveIntoView = useCallback((): void => {
    if (activeIndex < 0) return;
    const target = optionId(activeIndex);
    const element = listbox.current?.querySelector<HTMLElement>(`#${typeof CSS !== 'undefined' ? CSS.escape(target) : target}`);
    // jsdom has no layout, so `scrollIntoView` does not exist there; in a browser
    // it is what keeps the highlighted option in the visible window.
    if (typeof element?.scrollIntoView === 'function') element.scrollIntoView({ block: 'nearest' });
  }, [activeIndex]);

  useEffect(() => {
    if (open) scrollActiveIntoView();
  }, [open, activeIndex, scrollActiveIntoView]);

  function openList(): void {
    if (disabled || open) return;
    setOpen(true);
    setQuery('');
    setActiveIndex(firstEnabled(-1, 1));
  }

  function move(direction: 1 | -1): void {
    if (!open) {
      openList();
      return;
    }
    if (filtered.length === 0) return;
    const next = firstEnabled(activeIndex, direction);
    // Wrap: from the last option, Down returns to the first.
    setActiveIndex(next === activeIndex && direction === 1 ? firstEnabled(-1, 1) : next);
  }

  function choose(option: ComboboxOption): void {
    if (option.disabled) return;
    onChange?.(option.value);
    closeList();
    input.current?.focus();
  }

  function onInput(event: ChangeEvent<HTMLInputElement>): void {
    const next = event.target.value;
    setQuery(next);
    setOpen(true);
    const needle = next.trim().toLowerCase();
    const matches = needle === '' ? options : options.filter((option) => option.label.toLowerCase().includes(needle));
    setActiveIndex(matches.length > 0 && !matches[0]?.disabled ? 0 : -1);
  }

  function onKeydown(event: KeyboardEvent<HTMLInputElement>): void {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        move(1);
        break;
      case 'ArrowUp':
        event.preventDefault();
        move(-1);
        break;
      case 'Home':
        if (!open) return;
        event.preventDefault();
        setActiveIndex(firstEnabled(-1, 1));
        break;
      case 'End':
        if (!open) return;
        event.preventDefault();
        setActiveIndex(firstEnabled(filtered.length, -1));
        break;
      case 'Enter': {
        if (!open) return;
        event.preventDefault();
        const option = filtered[activeIndex];
        if (option) choose(option);
        break;
      }
      case 'Escape':
        if (!open) return;
        event.preventDefault();
        closeList();
        break;
      case 'Tab':
        if (open) closeList();
        break;
    }
  }

  function onFocusOut(event: FocusEvent<HTMLDivElement>): void {
    const next = event.relatedTarget as Node | null;
    if (next && root.current?.contains(next)) return;
    closeList();
  }

  function clear(): void {
    onChange?.(null);
    input.current?.focus();
  }

  return (
    <div ref={root} className={cx('mgr-combobox', className)} onBlur={onFocusOut}>
      <div
        className={cx(
          'mgr-combobox__control',
          `mgr-combobox__control--${size}`,
          isInvalid && 'mgr-combobox__control--invalid',
        )}
      >
        <input
          ref={input}
          id={inputId}
          className="mgr-combobox__input"
          value={displayValue}
          type="text"
          role="combobox"
          autoComplete="off"
          name={name}
          placeholder={placeholder}
          disabled={disabled}
          aria-expanded={open}
          aria-controls={listboxId}
          aria-activedescendant={activeId}
          aria-autocomplete="list"
          aria-invalid={isInvalid || undefined}
          aria-describedby={field.describedBy}
          aria-required={field.required || undefined}
          onChange={onInput}
          onKeyDown={onKeydown}
          onMouseDown={openList}
        />
        {value !== null && value !== undefined && !disabled && (
          <button
            className="mgr-combobox__clear"
            type="button"
            aria-label="Clear selection"
            onMouseDown={(event) => event.preventDefault()}
            onClick={clear}
          >
            <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
              <path d="M4.5 4.5 11.5 11.5 M11.5 4.5 4.5 11.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        )}
        <svg className="mgr-combobox__chevron" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
          <path d="M4 6.5 8 10.5 12 6.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>

      {open && (
        <ul id={listboxId} ref={listbox} className="mgr-combobox__listbox" role="listbox" tabIndex={-1}>
          {filtered.length > 0 ? (
            filtered.map((option, index) => (
              <li
                key={option.value}
                id={optionId(index)}
                className={cx(
                  'mgr-combobox__option',
                  index === activeIndex && 'mgr-combobox__option--active',
                  option.value === value && 'mgr-combobox__option--selected',
                )}
                role="option"
                aria-selected={option.value === value}
                aria-disabled={option.disabled || undefined}
                onMouseDown={(event) => event.preventDefault()}
                onMouseMove={() => setActiveIndex(index)}
                onClick={() => choose(option)}
              >
                <span className="mgr-combobox__option-label">{option.label}</span>
                {option.hint && <span className="mgr-combobox__option-hint">{option.hint}</span>}
                {option.value === value && (
                  <svg className="mgr-combobox__option-tick" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
                    <path d="M2.5 6.2 4.9 8.6 9.5 3.6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                  </svg>
                )}
              </li>
            ))
          ) : (
            <li className="mgr-combobox__empty" role="presentation">
              {emptyText}
            </li>
          )}
        </ul>
      )}

      <p className="mgr-visually-hidden" role="status">
        {open ? `${filtered.length} ${resultsNoun}` : ''}
      </p>
    </div>
  );
}
