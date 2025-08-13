import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'crm-new-cif',
  imports: [FormsModule],
  templateUrl: './new-cif.component.html',
  styleUrl: './new-cif.component.css'
})
export class NewCIFComponent {
 activeTab: 'demography' | 'financial' = 'demography';

  cif = {
    firstName: '',
    middleName: '',
    lastName: '',
    gender: '',
    dob: '',
    nationality: '',
    maritalStatus: '',
    occupation: '',
    idNumber: '',
    phone: '',
    email: '',
    accountType: '',
    kycLevel: '',
    riskCategory: '',
    customerSince: '',
    remarks: ''
  };

  createCIF() {
    console.log('CIF Data:', this.cif);
    // Call your service to save CIF
  }

  cancel() {
    // reset or navigate back
  }
}
