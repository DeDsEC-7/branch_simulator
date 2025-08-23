
import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faSearch,faPlus,faCircleDown, faCircleUp, faArrowRightArrowLeft} from '@fortawesome/free-solid-svg-icons';
import { RouterLink } from '@angular/router';
import { injectDispatch,injectSelector } from '@reduxjs/angular-redux';
import { getTransactions,setLoading } from '../../../state/transactionSlice';
import { RootState } from '../../../state/store';
@Component({
  selector: 'transaction-search',
  imports: [FontAwesomeModule,RouterLink],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css'
})
export class SearchComponent {
  faSearch = faSearch;
  faPlus = faPlus;
  faCircleDown =faCircleDown
  faCircleUp =faCircleUp
  faArrowRightArrowLeft =faArrowRightArrowLeft
  transfer = "transfer";
  deposit = "deposit";
  withdraw = "withdraw";
  getTransactions = getTransactions;
  setLoading =setLoading;
  dispatch = injectDispatch();
  public demoData = injectSelector((state: RootState) => state.transaction.list);
  public loading = injectSelector((state: RootState) => state.transaction.loading);
  //102200000002
  search (keyword:string) {
    const accountNumber = +keyword; 
     this.dispatch(getTransactions(accountNumber));
     setTimeout(() => {
      this.dispatch(setLoading());
      }, 1000);
      
  }
}
