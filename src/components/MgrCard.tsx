import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../internal/cx';

export interface MgrCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title?: string;
  subtitle?: string;
  /** 'none' when the card holds a table that brings its own padding. */
  padding?: 'none' | 'md';
  /** Turns the whole card into a control: hover, and a focus ring on the link. */
  interactive?: boolean;
  /** Replaces the title/subtitle block. */
  header?: ReactNode;
  actions?: ReactNode;
  footer?: ReactNode;
}

export function MgrCard({
  title = '',
  subtitle = '',
  padding = 'md',
  interactive = false,
  header,
  actions,
  footer,
  className,
  children,
  ...rest
}: MgrCardProps) {
  const hasHeader = Boolean(title || subtitle || header || actions);

  return (
    <section
      className={cx('mgr-card', interactive && 'mgr-card--interactive', padding === 'none' && 'mgr-card--flush', className)}
      {...rest}
    >
      {hasHeader ? (
        <header className="mgr-card__header">
          <div className="mgr-card__heading">
            {header ?? (
              <>
                {title ? <h3 className="mgr-card__title">{title}</h3> : null}
                {subtitle ? <p className="mgr-card__subtitle">{subtitle}</p> : null}
              </>
            )}
          </div>
          {actions ? <div className="mgr-card__actions">{actions}</div> : null}
        </header>
      ) : null}
      <div className="mgr-card__body">{children}</div>
      {footer ? <footer className="mgr-card__footer">{footer}</footer> : null}
    </section>
  );
}
