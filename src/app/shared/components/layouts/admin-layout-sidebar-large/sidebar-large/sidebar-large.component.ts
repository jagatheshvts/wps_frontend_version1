import { Component, OnInit, HostListener, ViewChildren, QueryList, Injectable } from '@angular/core';
import {
  NavigationService,
  IMenuItem,
  IChildItem
} from '../../../../services/navigation.service';
import { Router, NavigationEnd } from '@angular/router';
import { PerfectScrollbarDirective } from 'ngx-perfect-scrollbar';

import { filter } from 'rxjs/operators';
import { Utils } from '../../../../utils';

@Component({
  selector: 'app-sidebar-large',
  templateUrl: './sidebar-large.component.html',
  styleUrls: ['./sidebar-large.component.scss']
})

@Injectable({ providedIn: 'root' })

export class SidebarLargeComponent implements OnInit {
  selectedItem: IMenuItem;
  projectId: string = null;
  documentId: string = null;
  nav: IMenuItem[];
  @ViewChildren(PerfectScrollbarDirective) psContainers:QueryList<PerfectScrollbarDirective>;
  psContainerSecSidebar: PerfectScrollbarDirective;

  constructor(public router: Router, public navService: NavigationService) {
    // setTimeout(() => {
    //   this.psContainerSecSidebar = this.psContainers.toArray()[1];
    // });
  }

  ngOnInit() {
    //alert(this.selectedItem);
    this.projectId = localStorage.getItem('projectId');
    this.documentId = localStorage.getItem('documentId');
    console.log("projectId =>",this.projectId , "documentId =>", this.documentId);

    this.updateSidebar();
    // CLOSE SIDENAV ON ROUTE CHANGE
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(routeChange => {
        this.closeChildNav();
        if (Utils.isMobile()) {
          this.navService.sidebarState.sidenavOpen = false;
        }
      });

      this.navService.menuItems$.subscribe(items => {
        this.nav = items;
        this.setActiveFlag();
      });
    
      //this.navfunction(this.projectId, this.documentId);
      
    }

  // navfunction(projectId, documentId){
  //   if (projectId != null || documentId != null) {
  //     this.navService.menuItems$.subscribe(items => {
  //       this.nav = items;
  //       this.setActiveFlag();
  //     });
  //   } else if (projectId == null && documentId == null) {
  //     this.navService.menudefault$.subscribe(items => {
  //       this.nav = items;
  //       this.setActiveFlag();
  //     });
  //   }
  // }

  selectItem(item) {
    this.navService.sidebarState.childnavOpen = true;
    this.navService.selectedItem = item;
    this.setActiveMainItem(item);

    // Scroll to top secondary sidebar
    // setTimeout(() => {
    //   this.psContainerSecSidebar.update();
    //   this.psContainerSecSidebar.scrollToTop(0, 400);
    // });
  }
  closeChildNav() {
    this.navService.sidebarState.childnavOpen = false;
    this.setActiveFlag();
  }

  onClickChangeActiveFlag(item) {
    this.setActiveMainItem(item);
  }
  setActiveMainItem(item) {
    this.nav.forEach(i => {
      i.active = false;
    });
    item.active = true;
  }

  setActiveFlag() {

    if (window && window.location) {
      const activeRoute = window.location.hash || window.location.pathname;
      this.nav.forEach(item => {
        item.active = false;
        if (activeRoute.indexOf(item.state) !== -1) {
          this.navService.selectedItem = item;
          item.active = true;
        }
        if (item.sub) {
          item.sub.forEach(subItem => {
            subItem.active = false;
            if (activeRoute.indexOf(subItem.state) !== -1) {
              this.navService.selectedItem = item;
              item.active = true;
            }
            if (subItem.sub) {
              subItem.sub.forEach(subChildItem => {
                if (activeRoute.indexOf(subChildItem.state) !== -1) {
                  this.navService.selectedItem = item;
                  item.active = true;
                  subItem.active = true;
                }
              });
            }
          });
        }
      });
    }
  }

  updateSidebar() {
    if (Utils.isMobile()) {
      this.navService.sidebarState.sidenavOpen = false;
      this.navService.sidebarState.childnavOpen = false;
    } else {
      this.navService.sidebarState.sidenavOpen = true;
    }
  }

  @HostListener('window:resize', ['$event'])
  onResize(event) {
    this.updateSidebar();
  }
}
