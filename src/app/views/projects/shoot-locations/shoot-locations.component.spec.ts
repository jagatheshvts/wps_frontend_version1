import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ShootLocationsComponent } from './shoot-locations.component';

describe('ShootLocationsComponent', () => {
  let component: ShootLocationsComponent;
  let fixture: ComponentFixture<ShootLocationsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ShootLocationsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ShootLocationsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
