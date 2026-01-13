import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TokenUtilitiesComponent } from './token-utilities.component';

describe('TokenUtilitiesComponent', () => {
  let component: TokenUtilitiesComponent;
  let fixture: ComponentFixture<TokenUtilitiesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TokenUtilitiesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TokenUtilitiesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
