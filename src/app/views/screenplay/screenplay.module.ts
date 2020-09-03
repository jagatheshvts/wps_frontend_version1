import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { ScreenplayRoutingModule } from './screenplay-routing.module';
import { EditorComponent } from './editor.component';
import { QuillModule } from 'ngx-quill'
import { StoryeditorComponent } from './storyeditor.component';

@NgModule({
  declarations: [EditorComponent, StoryeditorComponent],
  imports: [
    CommonModule,
    FormsModule,
    ScreenplayRoutingModule,
    QuillModule.forRoot()
  ]
})
export class ScreenplayModule { }
