import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { injectDispatch, injectSelector } from '@reduxjs/angular-redux';
import { setLoading, setError,setSuccess } from '../../state/transactionSlice';
import { RootState } from '../../state/store';
import { TransactionController } from '../controller/transaction.controller';
import { LoaderComponent } from '../../components/loader/loader.component';
import { accountExistsValidator } from '../../components/validators/transaction-account-exists.service';
import { NgZone } from '@angular/core';
import { CURDMessage } from '../../components/dtos/miscellaneous.dto';
@Component({
  selector: 'app-deposit',
  imports: [LoaderComponent,FontAwesomeModule,ReactiveFormsModule],
  templateUrl: './deposit.component.html',
  styleUrl: './deposit.component.css'
})
export class DepositComponent {
  depositForm: FormGroup;
  loading = false;
  dispatch = injectDispatch();
  error = injectSelector((state: RootState) => state.transaction.error);
  success = injectSelector((state: RootState) => state.transaction.success);
  fullName: string | null = null;
  constructor(private transactionController: TransactionController, private router: Router, private zone: NgZone) {
    this.depositForm = new FormGroup({
      accountNumber: new FormControl('', {

        validators: [
                Validators.required,
  Validators.pattern(/^\d{13}$/) 
                ],
                asyncValidators: [
                 accountExistsValidator(this.transactionController, (name: string | null) => {
                  this.zone.run(() => {
                    this.fullName = name;
                  });
                })
                ]
              }
      ),
      amount: new FormControl('', [Validators.required, Validators.min(1)]),
      remarks: new FormControl('')
    });
  }

  submit() {
    this.depositForm.markAllAsTouched();

    if (!this.depositForm.valid) return;

    this.loading = true;
    this.dispatch(setLoading(true));

    const { accountNumber, amount, remarks } = this.depositForm.value;

    this.transactionController.deposit(Number(accountNumber), Number(amount), remarks).subscribe({
      next: (data:CURDMessage) => {
        setTimeout(() => {
          this.loading = false;
           this.dispatch(setSuccess(data.message));
           console.log(data.message)
           this.depositForm.reset();
          
          setTimeout(() => {
            this.loading = false;
            this.dispatch(setError(null));
             this.dispatch(setSuccess(null));
           }, 2000);
          
        }, 2000);
      },
      error: (err) => {
        setTimeout(() => {
          this.loading = false;
          this.dispatch(setError(err.error.message));
          this.dispatch(setSuccess(null));
        }, 2000);
      },
    });
  }

  cancel() {
    this.depositForm.reset();
  }
}
