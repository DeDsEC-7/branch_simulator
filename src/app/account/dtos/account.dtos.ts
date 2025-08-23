// Define allowed currencies
export type Currency = 'ETB' | 'USD' | 'EUR' | 'GBP' | 'AED';

// Full Account DTO (response)
export interface AccountRecord {
  accountNumber: number; //
  cifId: number; //
  accountType: 'SAVINGS' | 'CURRENT';
  kycLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  riskCategory: 'LOW' | 'MEDIUM' | 'HIGH';
  customerSince: string;
  balance: number;//
  currency: Currency;//
   status: 'ACTIVE'| 'DORMANT'| 'CLOSED'| 'FROZEN';
  remarks?: string;
}
// Lite Account DTO (for list / dropdowns)
export interface AccountLiteRecord {
  accountNumber: number;
  accountType: 'SAVINGS' | 'CURRENT';
  status: 'ACTIVE'| 'DORMANT'| 'CLOSED'| 'FROZEN';
  customerSince:string;
  phone:string;
  currency: Currency;
}

export interface CreateAccountDto {
  cifId: number;
  accountType: 'SAVINGS' | 'CURRENT';
  kycLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  riskCategory:'LOW' | 'MEDIUM' | 'HIGH';
  currency: Currency;
  remarks?: string;
}
export interface AccountCheckRecord {
  firstName: string;
  middleName: string;
  lastName: string;
}