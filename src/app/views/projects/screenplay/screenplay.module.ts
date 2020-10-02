import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { ScreenplayRoutingModule } from './screenplay-routing.module';
import { EditorComponent } from './editor.component';
import { QuillModule } from 'ngx-quill'
import { StoryeditorComponent } from './storyeditor.component';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatTooltipModule} from '@angular/material/tooltip';

@NgModule({
  declarations: [EditorComponent, StoryeditorComponent],
  imports: [
    CommonModule,
    FormsModule,
    ScreenplayRoutingModule,
    MatToolbarModule,
    MatTooltipModule,
    QuillModule.forRoot()
  ]
})
export class ScreenplayModule { }
