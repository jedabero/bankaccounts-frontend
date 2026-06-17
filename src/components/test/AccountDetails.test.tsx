import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AccountDetails } from '../AccountDetails'
import type { AccountResponse } from '../../domain/account'

const mockAccount: AccountResponse = {
  id: 7,
  accountNumber: 'ACC-007',
  ownerName: 'Ada Lovelace',
  balance: 1500.5,
  status: 'ACTIVE',
  createdAt: '2024-01-01T10:00:00Z',
  updatedAt: '2024-06-01T12:00:00Z',
}

function setup(account: AccountResponse | null = mockAccount, overrides = {}) {
  const props = {
    account,
    isUpdatingStatus: false,
    isClosingAccount: false,
    onUpdateStatus: vi.fn().mockResolvedValue(undefined),
    onCloseAccount: vi.fn().mockResolvedValue(undefined),
    ...overrides,
  }
  render(<AccountDetails {...props} />)
  return props
}

describe('AccountDetails - empty state', () => {
  it('shows empty state when account is null', () => {
    setup(null)
    expect(screen.getByText(/sin cuenta activa/i)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /elige una cuenta/i })).toBeInTheDocument()
  })
})

describe('AccountDetails - with account', () => {
  it('renders owner name as heading', () => {
    setup()
    expect(screen.getByRole('heading', { name: /ada lovelace/i })).toBeInTheDocument()
  })

  it('renders account number', () => {
    setup()
    expect(screen.getByText('ACC-007')).toBeInTheDocument()
  })

  it('renders formatted balance', () => {
    setup()
    expect(screen.getByText('$1,500.50')).toBeInTheDocument()
  })

  it('renders status badge', () => {
    setup()
    expect(screen.getByText('ACTIVE', { selector: 'span' })).toBeInTheDocument()
  })

  it('renders account id in eyebrow', () => {
    setup()
    expect(screen.getByText(/cuenta id 7/i)).toBeInTheDocument()
  })

  it('close button is enabled for ACTIVE account', () => {
    setup()
    expect(screen.getByRole('button', { name: /cerrar cuenta/i })).toBeEnabled()
  })

  it('close button is disabled for CLOSED account', () => {
    setup({ ...mockAccount, status: 'CLOSED' as const })
    expect(screen.getByRole('button', { name: /cuenta cerrada/i })).toBeDisabled()
  })

  it('close button is disabled when isClosingAccount is true', () => {
    setup(mockAccount, { isClosingAccount: true })
    expect(screen.getByRole('button', { name: /cerrando/i })).toBeDisabled()
  })

  it('calls onCloseAccount when close button clicked', async () => {
    const props = setup()
    await userEvent.click(screen.getByRole('button', { name: /cerrar cuenta/i }))
    expect(props.onCloseAccount).toHaveBeenCalledTimes(1)
  })

  it('handles invalid date gracefully', () => {
    const account = { ...mockAccount, createdAt: 'not-a-date', updatedAt: 'also-bad' }
    setup(account)
    expect(screen.getByText('not-a-date')).toBeInTheDocument()
  })
})
