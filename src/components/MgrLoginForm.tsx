import { useState, type FormEvent } from 'react';
import type { RestError } from '../types';
import { cx } from '../internal/cx';
import { MgrButton } from './MgrButton';
import { MgrCheckbox } from './MgrCheckbox';
import { MgrFormField } from './MgrFormField';
import { MgrInput } from './MgrInput';
import { MgrState } from './MgrState';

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
  onSubmit?: (credentials: { email: string; password: string; remember: boolean }) => void;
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
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState<{ email: string | null; password: string | null }>({
    email: null,
    password: null,
  });
  const [attempted, setAttempted] = useState(false);

  const hasAlternatives = passkeyEnabled || ssoProviders.length > 0;

  const validate = (): boolean => {
    const emailError =
      email.trim() === ''
        ? 'Enter the email address you use for Manager.'
        : !email.includes('@')
          ? 'That address has no @: check it and try again.'
          : null;
    const passwordError = password === '' ? 'Enter your password.' : null;
    setErrors({ email: emailError, password: passwordError });
    return emailError === null && passwordError === null;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    setAttempted(true);
    if (!validate()) return;
    onSubmit?.({ email: email.trim(), password, remember });
  };

  return (
    <div className={cx('mgr-login', className)}>
      <h2 className="mgr-login__title">{title}</h2>
      {notice ? <p className="mgr-login__notice">{notice}</p> : null}

      {error ? <MgrState variant="error" error={error} dense showAction={false} className="mgr-login__error" /> : null}

      <form className="mgr-login__form" noValidate onSubmit={handleSubmit}>
        <MgrFormField label="Email" error={attempted ? errors.email : null}>
          <MgrInput
            value={email}
            onChange={setEmail}
            type="email"
            name="email"
            autocomplete="username"
            inputMode="email"
            placeholder="you@example.com"
          />
        </MgrFormField>

        <MgrFormField label="Password" error={attempted ? errors.password : null}>
          <MgrInput
            value={password}
            onChange={setPassword}
            type="password"
            name="password"
            autocomplete="current-password"
            placeholder="Your password"
          />
        </MgrFormField>

        <MgrCheckbox checked={remember} onChange={setRemember}>
          {rememberLabel}
        </MgrCheckbox>

        <MgrButton type="submit" block loading={loading}>
          {loading ? 'Signing in' : submitLabel}
        </MgrButton>
      </form>

      {hasAlternatives ? (
        <div className="mgr-login__alternatives">
          <p className="mgr-login__or">or</p>
          {passkeyEnabled ? (
            <MgrButton variant="secondary" block type="button" disabled={loading} onClick={() => onPasskey?.()}>
              Use a passkey
            </MgrButton>
          ) : null}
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
      ) : null}

      <p className="mgr-login__legal">
        Manager never shows your password back and never stores it in the page. Sessions end from the account's security
        page, one device at a time.
      </p>
    </div>
  );
}
