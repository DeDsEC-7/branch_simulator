import { Routes } from '@angular/router';
import { CrmComponent } from './crm/crm.component';
import { AccountComponent } from './account/account.component';
import { TransactionComponent } from './transaction/transaction.component';

export const routes: Routes = [
    {
        path: 'crm',
        component: CrmComponent
    },
    {
        path: 'account',
        component: AccountComponent
    },
     {
        path: 'transactions',
        component: TransactionComponent
    },
];
