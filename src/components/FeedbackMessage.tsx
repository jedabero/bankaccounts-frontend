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
  return (
    <section className={`feedback feedback-${tone}`} aria-live="polite">
      <strong>{title}</strong>
      <p>{message}</p>
    </section>
  )
}
