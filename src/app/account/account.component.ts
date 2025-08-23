import { injectSelector,injectDispatch } from '@reduxjs/angular-redux';
import { Component } from '@angular/core';
import { RouterOutlet,Router} from '@angular/router';
import { SearchComponent } from './components/search/search.component';
import { ResultsComponent } from './components/results/results.component';
import { BreadcrumbComponent } from '../components/breadcrumb/breadcrumb.component';
import { setLoading,setAccount } from '../state/accountSlice';
import { RootState } from '../state/store';
import { AccountLiteRecord } from './dtos/account.dtos';
import { AccountController } from './controller/account.controller';
@Component({
  selector: 'app-account',
  imports: [RouterOutlet,SearchComponent,ResultsComponent,BreadcrumbComponent],
  templateUrl: './account.component.html',
  styleUrl: './account.component.css'
})
export class AccountComponent {
   showHomeOnly = true;
   dispatch = injectDispatch();
  constructor(private router: Router, private controller:AccountController) {
  
    this.router.events.subscribe(() => {
      this.showHomeOnly = !this.router.url.includes('/account/new') && !this.router.url.includes('/account/update') &&
      !this.router.url.includes('/account/view') && !this.router.url.includes('/account/delete');
    });
  }

  //  ngOnInit() {
  //   this.dispatch(setLoading());
  
  //   this.controller.getAll()
  //     .subscribe({
  //       next: (data: AccountLiteRecord[]) => {
  //         const res = data;
  //         this.dispatch(setAccount(res));
  //         console.log(res);
  //       },
  //       error: (err) => {
  //         console.error('Error loading records', err);
  //       }
  //     });
    
  //   }
}
