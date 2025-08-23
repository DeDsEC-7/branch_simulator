
export type TransactionType = 'DEPOSIT' | 'WITHDRAW' | 'TRANSFER';


export interface TransactionRecord {     
  referenceNumber: string;          
  accountNumber: number;            
  currency: 'USD' | 'EUR' | 'ETB' | 'GBP'; 
  targetAccountNumber?: number;     
  
  transactionType: 'DEPOSIT' | 'WITHDRAW' | 'TRANSFER'; // Transaction type
  amount: number;                   
  transactionDate: string;          
  remarks?: string;                 
}


// Minimal transaction view (for listings)
export interface TransactionLiteRecord {
  id: number;
  type: TransactionType;
  amount: number;
  timestamp: string;
  referenceNumber: string;
}

// DTO for creating a new transaction (request)
export interface CreateTransactionDto {
  accountNumber: number;         // source account
  targetAccountNumber?: number;  // required if TRANSFER
  type: TransactionType;
  amount: number;
  remarks?: string;
}
