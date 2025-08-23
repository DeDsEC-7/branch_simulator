import { Injectable } from '@angular/core';
import { ApiService } from '../../api.service';
import { Observable } from 'rxjs';
import { CRMLiteRecord, CRMRecord,CRMCheckRecord } from '../dtos/crm.dtos';
import { CURDMessage } from '../../components/dtos/miscellaneous.dto';
@Injectable({
  providedIn: 'root'
})
export class CrmController {
  private endpoint = 'cifs';

  constructor(private api: ApiService, ) {}

  getAll(): Observable<CRMLiteRecord[]> {
    return this.api.get<CRMLiteRecord[]>(this.endpoint);
  }
  getLite(): Observable<CRMLiteRecord[]> {
    return this.api.get<CRMLiteRecord[]>(this.endpoint);
  }

  checkCifExists(cifId: number): Observable<CRMCheckRecord | null> {
    return this.api.get<CRMCheckRecord | null>(`${this.endpoint}/check/${cifId}`);
  }
  getById(id: string): Observable<CRMRecord> {
    return this.api.get<CRMRecord>(`${this.endpoint}/${id}`);
  }

   searchByKeyword(keyword: string): Observable<CRMLiteRecord[]> {
      return this.api.get<CRMLiteRecord[]>(`${this.endpoint}/search`, {
        keyword
      });
    }
     filterByStatus(status: string): Observable<CRMLiteRecord[]> {
      return this.api.get<CRMLiteRecord[]>(`${this.endpoint}/filter`, {
        status
      });
    }

  create(data: CRMRecord): Observable<CURDMessage> {
    return this.api.post<CURDMessage>(this.endpoint, data);
  }

  update(id: number, data: Partial<CRMRecord>): Observable<CURDMessage> {
    return this.api.put<CURDMessage>(`${this.endpoint}/${id}`, data);
  }

  delete(id: number): Observable<void> {
    return this.api.delete<void>(`${this.endpoint}/${id}`);
  }
}
