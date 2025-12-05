import { Component } from '@angular/core';
import { StudentService } from 'src/app/services/student.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {

  students: string[] = [];

constructor(private studentService: StudentService) {
this.students = this.studentService.getStudents();
}

}
