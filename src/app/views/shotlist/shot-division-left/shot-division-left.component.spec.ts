import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ShotDivisionLeftComponent } from './shot-division-left.component';

describe('ShotDivisionLeftComponent', () => {
  let component: ShotDivisionLeftComponent;
  let fixture: ComponentFixture<ShotDivisionLeftComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ShotDivisionLeftComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ShotDivisionLeftComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
