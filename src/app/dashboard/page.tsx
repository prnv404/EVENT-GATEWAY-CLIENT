import { StatsCards } from '../../components/dashboard/stats-cards';
import { RecentActivity } from '../../components/dashboard/recent-activity';
import { QuickActions } from '../../components/dashboard/quick-actions';
import { DashboardOverview } from '../../components/dashboard/overview';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back! Here's an overview of your event infrastructure.
        </p>
      </div>

      {/* Stats Cards */}
      <StatsCards />

      {/* Quick Actions */}
      <QuickActions />

      {/* Overview Sections */}
      <DashboardOverview />

      {/* Recent Activity */}
      <RecentActivity />
    </div>
  );
}
