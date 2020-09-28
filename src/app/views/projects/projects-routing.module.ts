import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ProjectsComponent } from './projects.component';
import { ElementsComponent } from './elements/elements.component';
import { ProjectdashboardComponent } from './projectdashboard/projectdashboard.component';

const routes: Routes = [
  {
    path: '', component: ProjectsComponent
  },
  {
    path: 'elements', component: ElementsComponent

  },
  {
    path: 'Projectdashboard', component: ProjectdashboardComponent

  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProjectsRoutingModule { }
