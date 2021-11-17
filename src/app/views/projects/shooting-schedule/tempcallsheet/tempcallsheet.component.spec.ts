import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TempcallsheetComponent } from './tempcallsheet.component';

describe('TempcallsheetComponent', () => {
  let component: TempcallsheetComponent;
  let fixture: ComponentFixture<TempcallsheetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TempcallsheetComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TempcallsheetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
