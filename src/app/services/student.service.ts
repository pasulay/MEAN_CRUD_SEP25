import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Student } from '../models/student.model';
import { environment } from '../../environments/environment';


@Injectable({ providedIn: 'root' })
export class StudentService {
private base = environment.apiUrl;


constructor(private http: HttpClient) {}

getStudents() {
  return ['Lamin', 'Nyima', 'Aisha'];
  }

getAll(): Observable<Student[]> { 
  return this.http.get<Student[]>(this.base); 
}

getById(id: string) { 
  return this.http.get<Student>(`${this.base}/${id}`); 
}

create(s: Student) { 
  return this.http.post<Student>(this.base, s); 
}

update(id: string, s: Partial<Student>) { 
  return this.http.put<Student>(`${this.base}/${id}`, s); 
}

delete(id: string) { 
  return this.http.delete<{ message?: string }>(`${this.base}/${id}`); 
}

}


// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class StudentService {

//   constructor() { }

//   getStudents() {
//   return ['Lamin', 'Nyima', 'Aisha'];
//   }
// }
