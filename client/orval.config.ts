import { defineConfig } from 'orval';

export default defineConfig({
  'openapi-file': {
    input: '../server/src/main/resources/openapi/openapi.yaml',
    output: {
      target: './src/gen/endpoints',
      schemas: './src/gen/model',
      client: 'axios',
      baseUrl: 'http://localhost:8080/api',
      namingConvention: 'camelCase',
    },
  },
});
