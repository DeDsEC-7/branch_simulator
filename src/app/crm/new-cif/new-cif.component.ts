import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { injectDispatch,injectSelector } from '@reduxjs/angular-redux';
import { setLoading,setCrm,setError} from '../../state/crmSlice';
import { CrmController } from '../controller/crm.controller';
import { CURDMessage } from '../../components/dtos/miscellaneous.dto';
import { CRMRecord } from '../dtos/crm.dtos';
import { RootState } from '../../state/store';
import { LoaderComponent } from '../../components/loader/loader.component';
@Component({
  selector: 'crm-new-cif',
  standalone: true, 
  imports: [ReactiveFormsModule,LoaderComponent],
  templateUrl: './new-cif.component.html',
  styleUrls: ['./new-cif.component.css'],

})
export class NewCIFComponent {
  activeTab: 'demography' | 'financial' = 'demography';
  today: string = new Date().toISOString().split('T')[0];
  loading = false;
  public error = injectSelector((state: RootState) => state.crm.error);
  constructor(
  private router: Router,
  private controller: CrmController
) {}
  dispatch = injectDispatch();
  cif = new FormGroup({
  firstName: new FormControl('', [
    Validators.required,
    Validators.pattern(/^[A-Za-z\s]+$/), 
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
  kycLevel: new FormControl('', [
    Validators.required
  ]),
  riskCategory: new FormControl('', [
    Validators.required
  ]),
  customerSince: new FormControl({ value: this.today , disabled: true }),
  remarks: new FormControl('')
  });

  createCIF() {
    this.dispatch(setLoading(true));
      this.cif.markAllAsTouched();
     if (this.cif.valid) {
      this.controller.create(this.cif.value as CRMRecord).subscribe({
        next: (data: CURDMessage) => {
          if(data.status === 201){
            
            setTimeout(()=>{
          this.loading = false;
          this.cif.reset();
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
  
      this.dispatch(setCrm([]));
    } else {
      console.log('Form is invalid');
    }
   
  }
  cancel() {
    this.cif.reset();
  }
}
