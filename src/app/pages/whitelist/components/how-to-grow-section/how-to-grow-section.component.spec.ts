import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HowToGrowSectionComponent } from './how-to-grow-section.component';

describe('HowToGrowSectionComponent', () => {
  let component: HowToGrowSectionComponent;
  let fixture: ComponentFixture<HowToGrowSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HowToGrowSectionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HowToGrowSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
