import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'crm-new-cif',
  standalone: true, // Needed if you're importing modules here directly
  imports: [ReactiveFormsModule],
  templateUrl: './new-cif.component.html',
  styleUrls: ['./new-cif.component.css']
})
export class NewCIFComponent {
  activeTab: 'demography' | 'financial' = 'demography';
  today: string = new Date().toISOString().split('T')[0];
  
  cif = new FormGroup({
  firstName: new FormControl('', [
    Validators.required,
    Validators.pattern(/^[A-Za-z\s]+$/), // only letters and spaces
    Validators.minLength(2),
    Validators.maxLength(50)
  ]),
  middleName: new FormControl('', [
    Validators.required,
    Validators.pattern(/^[A-Za-z\s]+$/),
    Validators.minLength(2),
    Validators.maxLength(50)
  ]),
  lastName: new FormControl('', [
    Validators.required,
    Validators.pattern(/^[A-Za-z\s]+$/),
    Validators.minLength(2),
    Validators.maxLength(50)
  ]),
  gender: new FormControl('', [
    Validators.required
  ]),
  dob: new FormControl('', [
    Validators.required
    // Optionally: add a custom validator for 18+ years old
  ]),
  nationality: new FormControl('', [
    Validators.required,
    Validators.pattern(/^[A-Za-z\s]+$/)
  ]),
  maritalStatus: new FormControl('', [
    Validators.required
  ]),
  occupation: new FormControl('', [
    Validators.required,
    Validators.minLength(2)
  ]),
  idNumber: new FormControl('', [
    Validators.required,
    Validators.pattern(/^\d+$/),  // only digits
    Validators.minLength(13),
    Validators.maxLength(13)     // exactly 13 digits
  ]),
  phone: new FormControl('', [
    Validators.required,
    Validators.pattern(/^\+?\d{9,15}$/) // allows optional + and 9–15 digits
  ]),
  email: new FormControl('', [
    Validators.email
  ]),
  accountType: new FormControl('', [
    Validators.required
  ]),
  kycLevel: new FormControl('', [
    Validators.required
  ]),
  riskCategory: new FormControl('', [
    Validators.required
  ]),
  customerSince: new FormControl({ value: this.today, disabled: true }),
  remarks: new FormControl('')
});

  createCIF() {
    if (this.cif.valid) {
      console.log('CIF Data:', this.cif.value);
      // Call your service to save CIF
    } else {
      console.log('Form is invalid');
    }
  }

  cancel() {
    this.cif.reset();
    // Optionally navigate back
  }
}
