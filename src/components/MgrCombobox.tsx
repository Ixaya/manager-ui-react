import {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
} from 'react';
import type { ComboboxOption, ControlSize } from '../types';
import { cx } from '../internal/cx';
import { useField } from '../internal/field';
import { useClickOutside } from '../internal/useClickOutside';
import { useControllableState, useControlId } from '../internal/state';

export interface MgrComboboxHandle {
  focus: () => void;
}

export interface MgrComboboxProps {
  options: ComboboxOption[];
  id?: string;
  name?: string;
  size?: ControlSize;
  placeholder?: string;
  disabled?: boolean;
  invalid?: boolean;
  emptyText?: string;
  /** What the results region is counting, e.g. "customers". */
  resultsNoun?: string;
  value?: string | number | null;
  defaultValue?: string | number;
  onChange?: (value: string | number) => void;
  className?: string;
}

export const MgrCombobox = forwardRef<MgrComboboxHandle, MgrComboboxProps>(function MgrCombobox(
  {
    options,
    id,
    name,
    size = 'md',
    placeholder = '',
    disabled = false,
    invalid = false,
    emptyText = 'No matches',
    resultsNoun = 'results',
    value: valueProp,
    defaultValue,
    onChange,
    className,
  },
  ref,
) {
  const generated = useControlId();
  const field = useField(`${generated}-combobox`);
  const [value, setValue] = useControllableState<string | number | null>(valueProp, defaultValue ?? null, onChange);
  const root = useRef<HTMLDivElement | null>(null);
  const input = useRef<HTMLInputElement | null>(null);
  const listbox = useRef<HTMLUListElement | null>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(-1);

  const listboxId = `${generated}-listbox`;
  const optionId = (index: number): string => `${generated}-option-${index}`;
  const inputId = id ?? field.id;
  const isInvalid = invalid || field.invalid;

  const selected = options.find((option) => option.value === value) ?? null;
  const displayValue = open ? query : (selected?.label ?? '');
  const needle = query.trim().toLowerCase();
  const filtered = !open || needle === '' ? options : options.filter((option) => option.label.toLowerCase().includes(needle));
  const activeId =
    open && activeIndex >= 0 && filtered[activeIndex] !== undefined ? optionId(activeIndex) : undefined;

  const firstEnabled = (from: number, direction: 1 | -1): number => {
    for (let index = from + direction; index >= 0 && index < filtered.length; index += direction) {
      if (!filtered[index]?.disabled) return index;
    }
    return from;
  };

  const scrollActiveIntoView = (): void => {
    const element = listbox.current?.querySelector<HTMLElement>(`#${CSS.escape(optionId(activeIndex))}`);
    element?.scrollIntoView({ block: 'nearest' });
  };

  const closeList = useCallback(() => {
    setOpen(false);
    setQuery('');
    setActiveIndex(-1);
  }, []);

  useClickOutside(root, open, closeList);

  const openList = (): void => {
    if (disabled || open) return;
    setOpen(true);
    setQuery('');
    setActiveIndex(firstEnabled(-1, 1));
  };

  const move = (direction: 1 | -1): void => {
    if (!open) {
      openList();
      return;
    }
    if (filtered.length === 0) return;
    const next = firstEnabled(activeIndex, direction);
    // Wrap: from the last option, Down returns to the first.
    setActiveIndex(next === activeIndex && direction === 1 ? firstEnabled(-1, 1) : next);
    window.setTimeout(scrollActiveIntoView, 0);
  };

  const choose = (option: ComboboxOption): void => {
    if (option.disabled) return;
    setValue(option.value);
    closeList();
    input.current?.focus();
  };

  const onInput = (next: string): void => {
    setQuery(next);
    setOpen(true);
    const candidate = options.filter((option) => option.label.toLowerCase().includes(next.trim().toLowerCase()));
    setActiveIndex(candidate.length > 0 && !candidate[0]?.disabled ? 0 : firstEnabled(-1, 1));
  };

  const onKeydown = (event: KeyboardEvent<HTMLInputElement>): void => {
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
      default:
        break;
    }
  };

  const onFocusOut = (event: FocusEvent<HTMLDivElement>): void => {
    const next = event.relatedTarget as Node | null;
    if (next && root.current?.contains(next)) return;
    closeList();
  };

  useImperativeHandle(ref, () => ({ focus: () => input.current?.focus() }), []);

  return (
    <div ref={root} className={cx('mgr-combobox', className)} onBlur={onFocusOut}>
      <div className={cx('mgr-combobox__control', `mgr-combobox__control--${size}`, isInvalid && 'mgr-combobox__control--invalid')}>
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
          onChange={(event) => onInput(event.target.value)}
          onKeyDown={onKeydown}
          onMouseDown={openList}
        />
        {value !== null && value !== undefined && !disabled ? (
          <button
            className="mgr-combobox__clear"
            type="button"
            aria-label="Clear selection"
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => {
              setValue(null);
              input.current?.focus();
            }}
          >
            <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
              <path
                d="M4.5 4.5 11.5 11.5 M11.5 4.5 4.5 11.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        ) : null}
        <svg className="mgr-combobox__chevron" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
          <path d="M4 6.5 8 10.5 12 6.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>

      {open ? (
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
                {option.hint ? <span className="mgr-combobox__option-hint">{option.hint}</span> : null}
                {option.value === value ? (
                  <svg className="mgr-combobox__option-tick" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
                    <path
                      d="M2.5 6.2 4.9 8.6 9.5 3.6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                    />
                  </svg>
                ) : null}
              </li>
            ))
          ) : (
            <li className="mgr-combobox__empty" role="presentation">
              {emptyText}
            </li>
          )}
        </ul>
      ) : null}

      <p className="mgr-visually-hidden" role="status">
        {open ? `${filtered.length} ${resultsNoun}` : ''}
      </p>
    </div>
  );
});
