// Auto-generated types from your GraphQL schema
// Use a tool like graphql-codegen to generate these automatically

export interface Example {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt?: string;
}

export interface CreateExampleInput {
  name: string;
  description: string;
}

export interface UpdateExampleInput {
  name?: string;
  description?: string;
}

export interface GetExampleQueryVariables {
  id: string;
}

export interface GetExamplesQueryVariables {
  limit?: number;
  offset?: number;
}

export interface CreateExampleMutationVariables {
  input: CreateExampleInput;
}

export interface UpdateExampleMutationVariables {
  id: string;
  input: UpdateExampleInput;
}

export interface DeleteExampleMutationVariables {
  id: string;
}
