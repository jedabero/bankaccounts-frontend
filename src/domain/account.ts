export const accountStatuses = ['ACTIVE', 'INACTIVE', 'CLOSED'] as const

export type AccountStatus = (typeof accountStatuses)[number]

export type CreateAccountRequest = {
  ownerName: string
  initialBalance: number
}

export type UpdateStatusRequest = {
  status: AccountStatus
}

export type AccountResponse = {
  id: number
  accountNumber: string
  ownerName: string
  balance: number
  status: AccountStatus
  createdAt: string
  updatedAt: string
}

export type ApiErrorResponse = {
  timestamp: string
  status: number
  error: string
  message: string
}
