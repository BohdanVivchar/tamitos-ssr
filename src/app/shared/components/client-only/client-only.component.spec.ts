import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClientOnlyComponent } from './client-only.component';

describe('ClientOnlyComponent', () => {
  let component: ClientOnlyComponent;
  let fixture: ComponentFixture<ClientOnlyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClientOnlyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClientOnlyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
