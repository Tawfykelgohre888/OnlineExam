import { Component, inject, OnInit, signal } from '@angular/core';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { ActivatedRoute } from '@angular/router';
import { ExamsService } from '../../Services/exams.service';
import { Exam } from '../../interface/exams';

@Component({
  selector: 'app-exam-pages',
  imports: [PageHeaderComponent],
  templateUrl: './exam-pages.component.html',
  styleUrl: './exam-pages.component.scss',
})
export class ExamPagesComponent implements OnInit {
  private readonly _route = inject(ActivatedRoute);
  private readonly _examServices = inject(ExamsService);

  exam = signal<Exam[]>([]);
  ngOnInit() {
    const id = this._route.snapshot.paramMap.get('id');
    if (id) {
      this.getAllExamsBySubject(id);
    }
  }

  getAllExamsBySubject(id: string) {
    this._examServices.getAllExamsBySubject(id).subscribe({
      next: (res: Exam) => {
        this.exam.set(res.payload.diploma.exams);
        console.log(res.payload.diploma.exams);
      },
      error: (err) => console.log(err),
    });
  }
}
