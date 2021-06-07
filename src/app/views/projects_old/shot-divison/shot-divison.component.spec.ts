import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ShotDivisonComponent } from './shot-divison.component';

describe('ShotDivisonComponent', () => {
  let component: ShotDivisonComponent;
  let fixture: ComponentFixture<ShotDivisonComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ShotDivisonComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ShotDivisonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
