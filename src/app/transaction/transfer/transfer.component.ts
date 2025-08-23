import { CURDMessage } from './../../components/dtos/miscellaneous.dto';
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

@Component({
  selector: 'app-transfer',
  standalone: true,
  imports: [ReactiveFormsModule, FontAwesomeModule, LoaderComponent],
  templateUrl: './transfer.component.html',
  styleUrls: ['./transfer.component.css'],
})
export class TransferComponent {
  transferForm: FormGroup;
  loading = false;
  dispatch = injectDispatch();
  error = injectSelector((state: RootState) => state.transaction.error);
  success = injectSelector((state: RootState) => state.transaction.success);
  from: string | null = null;
  to: string | null = null;
  constructor(private transactionController: TransactionController, private router: Router,private zone:NgZone,private zone2:NgZone) {
    this.transferForm = new FormGroup({
      fromAccount: new FormControl('', {
        validators: [
          Validators.required,
          Validators.pattern(/^\d{13}$/)
        ],
        asyncValidators: [
          accountExistsValidator(
            this.transactionController,
            (name: string | null) => {
              this.zone.run(() => {
                this.from = name;
              });
            }
          ),
        ],
      }),
      toAccount: new FormControl('', {
        validators: [
           Validators.required,
            Validators.pattern(/^\d{13}$/)
        ],
        asyncValidators: [
          accountExistsValidator(
            this.transactionController,
            (name: string | null) => {
              this.zone2.run(() => {
                this.to = name;
              });
            }
          ),
        ],
      }),
      amount: new FormControl('', [Validators.required, Validators.min(1)]),
      remarks: new FormControl(''),
    });
  }

  submit() {
    this.transferForm.markAllAsTouched();

    if (!this.transferForm.valid) return;

    this.loading = true;
    this.dispatch(setLoading(true));

    const { fromAccount, toAccount, amount, remarks } = this.transferForm.value;

    this.transactionController
      .transfer(Number(fromAccount), Number(toAccount), Number(amount), remarks)
      .subscribe({
        next: (data:CURDMessage) => {
               setTimeout(() => {
                 this.loading = false;
                  this.dispatch(setSuccess(data.message));
                  console.log(data.message)
                  this.transferForm.reset();
                 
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
    this.transferForm.reset();
  }
}
