import { Component, Input, OnInit } from '@angular/core';
import { ProjectService } from '@app/shared/services/project.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { image } from 'html2canvas/dist/types/css/types/image';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-drive-image-remove-popup',
  templateUrl: './drive-image-remove-popup.component.html',
  styleUrls: ['./drive-image-remove-popup.component.scss']
})
export class DriveImageRemovePopupComponent implements OnInit {
  @Input() shotList : any;
  @Input() sluglineId:any;
  imagesDataFinal: any;
  constructor(
    private projectservice : ProjectService,
    private activeModel : NgbActiveModal,
    private toastr : ToastrService
  ) { }

  ngOnInit(): void {
    console.log("Primting Details Of the Shotlist",this.shotList)
    if(this.shotList.driveImageIds){
      this.imagesDataFinal = this.shotList.driveImageIds
    }

  }
  removeImage(imageId){
    var shotId =  this.shotList.shotId
    console.log('Printing Err Message',shotId,"Printing image Id",imageId)
    // return false;
    this.projectservice.removeDriveimage(shotId,imageId,this.sluglineId)
    .subscribe(data =>{
      if(data.success == true){
        this.activeModel.close(true);
        this.toastr.success("Success",'Update Success',{timeOut : 3000, closeButton: true, progressBar: true})
      }
      console.log("Printing dsata",data)
    },
    err =>{
      console.log("Printing Err",err.message)
    }
    )
  }
  close_popup(){
    this.activeModel.close(false);
  }

}
