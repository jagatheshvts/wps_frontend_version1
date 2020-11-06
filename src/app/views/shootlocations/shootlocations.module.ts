import { NgModule,CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ShootlocationsComponent} from './shootlocations.component'
import {ShootlocationsRoutingModule } from './shootlocations-routing.module';
import {NgbModule} from '@ng-bootstrap/ng-bootstrap';
import {DragDropModule} from '@angular/cdk/drag-drop';
import {MatMenuModule} from '@angular/material/menu';
import {MatButtonModule} from '@angular/material/button';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatRadioModule} from '@angular/material/radio';
import {MatIconModule} from '@angular/material/icon';
import {MatExpansionModule} from '@angular/material/expansion';
import {MatSelectModule} from '@angular/material/select';
import {MatCheckboxModule} from '@angular/material/checkbox';
import {MatTabsModule} from '@angular/material/tabs';
import {ScrollingModule} from'@angular/cdk/scrolling';
import {MatInputModule} from '@angular/material/input';
import {ReactiveFormsModule} from '@angular/forms';

@NgModule({
  declarations: [ShootlocationsComponent],
  imports: [
    CommonModule,
    ShootlocationsRoutingModule,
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
    MatInputModule,
    ScrollingModule,   
    MatCheckboxModule,
    ReactiveFormsModule
    ],       
  schemas :[CUSTOM_ELEMENTS_SCHEMA]
})
export class ShootlocationsModule { }
