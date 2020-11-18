import { Component, OnInit, ViewChild, ElementRef, ViewEncapsulation, NgZone } from '@angular/core';
import { DocumentEditorComponent, PrintService } from '@syncfusion/ej2-angular-documenteditor';
import { NgbModal, ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { FormControl } from '@angular/forms';
import { MapsAPILoader, AgmMap } from '@agm/core';
import { } from "googlemaps";
import { ProjectService } from '@app/shared/services/project.service';
import { AuthService } from '@app/shared//services/auth.service';
import { ToastrService } from 'ngx-toastr';
import {
  NavigationService,
  IMenuItem,
  IChildItem
} from '@app/shared/services/navigation.service';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-shooting-schedule',
  templateUrl: './shooting-schedule.component.html',
  styleUrls: ['./shooting-schedule.component.scss']
})
export class ShootingScheduleComponent implements OnInit {

  public documentEditor: DocumentEditorComponent;
  closeResult = '';

  //@ViewChild('div') hello: ElementRef;
  @ViewChild('search')
  public searchElementRef: ElementRef;

  public zoom: number;
  public latitude: number;
  public longitude: number;
  public latlongs: any = [];
  public latlong: any = {};
  public searchControl: FormControl;
  public agmMap: AgmMap;

  moduleInnerLoading: boolean = false;

  //businessId: string = "5f685db7ef722d1e4cea86a0";
  // document_id: string = "5f840571abc8312eed2112f6";
  // project_id: string = "5f840530abc8312eed2112f5";
  document_id: string;
  project_id: string;
  screenplay_id: string = "";
  dbScenesObject = {};
  loadEditor: boolean = false;
  context: any = [];
  sequence: string = "";
  setting: string = "";
  numbering: string = "";
  sluglineid: string = "";

  constructor(
    private modalService: NgbModal,
    private mapsAPILoader: MapsAPILoader,
    private ngZone: NgZone,
    private projectService: ProjectService,
    private authService: AuthService,
    private navigationService: NavigationService,
    private router: Router,
    private toastr: ToastrService,
  ) { }

  ngOnInit() {
    this.project_id = localStorage.getItem('projectId');
    this.document_id = localStorage.getItem('documentId');
    this.navigationService.publishNavigationChange(this.project_id, this.document_id);
    this.check();

    this.zoom = 8;
    this.latitude = 39.8282;
    this.longitude = -98.5795;

    this.searchControl = new FormControl();
    this.setCurrentPosition;

    this.mapsAPILoader.load().then(() => {
      const autocomplete = new google.maps.places.Autocomplete(this.searchElementRef.nativeElement, {
        types: [],
        componentRestrictions: { country: 'IN' }
      });
      autocomplete.addListener('place_changed', () => {
        this.ngZone.run(() => {
          const place: google.maps.places.PlaceResult = autocomplete.getPlace();
          if (place.geometry === undefined || place.geometry === null) {
            return;
          }
          const latlong = {
            latitude: place.geometry.location.lat(),
            longitude: place.geometry.location.lng()
          };
          this.latlongs.push(latlong);
          this.searchControl.reset();
        });
      });
    });
    this.fetchScenes();
  }

  check(){
    if (this.project_id == null && this.document_id == null) {
      this.router.navigate(['/projects/'])
    } else if (this.document_id == null) {
      this.router.navigate(['/projects/', this.project_id , 'documents'])
      this.toastr.error("Please Select a Document", '', { timeOut: 3000, closeButton: true, progressBar: true });
    }
  }

