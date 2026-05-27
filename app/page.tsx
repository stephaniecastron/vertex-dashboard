"use client";
import {
  Activity,
  BarChart3,
  Bell,
  CreditCard,
  Home,
  Search,
  Settings,
  TrendingUp,
  Users,
} from "lucide-react";

const dashboardMetrics = [
  {
    title: "Revenue",
    value: "$48,240",
    change: "+12.5%",
  },
  {
    title: "Active Users",
    value: "8,421",
    change: "+8.2%",
  },
  {
    title: "Conversion Rate",
    value: "18.4%",
    change: "+4.3%",
  },
  {
    title: "Monthly Growth",
    value: "32.8%",
    change: "+10.1%",
  },
];

const recentCustomers = [
  {
    id: 1,
    name: "Sophia Bennett",
    email: "sophia@vertex.io",
    status: "Pro Plan",
  },
  {
    id: 2,
    name: "Daniel Carter",
    email: "daniel@vertex.io",
    status: "Enterprise",
  },
  {
    id: 3,
    name: "Emma Collins",
    email: "emma@vertex.io",
    status: "Growth",
  },
  {
    id: 4,
    name: "Michael Brooks",
    email: "michael@vertex.io",
    status: "Pro Plan",
  },
];

const navigationItems = [
  {
    label: "Dashboard",
    icon: Home,
  },
  {
    label: "Analytics",
    icon: BarChart3,
  },
  {
    label: "Customers",
    icon: Users,
  },
  {
    label: "Billing",
    icon: CreditCard,
  },
  {
    label: "Settings",
    icon: Settings,
  },
];

const revenueData = [
  { month: "Jan", revenue: 12000 },
  { month: "Feb", revenue: 19000 },
  { month: "Mar", revenue: 15000 },
  { month: "Apr", revenue: 28000 },
  { month: "May", revenue: 24000 },
  { month: "Jun", revenue: 34000 },
  { month: "Jul", revenue: 30000 },
  { month: "Aug", revenue: 41000 },
  { month: "Sep", revenue: 39000 },
  { month: "Oct", revenue: 46000 },
  { month: "Nov", revenue: 52000 },
  { month: "Dec", revenue: 61000 },
];

