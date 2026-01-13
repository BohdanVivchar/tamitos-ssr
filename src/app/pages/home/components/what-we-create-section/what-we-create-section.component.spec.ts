import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WhatWeCreateSectionComponent } from './what-we-create-section.component';

describe('WhatWeCreateSectionComponent', () => {
  let component: WhatWeCreateSectionComponent;
  let fixture: ComponentFixture<WhatWeCreateSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WhatWeCreateSectionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WhatWeCreateSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
