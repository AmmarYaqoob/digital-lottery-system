import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddLotteryComponent } from './add-lottery.component';

describe('AddLotteryComponent', () => {
  let component: AddLotteryComponent;
  let fixture: ComponentFixture<AddLotteryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddLotteryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddLotteryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
