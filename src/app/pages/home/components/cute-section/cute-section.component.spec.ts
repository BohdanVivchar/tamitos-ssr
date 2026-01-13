import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CuteSectionComponent } from './cute-section.component';

describe('CuteSectionComponent', () => {
  let component: CuteSectionComponent;
  let fixture: ComponentFixture<CuteSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CuteSectionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CuteSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
