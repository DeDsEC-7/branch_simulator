import { Component } from '@angular/core';
import { FormGroup,FormControl,Validators, ReactiveFormsModule } from '@angular/forms';
import { RootState } from '../../state/store';
import { ActivatedRoute,Router } from '@angular/router';
import { injectDispatch,injectSelector } from '@reduxjs/angular-redux';
import { setSelected,setLoading,setError, setAccount} from '../../state/accountSlice';
import { AccountController } from '../controller/account.controller';
import { AccountRecord } from '../dtos/account.dtos';
import { LoaderComponent } from '../../components/loader/loader.component';
import { CURDMessage } from '../../components/dtos/miscellaneous.dto';
@Component({
  selector: 'app-update-account',
  imports: [ReactiveFormsModule,LoaderComponent],
  templateUrl: './update-account.component.html',
  styleUrl: './update-account.component.css'
})
export class UpdateAccountComponent {
  today: string = new Date().toISOString().split('T')[0];
  constructor(private route: ActivatedRoute, private router: Router,private controller:AccountController) {}
  dispatch = injectDispatch();
  accountNumber!: string;
   public isLoading = injectSelector((state: RootState) => state.account.loading);
  public error = injectSelector((state: RootState) => state.account.error);
  account!: FormGroup;
loading = false;
ngOnInit() {
  this.accountNumber = this.route.snapshot.paramMap.get('id')!;
  this.initForm(); 
  this.fetchById(this.accountNumber); 
}
initForm() {
  this.account = new FormGroup({
    cifId: new FormControl('', [Validators.required, Validators.pattern(/^\d+$/)]),
    accountType: new FormControl('', [Validators.required]),
    kycLevel: new FormControl('', [Validators.required]),
    riskCategory: new FormControl('', [Validators.required]),
    customerSince: new FormControl({ value: this.today, disabled: true }, [Validators.required]),
    balance: new FormControl(0, [Validators.required, Validators.min(100)]),
    currency: new FormControl('', [Validators.required]),
    status: new FormControl('Active', [Validators.required]),
    remarks: new FormControl('', [Validators.required])
  });
}
updateAccount() {
  console.log(this.account.value);
  this.account.markAllAsTouched();
  if (this.account.valid) {
   this.dispatch(setLoading(true)); 
    this.loading = true;
    this.controller.update(Number(this.accountNumber), this.account.value as AccountRecord).subscribe({
      next: (data: CURDMessage) => {
        if (data.status === 200) {
          this.account.reset();
          this.router.navigate(['/account']);
          setTimeout(()=>{
          this.loading = false;
           this.dispatch(setError(null));
          },3000)
          
        }
      },
      error: (err: any) => {
        setTimeout(()=>{
          this.loading = false;
          this.dispatch(setError(err.error.message));
          
        },3000)
        console.log(err.error.message)
      }
    });
    this.dispatch(setAccount([]));
  } else {
    console.log('Form is invalid');

  }
}
fetchById(id: string) {
  this.dispatch(setLoading(true));
    this.loading = true;
  this.controller.getById(id).subscribe({
    next: (data: AccountRecord) => {
      this.dispatch(setSelected(data));
      if (data) {
        this.account.patchValue({
          ...data,
          customerSince: data.customerSince
            ? new Date(data.customerSince).toISOString().split('T')[0]
            : ''
        });
        this.account.get('customerSince')?.disable();
        this.account.get('balance')?.disable();
        
      }
    },
    error: (err: any) => {
      console.error('Error loading record', err);
      this.dispatch(setSelected(null));
    }
      
  });
  this.loading = false;
}
  cancel() {
    this.account.reset();
    // Optionally navigate back
  }
}
