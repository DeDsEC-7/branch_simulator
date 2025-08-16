// Allowed currencies
export type Currency = 'ETB' | 'USD' | 'EUR' | 'GBP' | 'AED';

// Transaction types
export type TransactionType = 'Deposit' | 'Withdrawal' | 'Transfer';

// Full Transaction DTO (response)
export interface TransactionRecord {
  transactionId: number;      // unique transaction identifier
  accountNumber: number;      // linked account
  type: TransactionType;      // deposit, withdrawal, etc.
  amount: number;             // transaction amount
  currency: Currency;         // currency of transaction
  reference?: string;         // optional reference or note
  status: 'Pending' | 'Completed' | 'Failed' | 'Cancelled';
  transactionDate: string;    // ISO date string
  createdBy?: string;         // optional user initiating transaction
}

// Lite Transaction DTO (for lists / dropdowns)
export interface TransactionLiteRecord {
  transactionId: number;
  type: TransactionType;
  amount: number;
  currency: Currency;
  status: 'Pending' | 'Completed' | 'Failed' | 'Cancelled';
}

// DTO for creating a new transaction
export interface CreateTransactionDto {
  accountNumber: number;
  type: TransactionType;
  amount: number;
  currency: Currency;
  reference?: string;
}

// DTO for updating an existing transaction
export interface UpdateTransactionDto extends Partial<CreateTransactionDto> {
  transactionId: number;
  status?: 'Pending' | 'Completed' | 'Failed' | 'Cancelled';
}
