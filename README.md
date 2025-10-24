# HakunaHook Client

A production-ready Next.js application with optimized configuration, security headers, and modern best practices.

## Features

- ✅ **Next.js 16** - Latest App Router with React Server Components
- ✅ **TypeScript** - Type-safe development
- ✅ **GraphQL with Apollo Client** - Full GraphQL integration with error handling
- ✅ **Scalable Folder Structure** - Organized by feature and concern
- ✅ **Tailwind CSS v4** - Modern utility-first CSS framework
- ✅ **Security Headers** - Pre-configured production security headers
- ✅ **SEO Optimized** - Complete metadata and Open Graph configuration
- ✅ **Performance** - Image optimization and compression enabled
- ✅ **Environment Variables** - Structured configuration management

## Getting Started

### Prerequisites

- Node.js 18+ or 20+
- pnpm (recommended), npm, or yarn

### Installation

1. Clone the repository and navigate to the client directory:

```bash
cd client
```

2. Install dependencies:

```bash
pnpm install
# or
npm install
# or
yarn install
```

3. Set up environment variables:

```bash
# Copy the example environment file
cp .env.example .env.local

# Edit .env.local with your configuration
# Make sure to set NEXT_PUBLIC_GRAPHQL_URL to your GraphQL endpoint
```

4. **Important:** Verify the GraphQL endpoint is accessible at the URL specified in `.env.local`

### Development

Run the development server:

```bash
pnpm dev
# or
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) to see your application.

The page auto-reloads when you edit files. Start by modifying `app/page.tsx`.

## Building for Production

### Build the application

```bash
pnpm build
# or
npm run build
# or
yarn build
```

### Run production build locally

```bash
pnpm start
# or
npm start
# or
yarn start
```

## Production Configuration

The app is pre-configured with production best practices:

### Security Headers

- Strict-Transport-Security (HSTS)
- X-Frame-Options
- X-Content-Type-Options
- X-XSS-Protection
- Referrer-Policy

### Performance Optimizations

- React Strict Mode enabled
- Automatic compression
- Image optimization configured
- Powered-by header removed

### Environment Variables

Key environment variables (defined in `.env.example`):

- `NEXT_PUBLIC_APP_URL` - Your application URL
- `NEXT_PUBLIC_APP_NAME` - Application name
- `NEXT_PUBLIC_GRAPHQL_URL` - GraphQL API endpoint (default: http://localhost:4000/graphql)

### GraphQL Setup

The app is configured with Apollo Client for GraphQL:

- **Apollo Client**: Configured in `src/lib/apollo-client.ts`
- **Error Handling**: Automatic error logging and handling
- **Cache Management**: InMemoryCache with type policies
- **Custom Hooks**: `useGraphQLQuery` and `useGraphQLMutation` wrappers

Example GraphQL usage is provided in `src/components/examples/ExampleList.tsx`.

## Deployment

### Vercel (Recommended)

Deploy with one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

Or using Vercel CLI:

```bash
pnpm dlx vercel
```

### Other Platforms

Build the production bundle and deploy the `.next` folder:

```bash
pnpm build
```

Supported platforms:
- **Vercel** - Zero configuration
- **Netlify** - Use `next.config.ts` output: 'standalone'
- **Docker** - Create a Dockerfile with Node.js
- **AWS/Azure/GCP** - Deploy as Node.js application

### Environment Variables in Production

Remember to set all required environment variables in your deployment platform:

1. Copy values from `.env.example`
2. Set them in your platform's environment configuration
3. Update `NEXT_PUBLIC_APP_URL` to your production domain

## Project Structure

```
client/
├── src/
│   ├── app/             # Next.js App Router
│   │   ├── layout.tsx   # Root layout with Apollo provider
│   │   ├── page.tsx     # Home page
│   │   └── globals.css  # Global styles
│   ├── components/      # React components
│   │   ├── ui/         # Reusable UI components
│   │   └── examples/   # Example components
│   ├── graphql/        # GraphQL operations
│   │   ├── queries/    # GraphQL queries
│   │   ├── mutations/  # GraphQL mutations
│   │   └── fragments/  # Reusable fragments
│   ├── hooks/          # Custom React hooks
│   ├── lib/            # Core libraries (Apollo Client)
│   ├── types/          # TypeScript type definitions
│   ├── utils/          # Utility functions
│   ├── constants/      # Application constants
│   └── STRUCTURE.md    # Detailed structure documentation
├── public/             # Static assets
├── next.config.ts      # Next.js configuration
├── tsconfig.json       # TypeScript configuration
└── .env.example        # Environment variables template
```

See `src/STRUCTURE.md` for detailed documentation on the folder structure and usage patterns.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Next.js Deployment Guide](https://nextjs.org/docs/app/building-your-application/deploying)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## License

This project is part of the HakunaHook ecosystem.
