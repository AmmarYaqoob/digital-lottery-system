import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LotteryDisplaySceenComponent } from './lottery-display-sceen.component';

describe('LotteryDisplaySceenComponent', () => {
  let component: LotteryDisplaySceenComponent;
  let fixture: ComponentFixture<LotteryDisplaySceenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LotteryDisplaySceenComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LotteryDisplaySceenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
