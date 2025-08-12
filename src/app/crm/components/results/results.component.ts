import { Component } from '@angular/core';
import { CardComponent } from './card/card.component';
@Component({
  selector: 'crm-results',
  imports: [CardComponent],
  templateUrl: './results.component.html',
  styleUrl: './results.component.css'
})
export class ResultsComponent {
  public demoData:any[] = [
  {
    "id": 123456,
    "name": "Kebede Alemu",
    "email": "kebede.alemu@example.com",
    "phone": "+251912345678"
  },
  {
    "id": 654321,
    "name": "Alemu Bekele",
    "email": "alemu.bekele@example.com",
    "phone": "+251911234567"
  },
  {
    "id": 789012,
    "name": "Selam Tesfaye",
    "email": "selam.tesfaye@example.com",
    "phone": "+251910987654"
  },
  {
    "id": 210987,
    "name": "Mulugeta Abebe",
    "email": "mulugeta.abebe@example.com",
    "phone": "+251913456789"
  },
  {
    "id": 345678,
    "name": "Hanna Kassa",
    "email": "hanna.kassa@example.com",
    "phone": "+251914567890"
  }
]

}
