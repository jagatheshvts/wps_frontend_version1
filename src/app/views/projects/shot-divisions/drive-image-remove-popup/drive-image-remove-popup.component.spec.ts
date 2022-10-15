import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DriveImageRemovePopupComponent } from './drive-image-remove-popup.component';

describe('DriveImageRemovePopupComponent', () => {
  let component: DriveImageRemovePopupComponent;
  let fixture: ComponentFixture<DriveImageRemovePopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DriveImageRemovePopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DriveImageRemovePopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
