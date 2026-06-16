import { useId, useState, type FormEvent } from 'react'

type AccountSearchFormProps = {
  isSearching: boolean
  onSearchAccount: (id: number) => Promise<void>
}

export function AccountSearchForm({
  isSearching,
  onSearchAccount,
}: AccountSearchFormProps) {
  const accountIdInputId = useId()
  const errorId = useId()
  const [accountId, setAccountId] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const parsedId = Number(accountId)

    if (!accountId || !Number.isInteger(parsedId) || parsedId <= 0) {
      setError('Enter a valid numeric account id.')
      return
    }

    setError('')
    await onSearchAccount(parsedId)
  }

  return (
    <form className="card form-card" onSubmit={handleSubmit} noValidate>
      <div>
        <p className="eyebrow">Search</p>
        <h2>Find account by id</h2>
      </div>

      <div className="inline-form-row">
        <div className="field-group">
          <label htmlFor={accountIdInputId}>Account id</label>
          <input
            id={accountIdInputId}
            name="accountId"
            type="number"
            min="1"
            step="1"
            value={accountId}
            onChange={(event) => setAccountId(event.target.value)}
            aria-describedby={error ? errorId : undefined}
            aria-invalid={Boolean(error)}
            disabled={isSearching}
          />
        </div>

        <button type="submit" disabled={isSearching}>
          {isSearching ? 'Searching...' : 'Search'}
        </button>
      </div>

      {error ? (
        <p className="field-error" id={errorId} role="alert">
          {error}
        </p>
      ) : null}
    </form>
  )
}
