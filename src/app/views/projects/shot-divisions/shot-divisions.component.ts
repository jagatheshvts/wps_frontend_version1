import { OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Component, ViewEncapsulation, ViewChild, Injectable, NgModule } from '@angular/core';
import { DocumentEditorComponent, PrintService } from '@syncfusion/ej2-angular-documenteditor';
import { NgbModal, ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { ShareService } from '@app/shared/services/share.service';
import { AuthService } from '@app/shared/services/auth.service';
import { BreakdownService } from '@app/shared/services/breakdown.service';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { DomSanitizer } from '@angular/platform-browser'

@Component({
  selector: 'app-shot-divisions',
  templateUrl: './shot-divisions.component.html',
  styleUrls: ['./shot-divisions.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
@Injectable({
  providedIn: 'root'
})


export class ShotDivisionsComponent implements OnInit {

  content0: string = "";
  selectedText: string = '';
  Scenes: any = this.share.scenesList;
  scenesList: any;

  project_id: string = "";
  document_id: string = "";
  screenplay_id: string = "";

  allScenesList: any = [];
  selectedSceneId: any;
  selectedSceneDetails: any;
  sluglinesList: any;
  selectedSlugline: any;
  selectedSluglineIndex: number;
  selectedSluglineContent: any = "";
  selectedSluglineCharacters: any;
  selectedSluglineElements: any;
  moduleInnerLoading: boolean = false;
  elementList = new Map<String, any>();
  elementmembers: any;
  numbers = [];
  Scene: any;
  show: boolean = false;
  showoptions: boolean = false;
  selectedValue: string;
  SlugLine: any;
  checked = false;
  @ViewChild('document_editor')
  public documentEditor: DocumentEditorComponent;
  constructor(
    private modalService: NgbModal,
    private share: ShareService,
    private authService: AuthService,
    private BreakdownService: BreakdownService,
    private sanitized: DomSanitizer
  ) { }

  ngOnInit(): void {
    this.GetBreakdownData();
  }

  GetBreakdownData() {
    const user = this.authService.userValue;
    // let businessId =  user.id;
    let businessId = '5f65f1dbd07bec2f09f10ac3';
    //"5f70c1a22712e3252e8190be", "5f7acfd016b3442212751351"
    this.BreakdownService.FetchSceneNameList("5f70c1a22712e3252e8190be", "5f90df22e208ec2826f14df0", businessId)
      // this.BreakdownService.FetchSceneNameList("5f72d12c758caa01ed17a35e", "5f87eaf8ae92932dd807e7e7", businessId)
      .subscribe(
        data => {
          console.log('GetBreakdownData', data);
          if (data.success == true) {
            let count = data.scenesList.length;
            if (count > 0) {
              let dbScenesObject = data.scenesList[count - 1];
              var allScenesList;
              try {
                allScenesList = JSON.parse(dbScenesObject.scenesNameList);
              } catch (e) {
                allScenesList = dbScenesObject.scenesNameList;
              }

              for (let [key, sceneObject] of Object.entries(allScenesList)) {
                this.allScenesList.push({ value: sceneObject['sceneId'], viewValue: sceneObject['sceneName'] });
                if (!this.selectedSceneId) {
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
    let scene_id = this.selectedSceneId;
    //"5f70c1a22712e3252e8190be", "5f7acfd016b3442212751351"
    this.BreakdownService.FetchSceneInfobySceneId("5f70c1a22712e3252e8190be", "5f90df22e208ec2826f14df0", scene_id)
      // this.BreakdownService.FetchSceneNameList("5f72d12c758caa01ed17a35e", "5f87eaf8ae92932dd807e7e7", scene_id)
      .subscribe(
        data => {
          console.log('GetSceneInfo', data);
          if (data.success == true) {
            let count = data.scenesList.length;
            if (count > 0) {
              let dbScenesObject = data.scenesList[count - 1];
              this.selectedSceneDetails = dbScenesObject;
              this.sluglinesList = dbScenesObject.scenesList.scene_body;
              this.selectedSluglineIndex = 0;
              this.selectedSlugline = this.sluglinesList[this.selectedSluglineIndex];//Assign first slugline
              //this.selectedSluglineContent = this.sanitized.bypassSecurityTrustHtml(this.selectedSlugline['slugline_htmlcontent']);
              //Removing Header div from html content
              this.selectedSluglineContent = this.removeHeaderDiv(this.selectedSlugline['slugline_htmlcontent']);
              //Removing Header div from html content
              this.selectedSluglineCharacters = this.selectedSlugline['slugline_characters'];
              this.selectedSluglineElements = this.selectedSlugline['slugline_elements'];
              this.moduleInnerLoading = false;
            }
          }
        }
      );
  }

  removeHeaderDiv(slugline_htmlcontent) {
    //Removing Header div from html content
    var el = document.createElement('div');
    el.innerHTML = this.selectedSlugline['slugline_htmlcontent'];
    el.querySelectorAll('div').forEach(function (item, index) {
      if (item.className == "divblottype_0") {
        item.parentNode.removeChild(item);
      }
    });
    return el.innerHTML;
    //Removing Header div from html content
  }

  public onFileOpenClick(): void {
    document.getElementById('open_sfdt').click();
  }

  public selectSlugLine(slugline_id: any) {
    var index = 0;
    console.log(index);
    for (let [key, slugline] of Object.entries(this.sluglinesList)) {
      if (slugline['slugline_id'] == slugline_id) {
        this.selectedSluglineIndex = index;
        this.selectedSlugline = slugline;
        //this.selectedSluglineContent = this.sanitized.bypassSecurityTrustHtml(this.selectedSlugline['slugline_htmlcontent']);
        //Removing Header div from html content
        this.selectedSluglineContent = this.removeHeaderDiv(this.selectedSlugline['slugline_htmlcontent']);
        //Removing Header div from html content
        this.selectedSluglineCharacters = this.selectedSlugline['slugline_characters'];
        this.selectedSluglineElements = this.selectedSlugline['slugline_elements'];
        this.moduleInnerLoading = false;
      }
      index++;
    };
  }

  public sceneChange(selectedSceneId: any) {
    console.log("Scene changed==>", selectedSceneId);
    this.selectedSceneId = selectedSceneId;
    this.moduleInnerLoading = true;
    //To-do: call API to get scene details
    this.GetSceneInfo();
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
    console.log(text);
    //console.log(SP.ListOperation.Selection.getSelectedItems()[0].id);
    this.selectedText = text;
    if (text != "") {
      this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title', size: 'lg'})
        .result.then((result) => {
          console.log(result);
        }, (reason) => {
          this.selectedSluglineContent = this.selectedSluglineContent.replace(this.selectedText, '<span style="color: red">' + this.selectedText + '</span>');
          //this.selectedSluglineContent = this.selectedSluglineContent.replace('/' + this.selectedText + '/g', '<span style="color: red">' + this.selectedText + '</span>');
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

