import { useId, useState, type FormEvent } from 'react'
import type { CreateAccountRequest } from '../domain/account'

type AccountCreateFormProps = {
  isSubmitting: boolean
  onCreateAccount: (request: CreateAccountRequest) => Promise<void>
}

export function AccountCreateForm({
  isSubmitting,
  onCreateAccount,
}: AccountCreateFormProps) {
  const ownerNameId = useId()
  const balanceId = useId()
  const errorId = useId()
  const [ownerName, setOwnerName] = useState('')
  const [initialBalance, setInitialBalance] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const trimmedOwnerName = ownerName.trim()
    const parsedBalance = Number(initialBalance)

    if (!trimmedOwnerName) {
      setError('Owner name is required.')
      return
    }

    if (!initialBalance || Number.isNaN(parsedBalance) || parsedBalance < 0) {
      setError('Initial balance must be a number greater than or equal to 0.')
      return
    }

    setError('')
    await onCreateAccount({
      ownerName: trimmedOwnerName,
      initialBalance: parsedBalance,
    })
  }

  return (
    <form className="card form-card" onSubmit={handleSubmit} noValidate>
      <div>
        <p className="eyebrow">Nueva cuenta</p>
        <h2>Crear cuenta bancaria</h2>
      </div>

      <div className="field-group">
        <label htmlFor={ownerNameId}>Nombre del titular</label>
        <input
          id={ownerNameId}
          name="ownerName"
          type="text"
          value={ownerName}
          onChange={(event) => setOwnerName(event.target.value)}
          aria-describedby={error ? errorId : undefined}
          aria-invalid={Boolean(error)}
          disabled={isSubmitting}
          placeholder="Example: Ada Lovelace"
        />
      </div>

      <div className="field-group">
        <label htmlFor={balanceId}>Saldo inicial</label>
        <input
          id={balanceId}
          name="initialBalance"
          type="number"
          min="0"
          step="0.01"
          value={initialBalance}
          onChange={(event) => setInitialBalance(event.target.value)}
          aria-describedby={error ? errorId : undefined}
          aria-invalid={Boolean(error)}
          disabled={isSubmitting}
          placeholder="0.00"
        />
      </div>

      {error ? (
        <p className="field-error" id={errorId} role="alert">
          {error}
        </p>
      ) : null}

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Creando cuenta...' : 'Crear cuenta'}
      </button>
    </form>
  )
}
