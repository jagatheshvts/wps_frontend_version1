import { Component, OnInit } from '@angular/core';
import { NavigationService } from '@app/shared/services/navigation.service';
import { ProjectService } from '@app/shared/services/project.service';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'app-adminlogin',
  templateUrl: './adminlogin.component.html',
  styleUrls: ['./adminlogin.component.scss']
})
export class AdminloginComponent implements OnInit {
  userDetails: any;

  constructor(
    private navigationservice:NavigationService,
    private projectservice:ProjectService
  ) { }

  
  displayedColumns: string[] = ['Email', 'Name', 'Mobile', 'Status'];
  dataSource :  MatTableDataSource<any>;

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }


  ngOnInit(): void {
    console.log("this is login data");
    this.navigationservice.adminNavigation();
    this.getAllUsersFromAdminLogin();

  }

  getAllUsersFromAdminLogin(){
    this.projectservice.getAllUsersFromAdminLogin()
    .subscribe(
      data =>{
        console.log("this is get all users",data.response)
        this.userDetails=data.response
        this.dataSource = new MatTableDataSource(this.userDetails)
      }
    )
  }

}
