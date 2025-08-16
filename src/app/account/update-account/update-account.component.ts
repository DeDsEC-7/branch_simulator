import { Component } from '@angular/core';
import { FormGroup,FormControl,Validators, ReactiveFormsModule } from '@angular/forms';
import { RootState } from '../../state/store';
import { ActivatedRoute,Router } from '@angular/router';
import { injectDispatch,injectSelector } from '@reduxjs/angular-redux';
import { findByID } from '../../state/accountSlice';
@Component({
  selector: 'app-update-account',
  imports: [ReactiveFormsModule],
  templateUrl: './update-account.component.html',
  styleUrl: './update-account.component.css'
})
export class UpdateAccountComponent {
  today: string = new Date().toISOString().split('T')[0];
  constructor(private route: ActivatedRoute, private router: Router) {}
  dispatch = injectDispatch();
  accountNumber!: string;
  private selectedData = injectSelector((state: RootState) => state.account.selected);

  account!: FormGroup;

  ngOnInit() {
    this.accountNumber = this.route.snapshot.paramMap.get('id')!;
    this.dispatch(findByID(this.accountNumber));
    this.account = new FormGroup({
    cifId: new FormControl('', [
      Validators.required,
      Validators.pattern(/^\d+$/) // only digits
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
      Validators.required
    ]),
    balance: new FormControl(0, [
      Validators.required,
      Validators.min(100) 
    ]),
    currency: new FormControl('', [
      Validators.required
    ]),
    status: new FormControl( 'Active', [
      Validators.required
    ]),
    remarks: new FormControl('', [
      Validators.required 
    ])
    });
     const data = this.selectedData(); 
    if (data) {
     this.account.patchValue({
    ...data,
      customerSince: data.customerSince
        ? new Date(data.customerSince).toISOString().split('T')[0]
        : ''
    });
     this.account.get('customerSince')?.disable();
    }
  }

 updateAccount() {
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
