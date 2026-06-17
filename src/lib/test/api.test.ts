import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { ApiError, createAccount, getAccount, updateAccountStatus, closeAccount } from '../api'
import type { AccountResponse, ApiErrorResponse } from '../../domain/account'

const mockAccount: AccountResponse = {
  id: 1,
  accountNumber: 'ACC-001',
  ownerName: 'Ada Lovelace',
  balance: 1000,
  status: 'ACTIVE',
  createdAt: '2024-01-01T00:00:00Z',
  updatedAt: '2024-01-01T00:00:00Z',
}

const mockErrorResponse: ApiErrorResponse = {
  timestamp: '2024-01-01T00:00:00Z',
  status: 404,
  error: 'Not Found',
  message: 'Account not found',
}

function mockFetch(body: unknown, ok = true, status = 200) {
  return vi.fn().mockResolvedValue({
    ok,
    status,
    statusText: ok ? 'OK' : 'Not Found',
    json: vi.fn().mockResolvedValue(body),
  })
}

beforeEach(() => {
  vi.stubGlobal('fetch', mockFetch(mockAccount))
  vi.spyOn(console, 'info').mockImplementation(() => undefined)
  vi.spyOn(console, 'warn').mockImplementation(() => undefined)
  vi.spyOn(console, 'error').mockImplementation(() => undefined)
})

afterEach(() => {
  vi.restoreAllMocks()
})

// --- ApiError ---
describe('ApiError', () => {
  it('constructs from an ApiErrorResponse', () => {
    const err = new ApiError(mockErrorResponse)
    expect(err).toBeInstanceOf(Error)
    expect(err).toBeInstanceOf(ApiError)
    expect(err.name).toBe('ApiError')
    expect(err.message).toBe('Account not found')
    expect(err.status).toBe(404)
    expect(err.error).toBe('Not Found')
    expect(err.timestamp).toBe('2024-01-01T00:00:00Z')
  })
})

// --- createAccount ---
describe('createAccount', () => {
  it('calls POST and returns account', async () => {
    vi.stubGlobal('fetch', mockFetch(mockAccount))
    const result = await createAccount({ ownerName: 'Ada Lovelace', initialBalance: 1000 })
    expect(result).toEqual(mockAccount)
    expect(fetch).toHaveBeenCalledWith(
      expect.stringContaining('/api/v1/accounts'),
      expect.objectContaining({
        method: 'POST',
        headers: expect.objectContaining({
          'Content-Type': 'application/json',
          'X-Request-Id': expect.any(String),
        }),
      }),
    )
  })

  it('throws ApiError on structured error response', async () => {
    vi.stubGlobal('fetch', mockFetch(mockErrorResponse, false, 400))
    await expect(createAccount({ ownerName: '', initialBalance: -1 })).rejects.toBeInstanceOf(ApiError)
  })

  it('throws ApiError with fallback when response body is not structured', async () => {
    vi.stubGlobal('fetch', mockFetch({ random: 'data' }, false, 500))
    await expect(createAccount({ ownerName: 'X', initialBalance: 0 })).rejects.toBeInstanceOf(ApiError)
  })
})

// --- getAccount ---
describe('getAccount', () => {
  it('calls GET and returns account', async () => {
    vi.stubGlobal('fetch', mockFetch(mockAccount))
    const result = await getAccount(1)
    expect(result).toEqual(mockAccount)
    expect(fetch).toHaveBeenCalledWith(
      expect.stringContaining('/api/v1/accounts/1'),
      expect.objectContaining({
        headers: expect.objectContaining({
          'X-Request-Id': expect.any(String),
        }),
      }),
    )
  })

  it('throws ApiError when not found', async () => {
    vi.stubGlobal('fetch', mockFetch(mockErrorResponse, false, 404))
    await expect(getAccount(99)).rejects.toBeInstanceOf(ApiError)
  })
})

// --- updateAccountStatus ---
describe('updateAccountStatus', () => {
  it('calls PATCH and returns updated account', async () => {
    const updated = { ...mockAccount, status: 'INACTIVE' as const }
    vi.stubGlobal('fetch', mockFetch(updated))
    const result = await updateAccountStatus(1, 'INACTIVE')
    expect(result.status).toBe('INACTIVE')
    expect(fetch).toHaveBeenCalledWith(
      expect.stringContaining('/api/v1/accounts/1/status'),
      expect.objectContaining({
        method: 'PATCH',
        headers: expect.objectContaining({
          'Content-Type': 'application/json',
          'X-Request-Id': expect.any(String),
        }),
      }),
    )
  })

  it('throws ApiError on failure', async () => {
    vi.stubGlobal('fetch', mockFetch(mockErrorResponse, false, 400))
    await expect(updateAccountStatus(1, 'INACTIVE')).rejects.toBeInstanceOf(ApiError)
  })
})

// --- closeAccount ---
describe('closeAccount', () => {
  it('calls DELETE and returns closed account', async () => {
    const closed = { ...mockAccount, status: 'CLOSED' as const, balance: 0 }
    vi.stubGlobal('fetch', mockFetch(closed))
    const result = await closeAccount(1)
    expect(result.status).toBe('CLOSED')
    expect(fetch).toHaveBeenCalledWith(
      expect.stringContaining('/api/v1/accounts/1'),
      expect.objectContaining({
        method: 'DELETE',
        headers: expect.objectContaining({
          'X-Request-Id': expect.any(String),
        }),
      }),
    )
  })

  it('throws ApiError on failure', async () => {
    vi.stubGlobal('fetch', mockFetch(mockErrorResponse, false, 404))
    await expect(closeAccount(99)).rejects.toBeInstanceOf(ApiError)
  })
})
