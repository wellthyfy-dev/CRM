import * as React from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AuthLayout } from '@/components/layout/AuthLayout';
import { Input } from '@/components/ui/input';
import { Field } from '@/components/ui/label';
import { useAuth } from '@/lib/auth';
import { supabase, supabaseConfigured } from '@/lib/supabase';

export function LoginPage() {
  const { me, session, signIn, signOut, error: authError, loading } = useAuth();
  const router = useRouter();
  const from = safeRedirect(useSearchParams().get('from'));
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [mode, setMode] = React.useState<'signin' | 'forgot'>('signin');
  const [resetSent, setResetSent] = React.useState(false);

  React.useEffect(() => {
    if (me) router.replace(from);
  }, [me, from, router]);

  if (me) return null;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await signIn(email, password);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function sendReset(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const { error: err } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      if (err) throw new Error(err.message);
      setResetSent(true);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  function switchMode(next: 'signin' | 'forgot') {
    setMode(next);
    setError(null);
    setResetSent(false);
  }

  return (
    <AuthLayout
      title={mode === 'forgot' ? 'Reset your password' : 'Welcome back'}
      description={
        mode === 'forgot'
          ? "Enter your email and we'll send you a link to choose a new password."
          : 'Sign in to Wellthyfy Outreach CRM.'
      }
    >
      <div>
        {!supabaseConfigured && (
          <p className="mb-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
            Supabase is not configured: set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY (or
            NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) in .env locally, or in Vercel env vars and redeploy.
          </p>
        )}
        {session && !loading && authError && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800">
            {authError}{' '}
            <button className="underline" onClick={() => void signOut()}>
              Sign out
            </button>
          </div>
        )}
        {mode === 'forgot' ? (
          <form onSubmit={sendReset} className="grid gap-4">
            <Field label="Email">
              <Input
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </Field>
            {resetSent ? (
              <p className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900">
                If an account exists for {email}, a password reset link is on its way. Open it on this device.
              </p>
            ) : (
              <Button type="submit" size="lg" disabled={busy}>
                {busy ? 'Sending…' : 'Send reset link'}
              </Button>
            )}
            {error && <p className="text-xs text-destructive">{error}</p>}
            <button
              type="button"
              className="text-center text-xs font-medium text-primary hover:underline"
              onClick={() => switchMode('signin')}
            >
              Back to sign in
            </button>
          </form>
        ) : (
          <form onSubmit={submit} className="grid gap-4">
            <Field label="Email">
              <Input
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </Field>
            <Field label="Password">
              <div className="relative">
                <Input
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-muted-foreground hover:text-foreground"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </Field>
            <div className="-mt-1 flex justify-end">
              <button
                type="button"
                className="text-xs font-medium text-primary hover:underline"
                onClick={() => switchMode('forgot')}
              >
                Forgot password?
              </button>
            </div>
            {error && <p className="text-xs text-destructive">{error}</p>}
            <Button type="submit" size="lg" disabled={busy}>
              {busy ? 'Signing in…' : 'Sign in'}
            </Button>
            <p className="text-center text-xs text-muted-foreground">Access is by invitation only.</p>
          </form>
        )}
      </div>
    </AuthLayout>
  );
}

/** Only same-app paths are allowed as a post-login target (no open redirects via ?from=). */
function safeRedirect(from: string | null): string {
  return from && from.startsWith('/') && !from.startsWith('//') ? from : '/';
}
