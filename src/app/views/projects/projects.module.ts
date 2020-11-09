import { NgModule, Component,CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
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
//import { ShotdivisionComponent} from './shotdivision/shotdivision.component';
import { QuillModule } from 'ngx-quill';
import { MatStepperModule } from '@angular/material/stepper';
import { ShotDivisionsComponent } from './shot-divisions/shot-divisions.component';

import { MatExpansionModule } from '@angular/material/expansion';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatTabsModule } from '@angular/material/tabs';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { MatInputModule } from '@angular/material/input';
import {NgbModule} from '@ng-bootstrap/ng-bootstrap';
import {DragDropModule} from '@angular/cdk/drag-drop';
import { DocumentEditorAllModule } from '@syncfusion/ej2-angular-documenteditor';
import { ShotpopupComponent } from './shot-divisions/shotpopup/shotpopup.component';

@NgModule({
  declarations: [ProjectsComponent, ElementsComponent, ProjectModalComponent, ProjectdashboardComponent, DocumentsComponent, ShotDivisionsComponent, ShotpopupComponent],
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
    FormsModule, MatExpansionModule,DocumentEditorAllModule,
    MatCheckboxModule, MatSelectModule,DragDropModule,
    MatTabsModule, MatInputModule, ScrollingModule,NgbModule,
    QuillModule.forRoot()
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ProjectsModule { }
