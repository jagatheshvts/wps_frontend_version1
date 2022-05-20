import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MasterlocationComponent } from './masterlocation.component';

describe('MasterlocationComponent', () => {
  let component: MasterlocationComponent;
  let fixture: ComponentFixture<MasterlocationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MasterlocationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MasterlocationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
