import { gql } from '@apollo/client';

// Example query - replace with your actual queries
export const GET_EXAMPLE = gql`
  query GetExample($id: ID!) {
    example(id: $id) {
      id
      name
      description
      createdAt
    }
  }
`;

export const GET_EXAMPLES = gql`
  query GetExamples($limit: Int, $offset: Int) {
    examples(limit: $limit, offset: $offset) {
      id
      name
      description
      createdAt
    }
  }
`;
