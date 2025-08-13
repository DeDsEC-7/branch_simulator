import { Component } from '@angular/core';
import { CardComponent } from './card/card.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faFolderOpen } from '@fortawesome/free-regular-svg-icons';
import { CardPlaceholder } from '../placeholders/card/card.component';
@Component({
  selector: 'crm-results',
  imports: [CardComponent,FontAwesomeModule,CardPlaceholder],
  templateUrl: './results.component.html',
  styleUrl: './results.component.css'
})
export class ResultsComponent {
  public demoData:any[] = [
  {
    "id": 123456,
    "name": "Kebede Alemu",
    "email": "kebede.alemu@example.com",
    "phone": "+251912345678",
    "status": "verified"
  },
  {
    "id": 654321,
    "name": "Alemu Bekele",
    "email": "alemu.bekele@example.com",
    "phone": "+251911234567",
     "status": "saved"
  },
  {
    "id": 789012,
    "name": "Selam Tesfaye",
    "email": "selam.tesfaye@example.com",
    "phone": "+251910987654",
     "status": "rejected"
  },
  {
    "id": 210987,
    "name": "Mulugeta Abebe",
    "email": "mulugeta.abebe@example.com",
    "phone": "+251913456789",
     "status": "verified"
  },
  {
    "id": 345678,
    "name": "Hanna Kassa",
    "email": "hanna.kassa@example.com",
    "phone": "+251914567890",
     "status": "saved"
  }
  ];
    loop = [
    1,1,1,1,1,1,1,1
  ]
  loading = true;
  faFolderOpen = faFolderOpen;

}
