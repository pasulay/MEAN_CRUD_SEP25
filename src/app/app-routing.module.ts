import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AboutComponent } from './components/about/about.component';
import { ContactComponent } from './components/contact/contact.component';
import { HomeComponent } from './components/home/home.component';
import { StudentDetailComponent } from './components/student-detail/student-detail.component';
import { StudentFormComponent } from './components/student-form/student-form.component';
import { StudentListComponent } from './components/student-list/student-list.component';


const routes: Routes = [
  { path: '', component: StudentListComponent },
  { path: 'about', component: AboutComponent },
  { path: 'contacts', component: ContactComponent },
  {
    path: 'list',
    component: StudentListComponent
  },
  {
    path: 'create',
    component: StudentFormComponent
  },
  {
    path: 'edit/:id',
    component: StudentFormComponent
  },
  {
    path: 'student/:id',
    component: StudentDetailComponent
  },
  { path: '**', redirectTo: '' } // Wildcard route for 404​
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
