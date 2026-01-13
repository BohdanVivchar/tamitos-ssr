import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BlogDerailComponent } from './blog-derail.component';

describe('BlogDerailComponent', () => {
  let component: BlogDerailComponent;
  let fixture: ComponentFixture<BlogDerailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BlogDerailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BlogDerailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
