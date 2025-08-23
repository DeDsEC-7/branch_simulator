// Allowed currencies
export type Currency = 'ETB' | 'USD' | 'EUR' | 'GBP' | 'AED';

// Transaction types
export type TransactionType = 'Deposit' | 'Withdrawal' | 'Transfer';

// Full Transaction DTO (response)
export interface TransactionRecord {
  transactionId: string;      // unique transaction identifier
  debitAccountNumber: number;
  creditAccountNumber: number;      // linked account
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
  transactionId: string;
  type: TransactionType;
  amount: number;
  currency: Currency;
  status: 'Pending' | 'Completed' | 'Failed' | 'Cancelled';
}

// DTO for creating a new transaction
export interface CreateTransactionDto {
  debitAccountNumber: number;
  creditAccountNumber: number;  
  type: TransactionType;
  amount: number;
  currency: Currency;
  reference?: string;
}

// DTO for updating an existing transaction
export interface UpdateTransactionDto extends Partial<CreateTransactionDto> {
  transactionId: string;
  status?: 'Pending' | 'Completed' | 'Failed' | 'Cancelled';
}
