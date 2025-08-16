import { Routes } from '@angular/router';
import { CrmComponent } from './crm/crm.component';
import { AccountComponent } from './account/account.component';
import { TransactionComponent } from './transaction/transaction.component';

import { NewCIFComponent } from './crm/new-cif/new-cif.component';
import { UpdateCIFComponent } from './crm/update-cif/update-cif.component';
import { ViewCIFComponent } from './crm/view-cif/view-cif.component';

import { NewAccountComponent } from './account/new-account/new-account.component';
import { UpdateAccountComponent } from './account/update-account/update-account.component';
import { ViewAccountComponent } from './account/view-account/view-account.component';

import { TransferComponent } from './transaction/transfer/transfer.component';
import { WithdrawComponent } from './transaction/withdraw/withdraw.component';
import { DepositComponent } from './transaction/deposit/deposit.component';
export const routes: Routes = [
    {
        path: 'crm',
        component: CrmComponent,
        data: { breadcrumb: 'CRM' },
        children:[
            {
            path: 'new',
            component: NewCIFComponent,
            data: { breadcrumb: 'Create' },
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
        data: { breadcrumb: 'Account' },
        component: AccountComponent,
        children:[
            {
            path: 'new',
            component: NewAccountComponent,
            data: { breadcrumb: 'Create' },
            },
            {
            path: 'update/:id',
            component: UpdateAccountComponent,
             data: { breadcrumb: 'Update' },
            },
            {
            path: 'view/:id',
            component: ViewAccountComponent,
             data: { breadcrumb: 'View' },
            }
        ]
    },
    {
        path: 'transactions',
        component: TransactionComponent,
         data: { breadcrumb: 'Transactions' },
         children:[
            {
            path: 'transfer',
            component: TransferComponent,
            data: { breadcrumb: 'Transfer' },
            },
            {
            path: 'deposit',
            component: DepositComponent,
             data: { breadcrumb: 'Deposit' },
            },
            {
            path: 'withdraw',
            component: WithdrawComponent,
            data: { breadcrumb: 'Withdraw' },
            },
        ]
    },
];
