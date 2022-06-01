import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AuthGuard } from './shared/helpers';
import { AuthLayoutComponent } from './shared/components/layouts/auth-layout/auth-layout.component';
import { BlankLayoutComponent } from './shared/components/layouts/blank-layout/blank-layout.component';
//import { AdminLayoutSidebarCompactComponent } from './shared/components/layouts/admin-layout-sidebar-compact/admin-layout-sidebar-compact.component';
import { AdminLayoutSidebarLargeComponent } from './shared/components/layouts/admin-layout-sidebar-large/admin-layout-sidebar-large.component';
//import{HeaderSidebarLargeComponent} from './shared/components/layouts/admin-layout-sidebar-large/header-sidebar-large/header-sidebar-large.component'

const accountModule = () => import('./views/account/account.module').then(x => x.AccountModule);
//const usersModule = () => import('./views/users/users.module').then(x => x.UsersModule);
//const screenplayModule = () => import('./views/screenplay/screenplay.module').then(x => x.ScreenplayModule);
const otherModule = () => import('./views/others/others.module').then(x => x.OthersModule);
const homeModule = () => import('./views/home/home.module').then(x => x.HomeModule);
const ShotlistRoutingModule = () => import('./views/shotlist/shotlist.module').then(x => x.ShotlistModule);
//const BreakdownModule = () => import('./views/Breakdown/Breakdown.module').then(x => x.BreakdownModule);
const projectsModule = () => import('./views/projects/projects.module').then(x => x.ProjectsModule);

//ADMIN LOGIN

const AdminloginModule = () => import('./views/adminlogin/adminlogin.module').then(x=>x.AdminloginModule);

// const ShootlocationsModule = () => import('./views/shootlocations/shootlocations.module').then(x => x.ShootlocationsModule)
const ShootlocationsModule = () => import('./views/shootlocations/shootlocations.module').then(x => x.ShootlocationsModule)
// const BreakdownsummaryModule =() => import('./views/breakdownsummary/breakdownsummary.module').then(x => x.BreakdownsummaryModule)

const sessionRoutes: Routes = [
    // { path: 'BusinessSetting', component: BusinessSettingsComponent},
   // { path: 'users', loadChildren: usersModule },
    //{ path: 'screenplay/:project_id', loadChildren: screenplayModule },//screenplay moved inside projects
    { path: 'Shotlist', loadChildren: ShotlistRoutingModule },
    //{ path: 'Breakdown', loadChildren: BreakdownModule },
    { path: 'projects', loadChildren: projectsModule },
    { path: 'shootlocations', loadChildren: ShootlocationsModule},

    //ADMIN LOGIN DECLARATION

    {path: 'adminLogin',loadChildren:AdminloginModule}
    
    // { path: 'breakdownsummary', loadChildren: BreakdownsummaryModule}

    // { path: 'shootlocations', loadChildren: ShootlocationsModule}

];

const routes: Routes = [
    { path: '', component: BlankLayoutComponent,
        children: [
            { path: '', loadChildren: homeModule }
        ]
    },
    { path: '', component: BlankLayoutComponent,
        children: [
            { path: 'account', loadChildren: accountModule }
        ]
    },
    { path: '', component: BlankLayoutComponent,
        children: [
            { path: 'others', loadChildren: otherModule }
        ]
    },
    { path: '', component: AdminLayoutSidebarLargeComponent, canActivate: [AuthGuard], children: sessionRoutes  },
    //{ path: '', component: AdminLayoutSidebarLargeComponent, children: sessionRoutes  },
    // { path: '**', redirectTo: 'others/404' },
    { path: 'adminlogin', loadChildren: () => import('./views/adminlogin/adminlogin.module').then(m => m.AdminloginModule) },
    // otherwise redirect to home
    { path: '**', redirectTo: '' }
];

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
})
export class AppRoutingModule { }
