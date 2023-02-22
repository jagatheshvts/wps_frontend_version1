import { Component, OnInit } from '@angular/core';
import { NavigationService } from '../../../../services/navigation.service';
import { SearchService } from '../../../../services/search.service';
import { AuthService } from '../../../../services/auth.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { User } from '@app/shared/models/user';
import { SubpopComponent } from '@app/views/account/subpop/subpop.component';
// import { DarkModeService } from 'angular-dark-mode';

@Component({
  selector: 'app-header-sidebar-large',
  templateUrl: './header-sidebar-large.component.html',
  styleUrls: ['./header-sidebar-large.component.scss']
})
export class HeaderSidebarLargeComponent implements OnInit {

    notifications: any[];
    userData: User;

    constructor(
      private navService: NavigationService,
      public searchService: SearchService,
      private authService: AuthService,
      // public darkMode : DarkModeService
      private popupService:NgbModal,
    ) {
      this.userData = authService.userValue;
      this.notifications = [
        {
          icon: 'i-Speach-Bubble-6',
          title: 'New message',
          badge: '3',
          text: 'James: Hey! are you busy?',
          time: new Date(),
          status: 'primary',
          link: '/chat'
        },
        {
          icon: 'i-Receipt-3',
          title: 'New order received',
          badge: '$4036',
          text: '1 Headphone, 3 iPhone x',
          time: new Date('11/11/2018'),
          status: 'success',
          link: '/tables/full'
        },
        {
          icon: 'i-Empty-Box',
          title: 'Product out of stock',
          text: 'Headphone E67, R98, XL90, Q77',
          time: new Date('11/10/2018'),
          status: 'danger',
          link: '/tables/list'
        },
        {
          icon: 'i-Data-Power',
          title: 'Server up!',
          text: 'Server rebooted successfully',
          time: new Date('11/08/2018'),
          status: 'success',
          link: '/dashboard/v2'
        },
        {
          icon: 'i-Data-Block',
          title: 'Server down!',
          badge: 'Resolved',
          text: 'Region 1: Server crashed!',
          time: new Date('11/06/2018'),
          status: 'danger',
          link: '/dashboard/v3'
        }
      ];
    }

    ngOnInit() {
      // console.log("this is the data od user",this.userData. subscription_type)
    }

    toggelSidebar() {
      const state = this.navService.sidebarState;
  
      if (state.childnavOpen && state.sidenavOpen) {
        return state.childnavOpen = false;
      }
      if (!state.childnavOpen && state.sidenavOpen) {
        return state.sidenavOpen = false;
      }
      // item has child items
      if (!state.sidenavOpen && !state.childnavOpen ) {
        // HIDING CONDITION
        // this.navService.selectedItem.type === 'dropDown' || this.navService.selectedItem.type === 'link'

          state.sidenavOpen = true;
            state.childnavOpen = false;
      }
        // item has no child items
      if (state.sidenavOpen== false && !state.childnavOpen==false) {
        state.sidenavOpen = true;
      }
      // console.log("this is nav bat=r status",state)
    }

    signout() {
      this.authService.logout();
    }
    // darkModewps(){
    //   this.darkMode.toggle();
    // }

    subscriptionpop(){
      this.popupService.open(SubpopComponent,{
        size:'lg'
      })
    }
}
