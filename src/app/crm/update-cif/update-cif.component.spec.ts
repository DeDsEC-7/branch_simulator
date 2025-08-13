import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateCIFComponent } from './update-cif.component';

describe('UpdateCIFComponent', () => {
  let component: UpdateCIFComponent;
  let fixture: ComponentFixture<UpdateCIFComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateCIFComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateCIFComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
