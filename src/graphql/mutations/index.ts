import { gql } from '@apollo/client';

// Example mutation - replace with your actual mutations
export const CREATE_EXAMPLE = gql`
  mutation CreateExample($input: CreateExampleInput!) {
    createExample(input: $input) {
      id
      name
      description
      createdAt
    }
  }
`;

export const UPDATE_EXAMPLE = gql`
  mutation UpdateExample($id: ID!, $input: UpdateExampleInput!) {
    updateExample(id: $id, input: $input) {
      id
      name
      description
      updatedAt
    }
  }
`;

export const DELETE_EXAMPLE = gql`
  mutation DeleteExample($id: ID!) {
    deleteExample(id: $id) {
      success
      message
    }
  }
`;
