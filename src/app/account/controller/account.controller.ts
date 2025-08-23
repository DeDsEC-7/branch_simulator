import { Injectable } from '@angular/core';
import { ApiService } from '../../api.service';
import { Observable } from 'rxjs';
import { AccountLiteRecord, AccountRecord } from '../dtos/account.dtos';
import { CURDMessage } from '../../components/dtos/miscellaneous.dto';
import { CRMCheckRecord } from '../../crm/dtos/crm.dtos';
@Injectable({
  providedIn: 'root'
})
export class AccountController {
  private endpoint = 'accounts';

  constructor(private api: ApiService, ) {}


  getAll(): Observable<AccountLiteRecord[]> {

    return this.api.get<AccountLiteRecord[]>(this.endpoint);
  }
  getLite(): Observable<AccountLiteRecord[]> {
    return this.api.get<AccountLiteRecord[]>(this.endpoint);
  }
 
  searchByKeyword(keyword: string): Observable<AccountLiteRecord[]> {
    return this.api.get<AccountLiteRecord[]>(`${this.endpoint}/search`, {
      keyword
    });
  }
   filterByStatus(status: string): Observable<AccountLiteRecord[]> {
    return this.api.get<AccountLiteRecord[]>(`${this.endpoint}/filter`, {
      status
    });
  }

  getById(id: string): Observable<AccountRecord> {
    return this.api.get<AccountRecord>(`${this.endpoint}/${id}`);
  }

  create(data: AccountRecord): Observable<CURDMessage> {
    return this.api.post<CURDMessage>(this.endpoint, data);
  }

  update(id: number, data: Partial<AccountRecord>): Observable<CURDMessage> {
    return this.api.put<CURDMessage>(`${this.endpoint}/${id}`, data);
  }

  delete(id: number): Observable<void> {
    return this.api.delete<void>(`${this.endpoint}/${id}`);
  }
}
