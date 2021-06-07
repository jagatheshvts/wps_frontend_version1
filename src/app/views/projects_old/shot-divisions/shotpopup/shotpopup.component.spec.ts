import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ShotpopupComponent } from './shotpopup.component';

describe('ShotpopupComponent', () => {
  let component: ShotpopupComponent;
  let fixture: ComponentFixture<ShotpopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ShotpopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ShotpopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
