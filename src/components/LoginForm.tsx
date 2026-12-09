import { useState } from 'react';
import type { FormEvent } from 'react';

interface Props {
  onSubmit: (email: string, password: string) => void | Promise<void>;
  error?: string;
  loading?: boolean;
}

export function LoginForm({ onSubmit, error, loading = false }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [touched, setTouched] = useState(false);

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const showEmailError = touched && !emailValid;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (emailValid && password) void onSubmit(email, password);
  };

  return (
    <form onSubmit={handleSubmit} aria-label="Login form" noValidate>
      <h1>Sign in</h1>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          data-cy="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={() => setTouched(true)}
          aria-invalid={showEmailError}
        />
        {showEmailError && (
          <p role="alert" data-cy="email-error" className="error">
            Enter a valid email
          </p>
        )}
      </div>
      <div className="field">
        <label htmlFor="password">Password</label>
        <input
          id="password"
          data-cy="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      {error && (
        <p role="alert" data-cy="login-error" className="error">
          {error}
        </p>
      )}
      <button type="submit" data-cy="login-submit" disabled={loading}>
        {loading ? 'Signing in...' : 'Sign in'}
      </button>
    </form>
  );
}
