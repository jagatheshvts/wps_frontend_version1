import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ShootingPopupComponent } from './shooting-popup.component';

describe('ShootingPopupComponent', () => {
  let component: ShootingPopupComponent;
  let fixture: ComponentFixture<ShootingPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ShootingPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ShootingPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
