type FeedbackMessageProps = {
  title: string
  message: string
  tone?: 'info' | 'success' | 'error'
}

export function FeedbackMessage({
  title,
  message,
  tone = 'info',
}: FeedbackMessageProps) {
  const isError = tone === 'error'

  return (
    <section
      className={`feedback feedback-${tone}`}
      role={isError ? 'alert' : 'status'}
      aria-live={isError ? 'assertive' : 'polite'}
    >
      <strong>{title}</strong>
      <p>{message}</p>
    </section>
  )
}