function SidebarNavigation() {
  return (
    <aside className="hidden w-72 border-r border-zinc-800/80 bg-[#14141a]/80 backdrop-blur-xl lg:flex lg:flex-col">
      <div className="flex min-h-[143px] items-center border-b border-zinc-800 px-8 py-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-violet-500/20 bg-violet-500/10 text-violet-400 shadow-[0_0_30px_rgba(139,92,246,0.15)]">
            <Activity className="h-5 w-5" />
          </div>

          <div>
            <h1 className="text-lg font-semibold tracking-tight">
              Vertex Dashboard
            </h1>
            <p className="text-sm text-zinc-400">
              SaaS Analytics Platform
            </p>
          </div>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-2 px-4 py-6">
        {navigationItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.label}
              className="group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-zinc-500 transition-all duration-300 hover:bg-violet-500/10 hover:text-white hover:shadow-[0_0_30px_rgba(139,92,246,0.12)]"
            >
              <Icon className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
              {item.label}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}

function DashboardMetricCard({
  title,
  value,
  change,
}: {
  title: string;
  value: string;
  change: string;
}) {
  return (
    <div className="group rounded-3xl border border-white/[0.06] bg-gradient-to-br from-white/[0.07] to-white/[0.03] p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:scale-[1.01] hover:border-violet-500/30 hover:from-violet-500/[0.08] hover:to-white/[0.05] hover:shadow-[0_0_40px_rgba(139,92,246,0.12)]">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-zinc-400">{title}</p>
          <h3 className="mt-3 text-3xl font-semibold tracking-tight transition-transform duration-300 group-hover:translate-x-0.5">
            {value}
          </h3>
        </div>

        <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-sm font-medium text-emerald-300">
          {change}
        </span>
      </div>
    </div>
  );
}

function RevenueOverviewCard() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/[0.06] bg-gradient-to-br from-white/[0.06] to-white/[0.03] p-8 backdrop-blur-xl shadow-[0_0_80px_rgba(0,0,0,0.16)]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(139,92,246,0.06),transparent_35%)]" />

      <div className="relative z-10 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-violet-400" />
            <p className="text-sm text-zinc-400">Revenue Overview</p>
          </div>

          <h2 className="mt-2 text-2xl font-semibold tracking-tight">
            Performance Analytics
          </h2>
        </div>

        <button className="rounded-xl border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm font-medium text-zinc-300 transition-all duration-300 hover:border-violet-500/30 hover:bg-zinc-700 hover:text-white">
          Export Report
        </button>
      </div>

      <div className="relative z-20 mt-8 overflow-hidden rounded-2xl border border-white/[0.04] bg-black/10 p-5">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(139,92,246,0.12),transparent_55%)] blur-3xl" />
        <div className="relative z-10 flex h-[260px] items-end justify-between gap-4 px-2 pt-4">
          {revenueData.map((item, index) => {
            const height = Math.max(item.revenue / 520, 52);

            return (
              <div
                key={item.month}
                className="group flex flex-1 flex-col items-center justify-end gap-3"
              >
                <div className="relative flex w-full items-end justify-center">
                  <div
                    className="w-full rounded-t-3xl bg-gradient-to-t from-violet-600 via-violet-500 to-fuchsia-400 shadow-[0_0_30px_rgba(139,92,246,0.25)] transition-all duration-300 group-hover:scale-y-105 group-hover:shadow-[0_0_50px_rgba(139,92,246,0.4)]"
                    style={{
                      height: `${height}px`,
                      opacity: index > 8 ? 1 : 0.8,
                    }}
                  />

                  <div className="absolute inset-x-0 top-0 h-10 rounded-full bg-white/10 blur-xl" />
                </div>

                <span className="text-xs font-medium text-zinc-500 transition-colors duration-300 group-hover:text-zinc-300">
                  {item.month}
                </span>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-white/[0.04] pt-4 text-sm text-zinc-500">
          <span>Monthly Revenue Growth</span>

          <div className="flex items-center gap-2 text-emerald-400">
            <TrendingUp className="h-4 w-4" />
            <span>+28.4% this year</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function RecentCustomersCard() {
  return (
    <section className="rounded-3xl border border-white/[0.06] bg-gradient-to-br from-white/[0.06] to-white/[0.03] p-8 backdrop-blur-xl shadow-[0_0_80px_rgba(0,0,0,0.16)]">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-zinc-400">Recent Customers</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight">
            Active Accounts
          </h2>
        </div>

        <button className="rounded-xl border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm font-medium text-zinc-300 transition-colors hover:bg-zinc-700 hover:text-white">
          View All
        </button>
      </div>

      <div className="mt-8 overflow-hidden rounded-2xl border border-zinc-800">
        <table className="w-full border-collapse text-left">
          <thead className="bg-zinc-900">
            <tr>
              <th className="px-6 py-4 text-sm font-medium text-zinc-500">
                Customer
              </th>
              <th className="px-6 py-4 text-sm font-medium text-zinc-500">
                Email
              </th>
              <th className="px-6 py-4 text-sm font-medium text-zinc-500">
                Plan
              </th>
            </tr>
          </thead>

          <tbody>
            {recentCustomers.map((customer) => (
              <tr
                key={customer.id}
                className="border-t border-zinc-800 transition-colors hover:bg-zinc-800/40"
              >
                <td className="px-6 py-5 font-medium text-white">
                  {customer.name}
                </td>

                <td className="px-6 py-5 text-zinc-400">
                  {customer.email}
                </td>

                <td className="px-6 py-5">
                  <span className="rounded-full bg-violet-500/10 px-3 py-1 text-sm font-medium text-violet-300">
                    {customer.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function DashboardHeader() {
  return (
    <header className="sticky top-0 z-20 flex min-h-[143px] flex-col gap-6 border-b border-zinc-800/80 bg-[#121218]/60 px-6 py-6 backdrop-blur-xl lg:flex-row lg:items-center lg:justify-between lg:px-10">
      <div>
        <p className="text-sm text-zinc-400">Welcome back</p>
        <h1 className="mt-2 bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-3xl font-semibold tracking-tight text-transparent">
          Analytics Overview
        </h1>
      </div>
      <div className="flex items-center gap-4">
        <button className="rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-white">
          Generate Report
        </button>

        <button className="flex h-11 w-11 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 text-zinc-400 transition-all duration-300 hover:border-violet-500/30 hover:text-white hover:shadow-[0_0_30px_rgba(139,92,246,0.15)]">
          <Search className="h-4 w-4" />
        </button>

        <button className="relative flex h-11 w-11 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 text-zinc-400 transition-all duration-300 hover:border-violet-500/30 hover:text-white hover:shadow-[0_0_30px_rgba(139,92,246,0.15)]">
          <Bell className="h-4 w-4" />

          <span className="absolute right-3 top-3 h-2 w-2 rounded-full bg-violet-500" />
        </button>

        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 text-sm font-semibold text-white shadow-[0_0_30px_rgba(139,92,246,0.35)]">
          SC
        </div>
      </div>
    </header>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#121218] bg-[radial-gradient(circle_at_top,rgba(139,92,246,0.22),transparent_32%)] text-zinc-100">
      <div className="flex min-h-screen">
        <SidebarNavigation />

        <main className="flex-1">
          <DashboardHeader />

          <div className="mx-auto max-w-[1600px] space-y-8 px-6 py-8 lg:px-10">
            <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {dashboardMetrics.map((metric) => (
                <DashboardMetricCard
                  key={metric.title}
                  title={metric.title}
                  value={metric.value}
                  change={metric.change}
                />
              ))}
            </section>

            <section className="grid gap-8 xl:grid-cols-[2fr_1fr]">
              <RevenueOverviewCard />

              <div className="rounded-3xl border border-violet-500/20 bg-gradient-to-br from-violet-500 via-purple-500 to-indigo-500 p-10 shadow-[0_0_100px_rgba(139,92,246,0.22)]">
                <p className="text-sm text-violet-100">
                  Enterprise Insights
                </p>

                <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-white">
                  Scale your SaaS operations with real-time analytics.
                </h2>

                <p className="mt-4 text-sm leading-7 text-violet-100/80">
                  Track customer growth, monitor revenue, and optimize
                  performance using a modern analytics dashboard.
                </p>

                <button className="mt-8 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-zinc-900 shadow-[0_10px_40px_rgba(255,255,255,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] hover:opacity-95">
                  Upgrade Plan
                </button>
              </div>
            </section>

            <RecentCustomersCard />
          </div>
        </main>
      </div>
    </div>
  );
}