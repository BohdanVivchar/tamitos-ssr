import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlashMessageHolderComponent } from './flash-message-holder.component';

describe('FlashMessageHolderComponent', () => {
  let component: FlashMessageHolderComponent;
  let fixture: ComponentFixture<FlashMessageHolderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FlashMessageHolderComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FlashMessageHolderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
