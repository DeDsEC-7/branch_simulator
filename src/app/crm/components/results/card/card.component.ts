import { Component, Input } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faEye,faEdit,faTrash} from '@fortawesome/free-solid-svg-icons';
import { RouterLink } from '@angular/router';
import { CRMLiteRecord } from '../../../dtos/crm.dtos';
import { DeleteComponent } from '../../../../components/modals/delete/delete.component';
@Component({
  selector: 'crm-result-card',
  imports: [FontAwesomeModule,RouterLink,DeleteComponent],
  templateUrl: './card.component.html',
  styleUrl: './card.component.css'
})
export class CardComponent {
  @Input() cif: CRMLiteRecord|any; 

  UpdateCIF!: string; 
  CIFID!: string;
  showDeleteModal = false;
  ngOnInit() {
    if (this.cif && this.cif.id) {
      this.UpdateCIF = `update/${this.cif.id}`;
      this.CIFID = `view/${this.cif.id}`;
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
    console.log("Deleting CIF:", this.cif.id);
    
    this.closeDeleteModal();
  }

}
