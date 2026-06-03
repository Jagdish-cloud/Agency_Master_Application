import { LockKeyhole } from "lucide-react";

export function Topbar() {
  return (
    <header className="flex h-16 items-center justify-between border-b border-border bg-card px-6">
      <div>
        <h1 className="text-base font-semibold">Mudhro Private Admin</h1>
        <p className="text-xs text-muted-foreground">Localhost-only — single private user</p>
      </div>
      <div className="flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 text-xs text-muted-foreground">
        <LockKeyhole className="h-3.5 w-3.5" />
        <span>127.0.0.1</span>
      </div>
    </header>
  );
}
