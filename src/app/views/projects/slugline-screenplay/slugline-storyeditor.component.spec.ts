import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SluglineStoryeditorComponent } from './slugline-storyeditor.component';

describe('SluglineStoryeditorComponent', () => {
  let component: SluglineStoryeditorComponent;
  let fixture: ComponentFixture<SluglineStoryeditorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SluglineStoryeditorComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SluglineStoryeditorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
