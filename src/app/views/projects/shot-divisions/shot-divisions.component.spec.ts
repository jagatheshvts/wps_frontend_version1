import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ShotDivisionsComponent } from './shot-divisions.component';

describe('ShotDivisionsComponent', () => {
  let component: ShotDivisionsComponent;
  let fixture: ComponentFixture<ShotDivisionsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ShotDivisionsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ShotDivisionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
