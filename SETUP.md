# Quick Setup Guide

## 🚀 Getting Started

### 1. Install Dependencies

```bash
pnpm install
```

This will install all required packages including:
- Apollo Client & GraphQL
- Tailwind utilities (clsx, tailwind-merge)
- Next.js and React

### 2. Configure Environment

```bash
# Copy environment template
cp .env.example .env.local
```

Edit `.env.local` and set:
```env
NEXT_PUBLIC_GRAPHQL_URL=http://localhost:4000/graphql
```

**Important**: Make sure your GraphQL server is running at this URL.

### 3. Run Development Server

```bash
pnpm dev
```

Open http://localhost:3000

## 📝 Current Lint Errors

You'll see TypeScript errors before running `pnpm install`. These are expected:
- `Cannot find module '@apollo/client'` - Resolved after installation
- `Cannot find module 'clsx'` - Resolved after installation
- `Cannot find module 'tailwind-merge'` - Resolved after installation

**All errors will be resolved after running `pnpm install`.**

## 🏗️ Folder Structure

The project uses a scalable folder structure:

```
src/
├── app/          → Next.js pages and routes
├── components/   → React components (UI + features)
├── graphql/      → GraphQL operations (queries, mutations, fragments)
├── hooks/        → Custom React hooks
├── lib/          → Apollo Client and core libraries
├── types/        → TypeScript types
├── utils/        → Utility functions
└── constants/    → App constants and config
```

See `src/STRUCTURE.md` for detailed documentation.

## 🔧 GraphQL Usage

### Queries

```typescript
import { useGraphQLQuery } from '@/hooks';
import { GET_EXAMPLES } from '@/graphql/queries';

const { data, loading, error } = useGraphQLQuery(GET_EXAMPLES);
```

### Mutations

```typescript
import { useGraphQLMutation } from '@/hooks';
import { CREATE_EXAMPLE } from '@/graphql/mutations';

const [create, { loading }] = useGraphQLMutation(CREATE_EXAMPLE);
await create({ variables: { input: { name: 'Test' } } });
```

## 📦 Next Steps

1. **Update GraphQL Operations**: Edit files in `src/graphql/` to match your API
2. **Update Types**: Edit `src/types/graphql.ts` to match your schema
3. **Create Components**: Add new components in `src/components/`
4. **Add Routes**: Create new pages in `src/app/`

## 🔍 Useful Commands

```bash
pnpm dev          # Start development server
pnpm build        # Build for production
pnpm start        # Run production build
pnpm lint         # Run ESLint
```

## 📚 Resources

- [Project Structure Details](./src/STRUCTURE.md)
- [Next.js Docs](https://nextjs.org/docs)
- [Apollo Client Docs](https://www.apollographql.com/docs/react/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
