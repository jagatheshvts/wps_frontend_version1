import { ResetpasswordComponent } from './resetpassword/resetpassword.component';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { LayoutComponent } from './layout.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';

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
      path: 'resetpassword', component: ResetpasswordComponent
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class AccountRoutingModule { }
