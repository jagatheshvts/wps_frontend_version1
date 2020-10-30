import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ShotDivisionRightComponent } from './shot-division-right.component';

describe('ShotDivisionRightComponent', () => {
  let component: ShotDivisionRightComponent;
  let fixture: ComponentFixture<ShotDivisionRightComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ShotDivisionRightComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ShotDivisionRightComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
