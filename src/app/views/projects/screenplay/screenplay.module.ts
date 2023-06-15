import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { ScreenplayRoutingModule } from './screenplay-routing.module';
import { EditorComponent } from './editor.component';
import { QuillModule } from 'ngx-quill'
import { StoryeditorComponent } from './storyeditor.component';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatTooltipModule} from '@angular/material/tooltip';
import { PendingChangesGuard } from '@app/shared/helpers/pending-changes.guard';
import { RevisionModalComponent } from './revision-modal/revision-modal.component';
import {MatMenuModule} from '@angular/material/menu';
import { ConfirmationpopupComponent } from './confirmationpopup/confirmationpopup.component';

@NgModule({
  declarations: [EditorComponent, StoryeditorComponent, RevisionModalComponent, ConfirmationpopupComponent],
  imports: [
    CommonModule,
    FormsModule,
    ScreenplayRoutingModule,
    MatToolbarModule,
    MatTooltipModule,
    MatMenuModule,
    QuillModule.forRoot()
  ],
  providers: [PendingChangesGuard]
})
export class ScreenplayModule { }
