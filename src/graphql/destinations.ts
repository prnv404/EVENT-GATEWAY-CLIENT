import { gql } from '@apollo/client';

/**
 * GraphQL queries and mutations for Destinations
 * Matches backend schema exactly
 */

export const GET_DESTINATIONS = gql`
  query GetDestinations($app_id: Int!) {
    destinations(app_id: $app_id) {
      id
      app_id
      name
      description
      type
      url
      uuid
      config
      createdAt
      updatedAt
      disabledAt
    }
  }
`;

export const GET_DESTINATION = gql`
  query GetDestination($id: Int!) {
    destination(id: $id) {
      id
      app_id
      name
      description
      type
      url
      uuid
      config
      createdAt
      updatedAt
      disabledAt
    }
  }
`;

export const CREATE_DESTINATION = gql`
  mutation CreateDestination($destination: CreateDestinationDto!) {
    create_destination(destination: $destination) {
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

export const UPDATE_DESTINATION = gql`
  mutation UpdateDestination($id: Int!, $destination: UpdateDestinationDto!) {
    update_destination(id: $id, destination: $destination) {
      id
      name
      type
      url
      config
      updatedAt
    }
  }
`;

export const DELETE_DESTINATION = gql`
  mutation DeleteDestination($id: Int!) {
    delete_destination(id: $id) {
      id
    }
  }
`;
