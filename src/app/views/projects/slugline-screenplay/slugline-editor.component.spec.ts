import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SluglineEditorComponent } from './slugline-editor.component';

describe('SluglineEditorComponent', () => {
  let component: SluglineEditorComponent;
  let fixture: ComponentFixture<SluglineEditorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SluglineEditorComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SluglineEditorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
