import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CallsheetPopupComponentTemp } from './callsheet-popup.component';

describe('CallsheetPopupComponent', () => {
  let component: CallsheetPopupComponentTemp;
  let fixture: ComponentFixture<CallsheetPopupComponentTemp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CallsheetPopupComponentTemp ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CallsheetPopupComponentTemp);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
