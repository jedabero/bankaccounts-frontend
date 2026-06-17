import { config } from './config'

const logLevels = ['debug', 'info', 'warn', 'error', 'silent'] as const

type LogLevel = (typeof logLevels)[number]
type LogContext = Record<string, unknown>

type LogEntry = {
  timestamp: string
  level: Exclude<LogLevel, 'silent'>
  event: string
  sessionId: string
  environment: string
  appVersion: string
  context?: LogContext
}

const configuredLevel = normalizeLogLevel(config.logLevel)
const sessionId = getOrCreateSessionId()

export const logger = {
  debug(event: string, context?: LogContext) {
    writeLog('debug', event, context)
  },
  info(event: string, context?: LogContext) {
    writeLog('info', event, context)
  },
  warn(event: string, context?: LogContext) {
    writeLog('warn', event, context)
  },
  error(event: string, context?: LogContext) {
    writeLog('error', event, sanitizeContext(context))
  },
}

export function createRequestId() {
  if (globalThis.crypto?.randomUUID) {
    return globalThis.crypto.randomUUID()
  }

  return `req_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`
}

function writeLog(level: Exclude<LogLevel, 'silent'>, event: string, context?: LogContext) {
  if (!shouldLog(level)) {
    return
  }

  const entry: LogEntry = {
    timestamp: new Date().toISOString(),
    level,
    event,
    sessionId,
    environment: config.appEnvironment,
    appVersion: config.appVersion,
    ...(context ? { context } : {}),
  }

  const serializedEntry = JSON.stringify(entry)

  if (level === 'error') {
    console.error(serializedEntry)
    return
  }

  if (level === 'warn') {
    console.warn(serializedEntry)
    return
  }

  console.info(serializedEntry)
}

function shouldLog(level: Exclude<LogLevel, 'silent'>) {
  return logLevels.indexOf(level) >= logLevels.indexOf(configuredLevel)
}

function normalizeLogLevel(level: string): LogLevel {
  if (logLevels.includes(level as LogLevel)) {
    return level as LogLevel
  }

  return 'info'
}

function getOrCreateSessionId() {
  const storageKey = 'bankaccounts.session_id'

  try {
    const existingSessionId = window.sessionStorage.getItem(storageKey)

    if (existingSessionId) {
      return existingSessionId
    }

    const newSessionId = createRequestId().replace(/^req_/, 'ses_')
    window.sessionStorage.setItem(storageKey, newSessionId)

    return newSessionId
  } catch {
    return createRequestId().replace(/^req_/, 'ses_')
  }
}

function sanitizeContext(context?: LogContext): LogContext | undefined {
  if (!context) {
    return undefined
  }

  return Object.fromEntries(
    Object.entries(context).map(([key, value]) => [key, sanitizeValue(value)]),
  )
}

function sanitizeValue(value: unknown): unknown {
  if (value instanceof Error) {
    return {
      name: value.name,
      message: value.message,
    }
  }

  return value
}
