import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ShotlistsummaryComponent } from './shotlist-summary.component';

describe('ShotlistsummaryComponent', () => {
  let component: ShotlistsummaryComponent;
  let fixture: ComponentFixture<ShotlistsummaryComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ShotlistsummaryComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ShotlistsummaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
