import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ElementPopupComponent } from './element-popup.component';

describe('ElementPopupComponent', () => {
  let component: ElementPopupComponent;
  let fixture: ComponentFixture<ElementPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ElementPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ElementPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
