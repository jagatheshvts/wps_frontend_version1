import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface IMenuItem {
    id?: string;
    title?: string;
    description?: string;
    type: string;       // Possible values: link/dropDown/extLink
    name?: string;      // Used as display text for item and title for separator type
    state?: string;     // Router state
    icon?: string;      // Material icon name
    tooltip?: string;   // Tooltip text
    disabled?: boolean; // If true, item will not be appeared in sidenav.
    sub?: IChildItem[]; // Dropdown items
    badges?: IBadge[];
    active?: boolean;
}
export interface IChildItem {
    id?: string;
    parentId?: string;
    type?: string;
    name: string;       // Display text
    state?: string;     // Router state
    icon?: string;
    sub?: IChildItem[];
    active?: boolean;
}

interface IBadge {
    color: string;      // primary/accent/warn/hex color codes(#fff000)
    value: string;      // Display text
}

interface ISidebarState {
    sidenavOpen?: boolean;
    childnavOpen?: boolean;
}

@Injectable({
    providedIn: 'root'
})
export class NavigationService {
    public sidebarState: ISidebarState = {
        sidenavOpen: true,
        childnavOpen: false
    };
    selectedItem: IMenuItem;

    constructor() {
    }

    defaultMenu: IMenuItem[] = [
        /*{
            name: 'Dashboard',
            description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.',
            type: 'dropDown',
            icon: 'i-Bar-Chart',
            sub: [
                { icon: 'i-Clock-3', name: 'Version 1', state: '/dashboard/v1', type: 'link' },
                { icon: 'i-Clock-4', name: 'Version 2', state: '/dashboard/v2', type: 'link' },
                { icon: 'i-Over-Time', name: 'Version 3', state: '/dashboard/v3', type: 'link' },
                { icon: 'i-Clock', name: 'Version 4', state: '/dashboard/v4', type: 'link' },
            ]
        },*/
        /*{
            name: 'Manage Users',
            description: 'Add/Edit users',
            type: 'dropDown',
            icon: 'i-Library',
            sub: [
                { icon: 'i-Bell', name: 'List Users', state: '/users/', type: 'link' },
                { icon: 'i-Split-Horizontal-2-Window', name: 'Add User', state: '/users/add', type: 'link' }
            ]
        },*/
        {
            name: 'Project',
            description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.',
            type: 'dropDown',
            icon: 'i-Windows-2',
            sub: [
                { icon: 'i-Add-File', name: 'Project List', state: '/projects/', type: 'link' },
                { icon: 'i-Bell', name: 'Category', state: '/projects/category', type: 'link' },
                { icon: 'i-Folders', name: 'shooting-schedule', state: '/projects/shooting-schedule', type: 'link' },
                { icon: 'i-Gear', name: 'Departments', state: './projects/departments', type:'link'}
            ]
        },
        {
            name: 'Shot Lists',
            description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.',
            type: 'dropDown',
            icon: 'i-Computer-Secure',
            sub: [
                { icon: 'i-Add-File', name: 'Shot Lists & Storyboards', state: '/Shotlist', type: 'link' },
                { icon: 'i-Add-File', name: 'Shot Divisions', state: '/projects/shot-divison', type: 'link' },
                { icon: 'i-Add-File', name: 'Shot List', state: '/Shotlist/shot-division', type: 'link' },

            ]
        },
        {
            name: 'Script Breakdown',
            description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.',
            type: 'dropDown',
            icon: 'i-File-Edit',
            sub: [
                { icon: 'i-File-Edit', name: 'Script Breakdown', state: '/Breakdown', type: 'link' },
            ]
        },
        {
            name: 'ShootLocations',
            description: 'Add your locations here.',
            type: 'dropDown',
            icon: 'i-Map-Marker',
            sub: [
                { icon: 'i-Map-Marker', name: 'Shoot Locations', state: '/shootlocations', type: 'link' },
            ]
        }
        /*{
            name: 'Doc',
            type: 'extLink',
            tooltip: 'Documentation',
            icon: 'i-Safe-Box1',
            state: 'http://demos.ui-lib.com/gull-doc'
        }*/
    ];


    // sets iconMenu as default;
    menuItems = new BehaviorSubject<IMenuItem[]>(this.defaultMenu);
    // navigation component has subscribed to this Observable
    menuItems$ = this.menuItems.asObservable();

    // You can customize this method to supply different menu for
    // different user type.
    // publishNavigationChange(menuType: string) {
    //   switch (userType) {
    //     case 'admin':
    //       this.menuItems.next(this.adminMenu);
    //       break;
    //     case 'user':
    //       this.menuItems.next(this.userMenu);
    //       break;
    //     default:
    //       this.menuItems.next(this.defaultMenu);
    //   }
    // }
}
