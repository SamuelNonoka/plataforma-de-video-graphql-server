import { ApolloServer } from "apollo-server";
import { readFileSync } from "fs";
import resolvers from "./resolvers.ts";

const typeDefs = readFileSync(new URL("./schema.graphql", import.meta.url), "utf-8");

const server = new ApolloServer({ typeDefs, resolvers });

server.listen().then(({ url }) => {
  console.log(`Server ready at ${url}`);
});
