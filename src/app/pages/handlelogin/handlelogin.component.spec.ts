import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HandleloginComponent } from './handlelogin.component';

describe('HandleloginComponent', () => {
  let component: HandleloginComponent;
  let fixture: ComponentFixture<HandleloginComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HandleloginComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HandleloginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
