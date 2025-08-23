import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { setLoading,setError, setAccount} from '../../state/accountSlice';
import { CrmController } from '../../crm/controller/crm.controller';
import { cifExistsValidator } from '../../components/validators/cif-exists.service';
import { injectDispatch,injectSelector} from '@reduxjs/angular-redux';
import { NgZone } from '@angular/core';
import { AccountRecord } from '../dtos/account.dtos';
import { CURDMessage } from '../../components/dtos/miscellaneous.dto';
import { AccountController } from '../controller/account.controller';
import { Router } from '@angular/router';
import { RootState } from '../../state/store';
import { LoaderComponent } from '../../components/loader/loader.component';
@Component({
  selector: 'app-new-account',
  imports: [ReactiveFormsModule, FontAwesomeModule,LoaderComponent],
  templateUrl: './new-account.component.html',
  styleUrls: ['./new-account.component.css'],
  standalone: true
})
export class NewAccountComponent {

  today: string = new Date().toISOString().split('T')[0];
  fullName: string | null = null;
  loading = false;
  account: FormGroup;
  dispatch = injectDispatch();
  public error = injectSelector((state: RootState) => state.account.error);
constructor(  private router: Router,private controller: CrmController,private postController:AccountController, private zone: NgZone) {
    this.account = new FormGroup({
      cifId: new FormControl('', {
        validators: [
          Validators.required,
          Validators.pattern(/^\d+$/),
          Validators.minLength(5)
        ],
        asyncValidators: [
         cifExistsValidator(this.controller, (name: string | null) => {
          this.zone.run(() => {
            this.fullName = name;
          });
        })
        ],
        updateOn: 'blur' // call async validator on blur
      }),
      accountType: new FormControl('', [Validators.required]),
      kycLevel: new FormControl('', [Validators.required]),
      riskCategory: new FormControl('', [Validators.required]),
      customerSince: new FormControl({ value: this.today, disabled: true }),
      balance: new FormControl(0, [Validators.required, Validators.min(100)]),
      currency: new FormControl('', [Validators.required]),
      status: new FormControl({ value: 'ACTIVE', disabled: true }),
      remarks: new FormControl('')
    });
  }
  createAccount() {
      this.dispatch(setLoading(true));
        this.account.markAllAsTouched();
       if (this.account.valid) {
        console.log(this.account.value)
         this.loading = true;
        this.postController.create(this.account.value as AccountRecord).subscribe({
          next: (data: CURDMessage) => {
            if(data.status === 201){
              
              setTimeout(()=>{
            this.loading = false;
            this.account.reset();
            this.router.navigate(['/crm']);
             this.dispatch(setError(null));
            },3000)
             
            }
          },
          error: (err: any) => {
            setTimeout(()=>{
            this.loading = false;
            this.dispatch(setError(err.error.message));
             },3000)
          }
        });
    
        this.dispatch(setAccount([]));
      } else {
        console.log('Form is invalid');
      }
     
    }
    cancel() {
      this.account.reset();
        this.fullName = null;
    }
}
