'use client';

import { useQuery, useMutation } from '@apollo/client';
import { GET_APPS, CREATE_APP } from '@/graphql/apps';
import { useWorkspace } from '@/contexts/workspace-context';
import { Check, ChevronsUpDown, Plus } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';

export function AppSelector() {
  const { currentApp, appId } = useWorkspace();
  const [isOpen, setIsOpen] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newAppName, setNewAppName] = useState('');

  const { data, refetch } = useQuery(GET_APPS);
  const [createApp] = useMutation(CREATE_APP, {
    onCompleted: () => {
      refetch();
      setIsCreating(false);
      setNewAppName('');
      setIsSubmitting(false);
    },
    onError: () => {
      setIsSubmitting(false);
    },
  });

  const apps = data?.apps || [];

  const handleSelectApp = (app: any) => {
    // Store selected app in localStorage
    localStorage.setItem('selectedAppId', app.id.toString());
    // Reload to apply new app context
    window.location.reload();
  };

  const handleCreateApp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAppName.trim() || isSubmitting) return;

    setIsSubmitting(true);
    
    await createApp({
      variables: {
        app: {
          name: newAppName,
          slug: newAppName.toLowerCase().replace(/\s+/g, '-'),
          description: '',
        },
      },
    });
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 rounded-lg border bg-card px-3 py-2 text-sm hover:bg-accent transition-colors min-w-[200px]"
      >
        <div className="flex-1 text-left">
          <div className="font-medium">{currentApp?.name || 'Select App'}</div>
          <div className="text-xs text-muted-foreground">
            {apps.length} {apps.length === 1 ? 'app' : 'apps'}
          </div>
        </div>
        <ChevronsUpDown className="h-4 w-4 text-muted-foreground" />
      </button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />

          {/* Dropdown */}
          <div className="absolute top-full left-0 mt-2 w-[280px] rounded-lg border bg-card shadow-lg z-50">
            <div className="p-2 border-b">
              <p className="text-xs font-semibold text-muted-foreground px-2 py-1">
                YOUR APPS
              </p>
            </div>

            <div className="max-h-[300px] overflow-y-auto p-2">
              {apps.map((app: any) => (
                <button
                  key={app.id}
                  onClick={() => handleSelectApp(app)}
                  className="w-full flex items-center justify-between rounded-md px-2 py-2 text-sm hover:bg-accent transition-colors"
                >
                  <div className="flex-1 text-left">
                    <div className="font-medium">{app.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {app.slug}
                    </div>
                  </div>
                  {app.id === appId && (
                    <Check className="h-4 w-4 text-primary" />
                  )}
                </button>
              ))}
            </div>

            <div className="p-2 border-t">
              {!isCreating ? (
                <button
                  onClick={() => setIsCreating(true)}
                  className="w-full flex items-center space-x-2 rounded-md px-2 py-2 text-sm hover:bg-accent transition-colors"
                >
                  <Plus className="h-4 w-4" />
                  <span>Create New App</span>
                </button>
              ) : (
                <form onSubmit={handleCreateApp} className="space-y-2">
                  <input
                    type="text"
                    placeholder="App name..."
                    value={newAppName}
                    onChange={(e) => setNewAppName(e.target.value)}
                    className="w-full rounded-md border bg-background px-3 py-2 text-sm"
                    autoFocus
                    disabled={isSubmitting}
                  />
                  <div className="flex items-center space-x-2">
                    <Button
                      type="submit"
                      size="sm"
                      className="flex-1"
                      disabled={!newAppName.trim() || isSubmitting}
                    >
                      {isSubmitting ? 'Creating...' : 'Create'}
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setIsCreating(false);
                        setNewAppName('');
                      }}
                      disabled={isSubmitting}
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
