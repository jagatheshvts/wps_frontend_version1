import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { EditCategoryPopoverComponent } from './edit-category-popover.component';

describe('EditCategoryPopoverComponent', () => {
  let component: EditCategoryPopoverComponent;
  let fixture: ComponentFixture<EditCategoryPopoverComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ EditCategoryPopoverComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EditCategoryPopoverComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
