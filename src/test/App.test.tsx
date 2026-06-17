import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App'
import type { AccountResponse } from '../domain/account'

const mockAccount: AccountResponse = {
  id: 1,
  accountNumber: 'ACC-001',
  ownerName: 'Ada Lovelace',
  balance: 1000,
  status: 'ACTIVE',
  createdAt: '2024-01-01T00:00:00Z',
  updatedAt: '2024-01-01T00:00:00Z',
}

vi.mock('../lib/api', () => ({
  ApiError: class ApiError extends Error {
    status: number
    error: string
    constructor(r: { message: string; status: number; error: string }) {
      super(r.message)
      this.name = 'ApiError'
      this.status = r.status
      this.error = r.error
    }
  },
  createAccount: vi.fn(),
  getAccount: vi.fn(),
  updateAccountStatus: vi.fn(),
  closeAccount: vi.fn(),
}))

vi.mock('../lib/logger', () => ({
  logger: {
    info: vi.fn(),
    warn: vi.fn(),
    error: vi.fn(),
    debug: vi.fn(),
  },
}))

import { createAccount, getAccount, updateAccountStatus, closeAccount } from '../lib/api'

beforeEach(() => {
  vi.mocked(createAccount).mockResolvedValue(mockAccount)
  vi.mocked(getAccount).mockResolvedValue(mockAccount)
  vi.mocked(updateAccountStatus).mockResolvedValue({ ...mockAccount, status: 'INACTIVE' })
  vi.mocked(closeAccount).mockResolvedValue({ ...mockAccount, status: 'CLOSED', balance: 0 })
})

afterEach(() => vi.clearAllMocks())

describe('App', () => {
  it('renders main sections', () => {
    render(<App />)
    expect(screen.getByText('BankAccounts')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /crear cuenta bancaria/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /buscar por id/i })).toBeInTheDocument()
  })

  it('creates account and shows feedback', async () => {
    render(<App />)
    await userEvent.type(screen.getByLabelText(/nombre del titular/i), 'Ada Lovelace')
    await userEvent.type(screen.getByLabelText(/saldo inicial/i), '1000')
    await userEvent.click(screen.getByRole('button', { name: /crear cuenta/i }))
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(/account created/i))
  })

  it('searches account and shows feedback', async () => {
    render(<App />)
    await userEvent.type(screen.getByLabelText(/id de cuenta/i), '1')
    await userEvent.click(screen.getByRole('button', { name: /buscar/i }))
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(/account found/i))
  })

  it('shows error feedback when createAccount fails with ApiError', async () => {
    const { ApiError } = await import('../lib/api')
    vi.mocked(createAccount).mockRejectedValue(
      new ApiError({
        timestamp: '2024-01-01T00:00:00Z',
        message: 'Bad request',
        status: 400,
        error: 'Bad Request',
      }),
    )
    render(<App />)
    await userEvent.type(screen.getByLabelText(/nombre del titular/i), 'Ada')
    await userEvent.type(screen.getByLabelText(/saldo inicial/i), '100')
    await userEvent.click(screen.getByRole('button', { name: /crear cuenta/i }))
    await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent(/bad request/i))
  })

  it('shows error feedback when createAccount fails with generic Error', async () => {
    vi.mocked(createAccount).mockRejectedValue(new Error('Network error'))
    render(<App />)
    await userEvent.type(screen.getByLabelText(/nombre del titular/i), 'Ada')
    await userEvent.type(screen.getByLabelText(/saldo inicial/i), '100')
    await userEvent.click(screen.getByRole('button', { name: /crear cuenta/i }))
    await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent(/network error/i))
  })

  it('shows error feedback with unexpected error', async () => {
    vi.mocked(createAccount).mockRejectedValue('unknown')
    render(<App />)
    await userEvent.type(screen.getByLabelText(/nombre del titular/i), 'Ada')
    await userEvent.type(screen.getByLabelText(/saldo inicial/i), '100')
    await userEvent.click(screen.getByRole('button', { name: /crear cuenta/i }))
    await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent(/unexpected error/i))
  })

  it('closes account and shows feedback', async () => {
    render(<App />)
    // first create/load account
    await userEvent.type(screen.getByLabelText(/id de cuenta/i), '1')
    await userEvent.click(screen.getByRole('button', { name: /buscar/i }))
    await waitFor(() => screen.getByRole('heading', { name: /ada lovelace/i }))
    await userEvent.click(screen.getByRole('button', { name: /cerrar cuenta/i }))
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(/account closed/i))
  })

  it('updates account status and shows feedback', async () => {
    render(<App />)
    await userEvent.type(screen.getByLabelText(/id de cuenta/i), '1')
    await userEvent.click(screen.getByRole('button', { name: /buscar/i }))
    await waitFor(() => screen.getByRole('heading', { name: /ada lovelace/i }))
    await userEvent.selectOptions(screen.getByLabelText(/cambiar estado/i), 'INACTIVE')
    await userEvent.click(screen.getByRole('button', { name: /actualizar estado/i }))
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(/status updated/i))
  })
})
