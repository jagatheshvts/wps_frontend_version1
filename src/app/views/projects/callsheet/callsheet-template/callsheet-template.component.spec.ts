import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CallsheetTemplateComponent } from './callsheet-template.component';

describe('CallsheetTemplateComponent', () => {
  let component: CallsheetTemplateComponent;
  let fixture: ComponentFixture<CallsheetTemplateComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CallsheetTemplateComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CallsheetTemplateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
