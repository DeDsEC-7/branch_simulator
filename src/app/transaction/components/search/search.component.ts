
import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faSearch,faFilter,faPlus,faCircleDown, faCircleUp, faArrowRightArrowLeft} from '@fortawesome/free-solid-svg-icons';
import { RouterLink } from '@angular/router';
import { injectDispatch,injectSelector } from '@reduxjs/angular-redux';
import { searchAccount,setLoading } from '../../../state/accountSlice';
import { RootState } from '../../../state/store';
@Component({
  selector: 'transaction-search',
  imports: [FontAwesomeModule,RouterLink],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css'
})
export class SearchComponent {
  faSearch = faSearch;
  faFilter = faFilter;
  faPlus = faPlus;
  faCircleDown =faCircleDown
  faCircleUp =faCircleUp
  faArrowRightArrowLeft =faArrowRightArrowLeft
  transfer = "transfer";
  deposit = "deposit";
  withdraw = "withdraw";
  searchAccount = searchAccount;
  setLoading =setLoading;
  dispatch = injectDispatch();
  public demoData = injectSelector((state: RootState) => state.account.list);
  public loading = injectSelector((state: RootState) => state.account.loading);

  search (keyword:string) {
     this.dispatch(searchAccount(keyword));
     setTimeout(() => {
      this.dispatch(setLoading());
      }, 1000);
      
  }
}
