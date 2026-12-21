module.exports = {
  testEnvironment: 'jest-fixed-jsdom',
  testEnvironmentOptions: {
    url: 'http://localhost/',
    customExportConditions: ['node', 'node-addons'],
  },
  roots: ['<rootDir>'],
  testMatch: ['<rootDir>/tests/**/*.test.[jt]s?(x)'],
  setupFilesAfterEnv: ['<rootDir>/tests/setup.js'],
  transform: { '^.+\\.[cm]?[jt]sx?$': 'babel-jest' },
  // MSW incorpora dependencias ESM: transformar .mjs y until-async sin procesar todo node_modules.
  transformIgnorePatterns: ['node_modules/(?!(?:.*\\.mjs$|(?:\\.pnpm/)?until-async(?:@|/)))'],
  moduleNameMapper: { '\\.css$': '<rootDir>/tests/styleMock.cjs' },
  collectCoverageFrom: ['src/**/*.{js,jsx}'],
  coverageDirectory: 'coverage/unit',
  coverageThreshold: { global: { statements: 90, branches: 90, functions: 90, lines: 90 } },
  coverageReporters: ['text', 'html', 'lcov', 'json', 'json-summary'],
};
