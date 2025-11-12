import { gql } from '@apollo/client';

/**
 * GraphQL queries and mutations for Sources
 * Matches backend schema exactly
 */

// Query to get all sources for an app
export const GET_SOURCES = gql`
  query GetSources($app_id: Int!) {
    sources(app_id: $app_id) {
      id
      app_id
      name
      description
      type
      url
      uuid
      config
      authenticated
      createdAt
      updatedAt
      disabledAt
    }
  }
`;

// Query to get a single source
export const GET_SOURCE = gql`
  query GetSource($id: Int!) {
    source(id: $id) {
      id
      app_id
      name
      description
      type
      url
      uuid
      config
      authenticated
      createdAt
      updatedAt
      disabledAt
    }
  }
`;

// Mutation to create a source
export const CREATE_SOURCE = gql`
  mutation CreateSource($source: CreateSourceDto!) {
    create_source(source: $source) {
      id
      app_id
      name
      type
      url
      uuid
      config
      createdAt
    }
  }
`;

// Mutation to update a source
export const UPDATE_SOURCE = gql`
  mutation UpdateSource($id: Int!, $source: UpdateSourceDto!) {
    update_source(id: $id, source: $source) {
      id
      name
      type
      url
      config
      updatedAt
    }
  }
`;

// Mutation to delete a source
export const DELETE_SOURCE = gql`
  mutation DeleteSource($id: Int!) {
    delete_source(id: $id) {
      id
    }
  }
`;
