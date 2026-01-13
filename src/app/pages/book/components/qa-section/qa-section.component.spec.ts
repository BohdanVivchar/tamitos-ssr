import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QASectionComponent } from './qa-section.component';

describe('QASectionComponent', () => {
  let component: QASectionComponent;
  let fixture: ComponentFixture<QASectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QASectionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QASectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
