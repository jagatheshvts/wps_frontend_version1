import { BrowserModule } from '@angular/platform-browser';
import { NgModule,CUSTOM_ELEMENTS_SCHEMA} from '@angular/core';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule,ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import {DatePipe} from '@angular/common';
import {MatButtonModule} from '@angular/material/button';
// used to create fake backend
//import { fakeBackendProvider } from './shared/helpers';

import {LocationStrategy, HashLocationStrategy} from '@angular/common';
import { AppRoutingModule } from './app-routing.module';
import { JwtInterceptor, ErrorInterceptor } from './shared/helpers';
import { AppComponent } from './app.component';
import { SharedModule } from './shared/shared.module';
import {DragDropModule} from '@angular/cdk/drag-drop';
import {AgmCoreModule} from '@agm/core';
import {MatDatepickerModule} from '@angular/material/datepicker';
// import {NgxMatTimepickerModule} from 'ngx-mat-timepicker';
import {
  NgxMatDatetimePickerModule,
  NgxMatNativeDateModule,
  NgxMatTimepickerModule
} from '@angular-material-components/datetime-picker';
// import {SidebarLargeComponent} from '@app/shared/components/layouts/admin-layout-sidebar-large/sidebar-large/sidebar-large.component.ts';
import { SatPopoverModule } from '@ncstate/sat-popover';
// import { CallsheetComponent } from './callsheet.component';


// import Stripe

import { NgxStripeModule } from 'ngx-stripe'
// import { NgxStripeModule }
@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    SharedModule,
    HttpClientModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    DragDropModule,
    FormsModule,
    MatButtonModule,
    MatDatepickerModule,
    NgxMatDatetimePickerModule,
    NgxMatTimepickerModule,
    NgxMatNativeDateModule,
    AgmCoreModule.forRoot({
      //apiKey: 'AIzaSyBrq1je1sWFJluYR3IiK2EyAcH0_2hU7s4',
      libraries: ['places'],
      // apiVersion: 'quarterly'
    }),
    SatPopoverModule,
    // Testing Acoount
    // NgxStripeModule.forRoot('pk_test_51MOacLSI39OfmRE65qOu7DHHfA4bwLVF5lOZoBtWh7EvqOvprW8XiG6JIF3Wn9xKRavOt989Z7wMqOm1AWtJsL3400Qb7IkSI5')
    // Live Account
    NgxStripeModule.forRoot('pk_test_51McObcSBFkzrKraMsciTewB6dTg0Ri5g29J5ulBn16ZBmwBrDfs3G6Uvd2AJxSGjtbCOTCfRPpwj1l603ynyleXi00Shdssx8z')
  ],
  
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  providers: [
    DatePipe,
    // SidebarLargeComponent,
    { provide: HTTP_INTERCEPTORS, useClass: JwtInterceptor, multi: true },
    { provide: HTTP_INTERCEPTORS, useClass: ErrorInterceptor, multi: true },
    { provide: LocationStrategy,  useClass: HashLocationStrategy}

    // provider used to create fake backend
   // fakeBackendProvider
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
