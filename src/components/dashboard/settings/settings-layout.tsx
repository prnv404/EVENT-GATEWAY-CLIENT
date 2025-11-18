'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { 
  Settings, 
  Key, 
  Shield, 
  Puzzle, 
  CreditCard,
  Package,
  Users,
  DollarSign,
  User
} from 'lucide-react';

interface SettingsLayoutProps {
  children: (activeTab: string) => React.ReactNode;
}

const projectNavigation = [
  { id: 'general', label: 'General', icon: Settings },
  { id: 'secrets', label: 'Secrets', icon: Key },
  { id: 'access-control', label: 'Access Control', icon: Shield },
  { id: 'integrations', label: 'Integrations', icon: Puzzle },
  { id: 'quotas', label: 'Quotas', icon: CreditCard },
];

const organizationNavigation = [
  { id: 'org-general', label: 'General', icon: Settings },
  { id: 'members', label: 'Members', icon: Users },
  { id: 'billing', label: 'Billing', icon: DollarSign },
  { id: 'plans', label: 'Plans', icon: Package },
];

const accountNavigation = [
  { id: 'profile', label: 'Profile', icon: User },
];

export function SettingsLayout({ children }: SettingsLayoutProps) {
  const [activeTab, setActiveTab] = useState('general');

  return (
    <div className="flex gap-8 h-full">
      {/* Sidebar Navigation */}
      <div className="w-64 flex-shrink-0">
        <div className="space-y-6">
          {/* Project Section */}
          <div>
            <h3 className="text-xs font-medium text-muted-foreground mb-2 px-3">
              Project
            </h3>
            <nav className="space-y-1">
              {projectNavigation.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={cn(
                    'w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-colors cursor-pointer',
                    activeTab === item.id
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Organization Section */}
          <div>
            <h3 className="text-xs font-medium text-muted-foreground mb-2 px-3">
              Organization
            </h3>
            <nav className="space-y-1">
              {organizationNavigation.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={cn(
                    'w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-colors cursor-pointer',
                    activeTab === item.id
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Account Section */}
          <div>
            <h3 className="text-xs font-medium text-muted-foreground mb-2 px-3">
              Account
            </h3>
            <nav className="space-y-1">
              {accountNavigation.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={cn(
                    'w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-colors cursor-pointer',
                    activeTab === item.id
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 min-w-0">
        {children(activeTab)}
      </div>
    </div>
  );
}
