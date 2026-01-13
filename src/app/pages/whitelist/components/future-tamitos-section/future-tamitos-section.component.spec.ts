import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FutureTamitosSectionComponent } from './future-tamitos-section.component';

describe('FutureTamitosSectionComponent', () => {
  let component: FutureTamitosSectionComponent;
  let fixture: ComponentFixture<FutureTamitosSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FutureTamitosSectionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FutureTamitosSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
