import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CharityBoxComponent } from './charity-box.component';

describe('CharityBoxComponent', () => {
  let component: CharityBoxComponent;
  let fixture: ComponentFixture<CharityBoxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CharityBoxComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CharityBoxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
