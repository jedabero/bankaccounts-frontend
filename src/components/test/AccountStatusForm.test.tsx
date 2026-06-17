import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AccountStatusForm } from '../AccountStatusForm'

function setup(overrides = {}) {
  const props = {
    currentStatus: 'ACTIVE' as const,
    isSubmitting: false,
    onUpdateStatus: vi.fn().mockResolvedValue(undefined),
    ...overrides,
  }
  render(<AccountStatusForm {...props} />)
  return props
}

describe('AccountStatusForm', () => {
  it('renders select and button', () => {
    setup()
    expect(screen.getByLabelText(/cambiar estado/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /actualizar estado/i })).toBeInTheDocument()
  })

  it('renders all status options', () => {
    setup()
    expect(screen.getByRole('option', { name: 'ACTIVE' })).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'INACTIVE' })).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'CLOSED' })).toBeInTheDocument()
  })

  it('disables button when selected status equals current status', () => {
    setup({ currentStatus: 'ACTIVE' })
    expect(screen.getByRole('button', { name: /actualizar estado/i })).toBeDisabled()
  })

  it('enables button when a different status is selected', async () => {
    setup({ currentStatus: 'ACTIVE' })
    await userEvent.selectOptions(screen.getByLabelText(/cambiar estado/i), 'INACTIVE')
    expect(screen.getByRole('button', { name: /actualizar estado/i })).toBeEnabled()
  })

  it('calls onUpdateStatus with selected value', async () => {
    const props = setup({ currentStatus: 'ACTIVE' })
    await userEvent.selectOptions(screen.getByLabelText(/cambiar estado/i), 'INACTIVE')
    await userEvent.click(screen.getByRole('button', { name: /actualizar estado/i }))
    expect(props.onUpdateStatus).toHaveBeenCalledWith('INACTIVE')
  })

  it('disables select and button when isSubmitting', () => {
    setup({ isSubmitting: true, currentStatus: 'INACTIVE' })
    expect(screen.getByLabelText(/cambiar estado/i)).toBeDisabled()
    expect(screen.getByRole('button', { name: /actualizando/i })).toBeDisabled()
  })

  it('disables select and button when status is CLOSED', () => {
    setup({ currentStatus: 'CLOSED' })
    expect(screen.getByLabelText(/cambiar estado/i)).toBeDisabled()
    expect(screen.getByRole('button', { name: /actualizar estado/i })).toBeDisabled()
  })
})
