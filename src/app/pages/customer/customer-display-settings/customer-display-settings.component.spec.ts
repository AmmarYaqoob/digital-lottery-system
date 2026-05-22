import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomerDisplaySettingsComponent } from './customer-display-settings.component';

describe('CustomerDisplaySettingsComponent', () => {
  let component: CustomerDisplaySettingsComponent;
  let fixture: ComponentFixture<CustomerDisplaySettingsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CustomerDisplaySettingsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CustomerDisplaySettingsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
