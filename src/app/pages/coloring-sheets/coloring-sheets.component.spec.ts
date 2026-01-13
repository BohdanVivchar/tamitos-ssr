import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ColoringSheetsComponent } from './coloring-sheets.component';

describe('ColoringSheetsComponent', () => {
  let component: ColoringSheetsComponent;
  let fixture: ComponentFixture<ColoringSheetsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ColoringSheetsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ColoringSheetsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
