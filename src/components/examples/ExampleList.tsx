'use client';

import { useGraphQLQuery } from '@/hooks';
import { GET_EXAMPLES } from '@/graphql/queries';
import { Example } from '@/types';

interface ExamplesData {
  examples: Example[];
}

/**
 * Example component demonstrating GraphQL query usage
 * This is a reference implementation - modify for your needs
 */
export function ExampleList() {
  const { data, loading, error } = useGraphQLQuery<ExamplesData>(
    GET_EXAMPLES,
    {
      variables: { limit: 10, offset: 0 },
    }
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-zinc-600">Loading examples...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-lg bg-red-50 p-4 text-red-900 dark:bg-red-900/10 dark:text-red-400">
        <p className="font-semibold">Error loading examples</p>
        <p className="text-sm">{error.message}</p>
      </div>
    );
  }

  if (!data?.examples || data.examples.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-zinc-300 p-8 text-center dark:border-zinc-700">
        <p className="text-zinc-600 dark:text-zinc-400">No examples found</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
        Examples
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data.examples.map((example: Example) => (
          <div
            key={example.id}
            className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
          >
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
              {example.name}
            </h3>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              {example.description}
            </p>
            <p className="mt-4 text-xs text-zinc-500">
              Created: {new Date(example.createdAt).toLocaleDateString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
