import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SluglineRevisionModalComponent } from './slugline-revision-modal.component';

describe('SluglineRevisionModalComponent', () => {
  let component: SluglineRevisionModalComponent;
  let fixture: ComponentFixture<SluglineRevisionModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SluglineRevisionModalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SluglineRevisionModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
