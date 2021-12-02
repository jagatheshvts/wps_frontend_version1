import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CloneDocumentComponent } from './clone-document.component';

describe('CloneDocumentComponent', () => {
  let component: CloneDocumentComponent;
  let fixture: ComponentFixture<CloneDocumentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CloneDocumentComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CloneDocumentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
