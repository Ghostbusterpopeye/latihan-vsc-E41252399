module.exports = {
  testEnvironment: 'node',
  collectCoverageFrom: ['src/**/*.js', '!pertemuan-11/**'],
  coverageDirectory: 'coverage',
  coverageReporters: ['text', 'lcov', 'clover'],
  coverageThreshold: {
    global: {
      branches: 70,
      functions: 70,
      lines: 80,
      statements: 80,
    },
  },
};
