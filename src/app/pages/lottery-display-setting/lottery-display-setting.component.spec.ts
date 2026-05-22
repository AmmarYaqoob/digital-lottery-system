import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LotteryDisplaySettingComponent } from './lottery-display-setting.component';

describe('LotteryDisplaySettingComponent', () => {
  let component: LotteryDisplaySettingComponent;
  let fixture: ComponentFixture<LotteryDisplaySettingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LotteryDisplaySettingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LotteryDisplaySettingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
