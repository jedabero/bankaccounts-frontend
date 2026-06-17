const apiBaseUrl = (
  import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080'
).replace(/\/$/, '')

const logLevel = import.meta.env.VITE_LOG_LEVEL ?? 'info'
const appEnvironment = import.meta.env.VITE_APP_ENV ?? 'local'
const appVersion = import.meta.env.VITE_APP_VERSION ?? '0.0.0'

export const config = {
  apiBaseUrl,
  accountsPath: '/api/v1/accounts',
  logLevel,
  appEnvironment,
  appVersion,
}
