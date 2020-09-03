import { NgModule,Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BreakdownRoutingModule } from './breakdown-routing.module';
import { BreakdownComponent } from './breakdown.component';
import { DocumentEditorAllModule } from '@syncfusion/ej2-angular-documenteditor';
  //import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
  import {NgbModule} from '@ng-bootstrap/ng-bootstrap';
  import {DragDropModule} from '@angular/cdk/drag-drop';
  //import {NgxPrintModule} from 'ngx-print';

// import { DropDownButtonModule } from '@syncfusion/ej2-angular-splitbuttons';
//import { enableRipple } from '@syncfusion/ej2-base';

// import { ButtonModule } from '@syncfusion/ej2-angular-buttons';

//enableRipple(true); 

@NgModule({
  declarations: [BreakdownComponent],
  //bootstrap: [BreakdownComponent]

  imports: [

    CommonModule,
    BreakdownRoutingModule,
    DocumentEditorAllModule,
    NgbModule,
    DragDropModule,
    //NgxPrintModule

  ]
})
export class BreakdownModule { }

