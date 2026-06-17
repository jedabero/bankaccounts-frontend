import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createRequestId, logger } from '../logger'

beforeEach(() => {
  vi.spyOn(console, 'info').mockImplementation(() => undefined)
  vi.spyOn(console, 'warn').mockImplementation(() => undefined)
  vi.spyOn(console, 'error').mockImplementation(() => undefined)
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('logger', () => {
  it('writes structured info logs', () => {
    logger.info('account.search.started', { accountId: 1 })

    expect(console.info).toHaveBeenCalledOnce()
    const [serializedEntry] = vi.mocked(console.info).mock.calls[0]
    const entry = JSON.parse(String(serializedEntry)) as Record<string, unknown>

    expect(entry.level).toBe('info')
    expect(entry.event).toBe('account.search.started')
    expect(entry.sessionId).toEqual(expect.any(String))
    expect(entry.context).toEqual({ accountId: 1 })
  })

  it('sanitizes Error instances before logging errors', () => {
    logger.error('account.search.failed', { error: new Error('Network error') })

    expect(console.error).toHaveBeenCalledOnce()
    const [serializedEntry] = vi.mocked(console.error).mock.calls[0]
    const entry = JSON.parse(String(serializedEntry)) as Record<string, unknown>

    expect(entry.level).toBe('error')
    expect(entry.context).toEqual({
      error: {
        name: 'Error',
        message: 'Network error',
      },
    })
  })

  it('creates request ids', () => {
    expect(createRequestId()).toEqual(expect.any(String))
  })
})
