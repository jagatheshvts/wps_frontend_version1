import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShootlocationsComponent } from './shootlocations.component';

describe('ShootlocationsComponent', () => {
  let component: ShootlocationsComponent;
  let fixture: ComponentFixture<ShootlocationsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ShootlocationsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ShootlocationsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
