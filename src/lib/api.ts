import type {
  AccountResponse,
  AccountStatus,
  ApiErrorResponse,
  CreateAccountRequest,
} from '../domain/account'
import { config } from './config'

const accountsUrl = `${config.apiBaseUrl}${config.accountsPath}`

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

async function readJson<T>(response: Response): Promise<T> {
  const data = (await response.json()) as unknown

  if (!response.ok) {
    throw new ApiError(normalizeError(response, data))
  }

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
  return (
    typeof data === 'object' &&
    data !== null &&
    'timestamp' in data &&
    'status' in data &&
    'error' in data &&
    'message' in data
  )
}

export async function createAccount(
  request: CreateAccountRequest,
): Promise<AccountResponse> {
  const response = await fetch(accountsUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  })

  return readJson<AccountResponse>(response)
}

export async function getAccount(id: number): Promise<AccountResponse> {
  const response = await fetch(`${accountsUrl}/${id}`)

  return readJson<AccountResponse>(response)
}

export async function updateAccountStatus(
  id: number,
  status: AccountStatus,
): Promise<AccountResponse> {
  const response = await fetch(`${accountsUrl}/${id}/status`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ status }),
  })

  return readJson<AccountResponse>(response)
}

export async function closeAccount(id: number): Promise<AccountResponse> {
  const response = await fetch(`${accountsUrl}/${id}`, {
    method: 'DELETE',
  })

  return readJson<AccountResponse>(response)
}
