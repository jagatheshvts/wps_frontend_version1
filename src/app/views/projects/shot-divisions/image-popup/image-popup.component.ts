import { Component, Input, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ProjectService } from '@app/shared/services/project.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-image-popup',
  templateUrl: './image-popup.component.html',
  styleUrls: ['./image-popup.component.scss']
})
export class ImagePopupComponent implements OnInit {
  imagesData :any = [];
  imagesDataFinal:any = [];
  loading :boolean=false;
  checkboxValue : FormGroup

  constructor(
    private projectService : ProjectService,
    private activeModel : NgbActiveModal,
    private formBuilder :FormBuilder,
    private toastr : ToastrService
  ) { }

  @Input() sluglineId : string;
  @Input() shotId : string;
  @Input() driveImageIds :any;
  ngOnInit(): void {
    console.log("Printing slugline id",this.driveImageIds)
    this.checkboxValue = this.formBuilder.group({
      imageValue : new FormArray([])
    })

    this.googleDriveListOfImages();

  }
  googleDriveListOfImages(){

    this.projectService.googleDriveListOfImages()
      .subscribe(data =>{
        this.loading = true;
       this.imagesData = data.responce.files;
       if(this.driveImageIds != undefined ){
          if( this.driveImageIds.length > 0){
            this.imagesData.forEach(element =>{
              var checkinigElement = this.driveImageIds.find(x =>{
                if(x.id == element.id){
                  return true;
                }else{
                  return false;
                }
              });

              if(!checkinigElement){
                this.imagesDataFinal.push(element);
              }
            })
        }else{
          this.imagesDataFinal = this.imagesData
        }
       }else {

         this.imagesDataFinal = this.imagesData
       }
      },
      err =>{
        console.log("Proimting Err",err)
      }
      )
  }

  close_popup(){
    this.activeModel.close(false);
  }


  add_Image = () =>{
    var finalOutPutData = [];
    var imageDatas = this.checkboxValue.value.imageValue;
    console.log("Printing Statement",imageDatas)
    this.imagesDataFinal.forEach( x =>{
 
      imageDatas.forEach(element => {
        if(x.id == element){
          var finalData= {
            id :element,
            name :x.name
          }
          finalOutPutData.push(finalData)
        }
      });
    })
    console.log("Printing Name Details",finalOutPutData)
    if( imageDatas.length > 0){
      this.projectService.imageAddShotList(finalOutPutData,this.sluglineId,this.shotId)
      .subscribe(data =>{
        console.log("Prinintg Datas",data)
        if(data.success == true){
          this.activeModel.close(true);
          this.toastr.success("Success",'Update Success',{timeOut : 3000, closeButton: true, progressBar: true})
        }
      },
      err =>{
        
      })
    }
  } 
  changeImage(value , checked){
    const imageFormArray = <FormArray>this.checkboxValue.controls.imageValue;
    if(checked) {
      imageFormArray.push(new FormControl(value));
    } else {
      let index = imageFormArray.controls.findIndex(x => x.value == value)
      imageFormArray.removeAt(index);
    }
  }

}