  private setCurrentPosition() {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition((Position) => {
        this.latitude = Position.coords.latitude;
        this.longitude = Position.coords.longitude;
        this.zoom = 8;
      });
    }
  }
  arr = [];
  movies = [
    'Episode I - The Phantom Menace',
    'Episode II - Attack of the Clones',
    'Episode III - Revenge of the Sith',
    'Episode IV - A New Hope',
    'Episode V - The Empire Strikes Back',
    'Episode VI - Return of the Jedi',
    'Episode VII - The Force Awakens',
    'Episode VIII - The Last Jedi',
    'Episode IX – The Rise of dolly'
  ];

  users: any[] = [
    {
      id: 1,
      Scene: '0A',
      IE: 'EXT',
      SceneSetting: 'STARBUCKS COFFEE SHOP',
      Description: 'SILENCE -- no sounds on the SoundTacks',
      DN: 'DAY',
      CastId: ['1', '4'],
      ShootLoc: 'Assign Location',
      Pages: '5/8',
      esthr: '#'
    },
    {
      id: 2,
      Scene: '2',
      IE: 'INT',
      SceneSetting: 'BANK-CLOSEUP-GABRIEL',
      Description: 'He turns away from window',
      DN: 'NIGHT',
      CastId: ['3', '4', '5'],
      ShootLoc: 'Assign Location',
      Pages: '7/8',
      esthr: '#'
    },
    {
      id: 3,
      Scene: '3',
      IE: 'INT/EXT',
      SceneSetting: 'BANK',
      Description: 'Gabriel grabs his cell and dials.',
      DN: 'SUNRISE',
      CastId: ['2'],
      ShootLoc: 'Assign Location',
      Pages: '1/8',
      esthr: '#'
    }
  ];

  fetchScenes() {
    this.moduleInnerLoading = true;
    const user = this.authService.userValue;
    let businessId = user.id;
    this.projectService.fetchScenes(this.project_id, this.document_id, businessId)
      .subscribe(
        data => {
          console.log(data);
          if (data.success == true) {
            let count = data.scenesList.length;
            if (count > 0) {
              let dbScenesObject = data.scenesList[count - 1];
              let scenesList;
              this.screenplay_id = dbScenesObject._id;//screenplay - autoincrement id
              try {
                scenesList = JSON.parse(dbScenesObject.scenesList);
              } catch (e) {
                scenesList = dbScenesObject.scenesList;
              }
              this.dbScenesObject = dbScenesObject;
              console.log(scenesList);
              this.context = "";
              this.sequence = "";
              this.setting = "";
              this.numbering = "";
              this.sluglineid = "";
              for (let [key, sceneObject] of Object.entries(scenesList)) {
                for (let [key, scenebody] of Object.entries(sceneObject['scene_body'])) {
                  if (scenebody['slugline_heading'] != undefined) {
                    this.context = scenebody['slugline_heading']['context']['en'];
                    this.sequence = scenebody['slugline_heading']['sequence']['en'];
                    this.setting = scenebody['slugline_heading']['setting']['en'];
                    this.numbering = scenebody['slugline_heading']['numbering'];
                    this.sluglineid = scenebody['slugline_id'];
                    console.log(this.context, this.sequence, this.setting, this.numbering);
                    this.arr.push(
                      {
                        sluglineid: this.sluglineid,
                        sceneno: "SC1",
                        numbering: this.numbering, //SL.No
                        context: this.context, //I.E
                        setting: this.setting, //slug line setting
                        sequence: this.sequence, //D.N
                        castid: "2",
                        shootloctaion: "",
                        pages: "5/8",
                        esth: ""
                      });
                    console.log(this.arr)
                  }
                }
              }
            }
          }
          //sample content to load and test
          //this.editorContent = '<div class="divblottype_6" data-block="scenetitle" id="1b35f666-aecc-41a0-aad6-e72ea4986547e" data-scenetitle="1">Bigg Boss Season 4 - Week 1</div><div class="divblottype_0" data-block="slugline" id="1b35f666-aecc-41a0-aad6-e72ea487614e" data-slugline="1">INT. VIJAY TV SET - DAY</div><div class="divblottype_1" data-block="action" data-revision="Y" id="4ba7d2fe-311b-415c-8b08-815f43209b52">Introduction of all celebrities participating in the show <span class="with-highlight" id="el5f85bab008c336472a7e88da" data-color="#007ACC" style="color: rgb(0, 122, 204); cursor: pointer;">empty chairs</span></div><div class="divblottype_2" data-block="character" id="6f430772-25a8-4b05-a947-f01022b88439">KAMAL HAASAN</div><div class="divblottype_4" data-block="dialogue" id="a7d88723-44c3-4ae5-94f2-616a2b6eef0a">Welcome back to Bigg Boss - Season 4</div><div class="divblottype_1" data-block="action" id="9189b4ea-9257-4d82-b5c7-c9f6b9df5a81"><br></div><div class="divblottype_0" data-block="slugline" id="4ef6e268-a919-4272-9326-d1c3b435bb63" data-slugline="2">INT. VIJAY TV SET - AFTERNOON</div><div class="divblottype_1" data-block="action" id="4ba7d2fe-311b-415c-8b08-8fdghjjh52">2nd SL Introduction of all celebrities participating in the show</div><div class="divblottype_6" data-block="scenetitle" id="1bdfgr66-aecc-41a0-aad6-e72ea4986547e" data-scenetitle="2">Bigg Boss Season 4 - Week 2</div><div class="divblottype_0" data-block="slugline" id="1b387996-aecc-41a0-aad6-e72ea487614e" data-slugline="3">INT. VIJAY TV SET - NIGHT</div><div class="divblottype_1" data-block="action" id="4ba7d2fe-311b-415c-8b08-815f423efr552">Dance program of all celebrities participating in the show</div>';
          this.loadEditor = true;
          this.moduleInnerLoading = false;
        }
      );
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


  public onFileOpenClick(): void {

    document.getElementById('open_sfdt').click();
  }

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

  drop(event: CdkDragDrop<string[]>) {
    // moveItemInArray(this.movies, event.previousIndex, event.currentIndex);
    // alert('');
    moveItemInArray(this.users, event.previousIndex, event.currentIndex);
  }

}
