import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CharactercastComponent } from './character-cast.component';

describe('CharactercastComponent', () => {
  let component: CharactercastComponent;
  let fixture: ComponentFixture<CharactercastComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CharactercastComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CharactercastComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
