import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndexingSceneComponent } from './indexing-scene.component';

describe('IndexingSceneComponent', () => {
  let component: IndexingSceneComponent;
  let fixture: ComponentFixture<IndexingSceneComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ IndexingSceneComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(IndexingSceneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
