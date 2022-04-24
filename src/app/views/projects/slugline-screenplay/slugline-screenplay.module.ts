import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { QuillModule } from 'ngx-quill'
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatTooltipModule} from '@angular/material/tooltip';
import { PendingChangesGuard } from '@app/shared/helpers/pending-changes.guard';
import {MatMenuModule} from '@angular/material/menu';
import { SluglineRevisionModalComponent } from './slugline-revision-modal/slugline-revision-modal.component';

import { SluglineScreenplayRoutingModule } from './slugline-screenplay-routing.module';
import { SluglineStoryeditorComponent } from './slugline-storyeditor.component';
import { SluglineEditorComponent } from './slugline-editor.component';

@NgModule({
  declarations: [SluglineStoryeditorComponent, SluglineEditorComponent, SluglineRevisionModalComponent],
  imports: [
    CommonModule,
    FormsModule,
    SluglineScreenplayRoutingModule,
    MatToolbarModule,
    MatTooltipModule,
    MatMenuModule,
    QuillModule.forRoot()
  ],
  providers: [PendingChangesGuard]
})
export class SluglineScreenplayModule { }
