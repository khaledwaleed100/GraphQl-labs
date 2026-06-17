// index.js
import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { users, posts, comments } from './data.js';

// 1. Define your GraphQL Schema
const typeDefs = `#graphql
  type User {
    id: ID!
    name: String!
    email: String!
    posts: [Post!]
    comments: [Comment!]
  }

  type Post {
    id: ID!
    title: String!
    content: String!
    author: User!
    comments: [Comment!]
  }

  type Comment {
    id: ID!
    text: String!
    post: Post!
    author: User!
  }

  type Query {
    getAllUsers: [User!]!
    getAllPosts: [Post!]!
    getAllComments: [Comment!]!
  }
`;

// 2. Define your Resolvers
const resolvers = {
  Query: {
    getAllUsers: () => users,
    getAllPosts: () => posts,
    getAllComments: () => comments,
  },
};

// 3. Initialize the Server
const server = new ApolloServer({
  typeDefs,
  resolvers,
});

const { url } = await startStandaloneServer(server, {
  listen: { port: 4000 },
});

console.log(`🚀 Server ready at: ${url}`);