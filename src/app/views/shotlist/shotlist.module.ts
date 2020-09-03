import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ShotlistRoutingModule } from './shotlist-routing.module';
import { ShotliststoryboardsComponent } from './shotliststoryboards.component';
import {ShotlistarrayComponent} from './shotlistarray.component';
import {DragDropModule} from '@angular/cdk/drag-drop';
import { ToastrModule } from 'ngx-toastr';
import {NgbModule} from '@ng-bootstrap/ng-bootstrap';


@NgModule({
  declarations: [ShotliststoryboardsComponent,ShotlistarrayComponent],
  imports: [
    CommonModule,
    ShotlistRoutingModule,
    DragDropModule,
    ToastrModule,
    NgbModule,

  ]
})
export class ShotlistModule { }
