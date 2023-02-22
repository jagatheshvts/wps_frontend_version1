import { ResetpasswordComponent } from './resetpassword/resetpassword.component';
import { PasswordComponent } from './password/password.component';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AccountRoutingModule } from './account-routing.module';
import { LayoutComponent } from './layout.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { EmailverifyComponent } from './emailverify/emailverify.component';
import { ForgotpasswordComponent } from './forgotpassword/forgotpassword.component';
import { RegisterConfirmComponent } from './register-confirm/register-confirm.component';
import { MatStepperModule } from '@angular/material/stepper';
import { MatButtonModule } from '@angular/material/button';
import { SubscriptionPopupComponent } from './subscription-popup/subscription-popup.component';
import { SubpopComponent } from './subpop/subpop.component';
import { PrivacyPolicyComponent } from './privacy-policy/privacy-policy.component';
import { ReturnRefundPolicyComponent } from './return-refund-policy/return-refund-policy.component';


@NgModule({
    imports: [
        CommonModule,
        ReactiveFormsModule,
        AccountRoutingModule,
        MatStepperModule,
        MatButtonModule
    ],
    declarations: [
        LayoutComponent,
        LoginComponent,
        RegisterComponent,
        PasswordComponent,
        ResetpasswordComponent,
        EmailverifyComponent,
        ForgotpasswordComponent,
        RegisterConfirmComponent,
        PrivacyPolicyComponent,
        ReturnRefundPolicyComponent,
        SubscriptionPopupComponent,
        SubpopComponent,
        PrivacyPolicyComponent
    ]
})
export class AccountModule { }
