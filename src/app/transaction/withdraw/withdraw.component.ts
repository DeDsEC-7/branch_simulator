import { CURDMessage } from './../../components/dtos/miscellaneous.dto';
import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { injectDispatch, injectSelector } from '@reduxjs/angular-redux';
import { setLoading, setError,setSuccess } from '../../state/transactionSlice';
import { RootState } from '../../state/store';
import { NgZone } from '@angular/core';
import { TransactionController } from '../controller/transaction.controller';
import { LoaderComponent } from '../../components/loader/loader.component';
import { accountExistsValidator } from '../../components/validators/transaction-account-exists.service';
@Component({
  selector: 'app-withdraw',
  standalone: true,
  imports: [ReactiveFormsModule, FontAwesomeModule, LoaderComponent],
  templateUrl: './withdraw.component.html',
  styleUrls: ['./withdraw.component.css'],
})
export class WithdrawComponent {
  withdrawForm: FormGroup;
  loading = false;
  dispatch = injectDispatch();
  error = injectSelector((state: RootState) => state.transaction.error);
  success = injectSelector((state: RootState) => state.transaction.success);
  fullName: string | null = null;
  constructor(private transactionController: TransactionController, private router: Router,private zone: NgZone) {
    this.withdrawForm = new FormGroup({
      accountNumber: new FormControl('', 
        {
        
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
    this.withdrawForm.markAllAsTouched();

    if (!this.withdrawForm.valid) return;

    this.loading = true;
    this.dispatch(setLoading(true));

    const { accountNumber, amount, remarks } = this.withdrawForm.value;

    this.transactionController.withdraw(Number(accountNumber), Number(amount), remarks).subscribe({
      next: (data:CURDMessage) => {
              setTimeout(() => {
                this.loading = false;
                 this.dispatch(setSuccess(data.message));
                 console.log(data.message)
                 this.withdrawForm.reset();
                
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
    this.withdrawForm.reset();
  }
}
