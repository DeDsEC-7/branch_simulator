import { Component } from '@angular/core';
import { RouterOutlet,Router} from '@angular/router';
import { SearchComponent } from './components/search/search.component';
import { ResultsComponent } from './components/results/results.component';
import { BreadcrumbComponent } from '../components/breadcrumb/breadcrumb.component';
@Component({
  selector: 'app-account',
  imports: [RouterOutlet,SearchComponent,ResultsComponent,BreadcrumbComponent],
  templateUrl: './account.component.html',
  styleUrl: './account.component.css'
})
export class AccountComponent {
   showHomeOnly = true;
constructor(private router: Router) {
  
    this.router.events.subscribe(() => {
      this.showHomeOnly = !this.router.url.includes('/account/new') && !this.router.url.includes('/account/update') &&
      !this.router.url.includes('/account/view') && !this.router.url.includes('/account/delete');
    });
  }
}
