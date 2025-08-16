// Define allowed currencies
export type Currency = 'ETB' | 'USD' | 'EUR' | 'GBP' | 'AED';

// Full Account DTO (response)
export interface AccountRecord {
  accountNumber: number;
  cifId: number; // link to CIF record
  accountType: 'Savings' | 'Current';
  kycLevel: 'Low' | 'Medium' | 'High';
  riskCategory: 'Low' | 'Medium' | 'High';
  customerSince: string; // ISO date string
  balance: number;
  currency: Currency;
  status: 'Active' | 'Dormant' | 'Closed' | 'Frozen';
  remarks?: string;
}

// Lite Account DTO (for list / dropdowns)
export interface AccountLiteRecord {
  accountNumber: number;
  accountType: 'Savings' | 'Current';
  status: 'Active' | 'Dormant' | 'Closed' | 'Frozen';
  currency: Currency;
}


export interface CreateAccountDto {
  cifId: number;
  accountType: 'Savings' | 'Current';
  kycLevel: 'Low' | 'Medium' | 'High';
  riskCategory: 'Low' | 'Medium' | 'High';
  currency: Currency;
  remarks?: string;
}

export interface UpdateAccountDto extends Partial<CreateAccountDto> {
  id: number;
  status?: 'Active' | 'Dormant' | 'Closed' | 'Frozen';
}
