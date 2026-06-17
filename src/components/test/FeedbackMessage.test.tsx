import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { FeedbackMessage } from '../FeedbackMessage'

describe('FeedbackMessage', () => {
  it('renders title and message', () => {
    render(<FeedbackMessage title="OK" message="Everything is fine" />)
    expect(screen.getByText('OK')).toBeInTheDocument()
    expect(screen.getByText('Everything is fine')).toBeInTheDocument()
  })

  it('defaults tone to info and uses role=status', () => {
    render(<FeedbackMessage title="Info" message="neutral" />)
    const section = screen.getByRole('status')
    expect(section).toHaveClass('feedback-info')
    expect(section).toHaveAttribute('aria-live', 'polite')
  })

  it('renders success tone with role=status', () => {
    render(<FeedbackMessage title="Done" message="Created" tone="success" />)
    const section = screen.getByRole('status')
    expect(section).toHaveClass('feedback-success')
  })

  it('renders error tone with role=alert', () => {
    render(<FeedbackMessage title="Error" message="Failed" tone="error" />)
    const section = screen.getByRole('alert')
    expect(section).toHaveClass('feedback-error')
    expect(section).toHaveAttribute('aria-live', 'assertive')
  })
})
