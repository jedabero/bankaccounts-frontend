import type { AccountResponse, AccountStatus } from '../domain/account'
import { AccountStatusForm } from './AccountStatusForm'

type AccountDetailsProps = {
  account: AccountResponse | null
  isUpdatingStatus: boolean
  isClosingAccount: boolean
  onUpdateStatus: (status: AccountStatus) => Promise<void>
  onCloseAccount: () => Promise<void>
}

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'medium',
  timeStyle: 'short',
})

export function AccountDetails({
  account,
  isUpdatingStatus,
  isClosingAccount,
  onUpdateStatus,
  onCloseAccount,
}: AccountDetailsProps) {
  if (!account) {
    return (
      <section className="card empty-state">
        <p className="eyebrow">Sin cuenta activa</p>
        <h2>Elige una cuenta para ver el detalle</h2>
        <p>Crea una cuenta o consulta un id existente para ver saldo, numero y estado.</p>
      </section>
    )
  }

  const isClosed = account.status === 'CLOSED'

  return (
    <section className="card account-detail" aria-labelledby="account-detail-title">
      <div className="detail-heading">
        <div>
          <p className="eyebrow">Cuenta id {account.id}</p>
          <h2 id="account-detail-title">{account.ownerName}</h2>
        </div>
        <span className={`status-badge status-${account.status.toLowerCase()}`}>
          {account.status}
        </span>
      </div>

      <dl className="detail-grid">
        <div>
          <dt>Numero de cuenta</dt>
          <dd>{account.accountNumber}</dd>
        </div>
        <div>
          <dt>Saldo</dt>
          <dd>{currencyFormatter.format(account.balance)}</dd>
        </div>
        <div>
          <dt>Creada</dt>
          <dd>{formatDate(account.createdAt)}</dd>
        </div>
        <div>
          <dt>Actualizada</dt>
          <dd>{formatDate(account.updatedAt)}</dd>
        </div>
      </dl>

      <div className="detail-actions">
        <AccountStatusForm
          key={account.status}
          currentStatus={account.status}
          isSubmitting={isUpdatingStatus}
          onUpdateStatus={onUpdateStatus}
        />
        <button
          type="button"
          className="danger-button"
          disabled={isClosingAccount || isClosed}
          onClick={onCloseAccount}
        >
          {isClosingAccount ? 'Cerrando...' : isClosed ? 'Cuenta cerrada' : 'Cerrar cuenta'}
        </button>
      </div>
    </section>
  )
}

function formatDate(value: string) {
  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return value
  }

  return dateFormatter.format(date)
}
