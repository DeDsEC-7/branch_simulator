import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faSearch,faFilter,faPlus} from '@fortawesome/free-solid-svg-icons';
import { Router, RouterLink } from '@angular/router';
import { injectDispatch,injectSelector } from '@reduxjs/angular-redux';
import { RootState } from '../../../state/store';
import { DropdownComponent } from '../../../components/dropdown/dropdown.component';
import { AccountController } from '../../controller/account.controller';
import { AccountLiteRecord } from '../../dtos/account.dtos';
import { setAccount,setLoading } from '../../../state/accountSlice';
@Component({
  selector: 'account-search',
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
  public demoData = injectSelector((state: RootState) => state.account.list);
  public loading = injectSelector((state: RootState) => state.account.loading);


  filters = [
    { label: 'All', value: 'all'},
    { label: 'Active', value: 'ACTIVE'},
    { label: 'Dormant', value: 'DORMANT'},
    { label: 'Closed', value: 'CLOSED'},
     { label: 'Frozen', value: 'FROZEN'}
  ]
  onDropdownSelect(event: any) {

    this.dispatch(setLoading(true)); 
    if(event.value === "all"){
      this.controller.getAll()
    .subscribe({
      next: (data: AccountLiteRecord[]) => {
       setTimeout(() => {
       this.dispatch(setAccount(data));
      }, 1000);
       
      },
      error: (err:any) => {
        console.error('Error loading records', err);
        this.dispatch(setAccount([]));
      }
    });
    }else{
 this.controller.filterByStatus(event.value)
    .subscribe({
      next: (data: AccountLiteRecord[]) => {
       setTimeout(() => {
       this.dispatch(setAccount(data));
      }, 1000);
       
      },
      error: (err:any) => {
     
        this.dispatch(setAccount([]));
      }
    });
    }

  }

  constructor(private router: Router, private controller:AccountController) {}
    
  search(keyword: string) {
  this.dispatch(setLoading(true)); 

  this.controller.searchByKeyword(keyword)
    .subscribe({
      next: (data: AccountLiteRecord[]) => {
         setTimeout(() => {
       this.dispatch(setAccount(data)); 
      }, 1000);
       
      },
      error: (err) => {
        console.error('Error loading records', err);
        this.dispatch(setAccount([]));
      }
    });
}
}
