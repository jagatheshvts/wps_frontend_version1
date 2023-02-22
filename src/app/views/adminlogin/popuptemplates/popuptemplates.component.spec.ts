import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PopuptemplatesComponent } from './popuptemplates.component';

describe('PopuptemplatesComponent', () => {
  let component: PopuptemplatesComponent;
  let fixture: ComponentFixture<PopuptemplatesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PopuptemplatesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PopuptemplatesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
