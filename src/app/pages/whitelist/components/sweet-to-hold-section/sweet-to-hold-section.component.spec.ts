import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SweetToHoldSectionComponent } from './sweet-to-hold-section.component';

describe('SweetToHoldSectionComponent', () => {
  let component: SweetToHoldSectionComponent;
  let fixture: ComponentFixture<SweetToHoldSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SweetToHoldSectionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SweetToHoldSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
