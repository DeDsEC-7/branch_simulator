import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewCIFComponent } from './view-cif.component';

describe('ViewCIFComponent', () => {
  let component: ViewCIFComponent;
  let fixture: ComponentFixture<ViewCIFComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewCIFComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewCIFComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
