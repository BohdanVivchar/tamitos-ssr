import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HowWeMadeTheBookSectionComponent } from './how-we-made-the-book-section.component';

describe('HowWeMadeTheBookSectionComponent', () => {
  let component: HowWeMadeTheBookSectionComponent;
  let fixture: ComponentFixture<HowWeMadeTheBookSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HowWeMadeTheBookSectionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HowWeMadeTheBookSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
