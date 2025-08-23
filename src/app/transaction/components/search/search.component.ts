
import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faSearch,faPlus,faCircleDown, faCircleUp, faArrowRightArrowLeft} from '@fortawesome/free-solid-svg-icons';
import { RouterLink } from '@angular/router';
import { injectDispatch,injectSelector } from '@reduxjs/angular-redux';
import { setLoading, setTransaction } from '../../../state/transactionSlice';
import { RootState } from '../../../state/store';
import { TransactionController } from '../../controller/transaction.controller';
import { TransactionRecord } from '../../dtos/transaction.dtos';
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

  setLoading =setLoading;
  dispatch = injectDispatch();
  public demoData = injectSelector((state: RootState) => state.transaction.list);
  public loading = injectSelector((state: RootState) => state.transaction.loading);
  constructor(private controller:TransactionController) {}
      
    search(keyword: string) {
    this.dispatch(setLoading(true)); 
  
    this.controller.getByAccount(Number(keyword))
      .subscribe({
        next: (data: TransactionRecord[]) => {
           setTimeout(() => {
         this.dispatch(setTransaction(data)); 
         console.log(data)
        }, 1000);
         
        },
        error: (err:any) => {
          console.error('Error loading records', err);
          this.dispatch(setTransaction([]));
        }
      });
  }
}
