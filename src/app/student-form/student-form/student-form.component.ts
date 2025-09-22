import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { StudentServiceService } from 'src/app/services/student.service.service';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.css']
})
export class StudentFormComponent implements OnInit {
  studentForm!: FormGroup;
  successMessage!: string;

  constructor(private sc: StudentServiceService, private fb: FormBuilder) { }

  ngOnInit(): void {
    this.studentForm = this.fb.group({
      name: ["", [Validators.required]],
      department: ["", [Validators.required]],
      course: ["", [Validators.required]],
      email: ["", [Validators.required, Validators.pattern(/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.]+\.[a-zA-Z]{2,}$/)]],
      phone: ["", [Validators.required, Validators.pattern(/^(\+)?(\d{10,15})$/)]],
      location: ["", [Validators.required]],
    });
  }
  errorMessage!: string;
  onSubmit(): void {
    // Clear any existing messages
    this.successMessage = '';
    this.errorMessage = '';

    if (this.studentForm.valid) {
      this.sc.addStudent(this.studentForm.value).subscribe({
        next: (response) => {
          this.successMessage = 'Student saved successfully!';
          console.log('Student saved successfully', response);
          this.studentForm.reset();

          setTimeout(() => {
            this.successMessage = '';
          }, 3000);
        },
        error: (error: HttpErrorResponse) => {
          this.errorMessage = 'An error occurred while saving the student.';
          console.error('Error saving student', error);

          if (error.error && error.error.message) {
            this.errorMessage = error.error.message;
          }

          setTimeout(() => {
            this.errorMessage = '';
          }, 3000);
        }
      });
    }

  }
}