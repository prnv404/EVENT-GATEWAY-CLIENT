'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import { GET_APPS, CREATE_APP } from '@/graphql/apps';
import type { AppModel } from '@/types/graphql-schema';

interface WorkspaceContextType {
  currentApp: AppModel | null;
  appId: number | null;
  loading: boolean;
  error: Error | null;
  refetchApp: () => void;
}

const WorkspaceContext = createContext<WorkspaceContextType | undefined>(
  undefined
);

/**
 * Workspace Provider
 * 
 * Manages a default "workspace" app for Hookdeck-like experience
 * - Automatically creates a workspace app if none exists
 * - Provides the current app_id for all queries
 * - UI appears flat (no app selection) but backend uses app_id
 */
export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const [currentApp, setCurrentApp] = useState<AppModel | null>(null);

  // Get all apps
  const {
    data: appsData,
    loading,
    error,
    refetch,
  } = useQuery(GET_APPS, {
    fetchPolicy: 'network-only',
  });

  // Create app mutation
  const [createApp] = useMutation(CREATE_APP);

  useEffect(() => {
    const initializeWorkspace = async () => {
      if (loading) return;

      const apps = appsData?.apps || [];

      if (apps.length === 0) {
        // No apps exist - create default workspace
        try {
          const { data } = await createApp({
            variables: {
              app: {
                name: 'My Workspace',
                slug: 'my-workspace',
                description: 'Default workspace for event management',
              },
            },
          });

          if (data?.create_app) {
            setCurrentApp(data.create_app);
            localStorage.setItem('selectedAppId', data.create_app.id.toString());
          }
        } catch (err) {
          console.error('Error creating workspace:', err);
        }
      } else {
        // Check if user has a selected app in localStorage
        const selectedAppId = localStorage.getItem('selectedAppId');
        
        if (selectedAppId) {
          const selectedApp = apps.find((app: AppModel) => app.id === parseInt(selectedAppId));
          if (selectedApp) {
            setCurrentApp(selectedApp);
            return;
          }
        }
        
        // Default to first app
        setCurrentApp(apps[0]);
        localStorage.setItem('selectedAppId', apps[0].id.toString());
      }
    };

    initializeWorkspace();
  }, [appsData, loading, createApp]);

  const value: WorkspaceContextType = {
    currentApp,
    appId: currentApp?.id || null,
    loading,
    error: error || null,
    refetchApp: refetch,
  };

  return (
    <WorkspaceContext.Provider value={value}>
      {children}
    </WorkspaceContext.Provider>
  );
}

/**
 * Hook to access workspace context
 * 
 * @example
 * const { appId } = useWorkspace();
 * const { data } = useQuery(GET_SOURCES, { variables: { app_id: appId } });
 */
export function useWorkspace() {
  const context = useContext(WorkspaceContext);

  if (context === undefined) {
    throw new Error('useWorkspace must be used within WorkspaceProvider');
  }

  return context;
}
