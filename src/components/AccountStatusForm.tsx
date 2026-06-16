import { useId, useState, type FormEvent } from 'react'
import { accountStatuses, type AccountStatus } from '../domain/account'

type AccountStatusFormProps = {
  currentStatus: AccountStatus
  isSubmitting: boolean
  onUpdateStatus: (status: AccountStatus) => Promise<void>
}

export function AccountStatusForm({
  currentStatus,
  isSubmitting,
  onUpdateStatus,
}: AccountStatusFormProps) {
  const statusId = useId()
  const [selectedStatus, setSelectedStatus] = useState<AccountStatus>(currentStatus)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    await onUpdateStatus(selectedStatus)
  }

  return (
    <form className="status-form" onSubmit={handleSubmit}>
      <div className="field-group compact-field">
        <label htmlFor={statusId}>Cambiar estado</label>
        <select
          id={statusId}
          value={selectedStatus}
          onChange={(event) => setSelectedStatus(event.target.value as AccountStatus)}
          disabled={isSubmitting || currentStatus === 'CLOSED'}
        >
          {accountStatuses.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        disabled={
          isSubmitting || currentStatus === 'CLOSED' || selectedStatus === currentStatus
        }
      >
        {isSubmitting ? 'Actualizando...' : 'Actualizar estado'}
      </button>
    </form>
  )
}
