import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProjectsRoutingModule } from './projects-routing.module';
import { ProjectsComponent } from './projects.component';
import { ElementsComponent } from './elements/elements.component';
import {MatMenuModule} from '@angular/material/menu';
import {MatButtonModule} from '@angular/material/button';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatRadioModule} from '@angular/material/radio';
import { ProjectdashboardComponent } from './projectdashboard/projectdashboard.component';
import {MatIconModule} from '@angular/material/icon';


@NgModule({
  declarations: [ProjectsComponent, ElementsComponent, ProjectdashboardComponent],
  imports: [
    CommonModule,
    ProjectsRoutingModule,
    MatMenuModule,
    MatButtonModule,
    MatToolbarModule,
    MatRadioModule,
    MatIconModule
  ],
  schemas: [ CUSTOM_ELEMENTS_SCHEMA ]
})
export class ProjectsModule { }
