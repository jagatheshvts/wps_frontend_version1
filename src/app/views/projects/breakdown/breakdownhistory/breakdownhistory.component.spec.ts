import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BreakdownhistoryComponent } from './breakdownhistory.component';

describe('BreakdownhistoryComponent', () => {
  let component: BreakdownhistoryComponent;
  let fixture: ComponentFixture<BreakdownhistoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BreakdownhistoryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BreakdownhistoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
