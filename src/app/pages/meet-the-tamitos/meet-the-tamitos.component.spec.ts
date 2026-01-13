import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MeetTheTamitosComponent } from './meet-the-tamitos.component';

describe('MeetTheTamitosComponent', () => {
  let component: MeetTheTamitosComponent;
  let fixture: ComponentFixture<MeetTheTamitosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MeetTheTamitosComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MeetTheTamitosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
