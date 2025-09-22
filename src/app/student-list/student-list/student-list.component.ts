import { Component, OnInit } from '@angular/core';
import { Student } from 'src/app/models/student';
import { StudentServiceService } from 'src/app/services/student.service.service';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.css']
})
export class StudentListComponent implements OnInit {
  constructor(private sc: StudentServiceService) { }

  students: Student[] = [];
  searchTerm!: string;


  ngOnInit(): void {
    this.getStudents();
  }

  getStudents(): void {
    this.sc.getStudent().subscribe((data) => {
      this.students = data;
    });
  }



}
