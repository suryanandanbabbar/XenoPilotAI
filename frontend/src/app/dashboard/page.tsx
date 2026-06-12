"use client";

import { useQuery } from "@tanstack/react-query";
import { DollarSign, Package, TrendingUp, Users } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { useAuthGuard } from "@/hooks/use-auth-guard";
import { dashboardStats } from "@/lib/api/crm";
import { money } from "@/lib/format";

export default function DashboardPage() {
  useAuthGuard();
  const { data, isLoading } = useQuery({ queryKey: ["dashboard-stats"], queryFn: dashboardStats });
  const cards = [
    { label: "Total Customers", value: data?.totalCustomers ?? 0, icon: Users },
    { label: "Total Orders", value: data?.totalOrders ?? 0, icon: Package },
    { label: "Revenue", value: money(data?.revenue), icon: DollarSign },
    { label: "Average Order Value", value: money(data?.averageOrderValue), icon: TrendingUp }
  ];

  return (
    <AppShell title="Dashboard" eyebrow="CRM Core">
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <div key={card.label} className="rounded-lg border bg-card p-5">
            <card.icon className="h-5 w-5 text-primary" />
            <p className="mt-4 text-sm text-muted-foreground">{card.label}</p>
            <p className="mt-1 text-2xl font-semibold">{isLoading ? "-" : card.value}</p>
          </div>
        ))}
      </section>
      <section className="mt-6 rounded-lg border bg-card p-6">
        <h2 className="text-lg font-semibold">Revenue Operations Snapshot</h2>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Core CRM data is live. Customer, order, and segment modules are available from the sidebar.
        </p>
      </section>
    </AppShell>
  );
}
