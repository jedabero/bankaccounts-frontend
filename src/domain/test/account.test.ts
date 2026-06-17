import { describe, it, expect } from 'vitest'
import { accountStatuses } from '../account'
import type { AccountResponse, CreateAccountRequest, UpdateStatusRequest } from '../account'

describe('accountStatuses', () => {
  it('contains ACTIVE, INACTIVE and CLOSED', () => {
    expect(accountStatuses).toContain('ACTIVE')
    expect(accountStatuses).toContain('INACTIVE')
    expect(accountStatuses).toContain('CLOSED')
  })

  it('has exactly 3 statuses', () => {
    expect(accountStatuses).toHaveLength(3)
  })
})

describe('AccountResponse type shape', () => {
  it('accepts a valid account object', () => {
    const account: AccountResponse = {
      id: 1,
      accountNumber: 'ACC-001',
      ownerName: 'Ada Lovelace',
      balance: 500,
      status: 'ACTIVE',
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-02T00:00:00Z',
    }
    expect(account.id).toBe(1)
    expect(account.status).toBe('ACTIVE')
  })
})

describe('CreateAccountRequest type shape', () => {
  it('accepts valid create request', () => {
    const req: CreateAccountRequest = { ownerName: 'Alan Turing', initialBalance: 100 }
    expect(req.ownerName).toBe('Alan Turing')
    expect(req.initialBalance).toBe(100)
  })
})

describe('UpdateStatusRequest type shape', () => {
  it('accepts valid update status request', () => {
    const req: UpdateStatusRequest = { status: 'INACTIVE' }
    expect(req.status).toBe('INACTIVE')
  })
})
