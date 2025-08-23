import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../api.service';
import { TransactionRecord } from '../dtos/transaction.dtos';
import { AccountCheckRecord } from '../../account/dtos/account.dtos';
import { CURDMessage } from '../../components/dtos/miscellaneous.dto';

@Injectable({
  providedIn: 'root'
})
export class TransactionController {
  private endpoint = 'transactions';

  constructor(private api: ApiService) {}
  checkAccountExists(accountNumber: number): Observable<AccountCheckRecord | null> {
    return this.api.get<AccountCheckRecord | null>(`accounts/check/${accountNumber}`);
  }
  getByAccount(accountNumber: number): Observable<TransactionRecord[]> {
    return this.api.get<TransactionRecord[]>(`${this.endpoint}/account/${accountNumber}`);
  }

  deposit(accountNumber: number, amount: number, remarks?: string): Observable<CURDMessage> {
    return this.api.post<CURDMessage>(`${this.endpoint}/deposit`, {
      accountNumber,
      amount,
      remarks
    });
  }

  withdraw(accountNumber: number, amount: number, remarks?: string): Observable<CURDMessage> {
    return this.api.post<CURDMessage>(`${this.endpoint}/withdraw`, {
      accountNumber,
      amount,
      remarks
    });
  }

  transfer(accountNumber: number, targetAccountNumber: number, amount: number, remarks?: string): Observable<CURDMessage> {
    return this.api.post<CURDMessage>(`${this.endpoint}/transfer`, {
      accountNumber,
      targetAccountNumber,
      amount,
      remarks
    });
  }
}
