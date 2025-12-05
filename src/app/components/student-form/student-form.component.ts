import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student.service';


@Component({
selector: 'app-student-form',
templateUrl: './student-form.component.html',
styleUrls: ['./student-form.component.css']
})
export class StudentFormComponent implements OnInit {
form!: FormGroup;
id: string | null = null;
isEdit = false;
loading = false;


constructor(
private fb: FormBuilder,
private studentService: StudentService,
private route: ActivatedRoute,
private router: Router
) {}


ngOnInit(): void {
this.form = this.fb.group({
firstName: ['', Validators.required],
lastName: ['', Validators.required],
email: ['', [Validators.required, Validators.email]],
course: [''],
age: [null]
});


this.id = this.route.snapshot.paramMap.get('id');
if (this.id) {
this.isEdit = true;
this.load(this.id);
}
}


load(id: string) {
this.loading = true;
this.studentService.getById(id).subscribe({
next: s => { this.form.patchValue(s); this.loading = false; },
error: () => { this.loading = false; alert('Could not load student'); this.router.navigate(['/']); }
});
}


submit() {
if (this.form.invalid) return this.form.markAllAsTouched();
this.loading = true;
const payload: Student = this.form.value;


if (this.isEdit && this.id) {
this.studentService.update(this.id, payload).subscribe({ next: () => this.router.navigate(['/']), error: () => { this.loading = false; alert('Update failed'); } });
} else {
this.studentService.create(payload).subscribe({ next: () => this.router.navigate(['/']), error: () => { this.loading = false; alert('Create failed'); } });
}
}
}