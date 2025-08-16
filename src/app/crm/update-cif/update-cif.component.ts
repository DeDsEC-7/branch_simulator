import { Component, OnInit} from '@angular/core';
import { ReactiveFormsModule,FormControl,FormGroup,Validators } from '@angular/forms';
import { ActivatedRoute,Router } from '@angular/router';
import { injectDispatch,injectSelector } from '@reduxjs/angular-redux';
import { findByID } from '../../state/crmSlice';
import { RootState } from '../../state/store';
@Component({
  selector: 'crm-update-cif',
  imports: [ReactiveFormsModule],
  templateUrl: './update-cif.component.html',
  styleUrl: './update-cif.component.css'
})
export class UpdateCIFComponent implements OnInit {
  constructor(private route: ActivatedRoute, private router: Router) {}
  dispatch = injectDispatch();
  findByID = findByID;
  activeTab: 'demography' | 'financial' = 'demography';
  
  cifId!: string;
  private selectedData = injectSelector((state: RootState) => state.crm.selected);
  
  cif!: FormGroup;

  ngOnInit() {
    this.cifId = this.route.snapshot.paramMap.get('id')!;
    this.dispatch(findByID(this.cifId));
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
        Validators.minLength(13),
        Validators.maxLength(13)
      ]),
      phone: new FormControl('', [
        Validators.required,
        Validators.pattern(/^\+?\d{9,15}$/)
      ]),
      email: new FormControl('', Validators.email),
      accountType: new FormControl('', Validators.required),
      kycLevel: new FormControl('', Validators.required),
      riskCategory: new FormControl('', Validators.required),
      customerSince: new FormControl(''),
      remarks: new FormControl('')
    });
     const data = this.selectedData(); 
    if (data) {
     this.cif.patchValue({
    ...data,
      dob: data.dob ? new Date(data.dob).toISOString().split('T')[0] : '',
      customerSince: data.customerSince
        ? new Date(data.customerSince).toISOString().split('T')[0]
        : ''
    });
     this.cif.get('customerSince')?.disable();
    }
  }

  updateCIF() {
    console.log('CIF Data:', this.cif);
  }

  cancel() {
   this.router.navigate(['/crm']);
  }
  
}
