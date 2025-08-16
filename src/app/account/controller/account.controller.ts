import { Injectable } from '@angular/core';
import { ApiService } from '../../api.service';
import { Observable } from 'rxjs';
import { CRMLiteRecord, CRMRecord } from '../dtos/account.dtos';
import { InjectDispatch } from '@reduxjs/angular-redux';
import { setCrm } from '../../state/crmSlice';
@Injectable({
  providedIn: 'root'
})
export class CrmController {
  private endpoint = 'crm';

  constructor(private api: ApiService, ) {}

  getAll(): Observable<CRMRecord[]> {
 
    return this.api.get<CRMRecord[]>(this.endpoint);
  }
  getLite(): Observable<CRMLiteRecord[]> {
    return this.api.get<CRMLiteRecord[]>(this.endpoint);
  }

  getById(id: number): Observable<CRMRecord> {
    return this.api.get<CRMRecord>(`${this.endpoint}/${id}`);
  }

  create(data: CRMRecord): Observable<CRMRecord> {
    return this.api.post<CRMRecord>(this.endpoint, data);
  }

  update(id: number, data: Partial<CRMRecord>): Observable<CRMRecord> {
    return this.api.put<CRMRecord>(`${this.endpoint}/${id}`, data);
  }

  delete(id: number): Observable<void> {
    return this.api.delete<void>(`${this.endpoint}/${id}`);
  }
}
