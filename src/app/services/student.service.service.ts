import { Injectable, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Student } from '../models/student';

@Injectable({
  providedIn: 'root'
})
export class StudentServiceService {
  apiUrl: string = `https://ec2-52-66-239-234.projects.wecreateproblems.com/proxy/3000/students`;

  constructor(private http: HttpClient) { }

  addStudent(student: Student): Observable<Student> {
    return this.http.post<Student>(this.apiUrl, student);
  }

  getStudent(): Observable<Student[]> {
    return this.http.get<Student[]>(this.apiUrl);
  }
  
}
