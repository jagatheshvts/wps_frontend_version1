import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TakenotesPopupComponent } from './takenotes-popup.component';

describe('TakenotesPopupComponent', () => {
  let component: TakenotesPopupComponent;
  let fixture: ComponentFixture<TakenotesPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TakenotesPopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TakenotesPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
