import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BreakdownHistoryComponent } from './breakdown-history.component';

describe('BreakdownHistoryComponent', () => {
  let component: BreakdownHistoryComponent;
  let fixture: ComponentFixture<BreakdownHistoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BreakdownHistoryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BreakdownHistoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
