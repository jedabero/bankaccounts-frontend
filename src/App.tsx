import { useState } from 'react'
import { AccountCreateForm } from './components/AccountCreateForm'
import { AccountDetails } from './components/AccountDetails'
import { AccountSearchForm } from './components/AccountSearchForm'
import { FeedbackMessage } from './components/FeedbackMessage'
import type { AccountResponse, AccountStatus, CreateAccountRequest } from './domain/account'
import { ApiError, closeAccount, createAccount, getAccount, updateAccountStatus } from './lib/api'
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

    try {
      await callback()
    } catch (error) {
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
      <header className="hero-panel">
        <div>
          <p className="eyebrow">Fundamentos de DevOps U3A1</p>
          <h1>BankAccounts frontend MVP</h1>
          <p className="hero-copy">
            Create, search, update, and close bank accounts through the verified
            Spring Boot API.
          </p>
        </div>
        <div className="api-pill">API: /api/v1/accounts</div>
      </header>

      {feedback ? (
        <FeedbackMessage
          title={feedback.title}
          message={feedback.message}
          tone={feedback.tone}
        />
      ) : null}

      <section className="workspace-grid" aria-label="Account workflows">
        <div className="form-stack">
          <AccountCreateForm
            isSubmitting={pendingAction === 'create'}
            onCreateAccount={handleCreateAccount}
          />
          <AccountSearchForm
            isSearching={pendingAction === 'search'}
            onSearchAccount={handleSearchAccount}
          />
        </div>

        <AccountDetails
          account={selectedAccount}
          isUpdatingStatus={pendingAction === 'status'}
          isClosingAccount={pendingAction === 'close'}
          onUpdateStatus={handleUpdateStatus}
          onCloseAccount={handleCloseAccount}
        />
      </section>
    </main>
  )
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
