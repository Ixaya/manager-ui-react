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
    ssoProviders?: Array<{
        id: string;
        label: string;
    }>;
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
export declare function MgrLoginForm({ title, submitLabel, loading, error, notice, ssoProviders, passkeyEnabled, rememberLabel, onSubmit, onSso, onPasskey, className, }: MgrLoginFormProps): import("react").JSX.Element;
