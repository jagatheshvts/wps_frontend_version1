import { Component, Input, OnInit } from '@angular/core';
import { NgbAccordionConfig, NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ShootingScheduleService } from '@app/shared/services/shooting-schedule.service';
@Component({
  selector: 'app-callsheetdate',
  templateUrl: './callsheetdate.component.html',
  styleUrls: ['./callsheetdate.component.scss']
})
export class CallsheetdateComponent implements OnInit {
  callSheetDetails:any;
  constructor(
    private modelService : NgbActiveModal,
    private shootingService : ShootingScheduleService
  ) { }
  @Input() dayWiseData : any;
  ngOnInit(): void {
    console.log("Printing Day wise data",this.dayWiseData)
    this.getShootingScheduletypes();
  }
  getShootingScheduletypes(){
    this.shootingService.fetchCallSheetMaster()
    .subscribe(data =>{
      console.log('Data',data.CallSheetMasterData);
      this.callSheetDetails = data.CallSheetMasterData;
    },
    err =>{
      console.log("Printing error Message",err)
    }
    )
  }
  closePopup(){
    this.modelService.close();
  }

  updateCallSheetType(value,Id){
    console.log("Printing Vlues",value,"Printing Id",Id)
  }
  saveDocument(){
    
  }
  onDate(value,Id){
    console.log("Priniting Value",value);
    console.log("Printing Id",Id)
  }

}
