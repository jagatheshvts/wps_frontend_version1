//feature components//
import {NgModule,Component,CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import {CommonModule } from '@angular/common';
import {FormsModule, ReactiveFormsModule } from '@angular/forms';
import {DocumentEditorAllModule } from '@syncfusion/ej2-angular-documenteditor';
import {NgbModule} from '@ng-bootstrap/ng-bootstrap';
import {DragDropModule} from '@angular/cdk/drag-drop';
import {MatMenuModule} from '@angular/material/menu';
import {MatButtonModule} from '@angular/material/button';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatRadioModule} from '@angular/material/radio';
import {MatIconModule} from '@angular/material/icon';
import {QuillModule } from 'ngx-quill';
import {MatExpansionModule} from '@angular/material/expansion';
import {MatSelectModule} from '@angular/material/select';
import {MatCheckboxModule} from '@angular/material/checkbox';
import {MatTabsModule} from '@angular/material/tabs';
import {ScrollingModule} from'@angular/cdk/scrolling';

//other components//
import { ShotdivisionsRoutingModule } from './shotdivisions-routing.module';
import { ShotpopupComponent } from '../shot-divisions/shotpopup/shotpopup.component';
import { ShotDivisionsComponent } from '../shot-divisions/shot-divisions.component';
import { ShotConfirmationModalComponent } from './shot-confirmation-modal/shot-confirmation-modal.component';
import { ShotNotesComponent } from './shot-notes/shot-notes.component';
import { DriveImageRemovePopupComponent } from './drive-image-remove-popup/drive-image-remove-popup.component';
@NgModule({
  declarations: [ShotpopupComponent, ShotDivisionsComponent, ShotConfirmationModalComponent, ShotNotesComponent, DriveImageRemovePopupComponent],
  imports: [
    CommonModule,
    ShotdivisionsRoutingModule,
    FormsModule, ReactiveFormsModule,
    DocumentEditorAllModule,
    NgbModule,
    DragDropModule,
    MatMenuModule,
    MatButtonModule,
    MatToolbarModule,
    MatRadioModule,
    MatIconModule,
    MatSelectModule,
    MatExpansionModule,
    MatTabsModule,
    ScrollingModule,
    MatCheckboxModule,
    QuillModule.forRoot()
  ],schemas :[CUSTOM_ELEMENTS_SCHEMA]
})
export class ShotdivisionsModule { }
