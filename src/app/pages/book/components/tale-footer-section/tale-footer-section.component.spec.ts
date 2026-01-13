import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaleFooterSectionComponent } from './tale-footer-section.component';

describe('TaleFooterSectionComponent', () => {
  let component: TaleFooterSectionComponent;
  let fixture: ComponentFixture<TaleFooterSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaleFooterSectionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TaleFooterSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
