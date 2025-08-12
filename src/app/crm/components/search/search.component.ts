
import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faSearch,faFilter,faPlus} from '@fortawesome/free-solid-svg-icons';
@Component({
  selector: 'crm-search',
  imports: [FontAwesomeModule],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css'
})
export class SearchComponent {
  faSearch = faSearch;
  faFilter = faFilter;
  faPlus = faPlus;
}
