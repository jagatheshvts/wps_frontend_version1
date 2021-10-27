import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CallsheetPopupComponent } from './callsheet-popup.component';

describe('CallsheetPopupComponent', () => {
  let component: CallsheetPopupComponent;
  let fixture: ComponentFixture<CallsheetPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CallsheetPopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CallsheetPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
