import { Component, OnInit} from '@angular/core';
import { ReactiveFormsModule,FormControl,FormGroup,Validators } from '@angular/forms';
import { ActivatedRoute,Router } from '@angular/router';
import { injectDispatch,injectSelector } from '@reduxjs/angular-redux';
import { setLoading,setSelected,setCrm,setError} from '../../state/crmSlice';
import { RootState } from '../../state/store';
import { CRMRecord } from '../dtos/crm.dtos';
import { CrmController } from '../controller/crm.controller';
import { CURDMessage } from '../../components/dtos/miscellaneous.dto';
import { LoaderComponent } from '../../components/loader/loader.component';
@Component({
  selector: 'crm-update-cif',
  imports: [ReactiveFormsModule,LoaderComponent],
  templateUrl: './update-cif.component.html',
  styleUrl: './update-cif.component.css'
})
export class UpdateCIFComponent implements OnInit {
  constructor(private route: ActivatedRoute, private router: Router,private controller:CrmController) {}
  dispatch = injectDispatch();
  activeTab: 'demography' | 'financial' = 'demography';
  public error = injectSelector((state: RootState) => state.crm.error);
  public isLoading = injectSelector((state: RootState) => state.crm.loading);
  cifId!: string;
  cif!: FormGroup;
  loading = false;
ngOnInit() {
  this.cifId = this.route.snapshot.paramMap.get('id')!;
  this.initForm(); 
  this.fetchById(this.cifId); 
}
initForm() {
this.cif = new FormGroup({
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
      gender: new FormControl('', Validators.required),
      dob: new FormControl('', Validators.required),
      nationality: new FormControl('', [
        Validators.required,
        Validators.pattern(/^[A-Za-z\s]+$/)
      ]),
      maritalStatus: new FormControl('', Validators.required),
      occupation: new FormControl('', [
        Validators.required,
        Validators.minLength(2)
      ]),
      idNumber: new FormControl('', [
        Validators.required,
        Validators.pattern(/^\d+$/),
        Validators.minLength(12),
        Validators.maxLength(12)
      ]),
      phone: new FormControl('', [
        Validators.required,
        Validators.pattern(/^\+?\d{9,15}$/)
      ]),
      status: new FormControl('', [
        Validators.required,
      ]),
      email: new FormControl('', Validators.email),
      kycLevel: new FormControl('', Validators.required),
      riskCategory: new FormControl('', Validators.required),
      customerSince: new FormControl(''),
      remarks: new FormControl('')
});
}
updateCIF() {
  console.log(this.cif.value);
  this.cif.markAllAsTouched();
  if (this.cif.valid) {
   this.dispatch(setLoading(true)); 
    this.loading = true;
    this.controller.update(Number(this.cifId), this.cif.value as CRMRecord).subscribe({
      next: (data: CURDMessage) => {
        if (data.status === 200) {
          this.cif.reset();
          this.router.navigate(['/crm']);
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
      }
    });
    this.dispatch(setCrm([]));
  } else {
    console.log('Form is invalid');

  }
}
fetchById(id: string) {
  this.dispatch(setLoading(true));
  this.controller.getById(id).subscribe({
    next: (data: CRMRecord) => {
      this.dispatch(setSelected(data));
      if (data) {
        this.cif.patchValue(data);
        this.cif.get('customerSince')?.disable();
      }
    },
    error: (err: any) => {
      this.dispatch(setSelected(null));
      this.dispatch(setError(err.message));
      this.dispatch(setLoading(true));
    }
   });
  }



  cancel() {
   this.router.navigate(['/crm']);
  }
  
}
