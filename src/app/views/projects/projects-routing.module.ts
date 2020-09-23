import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ProjectsComponent } from './projects.component';
import { ElementsComponent } from './elements/elements.component';

const routes: Routes = [
  {
    path: '', component: ProjectsComponent
  },
  {
    path: 'elements', component: ElementsComponent

  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProjectsRoutingModule { }
