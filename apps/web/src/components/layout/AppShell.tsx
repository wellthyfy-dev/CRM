import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LogOut, Menu, X } from 'lucide-react';
import { SENDER } from '@wellthyfy/shared';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/lib/auth';
import { NAV_GROUPS, navFor } from '@/lib/nav';
import { cn } from '@/lib/utils';

export function AppShell({ children }: { children: React.ReactNode }) {
  const { me } = useAuth();
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  // Close the mobile menu after navigating.
  React.useEffect(() => setOpen(false), [pathname]);

  if (!me) return null;
  return (
    <div className="flex min-h-screen">
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r bg-sidebar/90 backdrop-blur lg:flex">
        <Sidebar pathname={pathname} />
      </aside>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            className="absolute inset-0 bg-black/30 backdrop-blur-[1px]"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          />
          <aside className="relative flex h-full w-72 max-w-[85vw] flex-col bg-sidebar shadow-xl">
            <button
              className="absolute right-3 top-3 rounded-md p-1.5 text-muted-foreground hover:bg-muted"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            >
              <X className="h-5 w-5" />
            </button>
            <Sidebar pathname={pathname} />
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile top bar */}
        <header className="sticky top-0 z-30 flex items-center gap-3 border-b bg-card/90 px-4 py-2.5 backdrop-blur lg:hidden">
          <button
            className="rounded-md p-1.5 text-muted-foreground hover:bg-muted"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </button>
          <img src="/logo.png" alt="Wellthyfy" className="h-8 w-auto" />
        </header>
        <main className="mx-auto w-full max-w-[1600px] min-w-0 flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

function Sidebar({ pathname }: { pathname: string }) {
  const { me, signOut, emailMode } = useAuth();
  if (!me) return null;
  const items = navFor(me.role);
  const name = me.fullName || me.email || 'User';
  return (
    <>
      <div className="px-5 pb-3 pt-5">
        <img src="/logo.png" alt={SENDER.company} className="h-11 w-auto" />
        <div className="mt-2 text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
          Outreach CRM
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 pb-4" aria-label="Main">
        {NAV_GROUPS.map((group) => {
          const groupItems = items.filter((i) => i.group === group);
          if (!groupItems.length) return null;
          return (
            <div key={group} className="mt-4 first:mt-1">
              <div className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/80">
                {group}
              </div>
              <div className="grid gap-0.5">
                {groupItems.map((item) => {
                  const active = isNavActive(item.to, pathname);
                  return (
                    <Link
                      key={item.to}
                      href={item.to}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground',
                        active &&
                          'bg-primary font-medium text-primary-foreground shadow-sm hover:bg-primary hover:text-primary-foreground',
                      )}
                    >
                      <item.icon
                        className={cn(
                          'h-[18px] w-[18px] shrink-0 text-muted-foreground/80 transition-colors group-hover:text-accent-foreground',
                          active && 'text-brand-gold group-hover:text-brand-gold',
                        )}
                      />
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>

      <div className="border-t p-3">
        <div className="flex items-center gap-3 rounded-xl bg-muted/70 p-2.5">
          <div
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-brand-blue text-sm font-semibold text-white"
            aria-hidden
          >
            {initials(name)}
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-medium" data-testid="current-user">
              {name}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <span className="capitalize" data-testid="current-role">
                {me.role}
              </span>
              {emailMode && (
                <span
                  className={cn(
                    'inline-flex items-center gap-1 rounded-full px-1.5 py-px text-[10px] font-semibold uppercase tracking-wide',
                    emailMode === 'live' ? 'bg-red-100 text-red-700' : 'bg-brand-gold-soft text-amber-800',
                  )}
                  title={
                    emailMode === 'live'
                      ? 'Approved emails are really sent'
                      : 'Dry run: emails are logged, not sent'
                  }
                >
                  <span
                    className={cn(
                      'h-1.5 w-1.5 rounded-full',
                      emailMode === 'live' ? 'bg-red-500' : 'bg-amber-500',
                    )}
                  />
                  {emailMode === 'live' ? 'LIVE email' : 'dry run'}
                </span>
              )}
            </div>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="mt-2 w-full justify-start text-muted-foreground"
          onClick={() => void signOut()}
        >
          <LogOut /> Sign out
        </Button>
      </div>
    </>
  );
}

function initials(name: string): string {
  const parts = name
    .replace(/@.*/, '')
    .split(/[\s._-]+/)
    .filter(Boolean);
  return ((parts[0]?.[0] ?? '') + (parts[1]?.[0] ?? '')).toUpperCase() || 'U';
}

function isNavActive(to: string, pathname: string): boolean {
  if (to === '/') return pathname === '/';
  return pathname === to || pathname.startsWith(`${to}/`);
}

export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        {description && <p className="mt-1 max-w-3xl text-sm text-muted-foreground">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}
