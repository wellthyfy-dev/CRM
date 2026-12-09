import Link from 'next/link';
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CalendarClock,
  CheckCircle2,
  FileText,
  Handshake,
  Inbox,
  Mail,
  MailCheck,
  PenLine,
  Send,
  Trophy,
  UserCheck,
  type LucideIcon,
} from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { SEGMENT_LABELS, STAGE_LABELS, type Segment, type Stage } from '@wellthyfy/shared';
import { PageHeader } from '@/components/layout/AppShell';
import { IstDate, StageBadge } from '@/components/common';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { api, qs } from '@/lib/api';
import { useRole } from '@/lib/auth';
import type { OrganisationRow, Paged } from '@/lib/types';

interface Dashboard {
  totals: Record<
    | 'organisations'
    | 'verifiedContacts'
    | 'approved'
    | 'drafted'
    | 'sent'
    | 'replied'
    | 'meetings'
    | 'proposals'
    | 'confirmed'
    | 'lost',
    number
  >;
  emails: { pendingApproval: number; sent: number; titanDrafts: number };
  replies: { total: number; unhandled: number };
  followUps: { dueToday: number; overdue: number };
  funnel: { stage: Stage; count: number }[];
  split: {
    byType: { college_university: number; company: number };
    bySegment: { segment: Segment; orgType: string; count: number }[];
  };
}

const TILES: { key: keyof Dashboard['totals']; label: string; icon: LucideIcon; tone: string }[] = [
  { key: 'organisations', label: 'Organisations', icon: Building2, tone: 'bg-emerald-50 text-emerald-700' },
  { key: 'verifiedContacts', label: 'Verified contacts', icon: UserCheck, tone: 'bg-sky-50 text-sky-700' },
  { key: 'approved', label: 'Approved', icon: BadgeCheck, tone: 'bg-teal-50 text-teal-700' },
  { key: 'drafted', label: 'Drafted', icon: PenLine, tone: 'bg-slate-100 text-slate-700' },
  { key: 'sent', label: 'Sent', icon: Send, tone: 'bg-emerald-50 text-emerald-700' },
  { key: 'replied', label: 'Replied', icon: MailCheck, tone: 'bg-amber-50 text-amber-700' },
  { key: 'meetings', label: 'Meetings', icon: Handshake, tone: 'bg-violet-50 text-violet-700' },
  { key: 'proposals', label: 'Proposals', icon: FileText, tone: 'bg-orange-50 text-orange-700' },
  { key: 'confirmed', label: 'Confirmed', icon: Trophy, tone: 'bg-yellow-50 text-yellow-700' },
];

// Single-hue sequential scale for the funnel; two categorical hues for the college/company split.
const PRIMARY = '#2e7d32';
const SPLIT_COLORS = ['#2e7d32', '#c48a00'];

function FollowUpList({ due }: { due: 'today' | 'overdue' }) {
  const q = useQuery({
    queryKey: ['organisations', { due }],
    queryFn: () =>
      api<Paged<OrganisationRow>>(
        `/api/organisations${qs({ due, pageSize: 10, sort: 'next_follow_up_at', dir: 'asc' })}`,
      ),
  });
  return (
    <Card>
      <CardHeader>
        <CardTitle>{due === 'today' ? 'Due today' : 'Overdue'}</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-1 text-sm">
        {q.data?.items.length === 0 && (
          <p className="text-muted-foreground">Nothing {due === 'today' ? 'due today' : 'overdue'}.</p>
        )}
        {q.data?.items.map((o) => (
          <div key={o.id} className="flex items-center justify-between gap-2">
            <Link href={`/organisations/${o.id}`} className="truncate text-primary hover:underline">
              {o.name}
            </Link>
            <span className="flex shrink-0 items-center gap-2 text-xs text-muted-foreground">
              <StageBadge stage={o.stage} />
              <IstDate value={o.nextFollowUpAt} time={false} />
            </span>
          </div>
        ))}
        {(q.data?.total ?? 0) > 10 && (
          <Link className="text-xs text-primary hover:underline" href={`/organisations?due=${due}`}>
            View all {q.data?.total}
          </Link>
        )}
      </CardContent>
    </Card>
  );
}

