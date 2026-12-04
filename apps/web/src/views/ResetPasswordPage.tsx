import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Field } from '@/components/ui/label';
import { useAuth } from '@/lib/auth';
import { supabase } from '@/lib/supabase';

const MIN_LENGTH = 10;

/**
 * Landing page for Supabase password-recovery (and invite) links. supabase-js reads the token from the
 * URL and starts a short-lived session; the user then chooses a new password.
 */
export function ResetPasswordPage() {
  const { session, loading } = useAuth();
  const router = useRouter();
  const [password, setPassword] = React.useState('');
  const [confirm, setConfirm] = React.useState('');
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [linkError, setLinkError] = React.useState<string | null>(null);

  React.useEffect(() => {
    // An expired or used link comes back as #error=...&error_description=...
    const params = new URLSearchParams(window.location.hash.slice(1) || window.location.search);
    const description = params.get('error_description');
    if (description) setLinkError(description.replace(/\+/g, ' '));
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (password.length < MIN_LENGTH) return setError(`Use at least ${MIN_LENGTH} characters.`);
    if (password !== confirm) return setError('The passwords do not match.');
    setBusy(true);
    try {
      const { error: err } = await supabase.auth.updateUser({ password });
      if (err) throw new Error(err.message);
      router.replace('/');
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  let body: React.ReactNode;
  if (loading) {
    body = <p className="text-sm text-muted-foreground">Checking your link…</p>;
  } else if (!session) {
    body = (
      <div className="grid gap-3 text-sm">
        <p className="text-destructive">
          {linkError ?? 'This reset link is invalid or has expired.'} Request a new one from the sign-in page.
        </p>
        <Link href="/login" className="text-center text-xs text-muted-foreground underline">
          Back to sign in
        </Link>
      </div>
    );
  } else {
    body = (
      <form onSubmit={submit} className="grid gap-3">
        <p className="text-xs text-muted-foreground">Signed in as {session.user.email}</p>
        <Field label="New password" hint={`At least ${MIN_LENGTH} characters`}>
          <Input
            type="password"
            autoComplete="new-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </Field>
        <Field label="Confirm new password">
          <Input
            type="password"
            autoComplete="new-password"
            required
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
          />
        </Field>
        {error && <p className="text-xs text-destructive">{error}</p>}
        <Button type="submit" disabled={busy}>
          {busy ? 'Saving…' : 'Set password'}
        </Button>
      </form>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/40 p-4">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Set a new password</CardTitle>
          <CardDescription>Wellthyfy Outreach CRM</CardDescription>
        </CardHeader>
        <CardContent>{body}</CardContent>
      </Card>
    </div>
  );
}
