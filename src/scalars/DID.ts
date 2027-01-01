import { ASTNode, GraphQLScalarType, GraphQLScalarTypeConfig, Kind } from 'graphql';
import { createGraphQLError } from '../error.js';

// See: https://www.w3.org/TR/did-core/#did-syntax
const DID_REGEX =
  /^did:[a-z0-9]+:(?:(?:[A-Za-z0-9._-]|%[0-9A-Fa-f]{2})*:)*(?:[A-Za-z0-9._-]|%[0-9A-Fa-f]{2})+$/;

const validate = (value: any, ast?: ASTNode) => {
  if (typeof value !== 'string') {
    throw createGraphQLError(`Value is not string: ${value}`, ast ? { nodes: ast } : undefined);
  }

  if (!DID_REGEX.test(value)) {
    throw createGraphQLError(
      `Value is not a valid DID: ${value}`,
      ast ? { nodes: ast } : undefined,
    );
  }

  return value;
};

const specifiedByURL = 'https://www.w3.org/TR/did-core/';

export const GraphQLDIDConfig = {
  name: 'DID',

  description:
    'A field whose value conforms to the standard DID format as specified in did-core: https://www.w3.org/TR/did-core/.',

  serialize: validate,

  parseValue: validate,

  parseLiteral(ast) {
    if (ast.kind !== Kind.STRING) {
      throw createGraphQLError(`Can only validate strings as DID but got a: ${ast.kind}`, {
        nodes: ast,
      });
    }

    return validate(ast.value, ast);
  },

  specifiedByURL,
  specifiedByUrl: specifiedByURL,
  extensions: {
    codegenScalarType: 'string',
    jsonSchema: {
      title: 'DID',
      type: 'string',
      pattern: DID_REGEX.source,
    },
  },
} as GraphQLScalarTypeConfig<string, string>;

export const GraphQLDID = /*#__PURE__*/ new GraphQLScalarType(GraphQLDIDConfig);
