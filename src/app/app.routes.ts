import { Routes } from '@angular/router';
import { CrmComponent } from './crm/crm.component';
import { AccountComponent } from './account/account.component';
import { TransactionComponent } from './transaction/transaction.component';
import { NewCIFComponent } from './crm/new-cif/new-cif.component';
import { UpdateCIFComponent } from './crm/update-cif/update-cif.component';
import { ViewCIFComponent } from './crm/view-cif/view-cif.component';
export const routes: Routes = [
    {
        path: 'crm',
        component: CrmComponent,
        data: { breadcrumb: 'CRM' },
        children:[
            {
            path: 'new',
            component: NewCIFComponent,
            data: { breadcrumb: 'New' },
            },
            {
            path: 'update/:id',
            component: UpdateCIFComponent,
             data: { breadcrumb: 'Update' },
            },
            {
            path: 'view/:id',
            component: ViewCIFComponent,
             data: { breadcrumb: 'View' },
            }
        ]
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
