import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddIndexingSceneComponent } from './add-indexing-scene.component';

describe('AddIndexingSceneComponent', () => {
  let component: AddIndexingSceneComponent;
  let fixture: ComponentFixture<AddIndexingSceneComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddIndexingSceneComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddIndexingSceneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
