import { useQuery, useMutation, QueryHookOptions, MutationHookOptions } from '@apollo/client';
import { DocumentNode } from 'graphql';

// Custom hook wrapper for queries with common options
export function useGraphQLQuery<TData = any, TVariables = any>(
  query: DocumentNode,
  options?: QueryHookOptions<TData, TVariables>,
) {
  return useQuery<TData, TVariables>(query, {
    errorPolicy: 'all',
    ...options,
  });
}

// Custom hook wrapper for mutations with common options
export function useGraphQLMutation<TData = any, TVariables = any>(
  mutation: DocumentNode,
  options?: MutationHookOptions<TData, TVariables>,
) {
  return useMutation<TData, TVariables>(mutation, {
    errorPolicy: 'all',
    ...options,
  });
}
