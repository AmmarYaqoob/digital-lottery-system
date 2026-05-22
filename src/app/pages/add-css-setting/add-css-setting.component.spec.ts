import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddCssSettingComponent } from './add-css-setting.component';

describe('AddCssSettingComponent', () => {
  let component: AddCssSettingComponent;
  let fixture: ComponentFixture<AddCssSettingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddCssSettingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddCssSettingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
