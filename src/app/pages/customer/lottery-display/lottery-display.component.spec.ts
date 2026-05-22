import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LotteryDisplayComponent } from './lottery-display.component';

describe('LotteryDisplayComponent', () => {
  let component: LotteryDisplayComponent;
  let fixture: ComponentFixture<LotteryDisplayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LotteryDisplayComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LotteryDisplayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
