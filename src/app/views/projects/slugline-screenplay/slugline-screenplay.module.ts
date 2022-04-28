import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule,ReactiveFormsModule } from '@angular/forms'; 
import { QuillModule } from 'ngx-quill'
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatTooltipModule} from '@angular/material/tooltip';
import { PendingChangesGuard } from '@app/shared/helpers/pending-changes.guard';
import {MatMenuModule} from '@angular/material/menu';
import { SluglineRevisionModalComponent } from './slugline-revision-modal/slugline-revision-modal.component';

import { MatSelectModule } from '@angular/material/select'; 
import { MatFormFieldModule } from '@angular/material/form-field'; 

import { SluglineScreenplayRoutingModule } from './slugline-screenplay-routing.module';
import { SluglineStoryeditorComponent } from './slugline-storyeditor.component';
import { SluglineEditorComponent } from './slugline-editor.component';

@NgModule({
  declarations: [SluglineStoryeditorComponent, SluglineEditorComponent, SluglineRevisionModalComponent],
  imports: [
    CommonModule,
    FormsModule,
    MatSelectModule,
    MatFormFieldModule,
    SluglineScreenplayRoutingModule,
    ReactiveFormsModule,
    MatToolbarModule,
    MatTooltipModule,
    MatMenuModule,
    QuillModule.forRoot()
  ],
  providers: [PendingChangesGuard]
})
export class SluglineScreenplayModule { }
