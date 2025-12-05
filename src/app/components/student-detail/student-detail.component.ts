import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-student-detail',
  templateUrl: './student-detail.component.html',
  styleUrls: ['./student-detail.component.css']
})
export class StudentDetailComponent implements OnInit {
  student: Student | null = null;
  loading = false;

  constructor(
    private route: ActivatedRoute,
    private studentService: StudentService,
    private router: Router
  ) {}

 ngOnInit(): void {
  const id = this.route.snapshot.paramMap.get('id');

  if (!id) {
    this.router.navigate(['/']); // no return
    return;                       // returns void now
  }

  this.load(id);
}


  load(id: string) {
    this.loading = true;
    this.studentService.getById(id).subscribe({
      next: (s) => {
        this.student = s;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        alert('Could not load student');
        this.router.navigate(['/']);
      }
    });
  }
}
