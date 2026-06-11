import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { SiteHeader } from "@/components/layout/site-header";

export default function DashboardPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        <DashboardShell />
      </main>
    </div>
  );
}
