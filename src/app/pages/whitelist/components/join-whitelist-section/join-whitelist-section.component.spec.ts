import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JoinWhitelistSectionComponent } from './join-whitelist-section.component';

describe('JoinWhitelistSectionComponent', () => {
  let component: JoinWhitelistSectionComponent;
  let fixture: ComponentFixture<JoinWhitelistSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JoinWhitelistSectionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JoinWhitelistSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
