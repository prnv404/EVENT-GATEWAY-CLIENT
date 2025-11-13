import { gql } from '@apollo/client';

/**
 * GraphQL queries and mutations for Connections
 * Matches backend schema exactly
 */

export const GET_CONNECTIONS = gql`
  query GetConnections(
    $appId: Int!
    $first: Int
    $after: String
    $last: Int
    $before: String
  ) {
    connections(
      appId: $appId
      first: $first
      after: $after
      last: $last
      before: $before
    ) {
      edges {
        node {
          id
          app_id
          source_id
          destination_id
          name
          full_name
          description
          rules
          createdAt
          updatedAt
          pausedAt
          disabledAt
          source {
            id
            name
            type
            url
            uuid
          }
          destination {
            id
            name
            type
            url
            uuid
          }
        }
        cursor
      }
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
      totalCount
    }
  }
`;

export const GET_CONNECTION = gql`
  query GetConnection($id: Int!) {
    connection(id: $id) {
      id
      app_id
      source_id
      destination_id
      name
      full_name
      description
      rules
      createdAt
      updatedAt
      pausedAt
      disabledAt
      source {
        id
        name
        type
        url
        uuid
      }
      destination {
        id
        name
        type
        url
        uuid
      }
    }
  }
`;

export const CREATE_CONNECTION = gql`
  mutation CreateConnection($data: CreateConnectionDto!) {
    create_connection(data: $data) {
      id
      app_id
      source_id
      destination_id
      name
      full_name
      description
      rules
      createdAt
    }
  }
`;

export const UPDATE_CONNECTION = gql`
  mutation UpdateConnection($id: Int!, $data: UpdateConnectionDto!) {
    update_connection(id: $id, data: $data) {
      id
      name
      full_name
      description
      rules
      updatedAt
    }
  }
`;

// Create connection with source and destination in one call
export const CREATE_CONNECTION_WITH_ALL = gql`
  mutation CreateConnectionWithAll($data: CreateConnectionWithAllDto!) {
    connection_with_source_and_destination(data: $data) {
      id
      app_id
      source_id
      destination_id
      name
      full_name
      description
      rules
      createdAt
      source {
        id
        name
        type
        url
        uuid
      }
      destination {
        id
        name
        type
        url
        uuid
      }
    }
  }
`;

export const DELETE_CONNECTION = gql`
  mutation DeleteConnection($id: Int!) {
    delete_connection(id: $id) {
      id
    }
  }
`;
