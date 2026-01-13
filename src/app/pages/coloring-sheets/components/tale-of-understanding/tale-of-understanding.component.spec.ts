import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaleOfUnderstandingComponent } from './tale-of-understanding.component';

describe('TaleOfUnderstandingComponent', () => {
  let component: TaleOfUnderstandingComponent;
  let fixture: ComponentFixture<TaleOfUnderstandingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaleOfUnderstandingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TaleOfUnderstandingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
