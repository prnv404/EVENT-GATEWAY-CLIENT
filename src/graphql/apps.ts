import { gql } from '@apollo/client';

/**
 * GraphQL queries and mutations for Apps
 */

export const GET_APPS = gql`
  query GetApps {
    apps {
      id
      name
      slug
      description
      user_id
      status
      is_active
      createdAt
      updatedAt
      disabledAt
    }
  }
`;

export const GET_APP = gql`
  query GetApp($app_id: Int!) {
    app(app_id: $app_id) {
      id
      name
      slug
      description
      user_id
      status
      is_active
      createdAt
      updatedAt
      disabledAt
      sources {
        id
        name
        type
        url
        uuid
      }
      destinations {
        id
        name
        type
        url
        uuid
      }
      connections {
        id
        name
        full_name
        source_id
        destination_id
      }
    }
  }
`;

export const CREATE_APP = gql`
  mutation CreateApp($app: CreateAppDto!) {
    create_app(app: $app) {
      id
      name
      slug
      description
      createdAt
    }
  }
`;

export const UPDATE_APP = gql`
  mutation UpdateApp($app_id: Int!, $app: UpdateAppDto!) {
    update_app(app_id: $app_id, app: $app) {
      id
      name
      slug
      description
      is_active
      updatedAt
    }
  }
`;

export const DELETE_APP = gql`
  mutation DeleteApp($app_id: Int!) {
    delete_app(app_id: $app_id) {
      id
    }
  }
`;
