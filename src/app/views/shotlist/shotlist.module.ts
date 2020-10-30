import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ShotlistRoutingModule } from './shotlist-routing.module';
import { ShotliststoryboardsComponent } from './shotliststoryboards.component';
import {ShotlistarrayComponent} from './shotlistarray.component';
import {DragDropModule} from '@angular/cdk/drag-drop';
import { ToastrModule } from 'ngx-toastr';
import {NgbModule} from '@ng-bootstrap/ng-bootstrap';
import {MatMenuModule} from '@angular/material/menu';
import {MatButtonModule} from '@angular/material/button';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatRadioModule} from '@angular/material/radio';
import {MatIconModule} from '@angular/material/icon';
import { QuillModule } from 'ngx-quill';
import {MatExpansionModule} from '@angular/material/expansion';
import {MatSelectModule} from '@angular/material/select';
import {MatCheckboxModule} from '@angular/material/checkbox';
import {MatTabsModule} from '@angular/material/tabs';
import { ScrollingModule} from'@angular/cdk/scrolling';
import { ShotDivisionComponent } from './shot-division/shot-division.component';
import { ShotDivisionLeftComponent } from './shot-division-left/shot-division-left.component';
import { ShotDivisionRightComponent } from './shot-division-right/shot-division-right.component';
// import { MatTabsModule } from  '@angular/material';

@NgModule({
  declarations: [ShotliststoryboardsComponent,ShotlistarrayComponent, ShotDivisionComponent, ShotDivisionLeftComponent, ShotDivisionRightComponent],
  imports: [
    CommonModule,
    ShotlistRoutingModule,
    DragDropModule,
    ToastrModule,
    NgbModule,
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
    // MatTabsModule

  ]
})
export class ShotlistModule { }
