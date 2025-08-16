import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardPlaceholder } from './card.component';

describe('CardComponent', () => {
  let component: CardPlaceholder;
  let fixture: ComponentFixture<CardPlaceholder>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardPlaceholder]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardPlaceholder);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
