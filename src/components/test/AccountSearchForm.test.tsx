import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AccountSearchForm } from '../AccountSearchForm'

function setup(overrides = {}) {
  const props = {
    isSearching: false,
    onSearchAccount: vi.fn().mockResolvedValue(undefined),
    ...overrides,
  }
  render(<AccountSearchForm {...props} />)
  return props
}

describe('AccountSearchForm', () => {
  it('renders the form elements', () => {
    setup()
    expect(screen.getByRole('heading', { name: /buscar por id/i })).toBeInTheDocument()
    expect(screen.getByLabelText(/id de cuenta/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /buscar/i })).toBeInTheDocument()
  })

  it('shows "Buscando..." when isSearching is true', () => {
    setup({ isSearching: true })
    expect(screen.getByRole('button', { name: /buscando/i })).toBeDisabled()
  })

  it('shows error when submitting empty', async () => {
    setup()
    await userEvent.click(screen.getByRole('button', { name: /buscar/i }))
    expect(screen.getByRole('alert')).toHaveTextContent(/valid numeric account id/i)
  })

  it('shows error when id is 0', async () => {
    setup()
    await userEvent.type(screen.getByLabelText(/id de cuenta/i), '0')
    await userEvent.click(screen.getByRole('button', { name: /buscar/i }))
    expect(screen.getByRole('alert')).toBeInTheDocument()
  })

  it('shows error when id is a decimal', async () => {
    setup()
    await userEvent.type(screen.getByLabelText(/id de cuenta/i), '1.5')
    await userEvent.click(screen.getByRole('button', { name: /buscar/i }))
    expect(screen.getByRole('alert')).toBeInTheDocument()
  })

  it('calls onSearchAccount with correct id on valid submit', async () => {
    const props = setup()
    await userEvent.type(screen.getByLabelText(/id de cuenta/i), '5')
    await userEvent.click(screen.getByRole('button', { name: /buscar/i }))
    expect(props.onSearchAccount).toHaveBeenCalledWith(5)
  })

  it('clears error on valid submit', async () => {
    setup()
    // trigger error first
    await userEvent.click(screen.getByRole('button', { name: /buscar/i }))
    expect(screen.getByRole('alert')).toBeInTheDocument()
    // fix and re-submit
    await userEvent.type(screen.getByLabelText(/id de cuenta/i), '3')
    await userEvent.click(screen.getByRole('button', { name: /buscar/i }))
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})
