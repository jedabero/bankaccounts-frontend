import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AccountCreateForm } from '../AccountCreateForm'

function setup(overrides = {}) {
  const props = {
    isSubmitting: false,
    onCreateAccount: vi.fn().mockResolvedValue(undefined),
    ...overrides,
  }
  render(<AccountCreateForm {...props} />)
  return props
}

describe('AccountCreateForm', () => {
  it('renders form elements', () => {
    setup()
    expect(screen.getByRole('heading', { name: /crear cuenta bancaria/i })).toBeInTheDocument()
    expect(screen.getByLabelText(/nombre del titular/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/saldo inicial/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /crear cuenta/i })).toBeInTheDocument()
  })

  it('shows "Creando cuenta..." and disables button when submitting', () => {
    setup({ isSubmitting: true })
    expect(screen.getByRole('button', { name: /creando cuenta/i })).toBeDisabled()
  })

  it('shows error when owner name is empty', async () => {
    setup()
    await userEvent.type(screen.getByLabelText(/saldo inicial/i), '100')
    await userEvent.click(screen.getByRole('button', { name: /crear cuenta/i }))
    expect(screen.getByRole('alert')).toHaveTextContent(/owner name is required/i)
  })

  it('shows error when owner name is only whitespace', async () => {
    setup()
    await userEvent.type(screen.getByLabelText(/nombre del titular/i), '   ')
    await userEvent.type(screen.getByLabelText(/saldo inicial/i), '100')
    await userEvent.click(screen.getByRole('button', { name: /crear cuenta/i }))
    expect(screen.getByRole('alert')).toHaveTextContent(/owner name is required/i)
  })

  it('shows error when balance is empty', async () => {
    setup()
    await userEvent.type(screen.getByLabelText(/nombre del titular/i), 'Ada')
    await userEvent.click(screen.getByRole('button', { name: /crear cuenta/i }))
    expect(screen.getByRole('alert')).toHaveTextContent(/initial balance/i)
  })

  it('shows error when balance is negative', async () => {
    setup()
    await userEvent.type(screen.getByLabelText(/nombre del titular/i), 'Ada')
    await userEvent.type(screen.getByLabelText(/saldo inicial/i), '-1')
    await userEvent.click(screen.getByRole('button', { name: /crear cuenta/i }))
    expect(screen.getByRole('alert')).toHaveTextContent(/initial balance/i)
  })

  it('calls onCreateAccount with correct data on valid submit', async () => {
    const props = setup()
    await userEvent.type(screen.getByLabelText(/nombre del titular/i), 'Ada Lovelace')
    await userEvent.type(screen.getByLabelText(/saldo inicial/i), '500')
    await userEvent.click(screen.getByRole('button', { name: /crear cuenta/i }))
    expect(props.onCreateAccount).toHaveBeenCalledWith({
      ownerName: 'Ada Lovelace',
      initialBalance: 500,
    })
  })

  it('calls onCreateAccount with balance 0 (valid edge case)', async () => {
    const props = setup()
    await userEvent.type(screen.getByLabelText(/nombre del titular/i), 'Alan')
    await userEvent.type(screen.getByLabelText(/saldo inicial/i), '0')
    await userEvent.click(screen.getByRole('button', { name: /crear cuenta/i }))
    expect(props.onCreateAccount).toHaveBeenCalledWith({ ownerName: 'Alan', initialBalance: 0 })
  })

  it('clears error after valid submission', async () => {
    setup()
    await userEvent.click(screen.getByRole('button', { name: /crear cuenta/i }))
    expect(screen.getByRole('alert')).toBeInTheDocument()
    await userEvent.type(screen.getByLabelText(/nombre del titular/i), 'Ada')
    await userEvent.type(screen.getByLabelText(/saldo inicial/i), '100')
    await userEvent.click(screen.getByRole('button', { name: /crear cuenta/i }))
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})
