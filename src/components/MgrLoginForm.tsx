import { useState } from 'react';
import { MgrButton } from './MgrButton';
import { MgrCheckbox } from './MgrCheckbox';
import { MgrFormField } from './MgrFormField';
import { MgrInput } from './MgrInput';
import { MgrState } from './MgrState';
import type { RestError } from '../types';
import '../styles/parts.css';
import '../styles/MgrLoginForm.css';

export interface MgrLoginCredentials {
  email: string;
  password: string;
  remember: boolean;
}

export interface MgrLoginFormProps {
  title?: string;
  submitLabel?: string;
  loading?: boolean;
  /** The envelope from a failed attempt, straight from the API. */
  error?: RestError | null;
  /** A line for the top of the form: a sign-out notice, an expired session. */
  notice?: string;
  ssoProviders?: Array<{ id: string; label: string }>;
  passkeyEnabled?: boolean;
  rememberLabel?: string;
  onSubmit?: (credentials: MgrLoginCredentials) => void;
  onSso?: (id: string) => void;
  onPasskey?: () => void;
  className?: string;
}

/**
 * The way into Manager.
 *
 * It posts to `/auth/api/login` through the host: the component collects the
 * credentials and emits them, and never keeps them. On failure the REST envelope
 * is rendered as it arrived — an invalid password is a 401 with a sentence, not a
 * red banner that says «something went wrong». It never shows a success state:
 * the answer to a good password is a redirect, and a form that says «Welcome!»
 * before the session exists is telling a story.
 *
 * Passkey and SSO are rendered only when the host says they exist. A disabled
 * button for a feature nobody has is a promise the product cannot keep.
 */
export function MgrLoginForm({
  title = 'Sign in',
  submitLabel = 'Sign in',
  loading = false,
  error = null,
  notice = '',
  ssoProviders = [],
  passkeyEnabled = false,
  rememberLabel = 'Keep me signed in on this device',
  onSubmit,
  onSso,
  onPasskey,
  className,
}: MgrLoginFormProps) {
  const [form, setForm] = useState({ email: '', password: '', remember: true });
  const [errors, setErrors] = useState<{ email: string | null; password: string | null }>({ email: null, password: null });
  const [attempted, setAttempted] = useState(false);

  const hasAlternatives = passkeyEnabled || ssoProviders.length > 0;

  function validate(): boolean {
    const nextEmail =
      form.email.trim() === ''
        ? 'Enter the email address you use for Manager.'
        : !form.email.includes('@')
          ? 'That address has no @: check it and try again.'
          : null;
    const nextPassword = form.password === '' ? 'Enter your password.' : null;
    setErrors({ email: nextEmail, password: nextPassword });
    return nextEmail === null && nextPassword === null;
  }

  function submit(): void {
    setAttempted(true);
    if (!validate()) return;
    onSubmit?.({ email: form.email.trim(), password: form.password, remember: form.remember });
  }

  return (
    <div className={['mgr-login', className].filter(Boolean).join(' ')}>
      <h2 className="mgr-login__title">{title}</h2>
      {notice && <p className="mgr-login__notice">{notice}</p>}

      {error && <MgrState variant="error" error={error} dense showAction={false} className="mgr-login__error" />}

      <form
        className="mgr-login__form"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
      >
        <MgrFormField label="Email" error={attempted ? errors.email : null}>
          <MgrInput
            value={form.email}
            onChange={(value) => setForm((current) => ({ ...current, email: value }))}
            type="email"
            name="email"
            autocomplete="username"
            inputMode="email"
            placeholder="you@example.com"
          />
        </MgrFormField>

        <MgrFormField label="Password" error={attempted ? errors.password : null}>
          <MgrInput
            value={form.password}
            onChange={(value) => setForm((current) => ({ ...current, password: value }))}
            type="password"
            name="password"
            autocomplete="current-password"
            placeholder="Your password"
          />
        </MgrFormField>

        <MgrCheckbox checked={form.remember} onChange={(checked) => setForm((current) => ({ ...current, remember: checked }))}>
          {rememberLabel}
        </MgrCheckbox>

        <MgrButton type="submit" block loading={loading}>
          {loading ? 'Signing in' : submitLabel}
        </MgrButton>
      </form>

      {hasAlternatives && (
        <div className="mgr-login__alternatives">
          <p className="mgr-login__or">or</p>
          {passkeyEnabled && (
            <MgrButton variant="secondary" block type="button" disabled={loading} onClick={() => onPasskey?.()}>
              Use a passkey
            </MgrButton>
          )}
          {ssoProviders.map((provider) => (
            <MgrButton
              key={provider.id}
              variant="secondary"
              block
              type="button"
              disabled={loading}
              onClick={() => onSso?.(provider.id)}
            >
              Continue with {provider.label}
            </MgrButton>
          ))}
        </div>
      )}

      <p className="mgr-login__legal">
        Manager never shows your password back and never stores it in the page. Sessions end from the account's
        security page, one device at a time.
      </p>
    </div>
  );
}
