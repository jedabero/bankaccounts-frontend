import { useState } from 'react'
import { AccountCreateForm } from './components/AccountCreateForm'
import { AccountDetails } from './components/AccountDetails'
import { AccountSearchForm } from './components/AccountSearchForm'
import { FeedbackMessage } from './components/FeedbackMessage'
import type { AccountResponse, AccountStatus, CreateAccountRequest } from './domain/account'
import { ApiError, closeAccount, createAccount, getAccount, updateAccountStatus } from './lib/api'
import { logger } from './lib/logger'
import './App.css'

type PendingAction = 'create' | 'search' | 'status' | 'close' | null

type Feedback = {
  title: string
  message: string
  tone: 'info' | 'success' | 'error'
} | null

function App() {
  const [selectedAccount, setSelectedAccount] = useState<AccountResponse | null>(null)
  const [pendingAction, setPendingAction] = useState<PendingAction>(null)
  const [feedback, setFeedback] = useState<Feedback>(null)

  async function handleCreateAccount(request: CreateAccountRequest) {
    await runAccountAction('create', async () => {
      const account = await createAccount(request)
      logger.info('account.create.succeeded', { accountId: account.id, status: account.status })
      setSelectedAccount(account)
      setFeedback({
        title: 'Account created',
        message: `Created account #${account.id} for ${account.ownerName}.`,
        tone: 'success',
      })
    })
  }

  async function handleSearchAccount(id: number) {
    await runAccountAction('search', async () => {
      const account = await getAccount(id)
      logger.info('account.search.succeeded', { accountId: account.id, status: account.status })
      setSelectedAccount(account)
      setFeedback({
        title: 'Account found',
        message: `Loaded account #${account.id}.`,
        tone: 'success',
      })
    })
  }

  async function handleUpdateStatus(status: AccountStatus) {
    if (!selectedAccount) {
      return
    }

    await runAccountAction('status', async () => {
      const account = await updateAccountStatus(selectedAccount.id, status)
      logger.info('account.status_update.succeeded', {
        accountId: account.id,
        status: account.status,
      })
      setSelectedAccount(account)
      setFeedback({
        title: 'Status updated',
        message: `Account #${account.id} is now ${account.status}.`,
        tone: 'success',
      })
    })
  }

  async function handleCloseAccount() {
    if (!selectedAccount) {
      return
    }

    await runAccountAction('close', async () => {
      const account = await closeAccount(selectedAccount.id)
      logger.info('account.close.succeeded', { accountId: account.id, status: account.status })
      setSelectedAccount(account)
      setFeedback({
        title: 'Account closed',
        message: `Account #${account.id} was closed and its balance is now 0.`,
        tone: 'success',
      })
    })
  }

  async function runAccountAction(action: PendingAction, callback: () => Promise<void>) {
    setPendingAction(action)
    setFeedback(null)

    if (action) {
      logger.info(`${getActionEventName(action)}.started`)
    }

    try {
      await callback()
    } catch (error) {
      logger.error(`${getActionEventName(action)}.failed`, { error })
      setFeedback({
        title: 'Request failed',
        message: getErrorMessage(error),
        tone: 'error',
      })
    } finally {
      setPendingAction(null)
    }
  }

  return (
    <main className="app-shell">
      <nav className="topbar" aria-label="Application">
        <div className="brand-lockup">
          <span className="brand-orb" aria-hidden="true">B</span>
          <span>BankAccounts</span>
        </div>
      </nav>

      <section className="workspace-grid" aria-label="Account workflows">
        <div className="create-column">
          <div className="section-label">Operaciones</div>
          <AccountCreateForm
            isSubmitting={pendingAction === 'create'}
            onCreateAccount={handleCreateAccount}
          />
        </div>

        <div className="search-column">
          <div className="section-label">Consulta</div>
          <AccountSearchForm
            isSearching={pendingAction === 'search'}
            onSearchAccount={handleSearchAccount}
          />
          {feedback ? (
            <FeedbackMessage
              title={feedback.title}
              message={feedback.message}
              tone={feedback.tone}
            />
          ) : (
            <section className="feedback-placeholder" aria-hidden="true">
              <span>Los resultados de las operaciones apareceran aqui.</span>
            </section>
          )}
        </div>

        <div className="detail-column selected-account-section">
          <div className="section-label">Cuenta seleccionada</div>
          <AccountDetails
            account={selectedAccount}
            isUpdatingStatus={pendingAction === 'status'}
            isClosingAccount={pendingAction === 'close'}
            onUpdateStatus={handleUpdateStatus}
            onCloseAccount={handleCloseAccount}
          />
        </div>
      </section>
    </main>
  )
}

function getActionEventName(action: PendingAction) {
  if (action === 'status') {
    return 'account.status_update'
  }

  return `account.${action ?? 'unknown'}`
}

function getErrorMessage(error: unknown) {
  if (error instanceof ApiError) {
    return error.message
  }

  if (error instanceof Error) {
    return error.message
  }

  return 'Unexpected error. Check that the backend is running and reachable.'
}

export default App
