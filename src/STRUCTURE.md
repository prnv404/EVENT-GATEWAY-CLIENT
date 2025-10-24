# Project Structure

This document describes the scalable folder structure for the HakunaHook client application.

## 📁 Folder Organization

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
│
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   │   ├── Button.tsx
│   │   └── index.ts
│   └── features/         # Feature-specific components (create as needed)
│
├── graphql/              # GraphQL operations
│   ├── queries/          # GraphQL queries
│   │   └── index.ts
│   ├── mutations/        # GraphQL mutations
│   │   └── index.ts
│   └── fragments/        # Reusable GraphQL fragments
│       └── index.ts
│
├── hooks/                # Custom React hooks
│   ├── useGraphQL.ts     # GraphQL wrapper hooks
│   └── index.ts
│
├── lib/                  # Core libraries and configurations
│   ├── apollo-client.ts  # Apollo Client setup
│   └── apollo-provider.tsx # Apollo Provider wrapper
│
├── types/                # TypeScript type definitions
│   ├── graphql.ts        # GraphQL-related types
│   └── index.ts          # Central type exports
│
├── utils/                # Utility functions
│   ├── cn.ts            # Class name utility
│   └── index.ts
│
└── constants/            # Application constants
    └── index.ts          # Routes, endpoints, etc.
```

## 📚 Directory Details

### `/app` - Next.js App Router
- Contains all route-based pages and layouts
- Uses the Next.js 13+ App Router convention
- Each folder represents a route segment

### `/components`
- **`/ui`**: Generic, reusable UI components (buttons, inputs, cards, etc.)
- **`/features`**: Feature-specific components (e.g., auth forms, dashboards)
- Export components through `index.ts` for clean imports

### `/graphql`
- **`/queries`**: All GraphQL query operations
- **`/mutations`**: All GraphQL mutation operations
- **`/fragments`**: Reusable GraphQL fragments
- Use `gql` template literals from `@apollo/client`

### `/hooks`
- Custom React hooks for business logic
- Includes GraphQL wrapper hooks with error handling
- Export all hooks through `index.ts`

### `/lib`
- Core application libraries and third-party integrations
- Apollo Client configuration with error handling
- Provider components for context/state management

### `/types`
- TypeScript type definitions and interfaces
- GraphQL types (can be auto-generated with codegen)
- Shared types across the application

### `/utils`
- Pure utility functions
- Helper functions for common operations
- No React-specific code (use `/hooks` for that)

### `/constants`
- Application-wide constants
- API endpoints, routes, configuration values
- Use `as const` for type safety

## 🔧 Usage Examples

### Using GraphQL Queries

```typescript
'use client';

import { useGraphQLQuery } from '@/hooks';
import { GET_EXAMPLES } from '@/graphql/queries';
import { Example } from '@/types';

export function ExampleList() {
  const { data, loading, error } = useGraphQLQuery<{ examples: Example[] }>(
    GET_EXAMPLES,
    { variables: { limit: 10 } }
  );

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div>
      {data?.examples.map((example) => (
        <div key={example.id}>{example.name}</div>
      ))}
    </div>
  );
}
```

### Using GraphQL Mutations

```typescript
'use client';

import { useGraphQLMutation } from '@/hooks';
import { CREATE_EXAMPLE } from '@/graphql/mutations';
import { Button } from '@/components/ui';

export function CreateExample() {
  const [createExample, { loading }] = useGraphQLMutation(CREATE_EXAMPLE);

  const handleCreate = async () => {
    try {
      const { data } = await createExample({
        variables: {
          input: { name: 'New Example', description: 'Description' }
        }
      });
      console.log('Created:', data);
    } catch (error) {
      console.error('Error creating:', error);
    }
  };

  return (
    <Button onClick={handleCreate} disabled={loading}>
      {loading ? 'Creating...' : 'Create Example'}
    </Button>
  );
}
```

### Creating UI Components

```typescript
// src/components/ui/Card.tsx
import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/utils/cn';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'bordered';
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'rounded-lg p-6',
          variant === 'bordered' && 'border border-zinc-200',
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';

// Export from index.ts
export * from './Card';
```

### Using Constants

```typescript
import { API_ENDPOINTS, ROUTES } from '@/constants';

// Use in your code
const graphqlUrl = API_ENDPOINTS.GRAPHQL;
const homePath = ROUTES.HOME;
```

## 🚀 Best Practices

1. **Colocation**: Keep related files close together
2. **Index Exports**: Use `index.ts` for clean imports
3. **Type Safety**: Always define TypeScript types
4. **Naming**: Use PascalCase for components, camelCase for utilities
5. **GraphQL**: Organize by operation type (query/mutation)
6. **Testing**: Add `__tests__` folders alongside components
7. **Documentation**: Add JSDoc comments for complex logic

## 📦 Adding New Features

When adding a new feature:

1. Create feature folder in `/components/features/[feature-name]`
2. Add GraphQL operations in `/graphql/queries` or `/graphql/mutations`
3. Create custom hooks in `/hooks` if needed
4. Add types in `/types`
5. Export everything through index files

## 🔄 Auto-generating GraphQL Types

For production, consider using GraphQL Code Generator:

```bash
pnpm add -D @graphql-codegen/cli @graphql-codegen/typescript
```

Create `codegen.yml`:

```yaml
schema: http://localhost:4000/graphql
documents: 'src/graphql/**/*.ts'
generates:
  src/types/generated.ts:
    plugins:
      - typescript
      - typescript-operations
```

Run: `pnpm graphql-codegen`
