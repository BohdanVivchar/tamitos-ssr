import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SimilarBlogsComponent } from './similar-blogs.component';

describe('SimilarBlogsComponent', () => {
  let component: SimilarBlogsComponent;
  let fixture: ComponentFixture<SimilarBlogsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SimilarBlogsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SimilarBlogsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
