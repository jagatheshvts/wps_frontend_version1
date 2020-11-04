import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ProjectsRoutingModule } from './projects-routing.module';
import { ProjectsComponent } from './projects.component';
import { ElementsComponent } from './elements/elements.component';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatRadioModule } from '@angular/material/radio';
import { ProjectdashboardComponent } from './projectdashboard/projectdashboard.component';
import { MatIconModule } from '@angular/material/icon';
import { ProjectModalComponent } from './project-modal/project-modal.component';
import { DocumentsComponent } from './documents/documents.component';
import { QuillModule } from 'ngx-quill';
import { MatStepperModule } from '@angular/material/stepper';
import { ShootingScheduleComponent } from './shooting-schedule/shooting-schedule.component';
import { DragDropModule } from '@angular/cdk/drag-drop';
import {MatTooltipModule} from '@angular/material/tooltip';
import {AgmCoreModule} from '@agm/core';

@NgModule({
  declarations: [ProjectsComponent,
    ElementsComponent,
    ProjectModalComponent,
    ProjectdashboardComponent,
    DocumentsComponent,
    ShootingScheduleComponent],
  entryComponents: [ProjectModalComponent],
  imports: [
    ReactiveFormsModule,
    CommonModule,
    ProjectsRoutingModule,
    MatMenuModule,
    MatButtonModule,
    MatToolbarModule,
    MatRadioModule,
    MatIconModule,
    MatStepperModule,
    FormsModule,
    DragDropModule,
    MatTooltipModule,
    QuillModule.forRoot(),
    AgmCoreModule.forRoot({
      //apiKey: 'AIzaSyBrq1je1sWFJluYR3IiK2EyAcH0_2hU7s4',
      libraries: ['places'],
      // apiVersion: 'quarterly'
    })
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ProjectsModule { }
