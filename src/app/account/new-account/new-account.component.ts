import { Component } from '@angular/core';
import { FormGroup,FormControl,Validators, ReactiveFormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faSpinner } from '@fortawesome/free-solid-svg-icons';
@Component({
  selector: 'app-new-account',
  imports: [ReactiveFormsModule,FontAwesomeModule],
  templateUrl: './new-account.component.html',
  styleUrl: './new-account.component.css'
})
export class NewAccountComponent {
faSpinner =faSpinner;
  today: string = new Date().toISOString().split('T')[0];
  account = new FormGroup({
  cifId: new FormControl('', [
    Validators.required,
    Validators.pattern(/^\d+$/),
    Validators.minLength(5) 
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
  customerSince: new FormControl({ value: this.today, disabled: true }, [
  ]),
  balance: new FormControl(0, [
    Validators.required,
    Validators.min(100) 
  ]),
  currency: new FormControl('', [
    Validators.required
  ]),
  status: new FormControl( {value: 'Active', disabled: true }, [
  ]),
  remarks: new FormControl('', [
  ])
});
 createAccount() {
    if (this.account.valid) {
      console.log('CIF Data:', this.account.value);
      // Call your service to save CIF
    } else {
      console.log('Form is invalid');
    }
  }

  cancel() {
    this.account.reset();
    // Optionally navigate back
  }
}
