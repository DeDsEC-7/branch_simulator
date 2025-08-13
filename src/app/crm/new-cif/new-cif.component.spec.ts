import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewCIFComponent } from './new-cif.component';

describe('NewCIFComponent', () => {
  let component: NewCIFComponent;
  let fixture: ComponentFixture<NewCIFComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewCIFComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewCIFComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
