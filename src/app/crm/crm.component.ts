import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { RouterOutlet } from '@angular/router';
import { SearchComponent } from './components/search/search.component';
import { ResultsComponent } from './components/results/results.component';
import { BreadcrumbComponent } from '../components/breadcrumb/breadcrumb.component';
import { CrmController } from './controller/crm.controller';
import { injectDispatch } from '@reduxjs/angular-redux';
import { setLoading,setCrm } from '../state/crmSlice';
import { CRMLiteRecord } from './dtos/crm.dtos';

@Component({
  selector: 'app-crm',
  imports: [RouterOutlet, SearchComponent, ResultsComponent,BreadcrumbComponent],
  templateUrl: './crm.component.html',
  styleUrl: './crm.component.css'
})
export class CrmComponent {
  showHomeOnly = true;

  dispatch = injectDispatch();
  constructor(private router: Router) {
    this.router.events.subscribe(() => {
      this.showHomeOnly = !this.router.url.includes('/crm/new') && !this.router.url.includes('/crm/update') &&
      !this.router.url.includes('/crm/view') && !this.router.url.includes('/crm/delete');
    });
  }
  
}
