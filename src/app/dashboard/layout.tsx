import { DashboardSidebar } from '../../components/dashboard/sidebar';
import { DashboardHeader } from '../../components/dashboard/header';
import { ApolloProvider } from '../../components/providers/apollo-provider';
import { WorkspaceProvider } from '../../contexts/workspace-context';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ApolloProvider>
      <WorkspaceProvider>
        <div className="flex h-screen bg-background">
          {/* Sidebar */}
          <DashboardSidebar />

          {/* Main Content Area */}
          <div className="flex flex-1 flex-col overflow-hidden">
            {/* Header */}
            <DashboardHeader />

            {/* Page Content */}
            <main className="flex-1 overflow-y-auto p-6">{children}</main>
          </div>
        </div>
      </WorkspaceProvider>
    </ApolloProvider>
  );
}