function ActionCard({
  href,
  icon: Icon,
  count,
  label,
  tone,
}: {
  href: string;
  icon: LucideIcon;
  count: number;
  label: string;
  tone: string;
}) {
  return (
    <Link
      href={href}
      className="group flex items-center gap-4 rounded-xl border border-border/70 bg-card p-4 shadow-[0_1px_2px_rgba(16,40,24,0.04)] transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
    >
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm ${tone}`}
      >
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-2xl font-semibold leading-tight tabular-nums">{count}</div>
        <div className="truncate text-sm text-muted-foreground">{label}</div>
      </div>
      <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
    </Link>
  );
}

export function DashboardPage() {
  const { isAdmin } = useRole();
  const { data } = useQuery({ queryKey: ['dashboard'], queryFn: () => api<Dashboard>('/api/dashboard') });
  if (!data) return <p className="text-sm text-muted-foreground">Loading…</p>;
  const funnel = data.funnel
    .filter((f) => !['lost', 'on_hold'].includes(f.stage))
    .map((f) => ({ ...f, label: STAGE_LABELS[f.stage] }));
  const split = [
    { name: 'Colleges / universities', value: data.split.byType.college_university },
    { name: 'Companies', value: data.split.byType.company },
  ];
  const segments = [...data.split.bySegment]
    .sort((a, b) => b.count - a.count)
    .map((s) => ({ ...s, label: SEGMENT_LABELS[s.segment] }));

  return (
    <div className="grid gap-4">
      <PageHeader title="Dashboard" description="Outreach at a glance (SAMPLE- records excluded)" />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {isAdmin && (
          <ActionCard
            href="/approvals"
            icon={CheckCircle2}
            count={data.emails.pendingApproval}
            label="awaiting approval"
            tone="from-emerald-600 to-green-700"
          />
        )}
        <ActionCard
          href="/replies"
          icon={Inbox}
          count={data.replies.unhandled}
          label="replies need attention"
          tone="from-amber-500 to-orange-600"
        />
        <ActionCard
          href="/organisations?due=today"
          icon={CalendarClock}
          count={data.followUps.dueToday}
          label="follow-ups due today"
          tone="from-sky-500 to-blue-600"
        />
        <ActionCard
          href="/organisations?due=overdue"
          icon={Mail}
          count={data.followUps.overdue}
          label="overdue"
          tone="from-rose-500 to-red-600"
        />
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 2xl:grid-cols-9">
        {TILES.map((t) => (
          <Card key={t.key} className="transition-shadow hover:shadow-md">
            <CardContent className="flex items-center gap-3 p-4">
              <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${t.tone}`}>
                <t.icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="truncate text-xs text-muted-foreground">{t.label}</div>
                <div className="text-xl font-semibold tabular-nums" data-testid={`tile-${t.key}`}>
                  {data.totals[t.key]}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid gap-4 xl:grid-cols-[2fr_1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Organisations by current stage</CardTitle>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer>
              <BarChart data={funnel} layout="vertical" margin={{ left: 40 }}>
                <CartesianGrid horizontal={false} strokeDasharray="3 3" />
                <XAxis type="number" allowDecimals={false} />
                <YAxis type="category" dataKey="label" width={120} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="count" fill={PRIMARY} radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Colleges vs companies</CardTitle>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={split} dataKey="value" nameKey="name" innerRadius={50} outerRadius={90} label>
                  {split.map((_s, i) => (
                    <Cell key={i} fill={SPLIT_COLORS[i]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-4 text-xs">
              {split.map((s, i) => (
                <span key={s.name} className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full" style={{ background: SPLIT_COLORS[i] }} /> {s.name}:{' '}
                  {s.value}
                </span>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <FollowUpList due="today" />
        <FollowUpList due="overdue" />
        <Card>
          <CardHeader>
            <CardTitle>By segment</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-2.5 text-sm">
            {segments.map((s) => {
              const max = Math.max(1, ...segments.map((x) => x.count));
              return (
                <div key={s.segment} className="grid gap-1">
                  <div className="flex justify-between">
                    <span>{s.label}</span>
                    <span className="font-medium tabular-nums">{s.count}</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${(s.count / max) * 100}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
