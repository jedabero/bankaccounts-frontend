import type {
  AccountResponse,
  AccountStatus,
  ApiErrorResponse,
  CreateAccountRequest,
} from '../domain/account'
import { config } from './config'
import { createRequestId, logger } from './logger'

type RequestMetadata = {
  method: string
  path: string
  requestId: string
  durationMs: number
}

export class ApiError extends Error {
  status: number
  error: string
  timestamp?: string

  constructor(response: ApiErrorResponse) {
    super(response.message)
    this.name = 'ApiError'
    this.status = response.status
    this.error = response.error
    this.timestamp = response.timestamp
  }
}

async function requestJson<T>(path: string, init: RequestInit = {}): Promise<T> {
  const requestId = createRequestId()
  const method = init.method ?? 'GET'
  const startedAt = performance.now()

  try {
    const response = await fetch(`${config.apiBaseUrl}${path}`, {
      ...init,
      headers: {
        ...init.headers,
        'X-Request-Id': requestId,
      },
    })
    const metadata = {
      method,
      path,
      requestId,
      durationMs: Math.round(performance.now() - startedAt),
    }

    return await readJson<T>(response, metadata)
  } catch (error) {
    if (!(error instanceof ApiError)) {
      logger.error('api.request.failed', {
        method,
        path,
        requestId,
        durationMs: Math.round(performance.now() - startedAt),
        error,
      })
    }
    throw error
  }
}

async function readJson<T>(response: Response, metadata: RequestMetadata): Promise<T> {
  const data = (await response.json()) as unknown

  if (!response.ok) {
    logger.warn('api.request.rejected', {
      ...metadata,
      status: response.status,
    })
    throw new ApiError(normalizeError(response, data))
  }

  logger.info('api.request.succeeded', {
    ...metadata,
    status: response.status,
  })

  return data as T
}

function normalizeError(response: Response, data: unknown): ApiErrorResponse {
  if (isApiErrorResponse(data)) {
    return data
  }

  return {
    timestamp: new Date().toISOString(),
    status: response.status,
    error: response.statusText || 'Request failed',
    message: 'Unexpected API error response',
  }
}

function isApiErrorResponse(data: unknown): data is ApiErrorResponse {
  if (typeof data !== 'object' || data === null) {
    return false
  }

  const possibleError = data as Record<string, unknown>

  return (
    typeof possibleError.timestamp === 'string' &&
    typeof possibleError.status === 'number' &&
    typeof possibleError.error === 'string' &&
    typeof possibleError.message === 'string'
  )
}

export async function createAccount(
  request: CreateAccountRequest,
): Promise<AccountResponse> {
  return requestJson<AccountResponse>(config.accountsPath, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  })
}

export async function getAccount(id: number): Promise<AccountResponse> {
  return requestJson<AccountResponse>(`${config.accountsPath}/${id}`)
}

export async function updateAccountStatus(
  id: number,
  status: AccountStatus,
): Promise<AccountResponse> {
  return requestJson<AccountResponse>(`${config.accountsPath}/${id}/status`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ status }),
  })
}

export async function closeAccount(id: number): Promise<AccountResponse> {
  return requestJson<AccountResponse>(`${config.accountsPath}/${id}`, {
    method: 'DELETE',
  })
}
