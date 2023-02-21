import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubpopComponent } from './subpop.component';

describe('SubpopComponent', () => {
  let component: SubpopComponent;
  let fixture: ComponentFixture<SubpopComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SubpopComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SubpopComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
