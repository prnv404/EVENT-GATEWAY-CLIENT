'use client';

import { ApolloProvider as BaseApolloProvider } from '@apollo/client';
import { useAuth } from '@clerk/nextjs';
import { apolloClient, setAuthToken } from '@/lib/apollo-client';
import { useEffect } from 'react';

/**
 * Apollo Provider with Clerk Authentication
 * Automatically sets up the Clerk token with "backend-api" template
 * for all GraphQL requests
 */
export function ApolloProvider({ children }: { children: React.ReactNode }) {
  const { getToken } = useAuth();

  useEffect(() => {
    // Set up the token getter function for Apollo Client
    // Uses the "backend-api" template as specified
    setAuthToken(async () => {
      try {
        return await getToken({ template: 'backend-api' });
      } catch (error) {
        console.error('Error getting Clerk token:', error);
        return null;
      }
    });
  }, [getToken]);

  return <BaseApolloProvider client={apolloClient}>{children}</BaseApolloProvider>;
}
