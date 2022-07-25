import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { StoryeditorComponent } from './storyeditor.component';

describe('StoryeditorComponent', () => {
  let component: StoryeditorComponent;
  let fixture: ComponentFixture<StoryeditorComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ StoryeditorComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(StoryeditorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
