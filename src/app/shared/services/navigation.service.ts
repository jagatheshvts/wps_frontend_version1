import { JsonPipe } from '@angular/common';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { element } from 'protractor';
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

  projectId: string = "";
  documentId: string = "";
  // project_id
  static projectId1:String= ''
  static documentId1:String= ''
  constructor(
    private router  : Router
  ) {
    this.projectId = localStorage.getItem('projectId');
    this.documentId = localStorage.getItem('documentId');
    console.log("projectId =>hari",this.projectId , "documentId =>", this.documentId);
    // alert(123);
  }
  ngOnInit() {
    console.log("Printing console on init")
  }


  defaultMenu: IMenuItem[] = [
    {
        name: 'Project',
        type: 'link',
        tooltip: 'Documentation',
        // icon: 'i-Safe-Box1',
        icon: 'i-Files',
        state:'/projects/'
    },
    // {
    //   name: 'Users',
    //   description: 'User Master',
    //   type: 'dropDown',
    //   tooltip: 'Users',
    //   icon: 'i-Add-User',
    //   sub: [
    //     // { icon: 'i-Add-File', name: 'Shot Lists & Storyboards', state: '/Shotlist', type: 'link' },
    //     // { icon: 'i-File-Edit', name: 'Invite User', state: '/projects/invite-user', type: 'link' }
    //   ]
    // }
    // {
    //   name: 'Bussiness Settings',
    //   description: 'User Master',
    //   type: 'dropDown',
    //   tooltip: 'Users',
    //   icon: 'i-Shutter',
    //   sub: [
    //     // { icon: 'i-Add-File', name: 'Shot Lists & Storyboards', state: '/Shotlist', type: 'link' },
    //     // { icon: 'i-File-Edit', name: 'Settings', state: '../projects/invite-user', type: 'link' }
    //     { icon: 'i-Data-Settings', name: 'Settings', state: '../projects/BusinessSettings', type: 'link' }
    //   ]
    // }
    
  
  //   {
  //     name: 'Sessions',
  //     description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.',
  //     type: 'dropDown',
  //     icon: 'i-Administrator',
  //     sub: [
  //         { icon: 'i-Add-User', name: 'Sign up', state: '/account/register', type: 'link' },
  //         { icon: 'i-Checked-User', name: 'Sign in', state: '/account/login', type: 'link' },
  //         { icon: 'i-Find-User', name: 'Forgot', state: '/account/forgotpassword', type: 'link' }
  //     ]
  // },
  // {
  //   name: 'Users',
  //   description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.',
  //   type: 'dropDown',
  //   icon: 'i-Windows-2',
  //   sub: [
  //       { icon: 'i-Male', name: 'User Profile', state: '/pages/profile', type: 'link' }
  //   ]
  // },
  // {
  //   name: 'Contacts',
  //   type: 'link',
  //   tooltip: 'Documentation',
  //   icon: 'i-Support',
  //   state: '/projects/'
  //   },

  ];


  userMenu: IMenuItem[] = [
    {
      name: 'Dashboard',
      type: 'link',
      tooltip: 'Projects',
      // icon: 'i-Safe-Box1',
      icon: 'i-Files',
      state:'/projects/'
    },
    {
      name: 'Write',
      type: 'dropDown',
      description: 'Edit Your Script',
      icon: 'i-Safe-Box1',
      // state : 'http://localhost:4200/#/projects/'+NavigationService.projectId1+'/documents/'+NavigationService.documentId1+'/screenplay'
      sub: [
        // { icon: 'i-Add-File', name: 'Shot Lists & Storyboards', state: '/Shotlist', type: 'link' },
        { icon: 'i-File-Edit', name: 'Script', state: '/projects/Script', type: 'link' },
        // { icon: 'i-File-Edit', name: 'Script', state: '/projects/'+NavigationService.projectId1+'/documents/'+NavigationService.documentId1+'/screenplay', type: 'link' },
        // { icon: 'i-File-Chart', name: 'Breakdown Summary', state: '/projects/breakdownsummary', type: 'link' },
        // { icon: 'i-Blinklist', name: 'Shot List', state: '/projects/shot-divisions', type: 'link' },
        // { icon: 'i-Add-File', name: 'ShotList Summary', state: '/projects/shotlist-summary', type: 'link' },
        // { icon: 'i-Blinklist', name: 'Shot Takes', state: '/projects/shot-takes', type: 'link' },
        // { icon: 'i-Letter-Open', name: 'Shot List Preview', state: '/projects/shot-divison', type: 'link' },
        // { icon: 'i-Add-File', name: 'Elements', state: '/projects/elements', type: 'link' },
        // { icon: 'i-Business-Mens', name: 'Crewlist', state: '/projects/crewlists', type: 'link' },
        // { icon: 'i-Shuffle-2', name: 'shooting-schedule', state: '/projects/shooting-schedule', type: 'link' },
        // { icon: 'i-Dollar', name: 'Budget Planning', state: '/projects/budget-planning', type: 'link' },
        // { icon: 'i-Book', name: 'Take Notes', state: '/projects/takenotes', type: 'link' },
        { icon: 'i-Repeat-3', name: 'Scene Index', state: '/projects/scene-indexing', type: 'link' },
        { icon: 'i-Repeat-3', name: 'Slugline Index', state: '/projects/indexing', type: 'link' },
      ]
    },
    // {
    //   name: 'Plan',
    //   description: 'Plan your script breakdowns',
    //   type: 'dropDown',
    //   icon: 'i-Brightkite',
    //   sub: [
    //     // { icon: 'i-Add-File', name: 'Shot Lists & Storyboards', state: '/Shotlist', type: 'link' },
    //     { icon: 'i-File-Edit', name: 'Script', state: '/projects/'+this.projectId+'/documents/'+this.documentId+'/screenplay', type: 'link' },
    //     // { icon: 'i-File-Chart', name: 'Breakdown Summary', state: '/projects/breakdownsummary', type: 'link' },
    //     // { icon: 'i-Blinklist', name: 'Shot List', state: '/projects/shot-divisions', type: 'link' },
    //     // { icon: 'i-Add-File', name: 'ShotList Summary', state: '/projects/shotlist-summary', type: 'link' },
    //     // { icon: 'i-Blinklist', name: 'Shot Takes', state: '/projects/shot-takes', type: 'link' },
    //     // { icon: 'i-Letter-Open', name: 'Shot List Preview', state: '/projects/shot-divison', type: 'link' },
    //     // { icon: 'i-Add-File', name: 'Elements', state: '/projects/elements', type: 'link' },
    //     // { icon: 'i-Business-Mens', name: 'Crewlist', state: '/projects/crewlists', type: 'link' },
    //     // { icon: 'i-Shuffle-2', name: 'shooting-schedule', state: '/projects/shooting-schedule', type: 'link' },
    //     // { icon: 'i-Dollar', name: 'Budget Planning', state: '/projects/budget-planning', type: 'link' },
    //     // { icon: 'i-Book', name: 'Take Notes', state: '/projects/takenotes', type: 'link' },
    //     // { icon: 'i-Repeat-2', name: 'Indexing', state: '/projects/indexing', type: 'link' },
    //   ]
    // },
    {
      name: 'Plan',
      description: 'Plan your script breakdowns',
      type: 'dropDown',
      icon: 'i-Computer-Secure',
      sub: [
        // { icon: 'i-Add-File', name: 'Shot Lists & Storyboards', state: '/Shotlist', type: 'link' },
        { icon: 'i-File-Edit', name: 'Breakdown', state: '/projects/breakdown', type: 'link' },
        // { icon: 'i-File-Chart', name: 'Breakdown Summary', state: '/projects/breakdownsummary', type: 'link' },
        { icon: 'i-Blinklist', name: 'Shotlist', state: '/projects/shot-divisions', type: 'link' },
        // { icon: 'i-Add-File', name: 'ShotList Summary', state: '/projects/shotlist-summary', type: 'link' },
        // { icon: 'i-Blinklist', name: 'Shot Takes', state: '/projects/shot-takes', type: 'link' },
        // { icon: 'i-Letter-Open', name: 'Shot List Preview', state: '/projects/shot-divison', type: 'link' },
        // { icon: 'i-Add-File', name: 'Elements', state: '/projects/elements', type: 'link' },
        // { icon: 'i-Business-Mens', name: 'Crewlist', state: '/projects/crewlists', type: 'link' },
        { icon: 'i-Shuffle-2', name: 'Shooting-Schedule', state: '/projects/shooting-schedule', type: 'link' },
        // { icon: 'i-Dollar', name: 'Budget Planning', state: '/projects/budget-planning', type: 'link' },
        // { icon: 'i-Book', name: 'Take Notes', state: '/projects/takenotes', type: 'link' },
        // { icon: 'i-Repeat-3', name: 'Indexing', state: '/projects/indexing', type: 'link' },
      ]
    },
    {
      name: 'Shoot',
      description: 'View your takes',
      type: 'dropDown',
      icon: 'i-Calendar-4',
      sub: [        
        { icon: 'i-Calendar', name: 'Edit Report', state: '/projects/shot-takes', type: 'link' },  
        {icon : 'i-Paper-Plane', name:'Callsheet', state: '/projects/callsheet',type: 'link'}      
      ]
    },
    {
      name: 'Reports',
      description: 'View & Edit Your Reports',
      type: 'dropDown',
      tooltip: 'Report',
      icon: 'i-Link-2',
      sub: [
        // { icon: 'i-Add-File', name: 'Shot Lists & Storyboards', state: '/Shotlist', type: 'link' },
         { icon: 'i-File-Chart', name: 'Breakdown', state: '/projects/breakdownsummary', type: 'link' },
          { icon: 'i-Add-File', name: 'Shotlist', state: '/projects/shotlist-summary', type: 'link' },
           { icon: 'i-Book', name: 'Schedule', state: '/projects/takenotes', type: 'link' },
      ]
    },
    {
        name: 'Utilities',
        description: 'Setting up your utilities',
        type: 'dropDown',
        tooltip: 'Reports',
        icon: 'i-Book',
        sub: [
          { icon: 'i-Add-File', name: 'Category', state: '/projects/elements', type: 'link' },
          { icon: 'i-Map-Marker', name: 'Shoot Locations', state: '/projects/shoot-locations', type: 'link' },
          { icon: 'i-Conference', name: 'Character - Cast', state: '/projects/character-cast', type: 'link' },
          // { icon: 'i-Business-Mens', name: 'Crewlist', state: '/projects/crewlists', type: 'link' },
          { icon: 'i-Business-Mens', name: 'Departments', state: '/projects/crewlists', type: 'link' },
          // { icon: 'i-Conference', name: 'Invite User', state: '../projects/invite-user', type: 'link' }
        ]
    },
    // {
    //     name: 'User role',
    //     description: 'Setting up your role',
    //     type: 'dropDown',
    //     tooltip: 'Reports',
    //     icon: 'i-Add-User',
    //     sub: [
    //       { icon: 'i-Add-Role', name: 'role', state: '/projects/addrole', type: 'link' }
    //     ]
    // },
    // {
    //   name: 'Users',
    //   description: 'User Master',
    //   type: 'dropDown',
    //   tooltip: 'Users',
    //   icon: 'i-Add-User',
    //   sub: [
    //     // { icon: 'i-Add-File', name: 'Shot Lists & Storyboards', state: '/Shotlist', type: 'link' },
    //     { icon: 'i-Conference', name: 'Invite User', state: '../projects/invite-user', type: 'link' }
    //   ]
    // },
    // {
    //   name: 'Bussiness Settings',
    //   description: 'User Master',
    //   type: 'dropDown',
    //   tooltip: 'Users',
    //   icon: 'i-Shutter',
    //   sub: [
    //     // { icon: 'i-Add-File', name: 'Shot Lists & Storyboards', state: '/Shotlist', type: 'link' },
    //     // { icon: 'i-File-Edit', name: 'Settings', state: '../projects/invite-user', type: 'link' }
    //     { icon: 'i-Data-Settings', name: 'Settings', state: '../projects/BusinessSettings', type: 'link' }
    //   ]
    // }
  ];




  //ADMIN LOGIN LAYOUT 

  adminMenu:IMenuItem[]=[
    {
      name: 'Project',
      type: 'link',
      tooltip: 'Admin',
      icon: 'i-Safe-Box1',
      state:'/adminLogin/'
    },
    {
      name: 'Masters',
      description: 'Plan your Masters',
      type: 'dropDown',
      icon: 'i-Business-Mens',
      tooltip:'Masters',
      sub: [
        // { icon: 'i-Add-File', name: 'Shot Lists & Storyboards', state: '/Shotlist', type: 'link' },
        { icon: 'i-Conference', name: 'Master Location', state: 'adminLogin/masterlocation', type: 'link' },
        // { icon: 'i-Conference', name: 'Invite User', state: '../', type: 'link' }
        { icon: 'i-Conference', name: 'Email Location', state: 'adminLogin/email', type: 'link' }
      ]
    }
  ]






  // sets iconMenu as default;
   menuItems = new BehaviorSubject<IMenuItem[]>(this.defaultMenu);
  // menudefault = new BehaviorSubject<IMenuItem[]>(this.defaultMenu);
  // // navigation component has subscribed to this Observable
   menuItems$ = this.menuItems.asObservable();
   //menudefault$ = this.menudefault.asObservable();

  // You can customize this method to supply different menu for
  // different user type.


  //ADMIN LOGIN FUNCTION by HARI

  adminNavigation(){
    let UserData = localStorage.getItem('user');
    console.log("prining session",JSON.parse(UserData))
    this.menuItems.next(this.adminMenu);
  }

  
  // document_id='';
  // projectId1:String= ''
  // documentId1:String= ''

  documentSettings = false;
  useerIds = ["603cde7c64100e0a2c3b704f","62f60376763dc0425a13d79d","60607a66efd71b3d8fb1c197"]
  publishNavigationChange = async(projectId , documentId) => {
    // Old set of code commented by Sathish based on the requirement of showing Document Name in all screens
    /* 
    if (projectId != null || documentId != null) {
      this.menuItems.next(this.userMenu);
    } else if (projectId == null && documentId == null) {
      this.menuItems.next(this.defaultMenu);
    } 
    */
  //  NEW CODE CREATED BY HARI

      this.userMenu = this.menuFunction();

    // console.log("printing this",this.userMenu)
    let UserData = localStorage.getItem('user');
    var userDetails = JSON.parse(UserData);
    if(this.userMenu[5]){
      if(this.userMenu[5].sub.length > 4){
        this.userMenu[5].sub.pop();
      }
    }

    var document_id = localStorage.getItem('documentId');
    // console.log("Printing Detailg",NavigationService.projectId1)
    if(localStorage.getItem('projectType')){
      var menuProjectStatus = JSON.parse(localStorage.getItem('projectStatus'))
    }



    var url = window.location.href;
    var array = url.split('/');
    
    var lastsegment = array[array.length-1];

    if(userDetails.account_type == 'admin'){
      var adminUrl='adminLogin';
      this.router.navigateByUrl(adminUrl);
      this.menuItems.next(this.adminMenu);


    }else if (projectId != null && documentId != null) {
      
      if(this.useerIds.includes(userDetails.id) && this.userMenu[5].sub.length == 4){
        if(this.userMenu[5]){
          this.userMenu[5].sub.push({ icon: 'i-Dollar', name: 'Budget Planning', state: '/projects/budget-planning', type: 'link' })
        }
      }
      if(!menuProjectStatus){
        this.menuItems.next(this.userMenu);
        
      }else if(menuProjectStatus){
        console.log("test 1",menuProjectStatus)
        const chceckDataAllmenu = menuProjectStatus.every( value => value.menuStatus === true)
        this.userMenu.splice(-1);
        // return
        if(chceckDataAllmenu == true){
          // alert(1)
          menuProjectStatus.map((data) =>{
            var getObjIndex = 0;
            this.userMenu.map((element) =>{
              if(data.menuStatus == true && data.menuName == element.name){
                var submenuIndex = 0;
                data.submenuArray.map( subMenu =>{
                  if(subMenu.subMenuName == this.userMenu[getObjIndex].sub[submenuIndex].name && subMenu.subMenuStatus == "No" ){
                    this.userMenu[getObjIndex].sub.splice(submenuIndex, 1);
                    return;
                  }
                  submenuIndex ++;
                })
              }
              getObjIndex ++
            })
          })

          this.menuItems.next(this.userMenu);

        }else{
          // alert(2)
          menuProjectStatus.map((data) =>{
            var getObjIndex = 0;
            this.userMenu.map((element) =>{
              if(data.menuStatus == false && data.menuName == element.name ){
                this.userMenu.splice(getObjIndex, 1);
                return
              }else if(data.menuStatus == true && data.menuName == element.name){
              
                var submenuIndex = 0;
                data.submenuArray.map( subMenu =>{
                  if(subMenu.subMenuName == this.userMenu[getObjIndex].sub[submenuIndex].name && subMenu.subMenuStatus == "No" ){
                    this.userMenu[getObjIndex].sub.splice(submenuIndex, 1);
                    return
                  }
                  submenuIndex ++;
                })
              }
              getObjIndex ++
            })
          })

          await this.menuItems.next(this.userMenu);
          
        }
      }

    } 
    else if (projectId == null && documentId == null) {

        this.menuItems.next(this.defaultMenu);

    } 
    else {

      this.menuItems.next(this.defaultMenu);

    }

  }

  menuFunction(){
    var menuArray = []
    return menuArray = [
      {
        name: 'Dashboard',
        type: 'link',
        tooltip: 'Projects',
        // icon: 'i-Safe-Box1',
        icon: 'i-Files',
        state:'/projects/'
      },
      {
        name: 'Write',
        type: 'dropDown',
        description: 'Edit Your Script',
        icon: 'i-Safe-Box1',
        // state : 'http://localhost:4200/#/projects/'+NavigationService.projectId1+'/documents/'+NavigationService.documentId1+'/screenplay'
        sub: [
          // { icon: 'i-Add-File', name: 'Shot Lists & Storyboards', state: '/Shotlist', type: 'link' },
          { icon: 'i-File-Edit', name: 'Script', state: '/projects/Script', type: 'link' },
          // { icon: 'i-File-Edit', name: 'Script', state: '/projects/'+NavigationService.projectId1+'/documents/'+NavigationService.documentId1+'/screenplay', type: 'link' },
          // { icon: 'i-File-Chart', name: 'Breakdown Summary', state: '/projects/breakdownsummary', type: 'link' },
          // { icon: 'i-Blinklist', name: 'Shot List', state: '/projects/shot-divisions', type: 'link' },
          // { icon: 'i-Add-File', name: 'ShotList Summary', state: '/projects/shotlist-summary', type: 'link' },
          // { icon: 'i-Blinklist', name: 'Shot Takes', state: '/projects/shot-takes', type: 'link' },
          // { icon: 'i-Letter-Open', name: 'Shot List Preview', state: '/projects/shot-divison', type: 'link' },
          // { icon: 'i-Add-File', name: 'Elements', state: '/projects/elements', type: 'link' },
          // { icon: 'i-Business-Mens', name: 'Crewlist', state: '/projects/crewlists', type: 'link' },
          // { icon: 'i-Shuffle-2', name: 'shooting-schedule', state: '/projects/shooting-schedule', type: 'link' },
          // { icon: 'i-Dollar', name: 'Budget Planning', state: '/projects/budget-planning', type: 'link' },
          // { icon: 'i-Book', name: 'Take Notes', state: '/projects/takenotes', type: 'link' },
          { icon: 'i-Repeat-3', name: 'Scene Index', state: '/projects/scene-indexing', type: 'link' },
          { icon: 'i-Repeat-3', name: 'Slugline Index', state: '/projects/indexing', type: 'link' },
        ]
      },
      // {
      //   name: 'Plan',
      //   description: 'Plan your script breakdowns',
      //   type: 'dropDown',
      //   icon: 'i-Brightkite',
      //   sub: [
      //     // { icon: 'i-Add-File', name: 'Shot Lists & Storyboards', state: '/Shotlist', type: 'link' },
      //     { icon: 'i-File-Edit', name: 'Script', state: '/projects/'+this.projectId+'/documents/'+this.documentId+'/screenplay', type: 'link' },
      //     // { icon: 'i-File-Chart', name: 'Breakdown Summary', state: '/projects/breakdownsummary', type: 'link' },
      //     // { icon: 'i-Blinklist', name: 'Shot List', state: '/projects/shot-divisions', type: 'link' },
      //     // { icon: 'i-Add-File', name: 'ShotList Summary', state: '/projects/shotlist-summary', type: 'link' },
      //     // { icon: 'i-Blinklist', name: 'Shot Takes', state: '/projects/shot-takes', type: 'link' },
      //     // { icon: 'i-Letter-Open', name: 'Shot List Preview', state: '/projects/shot-divison', type: 'link' },
      //     // { icon: 'i-Add-File', name: 'Elements', state: '/projects/elements', type: 'link' },
      //     // { icon: 'i-Business-Mens', name: 'Crewlist', state: '/projects/crewlists', type: 'link' },
      //     // { icon: 'i-Shuffle-2', name: 'shooting-schedule', state: '/projects/shooting-schedule', type: 'link' },
      //     // { icon: 'i-Dollar', name: 'Budget Planning', state: '/projects/budget-planning', type: 'link' },
      //     // { icon: 'i-Book', name: 'Take Notes', state: '/projects/takenotes', type: 'link' },
      //     // { icon: 'i-Repeat-2', name: 'Indexing', state: '/projects/indexing', type: 'link' },
      //   ]
      // },
      {
        name: 'Plan',
        description: 'Plan your script breakdowns',
        type: 'dropDown',
        icon: 'i-Computer-Secure',
        sub: [
          // { icon: 'i-Add-File', name: 'Shot Lists & Storyboards', state: '/Shotlist', type: 'link' },
          { icon: 'i-File-Edit', name: 'Breakdown', state: '/projects/breakdown', type: 'link' },
          // { icon: 'i-File-Chart', name: 'Breakdown Summary', state: '/projects/breakdownsummary', type: 'link' },
          { icon: 'i-Blinklist', name: 'Shotlist', state: '/projects/shot-divisions', type: 'link' },
          // { icon: 'i-Add-File', name: 'ShotList Summary', state: '/projects/shotlist-summary', type: 'link' },
          // { icon: 'i-Blinklist', name: 'Shot Takes', state: '/projects/shot-takes', type: 'link' },
          // { icon: 'i-Letter-Open', name: 'Shot List Preview', state: '/projects/shot-divison', type: 'link' },
          // { icon: 'i-Add-File', name: 'Elements', state: '/projects/elements', type: 'link' },
          // { icon: 'i-Business-Mens', name: 'Crewlist', state: '/projects/crewlists', type: 'link' },
          { icon: 'i-Shuffle-2', name: 'Shooting-Schedule', state: '/projects/shooting-schedule', type: 'link' },
          // { icon: 'i-Dollar', name: 'Budget Planning', state: '/projects/budget-planning', type: 'link' },
          // { icon: 'i-Book', name: 'Take Notes', state: '/projects/takenotes', type: 'link' },
          // { icon: 'i-Repeat-3', name: 'Indexing', state: '/projects/indexing', type: 'link' },
        ]
      },
      {
        name: 'Shoot',
        description: 'View your takes',
        type: 'dropDown',
        icon: 'i-Calendar-4',
        sub: [        
          { icon: 'i-Calendar', name: 'Edit Report', state: '/projects/shot-takes', type: 'link' },  
          {icon : 'i-Paper-Plane', name:'Callsheet', state: '/projects/callsheet',type: 'link'}      
        ]
      },
      {
        name: 'Reports',
        description: 'View & Edit Your Reports',
        type: 'dropDown',
        tooltip: 'Report',
        icon: 'i-Link-2',
        sub: [
          // { icon: 'i-Add-File', name: 'Shot Lists & Storyboards', state: '/Shotlist', type: 'link' },
           { icon: 'i-File-Chart', name: 'Breakdown', state: '/projects/breakdownsummary', type: 'link' },
            { icon: 'i-Add-File', name: 'Shotlist', state: '/projects/shotlist-summary', type: 'link' },
             { icon: 'i-Book', name: 'Schedule', state: '/projects/takenotes', type: 'link' },
        ]
      },
      {
          name: 'Utilities',
          description: 'Setting up your utilities',
          type: 'dropDown',
          tooltip: 'Reports',
          icon: 'i-Book',
          sub: [
            { icon: 'i-Add-File', name: 'Category', state: '/projects/elements', type: 'link' },
            { icon: 'i-Map-Marker', name: 'Shoot Locations', state: '/projects/shoot-locations', type: 'link' },
            { icon: 'i-Conference', name: 'Character - Cast', state: '/projects/character-cast', type: 'link' },
            // { icon: 'i-Business-Mens', name: 'Crewlist', state: '/projects/crewlists', type: 'link' },
            { icon: 'i-Business-Mens', name: 'Departments', state: '/projects/crewlists', type: 'link' },
            // { icon: 'i-Conference', name: 'Invite User', state: '../projects/invite-user', type: 'link' }
          ]
      },
      // {
      //     name: 'User role',
      //     description: 'Setting up your role',
      //     type: 'dropDown',
      //     tooltip: 'Reports',
      //     icon: 'i-Add-User',
      //     sub: [
      //       { icon: 'i-Add-Role', name: 'role', state: '/projects/addrole', type: 'link' }
      //     ]
      // },
      // {
      //   name: 'Users',
      //   description: 'User Master',
      //   type: 'dropDown',
      //   tooltip: 'Users',
      //   icon: 'i-Add-User',
      //   sub: [
      //     // { icon: 'i-Add-File', name: 'Shot Lists & Storyboards', state: '/Shotlist', type: 'link' },
      //     { icon: 'i-Conference', name: 'Invite User', state: '../projects/invite-user', type: 'link' }
      //   ]
      // },
      // {
      //   name: 'Bussiness Settings',
      //   description: 'User Master',
      //   type: 'dropDown',
      //   tooltip: 'Users',
      //   icon: 'i-Shutter',
      //   sub: [
      //     // { icon: 'i-Add-File', name: 'Shot Lists & Storyboards', state: '/Shotlist', type: 'link' },
      //     // { icon: 'i-File-Edit', name: 'Settings', state: '../projects/invite-user', type: 'link' }
      //     { icon: 'i-Data-Settings', name: 'Settings', state: '../projects/BusinessSettings', type: 'link' }
      //   ]
      // }
    ];
  }
}
