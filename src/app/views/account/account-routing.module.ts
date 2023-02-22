import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { LayoutComponent } from './layout.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { ResetpasswordComponent } from './resetpassword/resetpassword.component';
import { EmailverifyComponent } from './emailverify/emailverify.component';
import { ForgotpasswordComponent } from './forgotpassword/forgotpassword.component';
import { SubpopComponent } from './subpop/subpop.component';
import { PrivacyPolicyComponent } from './privacy-policy/privacy-policy.component';
import { ReturnRefundPolicyComponent } from './return-refund-policy/return-refund-policy.component';

const routes: Routes = [
    {
        // path: '', component: LayoutComponent,
        // children: [
        //     { path: 'login', component: LoginComponent },
        //     { path: 'register', component: RegisterComponent }
        // ]

        path: 'login', component: LoginComponent
    },
    {
        path: 'register', component: RegisterComponent
    },
    {
      path: 'forgotpassword', component: ForgotpasswordComponent
    },
    {
      path: 'resetpassword', component: ResetpasswordComponent
    },
    {
      path: 'emailverify', component: EmailverifyComponent
    },
    {
      path:'subpop', component: SubpopComponent
    },
    {
      path : 'privacy-policy', component : PrivacyPolicyComponent
    },
    {
      path : 'return-refund', component : ReturnRefundPolicyComponent

    }
    
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class AccountRoutingModule { }
