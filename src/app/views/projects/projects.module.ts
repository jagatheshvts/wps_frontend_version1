import { NgModule, Component, CUSTOM_ELEMENTS_SCHEMA, Pipe, PipeTransform } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ProjectsRoutingModule } from './projects-routing.module';
import { ProjectsComponent } from './projects.component';
import { ElementsComponent } from './elements/elements.component';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatRadioModule } from '@angular/material/radio';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatBadgeModule } from '@angular/material/badge';
import { ProjectdashboardComponent } from './projectdashboard/projectdashboard.component';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDividerModule } from '@angular/material/divider';
import { ProjectModalComponent } from './project-modal/project-modal.component';
import { DocumentsComponent } from './documents/documents.component';
//import { ShotdivisionComponent} from './shotdivision/shotdivision.component';
import { QuillModule } from 'ngx-quill';
import { MatStepperModule } from '@angular/material/stepper';
import { ShootingScheduleComponent } from './shooting-schedule/shooting-schedule.component';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { MatTooltipModule } from '@angular/material/tooltip';
import { AgmCoreModule } from '@agm/core';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatTabsModule } from '@angular/material/tabs';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { MatInputModule } from '@angular/material/input';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { DocumentEditorAllModule } from '@syncfusion/ej2-angular-documenteditor';
import { ShotpopupComponent } from './shot-divisions/shotpopup/shotpopup.component';
import { ShotDivisionsComponent } from './shot-divisions/shot-divisions.component';
import { DepartmentsComponent } from './departments/departments.component';
import { ElementlistComponent } from './elements/elementlist/elementlist.component';
import {MatTableModule} from '@angular/material/table';
import { ElementPopupComponent } from './breakdown/element-popup/element-popup.component';
import { BreakdownComponent } from './breakdown/breakdown.component';
import { ShootingModalComponent } from './shootingModal/shooting-modal.component';
import { SortPipe } from './shooting-schedule/sort.pipe';
import { BreakdownsummaryComponent } from './breakdownsummary/breakdownsummary.component';
import {EncrDecrService} from '../../shared/services/encrypt.service';  
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatNativeDateModule} from '@angular/material/core';
// import { NgxScrollEventModule} from 'ngx-scroll-event'
// import {NgxScrollEventModule } from 'ngx-scroll-event'
// import {NgxMatTimepickerModule} from 'ngx-mat-timepicker';
import {
  NgxMatDatetimePickerModule,
  NgxMatNativeDateModule,
  NgxMatTimepickerModule
} from '@angular-material-components/datetime-picker';
import { ShootingPopupComponent } from './shooting-schedule/shooting-popup/shooting-popup.component';
import { SluglineClonePopupComponent } from './shooting-schedule/slugline-clone-popup/slugline-clone-popup.component';
import { CrewlistComponent } from './crewlist/crewlist.component';
import { BudgetPlanningComponent } from './budget-planning/budget-planning.component';
import { PlanningPopupComponent } from './budget-planning/planning-popup/planning-popup.component';
import { AssignLocationComponent } from './assign-location/assign-location.component';
import { ShootLocationsComponent } from './shoot-locations/shoot-locations.component';
import { CharactercastComponent } from './character-cast/character-cast.component';
import { EditCategoryPopoverComponent } from './edit-category-popover/edit-category-popover.component';
import { ShotlistsummaryComponent } from './shotlist-summary/shotlist-summary.component';

// import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { SatPopoverModule } from '@ncstate/sat-popover';
import { CallsheetComponent } from './callsheet/callsheet.component';
import { CallsheetTemplateComponent } from './callsheet/callsheet-template/callsheet-template.component';
import { CallsheetPopupComponent } from './shooting-schedule/callsheet-popup/callsheet-popup.component';
import {CallsheetPopupComponentTemp} from './callsheet/callsheet-popup/callsheet-popup.component'
import { TempcallsheetComponent } from './shooting-schedule/tempcallsheet/tempcallsheet.component';
import { RemoveProjectComponent } from './remove-project/remove-project.component';
import { SendOtpComponent } from './send-otp/send-otp.component';
import { CloneDocumentComponent } from './documents/clone-document/clone-document.component';
import { RoleComponent } from './role/role/role.component';
import { AddroleComponent } from './addrole/addrole.component';
import { TakenotesComponent } from './takenotes/takenotes.component';
import { TakenotesPopupComponent } from './takenotes/takenotes-popup/takenotes-popup.component';
import { InviteUserComponent } from './invite-user/invite-user.component';
import { BusinessSettingsComponent } from './business-settings/business-settings.component';
import { IndexingComponent } from './indexing/indexing.component';
import { ShotTakesComponent } from './shot-takes/shot-takes.component';
import { ImagePopupComponent } from './shot-divisions/image-popup/image-popup.component';
import { DriveImageRemovePopupComponent } from './shot-divisions/drive-image-remove-popup/drive-image-remove-popup.component';
import { CallsheetdateComponent } from './callsheet/callsheetdate/callsheetdate.component';
import { ScriptnavigationComponent } from './scriptnavigation/scriptnavigation.component';
import { RenameProjectComponent } from './rename-project/rename-project.component';
import { AddIndexComponent } from './indexing/add-index/add-index.component';
// import { AddIndexComponent } from './indexing-scene/add-index/add-index.component';
import { IndexingSceneComponent } from './indexing-scene/indexing-scene.component';
import { AddIndexingSceneComponent } from './indexing-scene/add-indexing-scene/add-indexing-scene.component';
import { InviteUserPopupComponent } from './invite-user/invite-user-popup/invite-user-popup.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { SubscriptionPopupComponent } from './subscription-popup/subscription-popup.component';
import { DomSanitizer } from '@angular/platform-browser';
import { PaymentSuccessComponent } from './payment-success/payment-success.component';
import { PaymentCancelComponent } from './payment-cancel/payment-cancel.component';
// import { SceneIndexingComponent } from './scene-indexing/scene-indexing.component';
//import { MatMomentDateModule } from "@angular/material-moment-adapter";
// import { BreakdownsummaryComponent } from './breakdownsummary/breakdownsummary.component';
// import { CeilPipe } from '../../../app/ceil.pipe';

