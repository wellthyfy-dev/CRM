import * as React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { SENDER } from '@wellthyfy/shared';

const HIGHLIGHTS = [
  'Find colleges and companies and their official contacts',
  'Every email approved by a person before it is sent',
  'Replies, follow-ups and proposals in one pipeline',
];

/** Split-screen frame for sign-in and password pages: brand panel on the left, form on the right. */
export function AuthLayout({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
      <section className="relative hidden overflow-hidden bg-gradient-to-br from-[oklch(0.42_0.11_152)] via-[oklch(0.36_0.09_158)] to-[oklch(0.3_0.07_200)] p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[oklch(0.8_0.15_80)] opacity-25 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-[oklch(0.7_0.12_230)] opacity-20 blur-3xl"
          aria-hidden
        />
        <div className="relative inline-flex w-fit rounded-2xl bg-white/95 px-4 py-3 shadow-lg">
          <img src="/logo.png" alt="Wellthyfy Lifestyle Ventures" className="h-12 w-auto" />
        </div>
        <div className="relative max-w-lg">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-[oklch(0.88_0.12_85)]">
            Outreach CRM
          </p>
          <h2 className="mt-3 text-3xl font-semibold leading-tight xl:text-4xl">{SENDER.tagline}</h2>
          <ul className="mt-8 grid gap-3 text-white/85">
            {HIGHLIGHTS.map((h) => (
              <li key={h} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[oklch(0.85_0.14_85)]" />
                {h}
              </li>
            ))}
          </ul>
        </div>
        <p className="relative text-sm text-white/60">
          {SENDER.name} · {SENDER.title}
        </p>
      </section>

      <section className="flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-sm">
          <img src="/logo.png" alt="Wellthyfy Lifestyle Ventures" className="mb-8 h-12 w-auto lg:hidden" />
          <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
          {description && <p className="mt-1.5 text-sm text-muted-foreground">{description}</p>}
          <div className="mt-8">{children}</div>
        </div>
      </section>
    </div>
  );
}
