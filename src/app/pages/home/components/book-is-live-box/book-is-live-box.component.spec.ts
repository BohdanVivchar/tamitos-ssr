import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookIsLiveBoxComponent } from './book-is-live-box.component';

describe('BookIsLiveBoxComponent', () => {
  let component: BookIsLiveBoxComponent;
  let fixture: ComponentFixture<BookIsLiveBoxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookIsLiveBoxComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BookIsLiveBoxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
