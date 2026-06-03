import { Building2, LayoutDashboard, ShieldCheck } from "lucide-react";
import type { ComponentType } from "react";
import { NavLink, useMatch, useResolvedPath } from "react-router-dom";

import { cn } from "@/lib/utils";

type NavItem = {
  to: string;
  label: string;
  icon: ComponentType<{ className?: string }>;
  end?: boolean;
};

const NAV_ITEMS: NavItem[] = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/organizations", label: "Organizations", icon: Building2 },
];

function Item({ item }: { item: NavItem }) {
  const resolved = useResolvedPath(item.to);
  const match = useMatch({ path: resolved.pathname, end: item.end ?? false });
  const active = Boolean(match);

  return (
    <NavLink
      to={item.to}
      end={item.end}
      className={cn(
        "group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
        active
          ? "bg-primary text-primary-foreground shadow-sm"
          : "text-muted-foreground hover:bg-secondary hover:text-foreground",
      )}
    >
      <item.icon className="h-4 w-4 shrink-0" />
      <span className="truncate">{item.label}</span>
    </NavLink>
  );
}

export function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-border bg-card lg:block">
      <div className="flex h-16 items-center gap-2 border-b border-border px-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <ShieldCheck className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Private</p>
          <p className="truncate text-sm font-semibold">Mudhro Admin</p>
        </div>
      </div>
      <nav className="space-y-1 px-3 py-4">
        {NAV_ITEMS.map((item) => (
          <Item key={item.to} item={item} />
        ))}
      </nav>
    </aside>
  );
}
