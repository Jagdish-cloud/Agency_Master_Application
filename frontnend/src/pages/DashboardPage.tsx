import { Building2, ShieldCheck, Users } from "lucide-react";
import type { ComponentType } from "react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { ErrorAlert } from "@/components/common/ErrorAlert";
import { PageHeader } from "@/components/common/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getStats, type Stats } from "@/services/statsService";

type StatCardProps = {
  label: string;
  value: number | "--";
  icon: ComponentType<{ className?: string }>;
};

function StatCard({ label, value, icon: Icon }: StatCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{label}</CardTitle>
        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-secondary text-muted-foreground">
          <Icon className="h-4 w-4" />
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-3xl font-semibold tracking-tight">{value}</p>
      </CardContent>
    </Card>
  );
}

export function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<unknown>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    getStats()
      .then((data) => {
        if (!cancelled) setStats(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Quick overview of organizations, admins, and contact persons."
        actions={
          <Button asChild>
            <Link to="/organizations/new">New Organization</Link>
          </Button>
        }
      />

      {error ? <ErrorAlert error={error} className="mb-4" /> : null}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          label="Organizations"
          value={loading || !stats ? "--" : stats.organizations}
          icon={Building2}
        />
        <StatCard
          label="Organization Admins"
          value={loading || !stats ? "--" : stats.admins}
          icon={ShieldCheck}
        />
        <StatCard
          label="Contact Persons"
          value={loading || !stats ? "--" : stats.contacts}
          icon={Users}
        />
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Get started</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p>This is a private, localhost-only admin tool. No login is required.</p>
          <p>
            Head to{" "}
            <Link to="/organizations" className="font-medium text-foreground underline">
              Organizations
            </Link>{" "}
            to create, edit, or delete records and manage their admins and contact persons.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
