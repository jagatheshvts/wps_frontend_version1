import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShotNotesComponent } from './shot-notes.component';

describe('ShotNotesComponent', () => {
  let component: ShotNotesComponent;
  let fixture: ComponentFixture<ShotNotesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ShotNotesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ShotNotesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
