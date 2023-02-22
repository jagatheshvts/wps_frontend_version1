import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { NavigationService } from '@app/shared/services/navigation.service';
import { ProjectService } from '@app/shared/services/project.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { type } from 'os';
import { MatTableDataSource } from '@angular/material/table';


@Component({
  selector: 'app-masterlocation',
  templateUrl: './masterlocation.component.html',
  styleUrls: ['./masterlocation.component.scss']
})
export class MasterlocationComponent implements OnInit {
  modelRefernce: any;
  masterLocationDetails:FormGroup
  shootLocations: any;
  masterShootLocations: any=[];

  displayedColumns: string[] = ['Location', 'LandMark', 'Address', 'Type'];
  dataSource :  MatTableDataSource<any>;

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }



  constructor(
    private navigationservice:NavigationService,
    private popupService:NgbModal,
    private projectService:ProjectService,
    private toastr:ToastrService
  ) { }

  ngOnInit(): void {
    this.navigationservice.adminNavigation();
    console.log("this is enter a master location component")
    this.masterLocationDetails = new FormGroup({
      locationName:new FormControl('',[Validators.required]),
      locationType:new FormControl('',[Validators.required]),
      address:new FormControl('',[Validators.required]),
      landMark:new FormControl('',[Validators.required]),
      notes:new FormControl('',[Validators.required])
    })

    this.getMasterLocation();

    //insertMasterLocation
  }

  openAddShootLocation(templateName){
    console.log("this is openAddShootLocations")
    this.modelRefernce=this.popupService.open(templateName,{
      ariaLabelledBy: 'modal-basic-title',
       size: 'md'
    })
  }

  // createshootlocation(){
  //   if(this.masterLocationDetails.valid)
  //   {
  //     console.log("this is getting information value",this.masterLocationDetails.value)
  //   }
  // }


  createshootlocation(){

    console.log( 'this is length',this.masterShootLocations.length)
      if(this.masterLocationDetails.valid)
    {
      var locationDetails ={
        id:this.masterShootLocations.length+1,
        location:this.masterLocationDetails.value.locationName,
        type:this.masterLocationDetails.value.locationType,
        address:this.masterLocationDetails.value.address,
        landmark:this.masterLocationDetails.value.landMark,
        notes:this.masterLocationDetails.value.notes
      }
      this.projectService.insertMasterLocation(locationDetails)
      .subscribe(
        data=>{
          this.toastr.success('Insert Succes!', 'Insert Succes!', { timeOut: 3000, closeButton: true, progressBar: true });
          console.log("this is data respose",data)
          this.modelRefernce.close();
          this.getMasterLocation();
        },
        err=>{
          this.toastr.error('Invalid Insert!', 'Not Insert!', { timeOut: 3000, closeButton: true, progressBar: true });
        }
      )}

  }

  getMasterLocation =   () =>{
    this.projectService.getMasterLocation()
    .subscribe(data =>{
      console.log("this is final output",data.response[0].M_ShootLocations)
      this.masterShootLocations=data.response[0].M_ShootLocations;
      this.dataSource=new MatTableDataSource(this.masterShootLocations);
    })
  }

}
