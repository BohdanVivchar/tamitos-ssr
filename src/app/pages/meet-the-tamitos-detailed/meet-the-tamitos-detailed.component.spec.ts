import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MeetTheTamitosDetailedComponent } from './meet-the-tamitos-detailed.component';

describe('MeetTheTamitosDetailedComponent', () => {
  let component: MeetTheTamitosDetailedComponent;
  let fixture: ComponentFixture<MeetTheTamitosDetailedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MeetTheTamitosDetailedComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MeetTheTamitosDetailedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
