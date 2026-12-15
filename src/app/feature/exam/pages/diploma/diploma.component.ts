import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ExamsService } from '../../services/exams.service';
import { Exam } from '../../interface/exams';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';

@Component({
  selector: 'app-diploma',
  imports: [PageHeaderComponent, RouterLink],
  templateUrl: './diploma.component.html',
  styleUrl: './diploma.component.scss',
})
export class DiplomaComponent implements OnInit {
  private readonly _route = inject(ActivatedRoute);
  private readonly _examServices = inject(ExamsService);
  title!: string;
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
        this.title = res.payload.diploma.title;
      },
      error: (err) => console.log(err),
    });
  }

  getIcon(title: string): string {
    if (!title) return 'default-icon';
    if (title.includes('Front-end Diploma')) return 'pi pi-desktop';
    if (title.includes('Node.JSss')) return 'pi pi-server';
    if (title.includes('Postgres')) return 'pi pi-database';
    if (title.includes('Product Management')) return 'pi pi-briefcase';
    if (title.includes('Software Testing')) return 'pi pi-check-circle';
    if (title.includes('Artificial Intelligence')) return 'pi pi-microchip-ai';
    if (title.includes('Mobile App Development Diploma')) return 'pi pi-mobile';
    if (title.includes('Cyber Security')) return 'pi pi-shield';
    if (title.includes('Machine Learning')) return 'pi pi-chart-line';
    if (title.includes('Data Science')) return 'pi pi-chart-bar';
    if (title.includes('DevOps Engineering')) return 'pi pi-cloud-upload';
    if (title.includes('Mobile App Development')) return 'pi pi-mobile';

    return 'pi pi-graduation-cap';
  }
}
