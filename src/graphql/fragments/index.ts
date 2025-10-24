import { gql } from '@apollo/client';

// Example fragments for reusable query parts
export const EXAMPLE_FIELDS = gql`
  fragment ExampleFields on Example {
    id
    name
    description
    createdAt
    updatedAt
  }
`;

export const USER_FIELDS = gql`
  fragment UserFields on User {
    id
    email
    name
    avatar
    createdAt
  }
`;
