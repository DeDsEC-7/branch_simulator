
import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faSearch,faFilter,faPlus} from '@fortawesome/free-solid-svg-icons';
import { RouterLink } from '@angular/router';
import { injectDispatch,injectSelector } from '@reduxjs/angular-redux';
import { searchCif,setLoading } from '../../../state/crmSlice';
import { RootState } from '../../../state/store';
@Component({
  selector: 'crm-search',
  imports: [FontAwesomeModule,RouterLink],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css'
})
export class SearchComponent {
  faSearch = faSearch;
  faFilter = faFilter;
  faPlus = faPlus;
  NewCIF = "new"
  searchCif = searchCif;
  setLoading =setLoading;
  dispatch = injectDispatch();
  public demoData = injectSelector((state: RootState) => state.crm.list);
  public loading = injectSelector((state: RootState) => state.crm.loading);

  search (keyword:string) {
     this.dispatch(searchCif(keyword));
     setTimeout(() => {
      this.dispatch(setLoading());
      }, 1000);
      
  }
}
