import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminloginRoutingModule } from './adminlogin-routing.module';
import { AdminloginComponent } from './adminlogin.component';
import { MasterlocationComponent } from './masterlocation/masterlocation.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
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
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatTabsModule } from '@angular/material/tabs';
import { MatInputModule } from '@angular/material/input';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { MatTableModule } from '@angular/material/table';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { NgxMatDatetimePickerModule, NgxMatNativeDateModule, NgxMatTimepickerModule } from '@angular-material-components/datetime-picker';
import { SatPopoverModule } from '@ncstate/sat-popover';
import { SubscriptionPopupComponent } from './subscription-popup/subscription-popup.component';
import { EmailComponent } from './email/email.component';
import { EmailregisterComponent } from './emailregister/emailregister.component';
import { QuillModule } from 'ngx-quill';
import { PopuptemplatesComponent } from './popuptemplates/popuptemplates.component';
import { Ng2SearchPipeModule } from 'ng2-search-filter';


@NgModule({
  declarations: [AdminloginComponent, MasterlocationComponent, SubscriptionPopupComponent, EmailComponent, EmailregisterComponent, PopuptemplatesComponent],
  imports: [
    CommonModule,
    AdminloginRoutingModule,
    ReactiveFormsModule,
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
    FormsModule,
    DragDropModule,
    MatTooltipModule,
    MatExpansionModule, DocumentEditorAllModule,
    MatCheckboxModule, MatSelectModule, DragDropModule,
    MatTabsModule, MatInputModule, ScrollingModule, NgbModule,MatTableModule,
    MatDatepickerModule,MatNativeDateModule,
    NgxMatDatetimePickerModule,
    NgxMatTimepickerModule,
    NgxMatNativeDateModule,
    SatPopoverModule,
    Ng2SearchPipeModule,
    QuillModule.forRoot()
    
  ]
})
export class AdminloginModule { }
