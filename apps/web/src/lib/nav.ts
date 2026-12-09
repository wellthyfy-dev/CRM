import {
  BarChart3,
  Building2,
  CheckSquare,
  ClipboardList,
  FileText,
  GraduationCap,
  Inbox,
  KanbanSquare,
  LayoutDashboard,
  ListOrdered,
  Mail,
  Search,
  Settings,
  Users,
  type LucideIcon,
} from 'lucide-react';
import type { Role } from '@wellthyfy/shared';

export type NavGroup = 'Overview' | 'Prospecting' | 'Outreach' | 'Sales' | 'Admin';

export interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  roles: Role[];
  group: NavGroup;
}

export const NAV_GROUPS: NavGroup[] = ['Overview', 'Prospecting', 'Outreach', 'Sales', 'Admin'];

const ALL: Role[] = ['admin', 'researcher', 'viewer'];

export const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, roles: ALL, group: 'Overview' },
  { to: '/organisations', label: 'Organisations', icon: Building2, roles: ALL, group: 'Prospecting' },
  { to: '/pipeline', label: 'Pipeline', icon: KanbanSquare, roles: ALL, group: 'Prospecting' },
  {
    to: '/discovery',
    label: 'Discovery',
    icon: Search,
    roles: ['admin', 'researcher'],
    group: 'Prospecting',
  },
  { to: '/approvals', label: 'Approvals', icon: CheckSquare, roles: ['admin'], group: 'Outreach' },
  { to: '/emails', label: 'Emails', icon: Mail, roles: ALL, group: 'Outreach' },
  { to: '/queue', label: 'Queue', icon: ListOrdered, roles: ['admin'], group: 'Outreach' },
  { to: '/replies', label: 'Replies', icon: Inbox, roles: ALL, group: 'Outreach' },
  { to: '/proposals', label: 'Proposals', icon: FileText, roles: ALL, group: 'Sales' },
  { to: '/templates', label: 'Templates', icon: ClipboardList, roles: ALL, group: 'Sales' },
  { to: '/programmes', label: 'Programmes', icon: GraduationCap, roles: ALL, group: 'Sales' },
  { to: '/reports', label: 'Reports', icon: BarChart3, roles: ALL, group: 'Overview' },
  { to: '/settings', label: 'Settings', icon: Settings, roles: ['admin'], group: 'Admin' },
  { to: '/users', label: 'Users', icon: Users, roles: ['admin'], group: 'Admin' },
];

export function navFor(role: Role): NavItem[] {
  return NAV_ITEMS.filter((i) => i.roles.includes(role));
}

export function canAccess(path: string, role: Role): boolean {
  const item = NAV_ITEMS.filter((i) => i.to !== '/').find(
    (i) => path === i.to || path.startsWith(`${i.to}/`),
  );
  return item ? item.roles.includes(role) : true;
}
