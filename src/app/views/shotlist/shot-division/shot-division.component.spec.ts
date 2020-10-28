import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ShotDivisionComponent } from './shot-division.component';

describe('ShotDivisionComponent', () => {
  let component: ShotDivisionComponent;
  let fixture: ComponentFixture<ShotDivisionComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ShotDivisionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ShotDivisionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
