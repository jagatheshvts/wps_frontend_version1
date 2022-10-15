import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScriptnavigationComponent } from './scriptnavigation.component';

describe('ScriptnavigationComponent', () => {
  let component: ScriptnavigationComponent;
  let fixture: ComponentFixture<ScriptnavigationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ScriptnavigationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ScriptnavigationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
