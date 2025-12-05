import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student.service';


@Component({
selector: 'app-student-list',
templateUrl: './student-list.component.html',
styleUrls: ['./student-list.component.css']
})
export class StudentListComponent implements OnInit {
students: Student[] = [];
loading = false;
error: string | null = null;


constructor(private studentService: StudentService, private router: Router) {}


ngOnInit(): void {
this.fetchStudents();
}


fetchStudents() {
this.loading = true;
this.studentService.getAll().subscribe({
next: data => { this.students = data; this.loading = false; },
error: err => { this.error = err?.message || 'Failed to load'; this.loading = false; }
});
}

create() {
  this.router.navigate(['/create']);
}

view(id?: string) { if (!id) return; this.router.navigate(['/student', id]); }
edit(id?: string) { if (!id) return; this.router.navigate(['/edit', id]); }


delete(id?: string) {
if (!id) return;
if (!confirm('Delete this student?')) return;
this.studentService.delete(id).subscribe({
next: () => { this.students = this.students.filter(s => s._id !== id); },
error: () => alert('Delete failed')
});
}
}