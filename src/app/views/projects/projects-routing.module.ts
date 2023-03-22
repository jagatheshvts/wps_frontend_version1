import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ProjectsComponent } from './projects.component';
import { ElementsComponent } from './elements/elements.component';
import { CrewlistComponent } from './crewlist/crewlist.component';
import { ShootingScheduleComponent } from './shooting-schedule/shooting-schedule.component';
import { ProjectdashboardComponent } from './projectdashboard/projectdashboard.component';
import { DocumentsComponent } from './documents/documents.component';
// import { ShotDivisonComponent } from './shot-divison/shot-divison.component';
import { ShotDivisionsComponent} from './shot-divisions/shot-divisions.component';
import { DepartmentsComponent } from './departments/departments.component';
import { ElementlistComponent} from './elements/elementlist/elementlist.component';
import { BreakdownComponent } from './breakdown/breakdown.component';
import { BreakdownsummaryComponent} from './breakdownsummary/breakdownsummary.component';
import { BudgetPlanningComponent } from './budget-planning/budget-planning.component';
import { ShootLocationsComponent } from './shoot-locations/shoot-locations.component';
import { CharactercastComponent } from './character-cast/character-cast.component';
import { ShotlistsummaryComponent } from './shotlist-summary/shotlist-summary.component';
import { CallsheetComponent } from './callsheet/callsheet.component';
import { PlanningPopupComponent } from './budget-planning/planning-popup/planning-popup.component';
import { RoleComponent } from './role/role/role.component';
import { AddroleComponent } from './addrole/addrole.component';
import { TakenotesComponent } from './takenotes/takenotes.component';
import { TakenotesPopupComponent } from './takenotes/takenotes-popup/takenotes-popup.component';
import { InviteUserComponent } from './invite-user/invite-user.component';
import { BusinessSettingsComponent } from './business-settings/business-settings.component';
import { IndexingComponent } from './indexing/indexing.component';
import { SluglineStoryeditorComponent } from './slugline-screenplay/slugline-storyeditor.component';
import { ShotTakesComponent } from './shot-takes/shot-takes.component';
import {ScriptnavigationComponent} from './scriptnavigation/scriptnavigation.component'
import { IndexingSceneComponent } from './indexing-scene/indexing-scene.component';
import { PaymentSuccessComponent } from './payment-success/payment-success.component';
import { PaymentCancelComponent } from './payment-cancel/payment-cancel.component';

// Deactive the content
import { PendingChangesGuard } from '@app/shared/helpers/pending-changes.guard';


const screenplayModule = () => import('./screenplay/screenplay.module').then(x => x.ScreenplayModule);
const screenplayModule1 = () => import('./screenplay_1/screenplay.module').then(x => x.ScreenplayModule);

const sluglinescreenplayModule = () => import('./slugline-screenplay/slugline-screenplay.module').then(x => x.SluglineScreenplayModule);

// const shotdivitionmodule = () => import ('./shot-divisions/shotdivisions.module').then(x =>
//   x.ShotdivisionsModule)
const routes: Routes = [
  {
    path: '', component: ProjectsComponent
  },
  {
    path: 'category', component: ElementsComponent

  },
  {
    path: 'departments', component: DepartmentsComponent
  },
  {
    path: 'breakdownsummary', component: BreakdownsummaryComponent
  },
  {
    path: 'elementlist', component: ElementlistComponent

  },
  {
    path: 'shooting-schedule', component: ShootingScheduleComponent

  },
  {
    path: 'Projectdashboard', component: ProjectdashboardComponent

  },
  {
    path: ':project_id/documents', component: DocumentsComponent,
  },
  {
    path: ':project_id/documents/:document_id/screenplay', loadChildren: screenplayModule
  },
  {
    path: ':project_id/documents/:document_id/screenplay_1', loadChildren: screenplayModule1
  },
  // {
	//   path: 'shot-divison', component: ShotDivisonComponent

  // },
  {
	  path: 'shot-divisions', component: ShotDivisionsComponent

  },
  {
	  path: 'elements', component: ElementsComponent

  },
  {
    path: 'breakdown', component: BreakdownComponent,
      
  },
  {
	  path: 'crewlists', component: CrewlistComponent

  },
  {
    path: 'budget-planning', component: BudgetPlanningComponent,
  },
  {
    path: 'budget-planning/:id', component: PlanningPopupComponent
  },
  {
    path: 'shoot-locations', component: ShootLocationsComponent
  },
  {
    path: 'character-cast', component: CharactercastComponent
  },
  {
    path: 'shotlist-summary', component: ShotlistsummaryComponent
  },
  {
    path: 'callsheet', component: CallsheetComponent
  },
  {
    path: 'addrole', component: AddroleComponent
  },
  {
    path: 'takenotes', component: TakenotesComponent
  },
  {
    path: 'takenotes/:id', component: TakenotesPopupComponent
  },
  {
    path: 'invite-user', component: InviteUserComponent
  },
  {
    path: 'BusinessSettings', component: BusinessSettingsComponent
  },
  {
    path: 'indexing', component: IndexingComponent, canDeactivate : [PendingChangesGuard]
  },
  {
    path: 'scene-indexing', component: IndexingSceneComponent
  },
  {
    path: 'addsluglinescreen', loadChildren: sluglinescreenplayModule
  },
  {
    path: 'shot-takes', component: ShotTakesComponent
  },
  {
    path: 'Script', component : ScriptnavigationComponent
  },
  {
    path : 'payment-success', component : PaymentSuccessComponent
  },
  {
    path : 'payment-cancel', component : PaymentCancelComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProjectsRoutingModule { }
