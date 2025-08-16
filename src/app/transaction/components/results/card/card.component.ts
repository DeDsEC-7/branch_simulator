import { Component, Input } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faEye,faEdit,faTrash} from '@fortawesome/free-solid-svg-icons';
import { RouterLink } from '@angular/router';
import { TransactionRecord } from '../../../dtos/transaction.dtos';
@Component({
  selector: 'transaction-result-card',
  imports: [FontAwesomeModule,RouterLink],
  templateUrl: './card.component.html',
  styleUrl: './card.component.css'
})
export class CardComponent {
  @Input() account: TransactionRecord|any; 

  UpdateAccount!: string; 
  accId!: string;

  ngOnInit() {
    if (this.account && this.account.accountNumber) {
      this.UpdateAccount = `update/${this.account.accountNumber}`;
      this.accId = `view/${this.account.accountNumber}`;
    }
  }
  faEye = faEye;
  faEdit = faEdit;
  faTrash = faTrash;

}
