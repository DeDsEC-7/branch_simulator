import { Component, Input } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faEye,faEdit,faTrash} from '@fortawesome/free-solid-svg-icons';
import { RouterLink } from '@angular/router';
import { AccountLiteRecord } from '../../../dtos/account.dtos';
import { DeleteComponent } from '../../../../components/modals/delete/delete.component';
@Component({
  selector: 'account-result-card',
  imports: [FontAwesomeModule,RouterLink,DeleteComponent],
  templateUrl: './card.component.html',
  styleUrl: './card.component.css'
})
export class CardComponent {
  @Input() account: AccountLiteRecord|any; 

  UpdateAccount!: string; 
  accId!: string;
  showDeleteModal = false;
  ngOnInit() {
    if (this.account && this.account.accountNumber) {
      this.UpdateAccount = `update/${this.account.accountNumber}`;
      this.accId = `view/${this.account.accountNumber}`;
    }
  }
  faEye = faEye;
  faEdit = faEdit;
  faTrash = faTrash;
  openDeleteModal() {
    this.showDeleteModal = true;
  }

  closeDeleteModal() {
    this.showDeleteModal = false;
  }

 
  confirmDelete() {
    this.closeDeleteModal();
  }

}
