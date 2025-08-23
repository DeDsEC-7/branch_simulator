
import { Component } from '@angular/core';
import { CardComponent } from './card/card.component';
import { CardPlaceholder } from '../placeholders/card/card.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faFolderOpen } from '@fortawesome/free-regular-svg-icons';
import { RootState } from '../../../state/store';
import { injectSelector,injectDispatch} from '@reduxjs/angular-redux';

@Component({
  selector: 'crm-results',
  imports: [CardComponent,FontAwesomeModule,CardPlaceholder],
  templateUrl: './results.component.html',
  styleUrl: './results.component.css'
})
export class ResultsComponent {
  public demoData = injectSelector((state: RootState) => state.crm.list);
  public isLoading = injectSelector((state: RootState) => state.crm.loading);
  dispatch = injectDispatch();

  loading = true;
  faFolderOpen = faFolderOpen;
  loop = Array(8).fill(0); 
}
