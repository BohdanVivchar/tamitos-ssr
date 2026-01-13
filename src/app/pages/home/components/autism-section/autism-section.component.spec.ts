import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AutismSectionComponent } from './autism-section.component';

describe('AutismSectionComponent', () => {
  let component: AutismSectionComponent;
  let fixture: ComponentFixture<AutismSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AutismSectionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AutismSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
