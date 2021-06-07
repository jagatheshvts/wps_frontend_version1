import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CrewlistComponent } from './crewlist.component';

describe('CrewlistComponent', () => {
  let component: CrewlistComponent;
  let fixture: ComponentFixture<CrewlistComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CrewlistComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CrewlistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
