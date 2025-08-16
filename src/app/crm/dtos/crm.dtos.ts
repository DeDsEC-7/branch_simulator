export interface CRMRecord {
  id: number;
  firstName: string;
  middleName: string;
  lastName: string;
  gender: 'Male' | 'Female' | 'Other';
  dob: string; 
  nationality: string;
  maritalStatus: 'Single' | 'Married' | 'Divorced' | 'Widowed';
  occupation: string;
  idNumber: string; // 13 digits
  phone: string;    // +251XXXXXXXXX format
  email: string;
  accountType: 'Savings' | 'Current';
  kycLevel: 'Low' | 'Medium' | 'High';
  riskCategory: 'Low' | 'Medium' | 'High';
  customerSince: string; 
  remarks: string;
  status:string;
}
export interface CRMLiteRecord {
  id: number;
  name: string;
  email: string;
  phone: string;
  status: string;
}
