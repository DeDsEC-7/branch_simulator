import { Component } from '@angular/core';
import { RouterOutlet,Router} from '@angular/router';
import { SearchComponent } from './components/search/search.component';
import { ResultsComponent } from './components/results/results.component';
import { BreadcrumbComponent } from '../components/breadcrumb/breadcrumb.component';
@Component({
  selector: 'app-transaction',
  imports: [RouterOutlet,SearchComponent,BreadcrumbComponent,ResultsComponent],
  templateUrl: './transaction.component.html',
  styleUrl: './transaction.component.css'
})
export class TransactionComponent {
showHomeOnly = true;
  constructor(private router: Router) {
  
    this.router.events.subscribe(() => {
      this.showHomeOnly = !this.router.url.includes('/transactions/withdraw') && !this.router.url.includes('/transactions/deposit') 
      && !this.router.url.includes('/transactions/transfer');
    });
  }
}

