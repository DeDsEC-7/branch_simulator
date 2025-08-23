export interface CRMRecord {
  id: number;
  firstName: string;
  middleName: string;
  lastName: string;
  gender: 'MALE' | 'FEMALE';
  dob: string; 
  nationality: string;
  maritalStatus: 'SINGLE' | 'MARRIED' | 'DIVORCED' | 'WIDOWED';
  occupation: string;
  idNumber: string; // 13 digits
  phone: string;    // +251XXXXXXXXX format
  email: string;
  kycLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  riskCategory: 'LOW' | 'MEDIUM' | 'HIGH';
  customerSince: string; 
  remarks: string;
  status:'ACTIVE'| 'INACTIVE'| 'CLOSED'| 'REJECTED';
}
export interface CRMLiteRecord {
  id: number;
  firstName: string;
  middleName: string;
  lastName: string;
  phone: string;
  status: string;
}
export interface CRMCheckRecord {
  firstName: string;
  middleName: string;
  lastName: string;
}