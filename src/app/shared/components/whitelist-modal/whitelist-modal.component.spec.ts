import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WhitelistModalComponent } from './whitelist-modal.component';

describe('WhitelistModalComponent', () => {
  let component: WhitelistModalComponent;
  let fixture: ComponentFixture<WhitelistModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WhitelistModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WhitelistModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
