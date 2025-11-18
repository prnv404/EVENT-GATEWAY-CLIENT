'use client';

import { SettingsLayout } from './settings-layout';
import { GeneralSettings } from './general-settings';
import { SecretsSettings } from './secrets-settings';
import { IntegrationsSettings } from './integrations-settings';
import { MembersSettings } from './members-settings';
import { BillingSettings } from './billing-settings';

export function SettingsView() {
  const renderContent = (activeTab: string) => {
    switch (activeTab) {
      case 'general':
        return <GeneralSettings />;
      case 'secrets':
        return <SecretsSettings />;
      case 'integrations':
        return <IntegrationsSettings />;
      case 'access-control':
        return (
          <div className="space-y-4">
            <h1 className="text-2xl font-bold">Access Control</h1>
            <p className="text-muted-foreground">Coming soon...</p>
          </div>
        );
      case 'quotas':
        return (
          <div className="space-y-4">
            <h1 className="text-2xl font-bold">Quotas</h1>
            <p className="text-muted-foreground">Coming soon...</p>
          </div>
        );
      case 'org-general':
        return (
          <div className="space-y-4">
            <h1 className="text-2xl font-bold">Organization Settings</h1>
            <p className="text-muted-foreground">Coming soon...</p>
          </div>
        );
      case 'members':
        return <MembersSettings />;
      case 'billing':
        return <BillingSettings />;
      case 'plans':
        return (
          <div className="space-y-4">
            <h1 className="text-2xl font-bold">Plans</h1>
            <p className="text-muted-foreground">Coming soon...</p>
          </div>
        );
      case 'profile':
        return (
          <div className="space-y-4">
            <h1 className="text-2xl font-bold">Profile</h1>
            <p className="text-muted-foreground">Coming soon...</p>
          </div>
        );
      default:
        return <GeneralSettings />;
    }
  };

  return (
    <SettingsLayout>
      {renderContent}
    </SettingsLayout>
  );
}
