import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PopupSynopsisComponent } from './popup-synopsis.component';

describe('PopupSynopsisComponent', () => {
  let component: PopupSynopsisComponent;
  let fixture: ComponentFixture<PopupSynopsisComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PopupSynopsisComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PopupSynopsisComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
