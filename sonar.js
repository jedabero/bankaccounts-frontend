import sonarqubeScanner from 'sonarqube-scanner'

const scanner = sonarqubeScanner.default ?? sonarqubeScanner

scanner(
  {
    serverUrl: process.env.SONAR_HOST_URL,
    token: process.env.SONAR_TOKEN,
    options: {
      'sonar.projectKey': 'jedabero_bankaccounts-frontend',
      'sonar.projectName': 'bankaccounts-frontend',
      'sonar.projectVersion': '0.0.0',
      'sonar.sources': 'src',
      'sonar.tests': 'src',
      'sonar.test.inclusions':
        'src/**/test/**/*.test.ts,src/**/test/**/*.test.tsx,src/test/**/*.test.tsx',
      'sonar.exclusions':
        'dist/**,node_modules/**,coverage/**,src/assets/**,src/main.tsx',
      'sonar.sourceEncoding': 'UTF-8',
      'sonar.javascript.lcov.reportPaths': 'coverage/lcov.info',
      'sonar.coverage.exclusions': 'src/main.tsx,src/test-setup.ts,src/assets/**',
    },
  },
  () => process.exit(),
)
