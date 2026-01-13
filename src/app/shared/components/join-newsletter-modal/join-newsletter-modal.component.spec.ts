import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JoinNewsletterModalComponent } from './join-newsletter-modal.component';

describe('JoinNewsletterModalComponent', () => {
  let component: JoinNewsletterModalComponent;
  let fixture: ComponentFixture<JoinNewsletterModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JoinNewsletterModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JoinNewsletterModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
