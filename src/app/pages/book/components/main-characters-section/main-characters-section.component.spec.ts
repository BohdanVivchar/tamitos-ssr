import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MainCharactersSectionComponent } from './main-characters-section.component';

describe('MainCharactersSectionComponent', () => {
  let component: MainCharactersSectionComponent;
  let fixture: ComponentFixture<MainCharactersSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainCharactersSectionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MainCharactersSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
