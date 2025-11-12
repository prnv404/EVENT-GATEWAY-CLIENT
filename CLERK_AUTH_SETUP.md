# Clerk Authentication Setup for GraphQL

## Overview

The dashboard is now configured to automatically include Clerk JWT tokens (using the `backend-api` template) in all GraphQL requests.

## How It Works

### 1. Apollo Client Configuration

The Apollo Client (`src/lib/apollo-client.ts`) has been enhanced with:
- **Auth Link**: Automatically adds `Authorization: Bearer <token>` header to every GraphQL request
- **Token Template**: Uses Clerk's `backend-api` template for JWT tokens
- **Error Handling**: Logs authentication and network errors

### 2. Apollo Provider

The `ApolloProvider` component (`src/components/providers/apollo-provider.tsx`):
- Wraps the dashboard layout
- Uses Clerk's `useAuth()` hook to get the token
- Automatically refreshes tokens when needed
- Sets up the token getter function for Apollo Client

### 3. Dashboard Layout

The dashboard layout (`src/app/dashboard/layout.tsx`) wraps all pages with `ApolloProvider`, ensuring all GraphQL requests are authenticated.

## Usage in Components

### Example 1: Query Data with useQuery

```tsx
'use client';

import { useQuery } from '@apollo/client';
import { GET_SOURCES } from '@/graphql/sources';

export function SourcesList() {
  const { data, loading, error } = useQuery(GET_SOURCES);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div>
      {data.sources.map((source) => (
        <div key={source.id}>{source.name}</div>
      ))}
    </div>
  );
}
```

### Example 2: Create Data with useMutation

```tsx
'use client';

import { useMutation } from '@apollo/client';
import { CREATE_SOURCE, GET_SOURCES } from '@/graphql/sources';
import { useState } from 'react';

export function CreateSourceForm() {
  const [formData, setFormData] = useState({ name: '', type: 'WEBHOOK' });
  
  const [createSource, { loading }] = useMutation(CREATE_SOURCE, {
    // Refetch sources list after creating
    refetchQueries: [{ query: GET_SOURCES }],
    onCompleted: (data) => {
      console.log('Source created:', data.createSource);
      // Redirect or show success message
    },
    onError: (error) => {
      console.error('Error creating source:', error);
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    await createSource({
      variables: {
        input: {
          name: formData.name,
          type: formData.type,
          description: '',
        },
      },
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Creating...' : 'Create Source'}
      </button>
    </form>
  );
}
```

### Example 3: Update with Variables

```tsx
'use client';

import { useMutation } from '@apollo/client';
import { UPDATE_CONNECTION_RULES } from '@/graphql/connections';

export function ConnectionRulesConfig({ connectionId }: { connectionId: string }) {
  const [updateRules, { loading }] = useMutation(UPDATE_CONNECTION_RULES);

  const handleSave = async (rules: any) => {
    await updateRules({
      variables: {
        id: connectionId,
        rules: {
          retry: {
            enabled: rules.retry.enabled,
            maxAttempts: rules.retry.maxAttempts,
            strategy: rules.retry.strategy,
          },
          dlq: {
            enabled: rules.dlq.enabled,
          },
        },
      },
    });
  };

  return <button onClick={() => handleSave(rules)}>Save Rules</button>;
}
```

## GraphQL Queries Available

All queries are in `src/graphql/`:

### Sources (`sources.ts`)
- `GET_SOURCES` - List all sources
- `GET_SOURCE` - Get single source
- `CREATE_SOURCE` - Create new source
- `UPDATE_SOURCE` - Update source
- `DELETE_SOURCE` - Delete source

### Destinations (`destinations.ts`)
- `GET_DESTINATIONS` - List all destinations
- `GET_DESTINATION` - Get single destination
- `CREATE_DESTINATION` - Create new destination
- `UPDATE_DESTINATION` - Update destination
- `DELETE_DESTINATION` - Delete destination

### Connections (`connections.ts`)
- `GET_CONNECTIONS` - List all connections
- `GET_CONNECTION` - Get single connection with rules
- `CREATE_CONNECTION` - Create new connection
- `UPDATE_CONNECTION` - Update connection
- `UPDATE_CONNECTION_RULES` - Update connection rules
- `DELETE_CONNECTION` - Delete connection

## Backend Requirements

Your backend GraphQL server should:

1. **Verify JWT Token**: Extract and verify the Clerk JWT token from the `Authorization` header
2. **Use Clerk's Public Key**: Verify the token signature using Clerk's JWKS endpoint
3. **Extract User ID**: Get the user ID from the token claims
4. **Authorize Requests**: Ensure users can only access their own resources

### Example Backend Middleware (Node.js/Express)

```javascript
import { clerkClient } from '@clerk/clerk-sdk-node';

async function authenticateClerk(req, res, next) {
  const token = req.headers.authorization?.replace('Bearer ', '');
  
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }

  try {
    // Verify the token
    const payload = await clerkClient.verifyToken(token);
    
    // Add user ID to request
    req.userId = payload.sub;
    
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid token' });
  }
}

// Use in your GraphQL context
app.use('/graphql', authenticateClerk, graphqlHTTP({
  schema,
  context: (req) => ({
    userId: req.userId,
  }),
}));
```

## Clerk JWT Template Setup

In your Clerk Dashboard:

1. Go to **JWT Templates**
2. Create a template named `backend-api`
3. Add any custom claims you need
4. The token will be automatically used by the frontend

## Testing Authentication

```tsx
'use client';

import { useAuth } from '@clerk/nextjs';
import { useEffect } from 'react';

export function TestAuth() {
  const { getToken } = useAuth();

  useEffect(() => {
    const testToken = async () => {
      const token = await getToken({ template: 'backend-api' });
      console.log('Clerk Token:', token);
      
      // Decode to see claims (don't do this in production)
      if (token) {
        const payload = JSON.parse(atob(token.split('.')[1]));
        console.log('Token Payload:', payload);
      }
    };
    
    testToken();
  }, [getToken]);

  return <div>Check console for token</div>;
}
```

## Environment Variables

Make sure you have these in `.env.local`:

```bash
# Clerk Keys (from Clerk Dashboard)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...

# Backend GraphQL API
NEXT_PUBLIC_GRAPHQL_URL=http://localhost:4000/graphql
```

## Troubleshooting

### Token Not Being Sent
- Check that component is wrapped in `ApolloProvider`
- Verify Clerk is properly configured
- Check browser console for errors

### 401 Unauthorized Errors
- Verify backend is correctly verifying Clerk tokens
- Check that JWT template name matches (`backend-api`)
- Ensure Clerk keys are correct in backend

### Token Expired
- Clerk automatically refreshes tokens
- If issues persist, check Clerk session configuration

## Security Best Practices

1. **Never expose tokens**: Don't log tokens in production
2. **Use HTTPS**: Always use HTTPS in production
3. **Validate on backend**: Always verify tokens on the backend
4. **Scope permissions**: Use Clerk organizations/roles for fine-grained access
5. **Rate limiting**: Implement rate limiting on your backend

## Next Steps

1. Replace mock data in components with GraphQL queries
2. Implement error handling and loading states
3. Add optimistic updates for better UX
4. Set up GraphQL subscriptions for real-time updates (optional)
