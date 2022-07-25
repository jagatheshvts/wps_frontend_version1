import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShotTakesComponent } from './shot-takes.component';

describe('ShotTakesComponent', () => {
  let component: ShotTakesComponent;
  let fixture: ComponentFixture<ShotTakesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ShotTakesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ShotTakesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
