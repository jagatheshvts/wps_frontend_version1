import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ShotConfirmationModalComponent } from './shot-confirmation-modal.component';

describe('ShotConfirmationModalComponent', () => {
  let component: ShotConfirmationModalComponent;
  let fixture: ComponentFixture<ShotConfirmationModalComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ShotConfirmationModalComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ShotConfirmationModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
