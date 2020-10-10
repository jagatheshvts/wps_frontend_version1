import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ReactiveFormsModule } from '@angular/forms';
import { ProjectsRoutingModule } from './projects-routing.module';
import { ProjectsComponent } from './projects.component';
import { ElementsComponent } from './elements/elements.component';
import {MatMenuModule} from '@angular/material/menu';
import {MatButtonModule} from '@angular/material/button';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatRadioModule} from '@angular/material/radio';
import { ProjectdashboardComponent } from './projectdashboard/projectdashboard.component';
import {MatIconModule} from '@angular/material/icon';
import { ProjectModalComponent } from './project-modal/project-modal.component';
import { DocumentsComponent } from './documents/documents.component';
import { QuillModule } from 'ngx-quill';
import { ShotDivisonComponent } from './shot-divison/shot-divison.component';

@NgModule({
  declarations: [ProjectsComponent, ElementsComponent, ProjectModalComponent, ProjectdashboardComponent, DocumentsComponent, ShotDivisonComponent],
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
    QuillModule.forRoot()
  ],
  schemas: [ CUSTOM_ELEMENTS_SCHEMA ]
})
export class ProjectsModule { }
