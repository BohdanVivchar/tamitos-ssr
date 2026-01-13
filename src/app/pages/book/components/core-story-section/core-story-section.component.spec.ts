import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CoreStorySectionComponent } from './core-story-section.component';

describe('CoreStorySectionComponent', () => {
  let component: CoreStorySectionComponent;
  let fixture: ComponentFixture<CoreStorySectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CoreStorySectionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CoreStorySectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
