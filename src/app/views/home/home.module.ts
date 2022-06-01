import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import {MatButtonModule} from '@angular/material/button';
import { HomeRoutingModule } from './home-routing.module';
import { HomeComponent } from './home.component';
import { MatMenuModule } from '@angular/material/menu';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatRadioModule } from '@angular/material/radio';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatBadgeModule } from '@angular/material/badge';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDividerModule } from '@angular/material/divider';
import { MatStepperModule } from '@angular/material/stepper';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatExpansionModule } from '@angular/material/expansion';
import { DocumentEditorAllModule } from '@syncfusion/ej2-angular-documenteditor';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSelectModule } from '@angular/material/select';
import { MatTabsModule } from '@angular/material/tabs';
import { MatInputModule } from '@angular/material/input';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { MatTableModule } from '@angular/material/table';
@NgModule({
    imports: [
        CommonModule,
        ReactiveFormsModule,
        HomeRoutingModule,
        MatButtonModule,
        FormsModule,
        MatMenuModule,
        MatButtonModule,
        MatToolbarModule,
        MatRadioModule,
        MatSlideToggleModule,
        MatBadgeModule,
        MatIconModule,
        MatProgressSpinnerModule,
        MatDividerModule,
        MatStepperModule,
        DragDropModule,
        MatTooltipModule,
        MatExpansionModule, DocumentEditorAllModule,
        MatCheckboxModule, MatSelectModule, DragDropModule,
        MatTabsModule, MatInputModule, ScrollingModule, NgbModule,MatTableModule,
      
        
        //NgbModal
        //Component
    ],
    declarations: [
        HomeComponent
    ]
})
export class HomeModule { }
