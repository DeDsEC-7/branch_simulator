// validators/cif-exists.validator.ts
import { AbstractControl, AsyncValidatorFn } from '@angular/forms';
import { TransactionController } from '../../transaction/controller/transaction.controller';
import { map, catchError } from 'rxjs/operators';
import { of } from 'rxjs';

export function accountExistsValidator(controller: TransactionController, callback: (fullName: string | null) => void): AsyncValidatorFn {
  return (control: AbstractControl) => {
    if (!control.value) {
      callback(null); // clear name if empty
      return of(null);
    }

    return controller.checkAccountExists(Number(control.value)).pipe(
      map(record => {
        if (record && record.firstName) {
          const fullName = `${record.firstName} ${record.middleName ?? ''} ${record.lastName ?? ''}`.trim();
          callback(fullName); // pass full name back to component
          return null; // valid
        } else {
          callback(null);
          return { cifNotFound: true }; // invalid if no record
        }
      }),
      catchError(() => {
        callback(null);
        return of({ cifNotFound: true });
      })
    );
  };
}
