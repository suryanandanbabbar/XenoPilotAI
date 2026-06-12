"use client";

import { useQuery } from "@tanstack/react-query";
import { DollarSign, Package, TrendingUp, Users, Sparkles, Megaphone, UserPlus, ShoppingCart, Layers3 } from "lucide-react";
import Link from "next/link";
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

  const quickActions = [
    { label: "New Customer", icon: UserPlus, href: "/customers" },
    { label: "New Order", icon: ShoppingCart, href: "/orders" },
    { label: "New Segment", icon: Layers3, href: "/segments" },
    { label: "Campaigns", icon: Megaphone, href: "/campaigns" },
    { label: "AI Audience", icon: Sparkles, href: "/ai-audience" }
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

      <section className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="rounded-lg border bg-card p-6">
          <h2 className="text-lg font-semibold">Revenue Operations Snapshot</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Core CRM services are operational. Customer, Orders, Segments, Campaigns and AI modules are available.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="rounded-md border p-4">
              <p className="text-sm text-muted-foreground">Customer Base</p>
              <p className="mt-1 text-xl font-semibold">{data?.totalCustomers ?? 0}</p>
            </div>

            <div className="rounded-md border p-4">
              <p className="text-sm text-muted-foreground">Order Volume</p>
              <p className="mt-1 text-xl font-semibold">{data?.totalOrders ?? 0}</p>
            </div>

            <div className="rounded-md border p-4">
              <p className="text-sm text-muted-foreground">Revenue</p>
              <p className="mt-1 text-xl font-semibold">{money(data?.revenue)}</p>
            </div>

            <div className="rounded-md border p-4">
              <p className="text-sm text-muted-foreground">Avg Order Value</p>
              <p className="mt-1 text-xl font-semibold">{money(data?.averageOrderValue)}</p>
            </div>
          </div>
        </div>

        <div className="rounded-lg border bg-card p-6">
          <h2 className="text-lg font-semibold">Quick Actions</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Frequently used CRM workflows.
          </p>

          <div className="mt-6 grid gap-3">
            {quickActions.map((action) => (
              <Link
                key={action.label}
                href={action.href}
                className="flex items-center justify-between rounded-md border p-4 hover:bg-muted/50"
              >
                <div className="flex items-center gap-3">
                  <action.icon className="h-4 w-4" />
                  <span>{action.label}</span>
                </div>
                <span className="text-sm text-muted-foreground">Open</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-6 rounded-lg border bg-card p-6">
        <h2 className="text-lg font-semibold">System Overview</h2>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <div className="rounded-md border p-4">
            <p className="text-sm text-muted-foreground">Customers</p>
            <p className="mt-2 font-medium">Manage customer profiles and demographics.</p>
          </div>

          <div className="rounded-md border p-4">
            <p className="text-sm text-muted-foreground">Campaigns & AI</p>
            <p className="mt-2 font-medium">Create campaigns and generate audiences using Groq-powered AI.</p>
          </div>

          <div className="rounded-md border p-4">
            <p className="text-sm text-muted-foreground">Analytics</p>
            <p className="mt-2 font-medium">Track performance, engagement and revenue metrics.</p>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
