import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ShootingModalComponent } from './shooting-modal.component';

describe('ShootingModalComponent', () => {
  let component: ShootingModalComponent;
  let fixture: ComponentFixture<ShootingModalComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ShootingModalComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ShootingModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