import { PendingChangesGuard } from '@app/shared/helpers/pending-changes.guard';
import { BreakdownhistoryComponent } from './breakdown/breakdownhistory/breakdownhistory.component';
import { BreakdownHistoryComponent } from './breakdown-history/breakdown-history.component';


@Pipe({ name: 'safeHtml'})
export class SafeHtmlPipe implements PipeTransform  {
  constructor(private sanitized: DomSanitizer) {}
  transform(value) {
    return this.sanitized.bypassSecurityTrustHtml(value);
  }
}


@NgModule({
  declarations: [ProjectsComponent,
    ShootingScheduleComponent,
    ShotDivisionsComponent,
    ElementlistComponent,
    DepartmentsComponent,  
     ElementsComponent, ProjectModalComponent,
      ProjectdashboardComponent, DocumentsComponent,
      ShotDivisionsComponent, ShotpopupComponent, ElementPopupComponent,
      BreakdownComponent, ShootingModalComponent, SortPipe, BreakdownsummaryComponent, CrewlistComponent, ShootingPopupComponent, SluglineClonePopupComponent, BudgetPlanningComponent, PlanningPopupComponent, AssignLocationComponent, ShootLocationsComponent, CharactercastComponent, EditCategoryPopoverComponent, ShotlistsummaryComponent, CallsheetComponent, CallsheetTemplateComponent, CallsheetPopupComponent,CallsheetPopupComponentTemp, TempcallsheetComponent, RemoveProjectComponent, SendOtpComponent, CloneDocumentComponent, RoleComponent, AddroleComponent, TakenotesComponent, TakenotesPopupComponent,InviteUserComponent, BusinessSettingsComponent, IndexingComponent, ShotTakesComponent,ImagePopupComponent,DriveImageRemovePopupComponent, CallsheetdateComponent, ScriptnavigationComponent, RenameProjectComponent, AddIndexComponent, IndexingSceneComponent, AddIndexingSceneComponent, InviteUserPopupComponent, SubscriptionPopupComponent, SafeHtmlPipe, PaymentSuccessComponent, PaymentCancelComponent, BreakdownhistoryComponent, BreakdownHistoryComponent ],


  // @NgModule({
  //   declarations: [ProjectsComponent,
  //     ElementsComponent,
  //     ProjectModalComponent,
  //     ProjectdashboardComponent,
  //     DocumentsComponent,
  //     ShootingScheduleComponent,
  //     ShotDivisionsComponent],

  entryComponents: [ProjectModalComponent],
  providers: [EncrDecrService, SortPipe, PendingChangesGuard],
  imports: [
    ReactiveFormsModule,
    CommonModule,
    ProjectsRoutingModule,
    MatMenuModule,
    MatButtonModule,
    MatToolbarModule,
    MatRadioModule,
    MatSlideToggleModule,
    MatBadgeModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatDividerModule,
    MatStepperModule,
    FormsModule,
    DragDropModule,
    MatTooltipModule,
    MatExpansionModule, DocumentEditorAllModule,
    MatCheckboxModule, MatSelectModule, DragDropModule,
    MatTabsModule, MatInputModule, ScrollingModule, NgbModule,MatTableModule,
    MatDatepickerModule,MatNativeDateModule,
    NgxMatDatetimePickerModule,
    NgxMatTimepickerModule,
    NgxMatNativeDateModule,
    QuillModule.forRoot(),
    AgmCoreModule.forRoot({
      //apiKey: 'AIzaSyBrq1je1sWFJluYR3IiK2EyAcH0_2hU7s4',
      apiKey :'AIzaSyBbiGd_HnuwOqiOeUNFQNR4DO8mxYf9Z7Q',
      libraries: ['places'],
      // apiVersion: 'quarterly'
    }),
    // BrowserAnimationsModule,
    SatPopoverModule,
    MatFormFieldModule
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ProjectsModule { }
