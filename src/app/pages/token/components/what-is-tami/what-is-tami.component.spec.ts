import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WhatIsTamiComponent } from './what-is-tami.component';

describe('WhatIsTamiComponent', () => {
  let component: WhatIsTamiComponent;
  let fixture: ComponentFixture<WhatIsTamiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WhatIsTamiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WhatIsTamiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
