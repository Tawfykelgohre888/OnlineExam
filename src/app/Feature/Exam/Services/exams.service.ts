import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../shared/environment/environment';
import { Exam } from '../interface/exams';
@Injectable({
  providedIn: 'root',
})
export class ExamsService {
  constructor(private readonly http: HttpClient) {}

  getAllExamsBySubject(id: String): Observable<Exam> {
    return this.http.get<Exam>(
      `${environment.BASE_URL}/api/exams?page=1&limit=12/${id} `,
    );
  }
}
