import { Component, OnInit} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute,Router } from '@angular/router';
@Component({
  selector: 'crm-update-cif',
  imports: [FormsModule],
  templateUrl: './update-cif.component.html',
  styleUrl: './update-cif.component.css'
})
export class UpdateCIFComponent implements OnInit {
  activeTab: 'demography' | 'financial' = 'demography';
  cifId!: string;
  cif = {
    firstName: 'Nahom',
    middleName: 'Demeke',
    lastName: 'Teklu',
    gender: 'Male',
    dob: '07-10-1998',
    nationality: 'Ethiopian',
    maritalStatus: 'Single',
    occupation: 'Junior IT Officer',
    idNumber: '166262610045820',
    phone: '+251944064599',
    email: 'nahomdemeke@yahoo.com',
    accountType: 'Savings',
    kycLevel: 'High',
    riskCategory: 'Low',
    customerSince: '2022',
    remarks: ''
  };
  constructor(private route: ActivatedRoute, private router: Router) {}
  updateCIF() {
    console.log('CIF Data:', this.cif);
    // Call your service to save CIF
  }

  cancel() {
   this.router.navigate(['/crm']);
  }
  ngOnInit(): void {
    this.cifId = this.route.snapshot.paramMap.get('id')!;
  }
}
