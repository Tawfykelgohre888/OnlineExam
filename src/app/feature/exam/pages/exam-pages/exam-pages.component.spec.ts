import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExamPagesComponent } from './exam-pages.component';

describe('ExamPagesComponent', () => {
  let component: ExamPagesComponent;
  let fixture: ComponentFixture<ExamPagesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExamPagesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExamPagesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
