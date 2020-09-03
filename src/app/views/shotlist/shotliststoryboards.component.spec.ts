import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ShotliststoryboardsComponent } from './shotliststoryboards.component';

describe('ShotliststoryboardsComponent', () => {
  let component: ShotliststoryboardsComponent;
  let fixture: ComponentFixture<ShotliststoryboardsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ShotliststoryboardsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ShotliststoryboardsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
