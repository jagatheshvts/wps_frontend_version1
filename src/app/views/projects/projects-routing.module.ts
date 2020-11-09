import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ProjectsComponent } from './projects.component';
import { ElementsComponent } from './elements/elements.component';
import { ShootingScheduleComponent } from './shooting-schedule/shooting-schedule.component';
import { ProjectdashboardComponent } from './projectdashboard/projectdashboard.component';
import { DocumentsComponent } from './documents/documents.component';
import { ShotDivisonComponent } from './shot-divison/shot-divison.component';
import { ShotDivisionsComponent} from './shot-divisions/shot-divisions.component';

const screenplayModule = () => import('./screenplay/screenplay.module').then(x => x.ScreenplayModule);

const routes: Routes = [
  {
    path: '', component: ProjectsComponent
  },
  {
    path: 'elements', component: ElementsComponent

  },
  {
    path: 'shooting-schedule', component: ShootingScheduleComponent

  },
  {
    path: 'Projectdashboard', component: ProjectdashboardComponent

  },
  {
	  path: ':project_id/documents', component: DocumentsComponent

  },
  {
    path: ':project_id/documents/:document_id/screenplay', loadChildren: screenplayModule
  },
  {
	  path: 'shot-divison', component: ShotDivisonComponent

  },
  {
	  path: 'shot-divisions', component: ShotDivisionsComponent

  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProjectsRoutingModule { }
