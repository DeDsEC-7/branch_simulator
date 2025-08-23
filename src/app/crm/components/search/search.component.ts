
import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faSearch,faFilter,faPlus} from '@fortawesome/free-solid-svg-icons';
import { RouterLink } from '@angular/router';
import { injectDispatch,injectSelector } from '@reduxjs/angular-redux';
import { setLoading, setCrm } from '../../../state/crmSlice';
import { RootState } from '../../../state/store';
import { DropdownComponent } from '../../../components/dropdown/dropdown.component';
import { CrmController } from '../../controller/crm.controller';
import { CRMLiteRecord } from '../../dtos/crm.dtos';

@Component({
  selector: 'crm-search',
  imports: [FontAwesomeModule,RouterLink,DropdownComponent],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css'
})
export class SearchComponent {
  faSearch = faSearch;
  faFilter = faFilter;
  faPlus = faPlus;
  NewCIF = "new"
  setLoading =setLoading;
 
  dispatch = injectDispatch();
  public demoData = injectSelector((state: RootState) => state.crm.list);
  public loading = injectSelector((state: RootState) => state.crm.loading);

  filters = [
    { label: 'All', value: 'all'},
    { label: 'Active', value: 'ACTIVE'},
    { label: 'Saved', value: 'INACTIVE'},
    { label: 'Closed', value: 'CLOSED'},
    { label: 'Rejected', value: 'REJECTED'}
  ]

  onDropdownSelect(event: any) {
      console.log('here');
      this.dispatch(setLoading(true)); 
      if(event.value === "all"){
        this.controller.getAll()
      .subscribe({
        next: (data: CRMLiteRecord[]) => {
         setTimeout(() => {
         this.dispatch(setCrm(data));
        }, 1000);
         
        },
        error: (err:any) => {
          console.error('Error loading records', err);
          this.dispatch(setCrm([]));
        }
      });
      }else{
   this.controller.filterByStatus(event.value)
      .subscribe({
        next: (data: CRMLiteRecord[]) => {
         setTimeout(() => {
         this.dispatch(setCrm(data));
        }, 1000);
         
        },
        error: (err:any) => {
       
          this.dispatch(setCrm([]));
        }
      });
      }
  
    }
  
    constructor(private controller:CrmController) {}
      
    search(keyword: string) {
    this.dispatch(setLoading(true)); 
  
    this.controller.searchByKeyword(keyword)
      .subscribe({
        next: (data: CRMLiteRecord[]) => {
           setTimeout(() => {
         this.dispatch(setCrm(data)); 
        }, 1000);
         
        },
        error: (err:any) => {
          console.error('Error loading records', err);
          this.dispatch(setCrm([]));
        }
      });
  }
}
