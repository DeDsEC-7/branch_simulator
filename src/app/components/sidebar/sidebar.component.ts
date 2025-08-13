
import { Component,Input } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faIdCard, faFileInvoice, faExchangeAlt, faCircleCheck } from '@fortawesome/free-solid-svg-icons';
import { RouterLink,RouterLinkActive } from '@angular/router';
@Component({
  selector: 'app-sidebar',
  imports: [ FontAwesomeModule,RouterLink,RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})

export class SidebarComponent {
  @Input() isOpen = true;

   public navLinks: { label: string; icon: any; route: string }[];
    
  constructor() {
    this.navLinks = [
      { label: 'CRM', icon: faIdCard, route: '/crm' },
      { label: 'Account', icon: faFileInvoice, route: '/account' },
      { label: 'Transactions', icon: faExchangeAlt, route: '/transactions' },
      { label: 'KYC Approvals', icon: faCircleCheck, route: '/kyc' }
    ];
  }
}
