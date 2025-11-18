'use client';

import { Button } from '@/components/ui/Button';
import { Plug, Plus } from 'lucide-react';

interface Integration {
  name: string;
  logo: React.ReactNode;
  connected: boolean;
}

const integrations: Integration[] = [
  { 
    name: 'Slack', 
    logo: (
      <div className="flex items-center justify-center w-8 h-8 rounded bg-gradient-to-br from-[#E01E5A] via-[#36C5F0] to-[#2EB67D]">
        <div className="w-6 h-6 bg-white rounded flex items-center justify-center font-bold text-[#E01E5A]">#</div>
      </div>
    ),
    connected: false 
  },
  { 
    name: 'Opsgenie', 
    logo: (
      <div className="flex items-center justify-center w-8 h-8 rounded bg-[#2684FF]">
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
          <circle cx="12" cy="8" r="3"/>
          <path d="M12 14c-4 0-7 2-7 4v2h14v-2c0-2-3-4-7-4z"/>
        </svg>
      </div>
    ),
    connected: false 
  },
  { 
    name: 'PagerDuty', 
    logo: (
      <div className="flex items-center justify-center w-8 h-8 rounded bg-[#06AC38]">
        <span className="text-white font-bold text-lg">P</span>
      </div>
    ),
    connected: false 
  },
  { 
    name: 'Datadog', 
    logo: (
      <div className="flex items-center justify-center w-8 h-8 rounded bg-[#632CA6]">
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
          <path d="M12 2L2 7v10c0 5.5 4.5 10 10 10s10-4.5 10-10V7l-10-5z"/>
        </svg>
      </div>
    ),
    connected: false 
  },
  { 
    name: 'New Relic', 
    logo: (
      <div className="flex items-center justify-center w-8 h-8 rounded bg-gradient-to-br from-[#00AC69] to-[#1CE783]">
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
          <path d="M12 2l3.5 7h7.5l-6 5.5 2.5 7.5-7.5-5.5-7.5 5.5 2.5-7.5-6-5.5h7.5z"/>
        </svg>
      </div>
    ),
    connected: false 
  },
  { 
    name: 'Prometheus', 
    logo: (
      <div className="flex items-center justify-center w-8 h-8 rounded bg-[#E6522C]">
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
          <circle cx="12" cy="12" r="8"/>
          <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="2" fill="none"/>
        </svg>
      </div>
    ),
    connected: false 
  },
  { 
    name: 'Microsoft Teams', 
    logo: (
      <div className="flex items-center justify-center w-8 h-8 rounded bg-[#5B5FC7]">
        <span className="text-white font-bold text-lg">T</span>
      </div>
    ),
    connected: false 
  },
];

export function IntegrationsSettings() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h2 className="text-lg font-normal mb-1">Integrations</h2>
      </div>

      {/* Integrations List */}
      <div className="space-y-3">
        {integrations.map((integration) => (
          <div
            key={integration.name}
            className="flex items-center justify-between p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              {integration.logo}
              <span className="font-normal text-sm">{integration.name}</span>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="gap-2 cursor-pointer"
            >
              <Plug className="h-4 w-4" />
              Connect
            </Button>
          </div>
        ))}
      </div>

      {/* Request Integration Button */}
      <div className="pt-4">
        <Button variant="ghost" size="sm" className="gap-2 cursor-pointer">
          <Plus className="h-4 w-4" />
          Request an integration
        </Button>
      </div>
    </div>
  );
}
