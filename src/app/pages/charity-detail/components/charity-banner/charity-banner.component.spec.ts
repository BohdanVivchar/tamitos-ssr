import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CharityBannerComponent } from './charity-banner.component';

describe('CharityBannerComponent', () => {
  let component: CharityBannerComponent;
  let fixture: ComponentFixture<CharityBannerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CharityBannerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CharityBannerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
