import { OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Component, ViewEncapsulation, ViewChild, Injectable, NgModule } from '@angular/core';
import { DocumentEditorComponent, PrintService } from '@syncfusion/ej2-angular-documenteditor';
import { NgbModal, ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { ShareService } from '@app/shared/services/share.service';
import { AuthService } from '@app/shared/services/auth.service';
import { BreakdownService } from '@app/shared/services/breakdown.service';
import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';


@Component({
  selector: 'app-breakdown',
  templateUrl: './breakdown.component.html',
  styleUrls: ['./breakdown.component.scss'],
  encapsulation: ViewEncapsulation.None,
  // providers: [PrintService]

})


@Injectable({
  providedIn: 'root'
})


export class BreakdownComponent implements OnInit {

  elementList = new Map<String, any>();
  elementmembers: any;
  numbers = [];
  Scene: any;
  show: boolean = false;
  selectedValue: string;
  SlugLine: any;
  checked = false;
  @ViewChild('document_editor')
  public documentEditor: DocumentEditorComponent;
  constructor(private modalService: NgbModal, private share: ShareService, private authService: AuthService, private BreakdownService:BreakdownService) {

  }
  content0: string = "";
  selectedText: string = '';
  Scenes: any = this.share.scenesList;
  scenesList : any; 

  allScenesList: any = [];
  selectedSceneId: any;
  selectedSceneDetails: any;
  sluglinesList: any;
  selectedSlugline: any;

  // Scenes: any = [];
  ngOnInit() {

    this.GetBreakdownData();
    for (let scene of this.Scenes) {
      this.Scene = scene;
      break;
    }
    console.log("All Scenes==>", this.Scenes);
    console.log("Selected Scene==>", this.Scene);

    for (let slugline of this.Scene.scenesList.scene_body) {
      this.SlugLine = slugline;
      break;
    }

    console.log("Selected Slugline==>", this.SlugLine);

    //this.GetSceneInfo();

  }
  

  GetBreakdownData() {
    const user = this.authService.userValue;
    let businessId = user.id;
    //let businessId ='Test17Oct2020';
    //"5f70c1a22712e3252e8190be", "5f7acfd016b3442212751351"
    this.BreakdownService.FetchSceneNameList("5f70c1a22712e3252e8190be", "5f90df22e208ec2826f14df0", businessId)
      .subscribe(
        data => {
          console.log('GetBreakdownData',data);
          if (data.success == true) {
            let count = data.scenesList.length;
            if(count>0){
              let dbScenesObject = data.scenesList[count - 1];
              var allScenesList;
              try {
                allScenesList = JSON.parse(dbScenesObject.scenesNameList);              
              } catch (e) {
                allScenesList = dbScenesObject.scenesNameList;                
              }
              
              for (let [key, sceneObject] of Object.entries(allScenesList)) {
                this.allScenesList.push({value: sceneObject['sceneId'], viewValue: sceneObject['sceneName']});
                if(!this.selectedSceneId) {
                  this.selectedSceneId = sceneObject['sceneId'];
                  //To-do: call API to get scene details
                  this.GetSceneInfo();
                }
                //console.log(sceneObject['sceneName'], sceneObject['sceneId']);
              }
            }

          }
        }
      );
  }

  GetSceneInfo() {
    const user = this.authService.userValue;
    let scene_id = this.selectedSceneId ? this.selectedSceneId : '1bdfgr66-aecc-41a0-aad6-e72ea4986547e';
    //"5f70c1a22712e3252e8190be", "5f7acfd016b3442212751351"
    this.BreakdownService.FetchSceneInfobySceneId("5f70c1a22712e3252e8190be", "5f90df22e208ec2826f14df0", scene_id)
      .subscribe(
        data => {
          console.log('GetSceneInfo',data);
          if (data.success == true) {
            let count = data.scenesList.length;
            if(count>0){
              let dbScenesObject = data.scenesList[count - 1];             
              this.selectedSceneDetails = dbScenesObject;
              this.sluglinesList = dbScenesObject.scenesList.scene_body;
              this.selectedSlugline = this.sluglinesList[0];//Assign first slugline
            }
          }
        }
      );
  }

  public onFileOpenClick(): void {

    document.getElementById('open_sfdt').click();
  }

  public selectSlugLine(slugline: any) {
    this.selectedSlugline = slugline;
  }


  public getSceneid(): any {

    return this.Scene.scene_id;
  }

  public sceneChange(selectedSceneId: any) {

    console.log("Scene changed==>", selectedSceneId);

    this.selectedSceneId = selectedSceneId;
    //To-do: call API to get scene details
    this.GetSceneInfo();
  }

  public getElementsList(): any {

    return this.SlugLine.slugline_elements;
  }

  public getCastMembers(): any {

    return this.SlugLine.slugline_characters;
  }

  public onFileChange(e: any): void {

    if (e.target.files[0]) {
      let file = e.target.files[0];
      if (file.name.substr(file.name.lastIndexOf('.')) === '.sfdt') {

        let fileReader: FileReader = new FileReader();

        fileReader.onload = (e: any) => {

          let contents: string = e.target.result;
          this.documentEditor.open(contents);

        };

        fileReader.readAsText(file);
        this.documentEditor.documentName = file.name.substr(0, file.name.lastIndexOf('.'));

      }
    }
  }

  open(content) {

    this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title' })
      .result.then((result) => {
        console.log(result);
      }, (reason) => {
        console.log('Err!', reason);
      });
  }

  handleClick() {

    var selection = window.getSelection();

    if (selection.toString().length === 0) {
      alert('you clicked');

    }

  }


  showSelectedText(content) {

    var text = "";

    if (window.getSelection) {

      text = window.getSelection().toString();
    }
    else {

      text = document.getSelection().toString();
    }

    this.selectedText = text;

    if (text != "") {

      this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title', size: 'sm' })
        .result.then((result) => {
          console.log(result);
        }, (reason) => {
          console.log('Err!', reason);
        });
    }

  }

  mufunction() {

    var input, filter, ul, li, a, i, txtValue;
    input = document.getElementById("myInput");
    filter = input.value.toUpperCase();
    ul = document.getElementById("myUL");
    li = ul.getElementsByTagName("li");
    for (i = 0; i < li.length; i++) {
      a = li[i].getElementsByTagName("a")[0];
      txtValue = a.textContent || a.innerText;
      if (txtValue.toUpperCase().indexOf(filter) > -1) {
        li[i].style.display = "";
      } else {
        li[i].style.display = "none";
      }
    }
  }

  sortOrders: string[] = ["Year", "Title", "Author"];
  selectedSortOrder: string = "Sort by...";

  ChangeSortOrder(newSortOrder: string) {


    this.selectedSortOrder = newSortOrder;
    alert(this.selectedSortOrder);
  }





}

export class NgbdModalBasic {

  closeResult = '';

  constructor(private modalService: NgbModal) { }

  open(sharewindow) {

    this.modalService.open(sharewindow, { ariaLabelledBy: 'modal-basic-title' }).result.then((result) => {

      this.closeResult = `Closed with: ${result}`;
    },

      (reason) => {

        this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;

      });
  }



  private getDismissReason(reason: any): string {

    if (reason === ModalDismissReasons.ESC) {

      return 'by pressing ESC';
    }
    else if (reason === ModalDismissReasons.BACKDROP_CLICK) {

      return 'by clicking on a backdrop';
    }
    else {

      return `with: ${reason}`;
    }
  }

}


















