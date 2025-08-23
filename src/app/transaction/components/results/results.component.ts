import { Component } from '@angular/core';

import { CardPlaceholder } from '../placeholders/card/card.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faFolderOpen } from '@fortawesome/free-regular-svg-icons';
import { RootState } from '../../../state/store';
import { injectSelector } from '@reduxjs/angular-redux';
@Component({
  selector: 'transaction-results',
  imports: [FontAwesomeModule,CardPlaceholder],
  templateUrl: './results.component.html',
  styleUrl: './results.component.css'
})
export class ResultsComponent {
  public demoData = injectSelector((state: RootState) => state.transaction.list);
  public isLoading = injectSelector((state: RootState) => state.transaction.loading);
  loading = true;
  faFolderOpen = faFolderOpen;
  loop = [
    1,1,1,1,1,1,1,1
  ]
  ngOnInit(){
     console.log(this.demoData().length);
  }
}
