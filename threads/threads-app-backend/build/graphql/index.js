"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const server_1 = require("@apollo/server");
const user_1 = require("./user");
async function createApolloGraphqlServer() {
    const server = new server_1.ApolloServer({
        typeDefs: `
    type Query {
      hello : String
    }
    
    type Mutation {
      ${user_1.User.mutations}
    }
    
    
    
    `,
        resolvers: {
            Query: Object.assign({}, user_1.User.resolvers.queries),
            Mutation: Object.assign({}, user_1.User.resolvers.mutations),
        },
    });
    await server.start();
    return server;
}
exports.default = createApolloGraphqlServer;
