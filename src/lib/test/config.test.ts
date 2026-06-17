import { describe, it, expect } from 'vitest'
import { config } from '../config'

describe('config', () => {
  it('has apiBaseUrl defined', () => {
    expect(config.apiBaseUrl).toBeDefined()
    expect(typeof config.apiBaseUrl).toBe('string')
  })

  it('apiBaseUrl does not end with slash', () => {
    expect(config.apiBaseUrl).not.toMatch(/\/$/)
  })

  it('accountsPath is /api/v1/accounts', () => {
    expect(config.accountsPath).toBe('/api/v1/accounts')
  })

  it('defaults to localhost when env var is not set', () => {
    expect(config.apiBaseUrl).toBe('http://localhost:8080')
  })

  it('has logging defaults', () => {
    expect(config.logLevel).toBe('info')
    expect(config.appEnvironment).toBe('local')
    expect(config.appVersion).toBe('0.0.0')
  })
})
