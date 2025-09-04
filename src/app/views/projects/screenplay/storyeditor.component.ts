import { Component, ViewChild, Input, Output, EventEmitter, ElementRef, OnInit, ComponentFactoryResolver, ViewChildren } from '@angular/core';
import { QuillEditorComponent, EditorChangeContent, EditorChangeSelection } from 'ngx-quill';
import { AuthService } from '@app/shared/services/auth.service';
import { ProjectService } from '@app/shared/services/project.service';
import { EncrDecrService } from '@app/shared/services/encrypt.service';
import { Router, ActivatedRoute } from '@angular/router';
import { environment } from '../../../../environments/environment';
import Quill from 'quill/dist/quill';
import * as uuid from 'uuid';
import * as $ from 'jquery';
import 'quill-mention';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { RevisionModalComponent } from './revision-modal/revision-modal.component';
import { EditorComponent } from './editor.component';
// Pdf Viewer
// import * as pdfjsLib from 'pdfjs-dist';
// import pdfjsLib from 'pdfjs-dist/build/pdf.js?raw';
// import { Observable } from 'rxjs/Observable';
import { interval } from 'rxjs';
import { ConfirmationpopupComponent } from './confirmationpopup/confirmationpopup.component';
// ConfirmationpopupComponent

import {
  NavigationService,
  IMenuItem,
  IChildItem
} from '@app/shared/services/navigation.service';
import { ShotDivisonService } from '@app/shared/services/shotdivision.service';
import { connectableObservableDescriptor } from 'rxjs/internal/observable/ConnectableObservable';
import { dashCaseToCamelCase } from '@angular/compiler/src/util';
import { createOfflineCompileUrlResolver, ReturnStatement } from '@angular/compiler';
import jsPDF from 'jspdf';
import { async } from 'rxjs/internal/scheduler/async';

import * as html2pdf from 'html2pdf.js'
import { HIGH_CONTRAST_MODE_ACTIVE_CSS_CLASS } from '@angular/cdk/a11y/high-contrast-mode/high-contrast-mode-detector';
import { Alert } from 'selenium-webdriver';

var Keyboard = Quill.import('modules/keyboard');
var Parchment = Quill.import('parchment');
var Block = Quill.import('blots/block');
Block.tagName = 'DIV';
Quill.register(Block, true);
var BlotBlock = Quill.import('blots/block');
var Delta = Quill.import('delta');
const Container = Quill.import('blots/container');
const BlockEmbed = Quill.import('blots/block/embed');
const Inline = Quill.import('blots/inline');
const TextBlock = Quill.import('blots/text');
const Break = Quill.import('blots/break');

//attempt to preserve data-attributes & attributes upon import
var BlockId = new Parchment.Attributor.Attribute('id', 'id', {
  scope: Parchment.Scope.BLOCK_BLOT
});
Quill.register({ 'attributors/attribute/id': BlockId }, true);
Quill.register({ 'formats/id': BlockId, }, true);

/*var inlineId = new Parchment.Attributor.Attribute('id', 'id', {
    scope: Parchment.Scope.INLINE
});
Quill.register({'attributors/attribute/id': inlineId}, true);
Quill.register({'formats/id': inlineId,}, true);*/

var inlineClass = new Parchment.Attributor.Attribute('class', 'class', {
  scope: Parchment.Scope.INLINE
});
Quill.register({ 'attributors/attribute/class': inlineClass }, true);
Quill.register({ 'formats/class': inlineClass }, true);

var dataColor = new Parchment.Attributor.Attribute('data-color', 'data-color', {
  scope: Parchment.Scope.INLINE
});
Quill.register({ 'attributors/attribute/data-color': dataColor }, true);
Quill.register({ 'formats/data-color': dataColor }, true);

var dataRevision = new Parchment.Attributor.Attribute('data-revision', 'data-revision', {
  scope: Parchment.Scope.BLOCK_BLOT
});
Quill.register({ 'attributors/attribute/data-revision': dataRevision }, true);
Quill.register({ 'formats/data-revision': dataRevision }, true);

var dataRevisiontesting = new Parchment.Attributor.Attribute('data-true', 'data-true', {
  scope: Parchment.Scope.BLOCK_BLOT
});
Quill.register({ 'attributors/attribute/data-true': dataRevisiontesting }, true);
Quill.register({ 'formats/data-true': dataRevisiontesting }, true);

var ScriptDataSlugline = new Parchment.Attributor.Attribute('data-slugline', 'data-slugline', {
  scope: Parchment.Scope.BLOCK_BLOT
});
Quill.register({ 'attributors/attribute/data-slugline': ScriptDataSlugline }, true);
Quill.register({ 'formats/data-slugline': ScriptDataSlugline }, true);

var ScriptDataSceneTitle = new Parchment.Attributor.Attribute('data-scenetitle', 'data-scenetitle', {
  scope: Parchment.Scope.BLOCK_BLOT
});
Quill.register({ 'attributors/attribute/data-scenetitle': ScriptDataSceneTitle }, true);
Quill.register({ 'formats/data-scenetitle': ScriptDataSceneTitle }, true);

var ScriptDataSceneSluglineNumber = new Parchment.Attributor.Attribute('data-sceneslugnumber', 'data-sceneslugnumber', {
  scope: Parchment.Scope.BLOCK_BLOT
});
Quill.register({ 'attributors/attribute/data-sceneslugnumber': ScriptDataSceneSluglineNumber }, true);
Quill.register({ 'formats/data-sceneslugnumber': ScriptDataSceneSluglineNumber }, true);

@Component({
  selector: 'app-storyeditor',
  templateUrl: './storyeditor.component.html',
  styleUrls: ['./storyeditor.component.scss']
})
export class StoryeditorComponent {

  @ViewChild(QuillEditorComponent, { static: true }) editorInstance: QuillEditorComponent

  @Input() scenesObject: any;

  generatedSceneJsonObject: any;

  @Input() editorContent: string;

  @Input() projectId: string;

  @Input() documentId: string;

  @Input() screenplayId: string;

  @Output() contentChanged: EventEmitter<any> = new EventEmitter();

  @Output() userChangedContent: EventEmitter<any> = new EventEmitter();

  @Output() fileImportSelected: EventEmitter<any> = new EventEmitter();

  @ViewChildren("sceneTitleButton") static sceneTitleButton: ElementRef
  arrayBuffer: any;
  filelist: any;
  file: File;

  documentData: any = [];
  documentLockStatus: any = "";
  scriptEditable: boolean = true;
  moduleInnerLoading: boolean = false;
  sharedScriptViewer = false;
  checkingDivArray = [];

  public keyPressBindings: any;
  public modules: any;
  static popupInfo: any;
  static BlotTypes: any;
  static BlotTypesMarginHeight: any;
  static PopupBlotTypes: any;
  static PopupBlotTypesTemp: any;
  static popupTypes: any;
  static KEYS: any;
  static popupListData: any;
  userChanged: boolean = false;
  project_id: string = "";
  document_id: string = "";

  static cursorPos = 0;
  static isProcessPopup = false;
  static currentBlot = null;
  static selectedNode = null;
  static isFirstTextChange = -1;
  blured = false
  focused = false
  static pastedItems = false;
  static isFirstTime = true;
  static isPopupOpen = false;
  static popupHandler = null;
  static sluglineNumbersChanged;
  static sceneTitleNumbersChanged;
  static isScriptLockedFirst = false;
  static nextPopupValue = '';
  static nextPopupTesting = false;
  //editorContent = '';
  static LineSep = ' - ';

  static SluglineTypes = ['INT.', 'EXT.', "INT/EXT.", "EXT/INT."];
  static Transitions = ["Cut to:", "Fade in:", "Fade out.", "Fade to:", "Fade out", "Fade to:", "Dissolve to:", "Back to:", "Match cut to:", "Jump cut to:", "Fade to black."];
  //static TimesOfDay = ['day', 'night', 'dawn', 'sunrise', 'morning','afternoon', 'noon', 'dusk', 'sunset', 'evening', 'twilight', 'midnight', 'this moment', 'that moment', 'moments later', 'later', 'continuous', 'same time', 'immediately after','the next day', 'later that day', 'same day','late night', 'same night', 'same morning','late afternoon', 'same afternoon', 'high noon', 'same evening', 'later that evening', 'late evening','later that night', 'late night'];
  static TimesOfDay = ['day', 'morning', 'afternoon', 'evening', 'night', 'midnight'];
  static CharAp = ['(V.O.)', '(O.S.)', '(O.C.)', '(SUBTITLE)', "(CONT'D)"];
  static ListsDayTime = {
    listDay: [
      { t: 'the next day', v: 3 }, { t: 'later that day', v: 3 }, {
        t: 'same day', v: 3
      }, { t: 'day', v: 3 }, { t: 'dia', v: 3 }, { t: 'dÃ­a', v: 3 }, { t: 'jour', v: 3 }, {
        t: 'year',
        v: 3
      }, { t: 'years', v: 3 },
      { t: 'dawn', v: 1 }, { t: 'dawn', v: 1 }, { t: 'sunrise', v: 1 },
      { t: 'morning', v: 2 }, { t: 'same morning', v: 2 }, {
        t: 'manhÃ£ cedo',
        v: 2
      }, { t: 'morgen', v: 2 }, { t: 'primera hora dÃ­a', v: 2 },
      { t: 'late afternoon', v: 4 }, { t: 'same afternoon', v: 4 }, {
        t: 'afternoon',
        v: 4
      }, { t: 'high noon', v: 4 }, { t: 'noon', v: 4 }, { t: 'mediodÃ­a', v: 4 }
    ],
    listNight: [
      { t: 'dusk', v: 8 },
      { t: 'sunset', v: 6 },
      { t: 'evening', v: 5 }, { t: 'same evening', v: 5 }, { t: 'soir', v: 5 },
      { t: 'later that evening', v: 5 }, { t: 'late evening', v: 5 }, { t: 'kveld', v: 5 },
      { t: 'twilight', v: 7 },
      { t: 'midnight', v: 9 }, { t: 'later that night', v: 9 }, {
        t: 'late night', v: 9
      }, { t: 'same night', v: 9 }, { t: 'night', v: 9 }, { t: 'noite', v: 9 }, { t: 'noche', v: 9 }, {
        t: 'natt',
        v: 9
      }, { t: 'nuit', v: 9 }
    ],
    listCont: [{ t: 'this moment' }, { t: 'that moment' }, { t: 'moments later' }, { t: 'later' }, { t: 'continuous' }, { t: 'same time' }, { t: 'same' }, { t: 'immediately following' }, { t: 'immediately after' }, { t: 'before' }, { t: 'year' }, { t: 'month' }, { t: 'tarde' }, { t: 'plus tard' }]
  };
  static ListTypes = [//begining is the int, ext or i/e
    { t: 'int./ext.', v: 2 }, { t: 'int/ext.', v: 2 }, { t: 'int/ext', v: 2 },
    { t: 'ext./int.', v: 4 }, { t: 'ext/int.', v: 4 }, { t: 'ext/int', v: 4 },
    { t: 'i./e.', v: 2 }, { t: 'i./e', v: 2 }, { t: 'i/e.', v: 2 }, { t: 'i/e', v: 2 },
    { t: 'e./i.', v: 4 }, { t: 'e/i.', v: 4 }, { t: 'e./i', v: 4 }, { t: 'e/i', v: 4 },
    { t: 'ext.', v: 3 }, { t: 'ext', v: 3 },
    { t: 'int.', v: 1 }, { t: 'int', v: 1 }
  ];

  editorStyle = {

  }
  static PopupBlotTypesTempOne: any;
  static checkingSluglineStatus = false;
  checking = true;
  intervalId;
  ngOnInit() {

    this.Activatedroute.paramMap.subscribe(params => {
      this.project_id = params.get('project_id');
      this.document_id = params.get('document_id');
      //console.log("projectId =>", this.project_id , "documentId =>", this.document_id);
    });
    var proId = localStorage.getItem('projectId');
    var docId = localStorage.getItem('documentId');

    this.fetchDocumentById();

    this.navigationService.publishNavigationChange(this.project_id, this.document_id);
    // this.intervalId = setInterval(() => {
    //   this.saveScenes();
    //   // this.myFunction(); // Call the function
    // }, 30000);

    //  console.log("Editor Content Second Line",this.editorContent)
    //  console.log("Setting up the data value",JSON.parse(localStorage.getItem('user')).subscription_type)
  }
  // ngOnDestroy(): void {
  //   // Clear the interval when the component is destroyed to avoid memory leaks
  //   if (this.intervalId) {
  //     clearInterval(this.intervalId);
  //   }
  // }
  ngAfterViewInit() {
    // console.log("Printing Statements")
    var editors = this.editorInstance.quillEditor
    this.changedEditor(editors);
    //console.log("this is editor content",editors)
  }

  fetchDocumentById() {
    this.projectService.fetchDocumentsbyid(this.document_id)
      .subscribe(
        data => {
          this.documentData = data.response;
          this.documentLockStatus = data.response.lockstatus;
          //console.log("Printing Document Data: ",data.response);
          // var editors=this.editorInstance.quillEditor
          // this.changedEditor(editors);
        },
        error => {
        }
      );
  }
  static backspaceTesting = false;
  static checkOutsideTesting = false;
  StoryeditorComponent = StoryeditorComponent;
  constructor(
    private authService: AuthService,
    private projectService: ProjectService,
    private router: Router,
    private Activatedroute: ActivatedRoute,
    private modalService: NgbModal,
    private navigationService: NavigationService,
    private EncryptService: EncrDecrService,
    private EditorComponent: EditorComponent,
    private shotdivisionsService: ShotDivisonService
  ) {

    StoryeditorComponent.BlotTypes = {
      scenetitle: { value: 6, name: 'scenetitle', shortkey: 'T', description: 'Scene Title' },
      slugline: { value: 0, name: 'slugline', shortkey: 'S', description: 'Slugline' },
      "sc-synopsis": { value: 11, name: 'sc-synopsis', shortkey: 'w', description: 'SC-Synopsis' },
      action: { value: 1, name: 'action', shortkey: 'A', description: 'Action' },
      character: { value: 2, name: 'character', shortkey: 'C', description: 'Character' },
      Parenthetical: { value: 3, name: 'Parenthetical', shortkey: 'P', description: 'Parenthetical' },
      dialogue: { value: 4, name: 'dialogue', shortkey: 'D', description: 'Dialogue' },
      transition: { value: 5, name: 'transition', shortkey: 'R', description: 'Transition' },
      note: { value: 7, name: 'note', shortkey: 'N', description: 'Notes' },
      "sl-synopsis": { value: 8, name: 'sl-synopsis', shortkey: 'Y', description: 'SL-Synopsis' }
    };

    StoryeditorComponent.BlotTypesMarginHeight = {
      scenetitle: 32,
      slugline: 32,
      action: 16,
      character: 16,
      Parenthetical: 0,
      dialogue: 0,
      transition: 0,
      note: 32,
      synopsis: 32
    };

    StoryeditorComponent.PopupBlotTypes = [
      { id: 6, value: 'SceneTitle' },
      { id: 0, value: 'Slugline' },
      { id: 1, value: 'Action' },
      { id: 2, value: 'Character' },
      { id: 3, value: 'Parenthetical' },
      { id: 4, value: 'Dialogue' },
      { id: 5, value: 'Transition' },
      { id: 7, value: 'Note' },
      { id: 8, value: 'SL-Synopsis' },
      { id: 11, value: 'SC-Synopsis' },
    ];
    StoryeditorComponent.PopupBlotTypesTempOne = [
      { id: 6, value: 'SceneTitle' },
      { id: 0, value: 'Slugline' },
      { id: 1, value: 'Action' },
      { id: 2, value: 'Character' },
      { id: 3, value: 'Parenthetical' },
      { id: 4, value: 'Dialogue' },
      { id: 5, value: 'Transition' },
      { id: 7, value: 'Note' },
      { id: 8, value: 'SL-Synopsis' },
      { id: 11, value: 'SC-Synopsis' },
    ];
    StoryeditorComponent.PopupBlotTypesTemp = [
      { id: 1, value: 'Action' },
      { id: 2, value: 'Character' },
      { id: 3, value: 'Parenthetical' },
      { id: 4, value: 'Dialogue' },
      { id: 5, value: 'Transition' },
      { id: 7, value: 'Note' },
      { id: 8, value: 'SL-Synopsis' },
      { id: 11, value: 'SC-Synopsis' },
    ];

    StoryeditorComponent.popupTypes = {
      Transition: {
        name: "Transition",
        values: StoryeditorComponent.Transitions,
        blotType: StoryeditorComponent.BlotTypes.transition.value
      },
      SluglineType: { name: "SluglineType", values: StoryeditorComponent.SluglineTypes, blotType: StoryeditorComponent.BlotTypes.slugline.value },
      Location: { name: "Location", blotType: StoryeditorComponent.BlotTypes.slugline.value },
      DayTime: { name: "DayTime", values: StoryeditorComponent.TimesOfDay, blotType: StoryeditorComponent.BlotTypes.slugline.value },
      CharAp: { name: "CharAp", values: StoryeditorComponent.CharAp, blotType: StoryeditorComponent.BlotTypes.character.value },
      Character: { name: "Character", blotType: StoryeditorComponent.BlotTypes.character.value },
      BlotTypes: { name: "BlotTypes", values: StoryeditorComponent.PopupBlotTypes },
      RevisionType: { name: "RevisionTypes", values: ["New Revision", "Edit"] },
    };

    StoryeditorComponent.popupInfo = {
      startPos: null,
      itemIndex: 0,
      values: [],
      popupType: null
    };
    StoryeditorComponent.KEYS = {
      backspace: 8,
      tab: 9,
      enter: 13,
      escape: 27,
      space: 32,
      up: 38,
      down: 40,
      left: 37,
      right: 39,
      delete: 46,
      comma: 188
    };

    this.keyPressBindings = {
      // This will overwrite the default binding also named 'tab'
      tab: {
        key: StoryeditorComponent.KEYS.tab,
        handler: function (range, context) {
          // Handle tab
          StoryeditorComponent.onKeyTab(range, context, this.quill);
        }
      },
      // left :{
      //   key : StoryeditorComponent.KEYS.left,
      //   handler : function (range , context){

      //   }
      // },
      // This will overwrite the default binding also named 'enter'
      enter: {
        key: StoryeditorComponent.KEYS.enter,
        handler: function (range, context) {
          // Handle enter button
          //console.log("this is quill editor",this.quill)
          StoryeditorComponent.onKeyEnter(range, context, this.quill);
        }
      },
      // This will overwrite the default binding also named 'keyup'
      keyup: {
        key: StoryeditorComponent.KEYS.up,
        handler: function (range, context) {
          // Handle keyup buttonconsoel
          // console.log("Key event",event)
          return StoryeditorComponent.onKeyUp(range, context, this.quill);
        }
      },
      // This will overwrite the default binding also named 'keydown'
      keydown: {
        key: StoryeditorComponent.KEYS.down,
        handler: function (range, context) {
          return StoryeditorComponent.onKeyDown(range, context, this.quill);
        }
      },
      backspace: {
        key: StoryeditorComponent.KEYS.backspace,
        handler: function (range, context) {
          StoryeditorComponent.cursorPos = range.index;
          // console.log("printing context",context)   
          // console.log("printing range",range)   
          if (range.index === 0) return;
          let node = StoryeditorComponent.getCurrentBlot(this.quill, range.index);
          // console.log('Printing node from backspace',node)

          if ((node.domNode.className == 'divblottype_0') || (node.domNode.className == 'divblottype_2')) {
            var nextPopup = StoryeditorComponent.getNextPopup(this.quill.editor, node);
            if (node.domNode.textContent.length == 0 || nextPopup == 'DayTime') {
              var data = document.getElementsByClassName('selected');
              if (data.length > 0) {
                StoryeditorComponent.hidePopup();
              }
            }
          }
          if (range.length === 0) {
            //if at the begining of the line dont alllow to backspace into previous block
            // console.log("Printing Quil editor",this.quill)
            if (node && context.prefix.length <= 1) {
              // alert(1);
              let prev = node ? node.prev : null;
              // console.log("Testing",prev)
              if (prev && (StoryeditorComponent.getBlotType(node.domNode) !== StoryeditorComponent.getBlotType(prev.domNode) || StoryeditorComponent.getBlotType(prev) == StoryeditorComponent.BlotTypes.scenetitle.value && node.domNode.dataset.slugline && prev.domNode.dataset.scenetitle)) {
                if (context.prefix.length == 1) {
                  // console.log("sucess 1")
                  this.quill.deleteText(range.index - 1, 1, Quill.sources.API);

                } else if (node.next == null) {
                  // console.log("sucess 2")
                  StoryeditorComponent.backspaceTesting = true;
                  this.quill.deleteText();

                }
                else if (node.next.domNode.className == 'divblottype_0' || (node.prev.domNode.className == 'divblottype_6' && prev.domNode.prev != null)) {
                  // console.log("sucess 3")
                  StoryeditorComponent.backspaceTesting = true;
                  this.quill.deleteText();
                }
                return;

              }
            }
            if (context.prefix.length == 1 && context.suffix.length == 0) {
              // console.log("sucess 4")
              this.quill.deleteText(range.index - 1, 1, Quill.sources.API);

            } else if (context.prefix.length == 0 && context.suffix.length == 0) {
              // console.log("sucess 5")


              var data = document.getElementsByClassName('selected');
              // console.log("Printing hari data",data)
              if (data.length > 0) {
                StoryeditorComponent.hidePopup();
              }
              StoryeditorComponent.backspaceTesting = true;
              this.quill.deleteText();
            } else if (context.prefix.length == 0 && context.suffix.length > 0) {
              // console.log("sucess 6")

              return;
            }
            else {
              // console.log("sucess 7")

              this.quill.deleteText(range.index - 1, 1, Quill.sources.USER);

            }

            if (node.domNode.className == 'divblottype_1' || node.domNode.className == 'divblottype_4') {
              StoryeditorComponent.checkDotsFormat(node);
            }
            StoryeditorComponent.backspaceTesting = false;
          } else {
            // console.log("sucess 8")

            this.quill.deleteText(range, Quill.sources.USER);

          }
        }
      },
      // delete : {
      //   key : StoryeditorComponent.KEYS.delete,
      //   handler : function(range, context){
      //     console.log("Printing data range",range)
      //     StoryeditorComponent.cursorPos = range.index;
      //   }
      // }
      // StoryeditorComponent.KEYS = {
      //   backspace: 8,
      //   tab: 9,
      //   enter: 13,
      //   escape: 27,
      //   space: 32,
      //   up: 38,
      //   down: 40,
      //   left: 37,
      //   right: 39,
      //   delete: 46,
      //   comma: 188
      left: {
        key: StoryeditorComponent.KEYS.left,
        handler: function (range, context) {
          // alert("left")
          var data = document.getElementsByClassName('selected');
          // console.log("Printing hari data left",data)
          if (data.length > 0) {
            StoryeditorComponent.hidePopup();
          }
          // console.log("Printing left key")
          // alert("Left")
          // this.closePopupListOutside();
          return true;
        }
      },
      right: {
        key: StoryeditorComponent.KEYS.right,
        handler: function (range, context) {
          // alert("right")
          var data = document.getElementsByClassName('selected');
          // console.log("Printing hari data",data)
          if (data.length > 0) {
            StoryeditorComponent.hidePopup();
          }

          return true;
        }
      }
    };
    this.modules = {
      mention: {
        allowedChars: /^[A-Za-z\sÅÄÖåäö]*$/,
        //mentionDenotationChars: ["@", "#"],
        mentionDenotationChars: [""],
        showDenotationChar: false,
        defaultMenuOrientation: "top",
        onSelect: (item, insertItem) => {
          const editor = this.editorInstance.quillEditor;

          // console.log('item.value',item);
          // var renderList = StoryeditorComponent.popupHandler;
          // var stringData = '';
          // var datas = [];
          // renderList(datas, stringData);
          //   StoryeditorComponent.checkoutside = false;
          //   StoryeditorComponent.checkOutsideTesting = false;
          //   StoryeditorComponent.checkOutsideTesting = true;
          // alert();
          StoryeditorComponent.selectItem(editor, item.value);
          // }
          // console.log("Printing testing modules",item)
          StoryeditorComponent.isProcessPopup = false;
          // StoryeditorComponent.checkScriptFormat(editor, 'onSelectionChange', true);
          var node = StoryeditorComponent.getCurrentBlot(editor, StoryeditorComponent.cursorPos);
          //console.log(node);
          if (node != null) {
            const selectionEl = node.domNode;
            selectionEl.scrollIntoView({ block: 'center', inline: 'center' });
            // console.log("Printing selectiono into view",selectionEl)
          }
        },
        source: (searchTerm, renderList) => {
          StoryeditorComponent.popupHandler = renderList;
          // console.log("Enter source file")
        },

      },
      toolbar: {
        container: '#toolbar'
      },
      clipboard: {
        matchVisual: false
      },
      keyboard: {
        bindings: this.keyPressBindings
      }
    }
    this.createCustomEditorBlots();
  }

  get staticButton() { return StoryeditorComponent.checkingSluglineStatus }

  static checkDotsFormat(node) {
    var yesIsset = false;
    for (let [key, object] of Object.entries(node.attributes.attributes)) {
      // console.log("Printing Key",key)
      if (key == 'data-true') {
        // alert("yeset true")
        yesIsset = true;
      }
    }
    if (node.domNode.className == 'divblottype_1' || node.domNode.className == 'divblottype_4') {
      // alert(node.domNode.innerText.length)
      // alert("function"+node.domNode.textContent.length)
      // node.domNode.innerText.length
      // console.log("Enter then",yesIsset,"LEngth",node.domNode.innerText.length,"Test",node.domNode.innerText)
      // console.log("Printing Action data",node.domNode.innerText.length)
      if ((node.domNode.textContent.length == 0 || node.domNode.innerText == '\n') && yesIsset) {
        // console.log("Printing enter the first condition")
        // alert(1)
        node.domNode.removeAttribute("data-true")
        yesIsset = false;
        // return;
      } else if (node.domNode.innerText.length > 0 && node.domNode.innerText != '\n' && !yesIsset) {
        // alert(2)
        // console.log("Printing enter the Second condition")
        node.domNode.setAttribute("data-true", "Y")
        // return;
      }
    }
  }

  static hidePopup() {
    // console.log("Printing data length after",data)
    var renderList = StoryeditorComponent.popupHandler;
    var stringData = '';
    var datas = [];
    // renderList()
    // alert("Pupup value 0")
    renderList(datas, stringData);
  }
  createCustomEditorBlots() {
    //console.log(StoryeditorComponent.BlotTypes);
    for (var prop in StoryeditorComponent.BlotTypes) {
      var type = StoryeditorComponent.BlotTypes[prop];
      // console.log("this is class value",type)
      registerCustomBlotBlock(type.name, type.value);
    }

    function registerCustomBlotBlock(blotName, blotValue) {
      var ScriptBlock = getCustomScriptBlotBlock(blotName, blotValue);
      Quill.register(ScriptBlock, true);
    }

    function getCustomScriptBlotBlock(blotName, blotValue) {
      // console.log("blotName",blotName,"blotValue",blotValue)
      class CustomScriptBlot extends BlotBlock {

        static divType = 'divblottype_';
        static allowedChildren = [TextBlock, Block, Inline, BlockEmbed, Break];
        static blotName = blotName;
        static className = CustomScriptBlot.divType + blotValue;
        static tagName = 'div';
        domNode = '';

        constructor(domNode) {
          super(domNode);
          this.domNode = domNode;
        }
        static create(htmlElement) {
          let node = super.create();
          if (htmlElement == true) {
            node.setAttribute('id', uuid.v4());
          } else {
            node.id = htmlElement.id;
          }
          node.setAttribute('data-block', blotName);
          return node;
        }

        static value(node) {
          return node;
        }

        static formats(domNode) {
          return domNode;
        }

        formats(domNode) {
          const formats = super.formats();
          formats[blotName] = CustomScriptBlot.formats(this.domNode);
          return StoryeditorComponent.hasBlockFormat(formats, blotName);
        }

      }
      return CustomScriptBlot;
    }
  }

  static hasBlockFormat = function (formats, blotName) {
    if (formats.block !== undefined) {
      delete formats.block;
    }

    var hasFormat = false;
    for (var p in StoryeditorComponent.BlotTypes) {
      if (formats[p] && p === blotName) {
        hasFormat = true;
      } else {
        delete formats[p];
      }
    }
    if (!hasFormat) {
      formats.action = true;
    }
    //// console.log("hasBlockFormat() function called==>blotName==>" + blotName);
    //// console.log(formats);
    return formats;
  }

  focus($event) {
    // tslint:disable-next-line:no-//// console
    //// console.log('focus', $event)
    this.focused = true
    this.blured = false
  }

  blur($event) {
    // tslint:disable-next-line:no-//// console
    //// console.log('blur', $event)
    this.focused = false
    this.blured = true
  }
  afterCreated() {
    // console.log("afterCreated")
  }
  editorCreated = async (quill) => {
    console.log("Checking quill content", quill)
    // tslint:disable-next-line:no-//// console
    // //// console.log('editor-created', quill);
    // //// console.log("Printing Sceenes Objects: ",this.scenesObject);
    // //// console.log("Printing documentLockStatus: ",this.documentLockStatus);
    //quill.setSelection(999999);
    this.moduleInnerLoading = true;
    if (localStorage.getItem('projectType') == "SharedProject") {
      var projectView = JSON.parse(localStorage.getItem('projectStatus'))
    }
    // // console.log("getting name at teh local storage0",projectView)
    if (!projectView || projectView[0].submenuArray[0].subMenuStatus == "Write") {

      setTimeout(() => {
        if (this.documentLockStatus == "locked") {
          quill.disable(); /* DISABLE ENTIRE EDITOR - RESTRICT TO MAKE CHANGES IF THE SCRIPT IS LOCKED */
          this.scriptEditable = false;
        } else if (this.documentLockStatus == "default") {
          quill.focus();
          this.scriptEditable = true;
        }
        this.moduleInnerLoading = false;
      }, 1000);

    } else if (projectView[0].submenuArray[0].subMenuStatus == "Read") {

      quill.disable(); /* DISABLE ENTIRE EDITOR - RESTRICT TO MAKE CHANGES IF THE SCRIPT IS LOCKED */
      this.moduleInnerLoading = false;
      this.sharedScriptViewer = true

    }

    // // console.log("Editor Content from the loop",this.editorContent)
    // // console.log("Printing")
    // setTimeout(() => {
    // // console.log("this is editor created",quill.editor.scroll.children)
    quill.editor.scroll.children.forEach(element => {
      var yesIsset = false;
      // // console.log('testing')
      // // console.log("Printing  quill editor",element)
      if (element.domNode.className == 'divblottype_1' || element.domNode.className == 'divblottype_4') {
        for (let [key, object] of Object.entries(element.attributes.attributes)) {
          // // console.log("Printing Key",key)
          if (key == 'data-true') {
            yesIsset = true;
          }
        }
        if (element.domNode.innerText.length > 0 && element.domNode.innerText != '\n' && yesIsset == false) {
          // // console.log("List of data")
          element.domNode.setAttribute("data-true", "Y")
        }
      }
    });
    // setTimeout(() => {
    // }, 1000);
    // StoryeditorComponent.checkScriptFormat(quill.editor, 'onTextChange');
    // var editors=this.editorInstance.quillEditor
    // this.changedEditor(editors);
    // }, 500);
    quill.clipboard.addMatcher(Node.ELEMENT_NODE, function (node, delta) {//paste content event
      //// console.log(node);
      // //// console.log('Printing node: ', node);
      // console.log('Printing delta:', delta);
      //// console.log('pasted content');
      delta.ops.forEach(function (match) {
        //// console.log(match);
        var attrs = match.attributes;
        if (attrs) {
          var blotId = attrs.id;
          var ch = quill.scroll.children, l = ch && ch.length > 0 ? ch.length : 0,
            exists;
          if (blotId) {
            if (blotId.indexOf('blot') === 0) {
              //check if the blot already exists
              exists = false;
              if (l > 0) {
                ch.forEach(function (node) {
                  if (node && node.domNode.id === blotId) {
                    exists = true;
                  }
                });
              }
              if (exists) {
                //// console.log('blot alreadyExists');
                delete match.attributes.id;
              }
            } else {
              //// console.log("delete - 502 line number", match);
              //delete match.attributes.id;
            }
          }

          var isSceneTitle = attrs.scenetitle === true;
          if (isSceneTitle) {
            var sceneTitleNumber = attrs['data-scenetitle'];
            if (l > 0) {
              ch.forEach(function (node) {
                var s = node && node.dataset ? node.dataset.scenetitle : null;
                if (s && s.toLowerCase() === sceneTitleNumber) {
                  delete match.attributes['data-scenetitle'];
                }
              });
            }
          } else {
            delete match.attributes['data-scenetitle'];
          }

          var isSlugline = attrs.slugline === true;
          if (isSlugline) {
            var sluglineNumber = attrs['data-slugline'];
            if (l > 0) {
              ch.forEach(function (node) {
                var s = node && node.dataset ? node.dataset.slugline : null;
                if (s && s.toLowerCase() === sluglineNumber) {
                  delete match.attributes['data-slugline'];
                }
              });
            }
          } else {
            delete match.attributes['data-slugline'];
          }

          var isSluglineNumber = attrs.sceneslugnumber === true;
          if (isSluglineNumber) {
            var sceneSluglineNumber = attrs['data-sceneslugnumber'];
            if (l > 0) {
              ch.forEach(function (node) {
                var s = node && node.dataset ? node.dataset.sceneslugnumber : null;
                if (s && s.toLowerCase() === sceneSluglineNumber) {
                  delete match.attributes['data-sceneslugnumber'];
                }
              });
            }
          } else {
            delete match.attributes['data-sceneslugnumber'];
          }

          delete match.attributes['style'];

        }
      });
      StoryeditorComponent.pastedItems = true;
      return delta;
    });
  }
  changedEditor(quill: EditorChangeContent | EditorChangeSelection) {
    console.log("Prinitng changed Editor", quill)
    var thisEditor = quill;
    // alert(JSON.parse(localStorage.getItem('user')).subscription_type)
    var tempSlugNumber = 0;
    if (JSON.parse(localStorage.getItem('user')).subscription_type) {
      if (JSON.parse(localStorage.getItem('user')).subscription_type == "Shortflim") {
        if (thisEditor) {
          thisEditor.editor.scroll.children.map(data => {
            if (data.domNode.className == "divblottype_0") {
              // console.log("getting data",data.domNode)
              if (data.domNode.dataset.slugline >= 14 || tempSlugNumber == 14) {
                tempSlugNumber++;
                StoryeditorComponent.checkingSluglineStatus = true;
              } else if (data.domNode.dataset.slugline < 14) {
                StoryeditorComponent.checkingSluglineStatus = false;
              }
            }
          });
        }
      }
    }




    if (thisEditor.source === Quill.sources.USER) {

      if (thisEditor.event == "text-change") {


        // this.getInitialSluglineObject()
        if (StoryeditorComponent.sluglineNumbersChanged) {
          StoryeditorComponent.sluglineNumbersChanged = false;
          //// console.log('none ');
          return;
        }
        if (StoryeditorComponent.sceneTitleNumbersChanged) {
          StoryeditorComponent.sceneTitleNumbersChanged = false;
          //// console.log('none ');
          return;
        }
        var type = 'onTextChange';
        if (thisEditor.delta && thisEditor.delta.ops) {
          if (thisEditor.delta.ops.length >= 2 && thisEditor.delta.ops[1].delete && thisEditor.delta.ops[1].delete > 0) {
            // alert(1);
            //update slugline numbers after delete
            // StoryeditorComponent.autosetSluglineNumbers(quill.editor);
          } else if (StoryeditorComponent.pastedItems === true) {
            // alert(2);
            StoryeditorComponent.pastedItems = false;
            //StoryeditorComponent.autosetSceneTitleNumbers(quill.editor);
            StoryeditorComponent.autosetSluglineNumbers(quill.editor);
          }
        }
        // return 
        var yesIsset = false;
        var breakdownTest = true;
        var loopbreaker = true;
        var node = StoryeditorComponent.getCurrentBlot(quill.editor, null);
        console.log('selection changes2', node);
        // Break down changed confirm content start
        var parent_sluglineid;
        var parent_sceneid;
        var current_div_content;
        // var chagedDivId;
        var breakdown_checking_content = "";
        var breakDoenCheckingContent;
        if (node.domNode.className != "divblottype_6" && node.domNode.className != "divblottype_11" && node.domNode.className != "divblottype_8") {
          thisEditor.editor.scroll.children.map(data => {
            if (loopbreaker) {
              if (data.domNode.className == "divblottype_6" && breakdownTest) {
                parent_sceneid = data.attributes.domNode.id;
              } else if (data.domNode.className == "divblottype_0" && breakdownTest) {
                breakdown_checking_content = "";
                parent_sluglineid = data.attributes.domNode.id;
                breakdown_checking_content = breakdown_checking_content + data.domNode.innerHTML;
              } else {
                if (data.domNode.className == "divblottype_6" || data.domNode.className == "divblottype_0") {
                  loopbreaker = false;
                } else {
                  breakdown_checking_content = breakdown_checking_content + data.domNode.innerHTML;
                }
              }
              if (data.domNode.className != "divblottype_6" || data.domNode.className != "divblottype_0") {
                if (node.attributes.domNode.id == data.attributes.domNode.id) {
                  current_div_content = data.domNode.innerHTML;
                  breakdownTest = false;
                }
              }
            }
          });
          var parentDataFromContent;
          if (parent_sceneid != "" && parent_sluglineid != "" && !this.checkingDivArray.includes(parent_sluglineid)) {
            parentDataFromContent = this.getInitialSluglineObject(parent_sceneid, parent_sluglineid);
            if (parentDataFromContent) {
              console.log("Hyper text", parentDataFromContent)
              var checking_C = this.EncryptService.get(environment.wpsEncryptKey, parentDataFromContent["slugline_htmlcontent"]).replace(/<[^>]*>/g, '');
              var checkingnumber = 0;
              parentDataFromContent.slugline_elements.map((e) => {
                for (let [key, sceneObject] of Object.entries(e)) {
                  if (sceneObject["length"] == 0) {
                    checkingnumber++;
                  }
                }
              })
              console.log("Prinntig content", breakdown_checking_content.replace(/<[^>]*>/g, ''))
              console.log("Prinntig content", checking_C)
              if (parentDataFromContent.slugline_elements.length != checkingnumber && (checking_C != breakdown_checking_content.replace(/<[^>]*>/g, ''))) {
                // alert("enter")
                quill.editor.disable();
                const confirmModel = this.modalService.open(ConfirmationpopupComponent, { ariaLabelledBy: 'modal-basic-title', size: 'md', backdrop: 'static' });
                confirmModel.result.then(d => {
                  if (d) {
                    quill.editor.enable();
                    var deleteElement = document.createElement("div");
                    deleteElement.innerHTML = this.EncryptService.get(environment.wpsEncryptKey, parentDataFromContent["slugline_htmlcontent"]);
                    deleteElement.querySelectorAll("div").forEach((item, index) => {
                      if (item.id == node.attributes.domNode.id) {

                        node.domNode.innerHTML = item.innerHTML;

                      }
                    })
                  } else {
                    quill.editor.enable();
                    this.checkingDivArray.push(parent_sluglineid);
                  }
                })
              }
              // console.log("getting previous data",checking_C)
              //  console.log("getting current data",breakdown_checking_content.replace(/<[^>]*>/g, ''))
            }
          }

        }
        // Break down changed confirm content end

        // // console.log("Printing node Testing node",node.attributes.attributes)
        for (let [key, object] of Object.entries(node.attributes.attributes)) {
          // // console.log("Printing Key",key)
          if (key == 'data-true') {
            yesIsset = true;
          }
        }
        // setTimeout(() => {

        // }, 500);

        // console.log("Printing node from first editor",node)
        if (node.domNode.className == 'divblottype_1' || node.domNode.className == 'divblottype_4') {
          // alert(node.domNode.innerText.length)
          // node.domNode.innerText.length
          // // console.log("Enter then",yesIsset,"LEngth",node.domNode.innerText.length,"Test",node.domNode.innerText)
          // // console.log("Printing Action data",node.domNode.innerText.length)
          if ((node.domNode.innerText.length == 0 || node.domNode.innerText == '\n') && yesIsset) {
            // // console.log("Printing enter the first condition")
            // alert(1)
            node.domNode.removeAttribute("data-true")
            yesIsset = false;
            // return;
          } else if (node.domNode.innerText.length > 0 && node.domNode.innerText != '\n' && !yesIsset) {
            // alert(2)
            // // console.log("Printing enter the Second condition")
            node.domNode.setAttribute("data-true", "Y")
            // return;
          }
        }
        var nextPopup = StoryeditorComponent.getNextPopup(quill.editor, node);
        // console.log("Printing blot types",node)
        // console.log("Printing hari from text change",nextPopup);
        // alert('mini')
        // var classData = document.getElementsByClassName('ql-mention-list-item')
        // // console.log("Printing Selected data",classData)

        // if(classData.length > 0){
        //   // alert("Editor")
        //   // console.log("Printing Popup close event")
        //   this.closePopupListOutside();
        // }
        if (nextPopup == "Character" || nextPopup == "SluglineType" || nextPopup == 'selectionScenetitile' || nextPopup == 'CharAp' || StoryeditorComponent.backspaceTesting) {
          // // console.log("Enter Check Script Format" || (node.domNode.className == "divblottype_6" && node.prev != null && node.domNode.innerText.length == 0 ))
          // console.log('Yes')
          StoryeditorComponent.checkScriptFormat(quill.editor, type);
          StoryeditorComponent.backspaceTesting = false;
        }

        this.userChanged = true;
        // Getting a changes and open popup code start
        this.userChangedContent.emit(this.userChanged);
        // Getting a changes and open popup code end
        StoryeditorComponent.setCursorPosition(quill.editor, true);
      } else if (thisEditor.event == "selection-change") {
        // alert("selection Change");
        // return false;
        // console.log('selection changes1');
        //// console.log(thisEditor.editor.root.innerHTML);
        if (thisEditor.source === Quill.sources.USER && thisEditor.range) {
          var node = StoryeditorComponent.getCurrentBlot(quill.editor, null);
          // // console.log("SElection change popup type",node)
          var nextPopup = StoryeditorComponent.getNextPopup(quill.editor, node);
          // // console.log("checkScriptFormat called in selection change event",nextPopup);
          if (nextPopup != 'DayTime') {
            StoryeditorComponent.checkScriptFormat(quill.editor, 'onSelectionChange', true);
          }
          StoryeditorComponent.autosetSluglineNumbers(quill.editor);
          StoryeditorComponent.setCursorPosition(quill.editor, true);
          StoryeditorComponent.nextPopupValue = '';
        }
      }

    } else if (thisEditor.source === Quill.sources.API) {
      // console.log('selection changes3')
      // alert(1)
      //// console.log(thisEditor.event);
      if (StoryeditorComponent.isFirstTextChange === 0) {
        // alert(1);
        StoryeditorComponent.cursorPos = 1;
        var node = StoryeditorComponent.setCursorPosition(quill.editor, true);
        if (!StoryeditorComponent.getContentLength(quill.editor)) { //is empty
          //update scene title numbers
          // // console.log("Listing One")
          var ch = quill.editor.scroll.children;
          if (ch.length === 1) {
            type = StoryeditorComponent.getBlotType(node);
            if (type !== StoryeditorComponent.BlotTypes.scenetitle.value) {
              StoryeditorComponent.changeScriptFormat(quill.editor, StoryeditorComponent.BlotTypes.scenetitle.name, Quill.sources.API);
            }
          }
          // alert(3)
          // //// console.log('cursorPos = ' + _this.cursorPos);
        } else {
          // alert(4)
          // console.log("Listing Two",quill.editor.scroll.children)
          //StoryeditorComponent.autosetSceneTitleNumbers(quill.editor);
          StoryeditorComponent.autosetSluglineNumbers(quill.editor);

          // alert("User Api1")
        }
        quill.editor.scroll.children.forEach(element => {
          var yesIsset = false;
          // // console.log("Printing  quill editor",element)
          if (element.domNode.className == 'divblottype_1' || element.domNode.className == 'divblottype_4') {
            for (let [key, object] of Object.entries(element.attributes.attributes)) {
              // // console.log("Printing Key",key)
              if (key == 'data-true') {
                yesIsset = true;
              }
            }
            if (element.domNode.innerText.length > 0 && element.domNode.innerText != '\n' && yesIsset == false) {
              // // console.log("List of data")
              element.domNode.setAttribute("data-true", "Y")
            }
          }
        });
        // // console.log("Printing editor content",this.editorContent)

      } else {
        // alert("User Api2")
        //// console.log("API CHANGE")
        StoryeditorComponent.autosetSluglineNumbers(quill.editor);
        // // console.log("Printing editor content",this.editorContent)
        // this.saveScenes();
        //// console.log("finished the insert query")
        quill.editor.scroll.children.forEach(element => {
          var yesIsset = false;
          // // console.log("Printing  quill editor",element)
          if (element.domNode.className == 'divblottype_1' || element.domNode.className == 'divblottype_4') {
            for (let [key, object] of Object.entries(element.attributes.attributes)) {
              // // console.log("Printing Key",key)
              if (key == 'data-true') {
                yesIsset = true;
              }
            }
            if (element.domNode.innerText.length > 0 && element.domNode.innerText != '\n' && yesIsset == false) {
              // // console.log("List of data")
              element.domNode.setAttribute("data-true", "Y")
            }
          }
        });
        // var nextPopup = StoryeditorComponent.getNextPopup(quill.editor, node);
        // // console.log("Printing popuo value",nextPopup)
        // if(nextPopup == "Character" || nextPopup == "SluglineType" || nextPopup == 'selectionScenetitile' || nextPopup == 'CharAp'){
        //   // // console.log("Enter Check Script Format")
        //   // StoryeditorComponent.checkScriptFormat(quill.editor, type);
        //   alert("Popuo enter")
        // }
        // alert("Enter")
        StoryeditorComponent.checkScriptFormat(quill.editor, 'onApiChange', true);
      }
      StoryeditorComponent.isFirstTextChange++;
    }
    //this.generateJsonObject(quill);
  }
  calculatePageLines(totalOffsetHeight) {
    var totalOffsetHeight;

    var totalLines = totalOffsetHeight / 16;

    // //// console.log(this.lines);
    var value = 0;
    value = totalLines / 7;
    //// console.log("rounding"+ Math.ceil(value));
    var rounding_value = Math.ceil(value);
    var linedena = 8;

    var roundval = rounding_value / linedena;
    //// console.log("roundval:- "+ Math.round(roundval));
    var linescountroundvalue = Math.round(roundval);
    var linessum = 0;

    const sum = linescountroundvalue * linedena;
    linessum = rounding_value - sum;

    var returnString = linescountroundvalue + "-" + linessum + "/" + linedena;
    // alert("Number of lines"+returnString)
    // console.log("Printing Slugline numbering data",returnString)
    return returnString;
  }
  generateJsonObject(quill, encryptServiceObject) {
    var thisEditor = quill;
    var parentObject = this;
   
    var ch = quill.editor.scroll.children;
    var finalJsonObject = {};
    var tempArray = [];
    var tempSluglineArray = [];

    var currentSceneTitleNumber, prevSceneTitleNumber;
    var sceneTitleTempObject = { "scene_id": "", "locations": [], "characters": [], "elements": [], "scene_heading": {}, "scene_body": [], "htmlcontent": "", "encrypted": "Y", "scene_synopsis": {} };
    var sceneTitleHTMLTempString = "";
    var sceneTempLocationArray = [], sceneTempCharacterArray = [];
    var TempCharList = [];
    var TempWithCast = [];
    var sceneTempCharecterArray = [];
    var currentSluglineNumber, prevSluglineNumber;
    var sluglineOffsetHeight = 0;
    var sluglineTempObject = { "slugline_id": "", "slugline_pages": "", "sl_offset_height": 0, "slugline_locations": [], "slugline_count": [], "slugline_characters": [], "slugline_elements_disp": [], "slugline_elements": [], "slugline_elements_data": [], "slugline_heading": {}, "slugline_body": [], "slugline_htmlcontent": "", "slugline_breakdown_htmlcontent": "", "slugline_shotdivisions_htmlcontent": "", "breakdown_reset": "N", "shotdivisions_reset": "N", "slugline_synopsis": {}, "slugline_notes": {} };
    var sluglineBodyTempArray = [], sluglineLocationTempArray = [], sluglineCountTempArray = [], sluglineCharacterTempArray = [];
    var sluglineSynopsisTempArray = {}, sluglineNotesTempArray = {};
    var sluglineHTMLTempString = "";
    var initialSluglineObject = "";
    var sceneId, sluglineId;

    ch.forEach((node) => {
      var domNodeObject = node.domNode;
      if (domNodeObject) {
        var divId = domNodeObject.id;
        var isSceneTitle = domNodeObject.dataset.scenetitle;
        if (isSceneTitle) {
          currentSceneTitleNumber = domNodeObject.dataset.scenetitle;
        }
        var blockType = domNodeObject.dataset.block;
        var marginHeight = StoryeditorComponent.BlotTypesMarginHeight[blockType];

        if ((prevSceneTitleNumber != currentSceneTitleNumber) || blockType == "sc-synopsis") {
          if (blockType == "scenetitle") {
            if (currentSceneTitleNumber > 1) {
              sluglineTempObject["slugline_body"] = sluglineBodyTempArray;
              if (initialSluglineObject) {
                initialSluglineObject['slugline_htmlcontent'] = encryptServiceObject.get(environment.wpsEncryptKey, initialSluglineObject['slugline_htmlcontent']);
                if (initialSluglineObject['slugline_htmlcontent'].replace(/<[^>]*>/g, '') !== sluglineHTMLTempString.replace(/<[^>]*>/g, '')) {
                  console.log("Not equal 1");
                  //Some content changed - Empty/Replace Breakdown html with Editor Html, elements, elementsData
                  let encryptedHTML = encryptServiceObject.set(environment.wpsEncryptKey, sluglineHTMLTempString);
                  sluglineTempObject["slugline_breakdown_htmlcontent"] = encryptedHTML;
                  sluglineTempObject["slugline_shotdivisions_htmlcontent"] = encryptedHTML;
                  this.updateScriptToNonscript(this.project_id, this.document_id, sceneId, sluglineTempObject["slugline_id"]);
                  sluglineTempObject["shotdivisions_reset"] = "Y";
                  if (sluglineTempObject["slugline_elements"].length > 0 || sluglineTempObject["slugline_elements_data"].length > 0) {
                    sluglineTempObject["breakdown_reset"] = "Y";
                    sluglineTempObject["slugline_elements_disp"] = [];
                    sluglineTempObject["slugline_elements"] = [];
                    sluglineTempObject["slugline_elements_data"] = [];
                    if (initialSluglineObject["slugline_elements_breakdown_edit"]) {

                      var tempBrekdownObj = {
                        slugline_id : initialSluglineObject["slugline_id"],
                        slugline_elements : initialSluglineObject["slugline_elements"],
                        slugline_characters : initialSluglineObject["slugline_characters"],
                        slugline_breakdown_htmlcontent : initialSluglineObject["slugline_breakdown_htmlcontent"],
                        slugline_heading : initialSluglineObject["slugline_heading"],
                        slugline_body : initialSluglineObject["slugline_body"],
                        date : new Date()
    
                      }

                      sluglineTempObject["slugline_elements_breakdown_edit"].push(tempBrekdownObj);
                      // sluglxineTempObject["slugline_elements_breakdown_edit"] = initialSluglineObject["slugline_elements_breakdown_edit"].push(initialSluglineObject);
                      sluglineTempObject["slugline_breakdown_content_changed"] = true;

                    } else {

                      var tempArrayBreakDown = [];
                      var tempBrekdownObj = {
                        slugline_id : initialSluglineObject["slugline_id"],
                        slugline_elements : initialSluglineObject["slugline_elements"],
                        slugline_characters : initialSluglineObject["slugline_characters"],
                        slugline_breakdown_htmlcontent : initialSluglineObject["slugline_breakdown_htmlcontent"],
                        slugline_heading : initialSluglineObject["slugline_heading"],
                        slugline_body : initialSluglineObject["slugline_body"],
                        date : new Date()
                      }
                      tempArrayBreakDown.push(tempBrekdownObj);
                      sluglineTempObject["slugline_elements_breakdown_edit"] = tempArrayBreakDown;
                      sluglineTempObject["slugline_breakdown_content_changed"] = true;
                    }
                  }
                } else {
                  sluglineTempObject["slugline_breakdown_htmlcontent"] = initialSluglineObject["slugline_breakdown_htmlcontent"];//no encrypt for previous values
                  sluglineTempObject["slugline_shotdivisions_htmlcontent"] = initialSluglineObject["slugline_shotdivisions_htmlcontent"];
                }
              } else {
                //new slugline inserted from editor.
                let encryptedHTML = encryptServiceObject.set(environment.wpsEncryptKey, sluglineHTMLTempString);
                sluglineTempObject["slugline_breakdown_htmlcontent"] = encryptedHTML;
                sluglineTempObject["slugline_shotdivisions_htmlcontent"] = encryptedHTML;
              }
              if (sluglineOffsetHeight > 0) {
                sluglineTempObject["slugline_pages"] = parentObject.calculatePageLines(sluglineOffsetHeight);
                sluglineTempObject["sl_offset_height"] = sluglineOffsetHeight;
              }
              sluglineTempObject["slugline_htmlcontent"] = encryptServiceObject.set(environment.wpsEncryptKey, sluglineHTMLTempString);
              sluglineTempObject["slugline_locations"] = sluglineLocationTempArray;
              sluglineTempObject["slugline_count"] = sluglineCountTempArray;
              sluglineTempObject["slugline_characters"] = sluglineCharacterTempArray;
              sluglineTempObject["slugline_synopsis"] = sluglineSynopsisTempArray;
              sluglineTempObject["slugline_notes"] = sluglineNotesTempArray;
              if (sluglineTempObject['slugline_id'] != '') {

                tempSluglineArray.push(sluglineTempObject);//insert previous slugline temp json top main json object
              }

              sluglineBodyTempArray = [], sluglineLocationTempArray = [], sluglineCountTempArray = [], sluglineCharacterTempArray = [];
              sluglineSynopsisTempArray = {}, sluglineNotesTempArray = {};
              sluglineHTMLTempString = "";
              sluglineTempObject = { "slugline_id": "", "slugline_pages": "", "sl_offset_height": 0, "slugline_locations": [], "slugline_count": [], "slugline_characters": [], "slugline_elements_disp": [], "slugline_elements": [], "slugline_elements_data": [], "slugline_heading": {}, "slugline_body": [], "slugline_htmlcontent": "", "slugline_breakdown_htmlcontent": "", "slugline_shotdivisions_htmlcontent": "", "breakdown_reset": "N", "shotdivisions_reset": "N", "slugline_synopsis": {}, "slugline_notes": {} };

              sceneTitleTempObject["scene_body"] = tempSluglineArray;
              sceneTitleTempObject["htmlcontent"] = encryptServiceObject.set(environment.wpsEncryptKey, sceneTitleHTMLTempString);
              sceneTitleTempObject["locations"] = sceneTempLocationArray;
              sceneTitleTempObject["characters"] = sceneTempCharacterArray;
              tempArray.push(sceneTitleTempObject);//insert previous scene title temp json top main json object
              tempSluglineArray = [];
              prevSluglineNumber = "";
              sluglineOffsetHeight = 0;
              sceneTitleHTMLTempString = "";
              sceneTempLocationArray = [], sceneTempCharacterArray = [], sceneTempCharecterArray = []
              sceneTitleTempObject = { "scene_id": "", "locations": [], "characters": [], "elements": [], "scene_heading": {}, "scene_body": [], "htmlcontent": "", "encrypted": "Y", "scene_synopsis": {} };
            }
            var tempSceneHeadingTempJson = {
              "div_id": divId,
              "class_name": domNodeObject.className,
              "offset_height": parseInt(domNodeObject.offsetHeight) + parseInt(marginHeight),
              "type": blockType,
              "numbering": currentSceneTitleNumber,
              "content": {
                "en": domNodeObject.innerHTML.replace(/(<([^>]+)>)/gi, "")
              }
            };

            //// console.log(tempHeadingTempJson);
            sceneTitleTempObject["scene_id"] = divId;
            sceneId = divId;
            sceneTitleTempObject["scene_heading"] = tempSceneHeadingTempJson;
            var elementsData = parentObject.checkSceneElementsList(sceneId);//to get previous elements for the scene
            sceneTitleTempObject["elements"] = elementsData;
            prevSceneTitleNumber = currentSceneTitleNumber;
          } else if (blockType == "sc-synopsis") {
            // alert("n")
            var scenesynopsis = {
              // "div_id": divId,
              // "class_name": domNodeObject.className,
              // "offset_height": parseInt(domNodeObject.offsetHeight) + parseInt(marginHeight),
              // "type": blockType,
              // "content": {
              //   "en": domNodeObject.innerHTML.replace(/(<([^>]+)>)/gi, "")
              // }
              "div_id": divId,
              "class_name": domNodeObject.className,
              "offset_height": parseInt(domNodeObject.offsetHeight) + parseInt(marginHeight),
              "type": blockType,
              "lang": "en",
              "charset": "utf8",
              "dir": "ltr",
              "omitted": false,
              "locked": false,
              "revision": "",
              "content": {
                "en": this.EncryptService.set(environment.wpsEncryptKey, domNodeObject.innerHTML)
              }
            };
            sceneTitleTempObject["scene_synopsis"] = scenesynopsis;
          }
        } else {
          // alert(6)
          var isSlugline = domNodeObject.dataset.slugline;
          if (isSlugline) {
            currentSluglineNumber = domNodeObject.dataset.slugline;
          }
          //// console.log("currentSluglineNumber==>" + domNodeObject.dataset.slugline);
          //// console.log("currentSluglineNumber==>" + currentSluglineNumber);
          if (prevSluglineNumber != currentSluglineNumber) {
            // alert(blockType)
            if (currentSluglineNumber > 1 && prevSluglineNumber && blockType == "slugline") {
              sluglineTempObject["slugline_body"] = sluglineBodyTempArray;
              //// console.log(initialSluglineObject);
              if (initialSluglineObject) {
                //// console.log(initialSluglineObject['slugline_htmlcontent'].replace(/<[^>]*>/g, ''));
                console.log("Printing previous value", initialSluglineObject['slugline_htmlcontent']);
                //Strip html tags and check string
                initialSluglineObject['slugline_htmlcontent'] = encryptServiceObject.get(environment.wpsEncryptKey, initialSluglineObject['slugline_htmlcontent']);

                console.log("initialSluglineObject['slugline_htmlcontent'].replace(/<[^>]*>/g, '')", initialSluglineObject['slugline_htmlcontent']);

                // console.log("sluglineHTMLTempString.replace(/<[^>]*>/g, '')", sluglineHTMLTempString.replace(/<[^>]*>/g, ''));

                if (initialSluglineObject['slugline_htmlcontent'].replace(/<[^>]*>/g, '') !== sluglineHTMLTempString.replace(/<[^>]*>/g, '')) {
                  console.log("Not equal 2");
                  //Some content changed - Empty/Replace Breakdown html with Editor Html, elements, elementsData
                  let encryptedHTML = encryptServiceObject.set(environment.wpsEncryptKey, sluglineHTMLTempString);
                  sluglineTempObject["slugline_breakdown_htmlcontent"] = encryptedHTML;
                  sluglineTempObject["slugline_shotdivisions_htmlcontent"] = encryptedHTML;
                  this.updateScriptToNonscript(this.project_id, this.document_id, sceneId, sluglineTempObject["slugline_id"]);
                  sluglineTempObject["shotdivisions_reset"] = "Y";
                  if (sluglineTempObject["slugline_elements"].length > 0 || sluglineTempObject["slugline_elements_data"].length > 0) {
                    sluglineTempObject["breakdown_reset"] = "Y";
                    sluglineTempObject["slugline_elements_disp"] = [];
                    sluglineTempObject["slugline_elements"] = [];
                    sluglineTempObject["slugline_elements_data"] = [];

                  if (initialSluglineObject["slugline_elements_breakdown_edit"] ) {

                      // var tempArrayBreakDown = [];
                      var tempBrekdownObj = {
                        slugline_id : initialSluglineObject["slugline_id"],
                        slugline_elements : initialSluglineObject["slugline_elements"],
                        slugline_characters : initialSluglineObject["slugline_characters"],
                        slugline_breakdown_htmlcontent : initialSluglineObject["slugline_breakdown_htmlcontent"],
                        slugline_heading : initialSluglineObject["slugline_heading"],
                        slugline_body : initialSluglineObject["slugline_body"],
                        date : new Date()
    
                      }

                      // tempArrayBreakDown.push(tempBrekdownObj);
                      sluglineTempObject["slugline_elements_breakdown_edit"].push(tempBrekdownObj);
                      // sluglineTempObject["slugline_elements_breakdown_edit"] = initialSluglineObject["slugline_elements_breakdown_edit"].push(initialSluglineObject);
                      sluglineTempObject["slugline_breakdown_content_changed"] = true;

                    } else {

                      var tempArrayBreakDown = [];
                      var tempBrekdownObj = {
                        slugline_id : initialSluglineObject["slugline_id"],
                        slugline_elements : initialSluglineObject["slugline_elements"],
                        slugline_characters : initialSluglineObject["slugline_characters"],
                        slugline_breakdown_htmlcontent : initialSluglineObject["slugline_breakdown_htmlcontent"],
                        slugline_heading : initialSluglineObject["slugline_heading"],
                        slugline_body : initialSluglineObject["slugline_body"],
                        date : new Date()
                      }
                      tempArrayBreakDown.push(tempBrekdownObj);
                      sluglineTempObject["slugline_elements_breakdown_edit"] = tempArrayBreakDown;
                      sluglineTempObject["slugline_breakdown_content_changed"] = true;
                    }


                  }
                } else {
                  sluglineTempObject["slugline_breakdown_htmlcontent"] = initialSluglineObject["slugline_breakdown_htmlcontent"];//no encrypt for previous values
                  sluglineTempObject["slugline_shotdivisions_htmlcontent"] = initialSluglineObject["slugline_shotdivisions_htmlcontent"];
                }
              } else {
                //new slugline inserted from editor.
                let encryptedHTML = encryptServiceObject.set(environment.wpsEncryptKey, sluglineHTMLTempString);
                sluglineTempObject["slugline_breakdown_htmlcontent"] = encryptedHTML;
                sluglineTempObject["slugline_shotdivisions_htmlcontent"] = encryptedHTML;
              }
              if (sluglineOffsetHeight > 0) {
                sluglineTempObject["slugline_pages"] = parentObject.calculatePageLines(sluglineOffsetHeight);
                sluglineTempObject["sl_offset_height"] = sluglineOffsetHeight;
              }
              sluglineTempObject["slugline_htmlcontent"] = encryptServiceObject.set(environment.wpsEncryptKey, sluglineHTMLTempString);
              sluglineTempObject["slugline_locations"] = sluglineLocationTempArray;
              sluglineTempObject["slugline_count"] = sluglineCountTempArray;
              sluglineTempObject["slugline_characters"] = sluglineCharacterTempArray;
              sluglineTempObject["slugline_synopsis"] = sluglineSynopsisTempArray;
              sluglineTempObject["slugline_notes"] = sluglineNotesTempArray;
              if (sluglineTempObject['slugline_id'] != '') {

                tempSluglineArray.push(sluglineTempObject);//insert previous slugline temp json top main json object
              }

              sluglineBodyTempArray = [], sluglineLocationTempArray = [], sluglineCountTempArray = [], sluglineCharacterTempArray = [];
              sluglineSynopsisTempArray = {}, sluglineNotesTempArray = {};
              sluglineHTMLTempString = "";
              sluglineTempObject = { "slugline_id": "", "slugline_pages": "", "sl_offset_height": 0, "slugline_locations": [], "slugline_count": [], "slugline_characters": [], "slugline_elements_disp": [], "slugline_elements": [], "slugline_elements_data": [], "slugline_heading": {}, "slugline_body": [], "slugline_htmlcontent": "", "slugline_breakdown_htmlcontent": "", "slugline_shotdivisions_htmlcontent": "", "shotdivisions_reset": "N", "breakdown_reset": "N", "slugline_synopsis": {}, "slugline_notes": {} };
            }
            var sluglineScript = StoryeditorComponent.getSluglineHeadingInfo(domNodeObject.innerHTML.replace(/(<([^>]+)>)/gi, ""));
            //// console.log(sluglineScript);
            // debugger
            var tempHeadingTempJson = {
              "div_id": divId,
              "class_name": domNodeObject.className,
              "offset_height": parseInt(domNodeObject.offsetHeight) + parseInt(marginHeight),
              // "numbering": domNodeObject.dataset.sceneslugnumber,
              "content": {
                "en": domNodeObject.innerHTML.replace(/(<([^>]+)>)/gi, "")
              },
              "context": {
                "en": sluglineScript ? sluglineScript.sluglineType : ""
              },
              "setting": {
                // "en": sluglineScript ? sluglineScript.location.replace(/[&\/\\#,Â€™+()$~%.'":*?<>{}]/g, "'") : ""
                "en": sluglineScript ? sluglineScript.location : ""
              },
              "sequence": {
                "en": sluglineScript ? sluglineScript.exactTime : ""
              }
            };
            // if(localStorage.getItem("documentType") == "0" || !localStorage.getItem("documentType")){
            //   tempHeadingTempJson["numbering"] = 
            // }else 
            if (localStorage.getItem("documentType") == "0" || !localStorage.getItem("documentType")) {
              tempHeadingTempJson["numbering"] = currentSluglineNumber;
            } else if (localStorage.getItem("documentType") == "1") {
              tempHeadingTempJson["numbering"] = domNodeObject.dataset.sceneslugnumber;
              tempHeadingTempJson["slugline_numbering"] = currentSluglineNumber;
            }
            sluglineOffsetHeight += parseInt(domNodeObject.offsetHeight) + parseInt(marginHeight);
            //domNodeObject.setAttribute("data-scenetitle", currentSceneTitleNumber);
            //// console.log(tempHeadingTempJson);
            sluglineTempObject["slugline_id"] = divId;
            sluglineId = divId;
            sluglineTempObject["slugline_heading"] = tempHeadingTempJson;
            // if(blockType == "slugline"){
            //   // alert("slugliness")

            // }else if(blockType == "sc-synopsis"){
            //   // alert("synopsisss")
            //   sceneTitleTempObject["scene_synopsis"] = tempHeadingTempJson;
            //   return

            // }
            initialSluglineObject = parentObject.getInitialSluglineObject(sceneId, sluglineId);//to get previous slugline data
            if (initialSluglineObject) {
              sluglineTempObject["slugline_elements_disp"] = initialSluglineObject['slugline_elements_disp'];
              sluglineTempObject["slugline_elements"] = initialSluglineObject['slugline_elements'];
              if (!initialSluglineObject["slugline_breakdown_content_changed"]) {

                sluglineTempObject["slugline_breakdown_content_changed"] = false;
                if (initialSluglineObject["slugline_elements_breakdown_edit"]) {
                  sluglineTempObject["slugline_elements_breakdown_edit"] = initialSluglineObject["slugline_elements_breakdown_edit"];
                }else{
                  var tempArrayBreakDown = [];
                  var tempBrekdownObj = {
                    slugline_id : initialSluglineObject["slugline_id"],
                    slugline_elements : initialSluglineObject["slugline_elements"],
                    slugline_characters : initialSluglineObject["slugline_characters"],
                    slugline_breakdown_htmlcontent : initialSluglineObject["slugline_breakdown_htmlcontent"],
                    slugline_heading : initialSluglineObject["slugline_heading"],
                    slugline_body : initialSluglineObject["slugline_body"],
                    date : new Date()
                    
                  }
                  tempArrayBreakDown.push(tempBrekdownObj);
                  sluglineTempObject["slugline_elements_breakdown_edit"] = tempArrayBreakDown;
                }
              } else {
                sluglineTempObject["slugline_breakdown_content_changed"] = true;
                if (initialSluglineObject["slugline_elements_breakdown_edit"]) {
             
                  sluglineTempObject["slugline_elements_breakdown_edit"] = initialSluglineObject["slugline_elements_breakdown_edit"];
                  
                }else{
                  var tempArrayBreakDown = [];
                  var tempBrekdownObj = {
                    slugline_id : initialSluglineObject["slugline_id"],
                    slugline_elements : initialSluglineObject["slugline_elements"],
                    slugline_characters : initialSluglineObject["slugline_characters"],
                    slugline_breakdown_htmlcontent : initialSluglineObject["slugline_breakdown_htmlcontent"],
                    slugline_heading : initialSluglineObject["slugline_heading"],
                    slugline_body : initialSluglineObject["slugline_body"],
                    date : new Date()
                    
                  }
                  tempArrayBreakDown.push(tempBrekdownObj);
                  sluglineTempObject["slugline_elements_breakdown_edit"] = tempArrayBreakDown;
                }

                // console.log("printing testing the content after testing",sluglineTempObject["slugline_elements_breakdown_edit"])
                // console.log("printing testing the content after testing",sluglineTempObject)
              }

              sluglineTempObject["slugline_elements_data"] = initialSluglineObject["slugline_elements_data"];
            }
            /*var elementsData = parentObject.checkSluglineElementsList(sceneId, sluglineId);//to get previous elements for the slugline
            sluglineTempObject["slugline_elements"] = elementsData;
            var elementsDataList = parentObject.checkSluglineElementsDataList(sceneId, sluglineId);//to get previous elements data list for the slugline
            sluglineTempObject["slugline_elements_data"] = elementsDataList;*/

            if (sluglineScript.location && isSlugline) {
              let locationName = sluglineScript.location.toLowerCase();
              // if (sluglineLocationTempArray.indexOf(locationName) === -1) {
              //   sluglineLocationTempArray.push(locationName);
              // }
              if (sceneTempLocationArray.indexOf(locationName) === -1) {
                sceneTempLocationArray.push(locationName);
              }
            }
            prevSluglineNumber = currentSluglineNumber;
          } else {
            // alert(blockType)
            var tempBodyTypeJson = {
              "div_id": divId,
              "class_name": domNodeObject.className,
              "offset_height": parseInt(domNodeObject.offsetHeight) + parseInt(marginHeight),
              "type": blockType,
              "lang": "en",
              "charset": "utf8",
              "dir": "ltr",
              "omitted": false,
              "locked": false,
              "revision": "",
              "content": {
                "en": encryptServiceObject.set(environment.wpsEncryptKey, domNodeObject.innerHTML)
              }
            };
            sluglineOffsetHeight += parseInt(domNodeObject.offsetHeight) + parseInt(marginHeight);
            if (blockType == "action" || blockType == "dialogue") {
              var selectedRevisionId = "";
              if (initialSluglineObject) {
                for (let [keyDiv, sluglineBodyObject] of Object.entries(initialSluglineObject['slugline_body'])) {
                  if (sluglineBodyObject['div_id'] == divId) {
                    //// console.log("div id matched");
                    selectedRevisionId = (sluglineBodyObject['revision'] != undefined ? sluglineBodyObject['revision'] : "");
                    break;
                  }
                }
              }
              //var selectedRevisionId = parentObject.checkDivSelectedRevisionIds(sceneId, sluglineId, divId);//to get previous revision id for the div
              if (selectedRevisionId) {
                tempBodyTypeJson.revision = selectedRevisionId;
              }
            }
            sluglineBodyTempArray.push(tempBodyTypeJson); //start
            if (blockType == "character") {
              // // console.log("Enter")
              let characterName = domNodeObject.innerHTML.replace(/(<([^>]+)>)/gi, "").toLowerCase();
              // // console.log("Printing CharacterName: ", characterName);
              if (!characterName.toLocaleLowerCase().includes('(v.o.)') && !characterName.toLocaleLowerCase().includes('(vo)')) {
                if (TempCharList.indexOf(characterName) === -1) {
                  TempCharList.push(characterName);

                  // TO CREATE CAST ID
                  let CharacterIndx = TempCharList.findIndex(t => t === characterName);
                  let CharacterId = CharacterIndx + 1;
                  TempWithCast.push({ "castId": CharacterId, "character": characterName })

                  // OLD CODE COMMENDE BY HARI 


                  // sceneTempCharacterArray.push({"castId": CharacterId, "character":characterName});

                }
                if (sluglineCharacterTempArray.indexOf(characterName) === -1) {
                  // console.log("Enter 2")
                  sluglineCharacterTempArray.push(characterName);
                  // console.log("Printing charecter name",characterName)
                }

                if (sceneTempCharecterArray.indexOf(characterName) == -1) {
                  sceneTempCharecterArray.push(characterName);
                  TempWithCast.map((y) => {
                    if (y.character == characterName) {
                      sceneTempCharacterArray.push(y);
                    }
                  })


                }


              }


            }

            if (blockType == "sl-synopsis") {
              sluglineSynopsisTempArray = tempBodyTypeJson;
            }
            else if (blockType == "note") {
              sluglineNotesTempArray = tempBodyTypeJson;
            }
          }
          sluglineHTMLTempString += domNodeObject.outerHTML;
        }
        sceneTitleHTMLTempString += domNodeObject.outerHTML;
      }
    });
    sluglineTempObject["slugline_body"] = sluglineBodyTempArray;
    if (initialSluglineObject) {
      //Strip html tags and check string
      initialSluglineObject['slugline_htmlcontent'] = encryptServiceObject.get(environment.wpsEncryptKey, initialSluglineObject['slugline_htmlcontent']);
      if (initialSluglineObject['slugline_htmlcontent'].replace(/<[^>]*>/g, '') !== sluglineHTMLTempString.replace(/<[^>]*>/g, '')) {
        console.log("Not equal 3");
        //Some content changed - Empty/Replace Breakdown html with Editor Html, elements, elementsData
        let encryptedHTML = encryptServiceObject.set(environment.wpsEncryptKey, sluglineHTMLTempString);
        sluglineTempObject["slugline_breakdown_htmlcontent"] = encryptedHTML;
        sluglineTempObject["slugline_shotdivisions_htmlcontent"] = encryptedHTML;
        this.updateScriptToNonscript(this.project_id, this.document_id, sceneId, sluglineTempObject["slugline_id"]);
        sluglineTempObject["shotdivisions_reset"] = "Y";
        if (sluglineTempObject["slugline_elements"].length > 0 || sluglineTempObject["slugline_elements_data"].length > 0) {
          sluglineTempObject["breakdown_reset"] = "Y";
          sluglineTempObject["slugline_elements_disp"] = [];
          sluglineTempObject["slugline_elements"] = [];
          sluglineTempObject["slugline_elements_data"] = [];


          // if (initialSluglineObject["slugline_elements_breakdown_edit"]) {
          //   sluglineTempObject["slugline_elements_breakdown_edit"] = initialSluglineObject["slugline_elements_breakdown_edit"].push(initialSluglineObject);
          //   sluglineTempObject["slugline_breakdown_content_changed"] = true;
          // } else {
          //   var tempArrayBreakDown = [];
          //   tempArrayBreakDown.push(initialSluglineObject);
          //   sluglineTempObject["slugline_elements_breakdown_edit"] = tempArrayBreakDown;
          //   sluglineTempObject["slugline_breakdown_content_changed"] = true;
          // }

          if (initialSluglineObject["slugline_elements_breakdown_edit"]) {

            // var tempArrayBreakDown = [];
            var tempBrekdownObj = {
              slugline_id : initialSluglineObject["slugline_id"],
              slugline_elements : initialSluglineObject["slugline_elements"],
              slugline_characters : initialSluglineObject["slugline_characters"],
              slugline_breakdown_htmlcontent : initialSluglineObject["slugline_breakdown_htmlcontent"],
              slugline_heading : initialSluglineObject["slugline_heading"],
              slugline_body : initialSluglineObject["slugline_body"]

            }

            // tempArrayBreakDown.push(tempBrekdownObj);
            sluglineTempObject["slugline_elements_breakdown_edit"].push(tempBrekdownObj);
            // sluglineTempObject["slugline_elements_breakdown_edit"] = initialSluglineObject["slugline_elements_breakdown_edit"].push(initialSluglineObject);
            sluglineTempObject["slugline_breakdown_content_changed"] = true;

          } else {

            var tempArrayBreakDown = [];
            var tempBrekdownObj = {
              slugline_id : initialSluglineObject["slugline_id"],
              slugline_elements : initialSluglineObject["slugline_elements"],
              slugline_characters : initialSluglineObject["slugline_characters"],
              slugline_breakdown_htmlcontent : initialSluglineObject["slugline_breakdown_htmlcontent"],
              slugline_heading : initialSluglineObject["slugline_heading"],
              slugline_body : initialSluglineObject["slugline_body"]
            }
            tempArrayBreakDown.push(tempBrekdownObj);
            sluglineTempObject["slugline_elements_breakdown_edit"] = tempArrayBreakDown;
            sluglineTempObject["slugline_breakdown_content_changed"] = true;
          }


        }
      } else {
        sluglineTempObject["slugline_breakdown_htmlcontent"] = initialSluglineObject["slugline_breakdown_htmlcontent"];//no encrypt for previous values
        sluglineTempObject["slugline_shotdivisions_htmlcontent"] = initialSluglineObject["slugline_shotdivisions_htmlcontent"];
      }
    } else {
      //new slugline inserted from editor.
      let encryptedHTML = encryptServiceObject.set(environment.wpsEncryptKey, sluglineHTMLTempString);
      sluglineTempObject["slugline_breakdown_htmlcontent"] = encryptedHTML;
      sluglineTempObject["slugline_shotdivisions_htmlcontent"] = encryptedHTML;
    }
    if (sluglineOffsetHeight > 0) {
      sluglineTempObject["slugline_pages"] = parentObject.calculatePageLines(sluglineOffsetHeight);
      sluglineTempObject["sl_offset_height"] = sluglineOffsetHeight;
    }
    sluglineTempObject["slugline_htmlcontent"] = encryptServiceObject.set(environment.wpsEncryptKey, sluglineHTMLTempString);
    sluglineTempObject["slugline_locations"] = sluglineLocationTempArray;
    sluglineTempObject["slugline_count"] = sluglineCountTempArray;
    sluglineTempObject["slugline_characters"] = sluglineCharacterTempArray;
    //// console.log(sluglineSynopsisTempArray);
    //// console.log(sluglineNotesTempArray);

    sluglineTempObject["slugline_synopsis"] = sluglineSynopsisTempArray;
    sluglineTempObject["slugline_notes"] = sluglineNotesTempArray;
    if (sluglineTempObject['slugline_id'] != '') {

      tempSluglineArray.push(sluglineTempObject);//insert previous slugline temp json top main json object
    }

    sceneTitleTempObject["scene_body"] = tempSluglineArray;
    sceneTitleTempObject["htmlcontent"] = encryptServiceObject.set(environment.wpsEncryptKey, sceneTitleHTMLTempString);
    sceneTitleTempObject["locations"] = sceneTempLocationArray;
    sceneTitleTempObject["characters"] = sceneTempCharacterArray;
    tempArray.push(sceneTitleTempObject);//insert previous sceneTitle / first sceneTitle temp json top main json object
    //// console.log(tempArray);
    finalJsonObject = tempArray;
    //this.scenesObject = finalJsonObject;
    this.generatedSceneJsonObject = finalJsonObject;
    //var currentHTMLString = quill.editor.root.innerHTML;
    // //// console.log(currentHTMLString);
  }

  /** Updating the shotdivisions script to non-script while editing the script */
  updateScriptToNonscript(project_id, document_id, scene_id, slugline_id) {
    console.log("Printing out side the",)
    this.shotdivisionsService.updateScriptToNonscript(project_id, document_id, scene_id, slugline_id)
      .subscribe(data => {
        //// console.log("updateScriptToNonscript: ", data);
      });
  }
  saveScenes() {
    const quill = this.editorInstance.quillEditor;
    //// console.log("Printing Wroking symtoms",quill)
    // return false;
    this.generateJsonObject(quill, this.EncryptService);
    //// console.log("DB Scene Object", this.scenesObject);
    //// console.log("Generated Scene Object", this.generatedSceneJsonObject);
    //// console.log(JSON.stringify(this.generatedSceneJsonObject));
    console.log("this is final output", this.EncryptService.get(environment.wpsEncryptKey, this.generatedSceneJsonObject[0].scene_body[0].slugline_breakdown_htmlcontent))
    // return false;
    this.contentChanged.emit(this.generatedSceneJsonObject);
  }

  checkSceneElementsList(sceneId) {
    let elementsData = [];
    if (this.scenesObject != undefined) {
      for (let [key, sceneObject] of Object.entries(this.scenesObject)) {
        if (sceneObject['scene_id'] == sceneId) {
          //// console.log("scene id matched");
          elementsData = sceneObject['elements'];
          break;
        }
      }
    }
    return elementsData;
  }

  getInitialSluglineObject(sceneId, sluglineId) {
    let returnSluglineObject: any = "";
    if (this.scenesObject != undefined) {
      for (let [key, sceneObject] of Object.entries(this.scenesObject)) {
        if (sceneObject['scene_id'] == sceneId) {
          //// console.log("scene id matched");
          for (let [keySlugline, sluglineObject] of Object.entries(sceneObject['scene_body'])) {
            if (sluglineObject['slugline_id'] == sluglineId) {
              returnSluglineObject = sluglineObject;
              break;
            }
          }
          break;
        }
      }
    }
    return returnSluglineObject;
  }

  checkSluglineElementsList(sceneId, sluglineId) {
    let elementsData = [];
    if (this.scenesObject != undefined) {
      for (let [key, sceneObject] of Object.entries(this.scenesObject)) {
        if (sceneObject['scene_id'] == sceneId) {
          //// console.log("scene id matched");
          for (let [keySlugline, sluglineObject] of Object.entries(sceneObject['scene_body'])) {
            if (sluglineObject['slugline_id'] == sluglineId) {
              elementsData = sluglineObject['slugline_elements'];
              break;
            }
          }
          break;
        }
      }
    }
    return elementsData;
  }

  checkSluglineElementsDataList(sceneId, sluglineId) {
    let elementsData = [];
    if (this.scenesObject != undefined) {
      for (let [key, sceneObject] of Object.entries(this.scenesObject)) {
        if (sceneObject['scene_id'] == sceneId) {
          //// console.log("scene id matched");
          for (let [keySlugline, sluglineObject] of Object.entries(sceneObject['scene_body'])) {
            if (sluglineObject['slugline_id'] == sluglineId) {
              elementsData = sluglineObject['slugline_elements_data'];
              break;
            }
          }
          break;
        }
      }
    }
    return elementsData;
  }

  checkDivSelectedRevisionIds(sceneId, sluglineId, divId) {
    let selectedRevisionId = "";
    if (this.scenesObject != undefined) {
      for (let [key, sceneObject] of Object.entries(this.scenesObject)) {
        if (sceneObject['scene_id'] == sceneId) {
          //// console.log("scene id matched");
          for (let [keySlugline, sluglineObject] of Object.entries(sceneObject['scene_body'])) {
            if (sluglineObject['slugline_id'] == sluglineId) {
              //// console.log("slugline id matched");
              for (let [keyDiv, sluglineBodyObject] of Object.entries(sluglineObject['slugline_body'])) {
                if (sluglineBodyObject['div_id'] == divId) {
                  //// console.log("div id matched");
                  selectedRevisionId = (sluglineBodyObject['revision'] != undefined ? sluglineBodyObject['revision'] : "");
                  break;
                }
              }
              break;
            }
          }
          break;
        }
      }
    }
    return selectedRevisionId;
  }

  static onKeyDown(range, context, quillEditor) {
    return !this.isPopupOpen;
    /*
    if (StoryeditorComponent.isPopupOpen) {
      //StoryeditorComponent.nextItem(quillEditor);
      return false;
    } else {
      return true;
    }
    */
  }

  static onKeyUp(range, context, quillEditor) {

    return !this.isPopupOpen;
    /*
    if (StoryeditorComponent.isPopupOpen) {
      //StoryeditorComponent.prevItem(quillEditor);
      return false;
    } else {
      return true;
    }
    */
  }

  static onKeyTab(range, context, quillEditor) {
    var format = context.format,
      isEmpty = context.empty,
      suffix = context.suffix,
      currentBlot = StoryeditorComponent.getCurrentFormat(format),
      nextBlot = null;

    var node = StoryeditorComponent.getCurrentBlot(quillEditor, range.index);

    // console.log("Console . log Printing tab statement",currentBlot)
    // StoryeditorComponent.checkScriptFormat(quillEditor, 'onKeyTab');

    switch (currentBlot) {
      case StoryeditorComponent.BlotTypes.action.name:
        nextBlot = StoryeditorComponent.BlotTypes.character.name;
        break;

      case StoryeditorComponent.BlotTypes.character.name:
        nextBlot = StoryeditorComponent.BlotTypes[isEmpty ? 'transition' : 'Parenthetical'].name;
        break;

      case StoryeditorComponent.BlotTypes.dialogue.name:
        nextBlot = StoryeditorComponent.BlotTypes.Parenthetical.name;
        break;

      case StoryeditorComponent.BlotTypes.Parenthetical.name:
        nextBlot = StoryeditorComponent.BlotTypes.dialogue.name;
        break;

      case StoryeditorComponent.BlotTypes.transition.name:
        nextBlot = StoryeditorComponent.BlotTypes.slugline.name;
        break;

      case StoryeditorComponent.BlotTypes.slugline.name:
        nextBlot = StoryeditorComponent.BlotTypes.action.name;
        break;
    }
    // //// console.log("Next==>" + next);
    if (nextBlot !== null) {
      if (isEmpty) {
        StoryeditorComponent.changeScriptFormat(quillEditor, nextBlot);
      } else {
        StoryeditorComponent.currentBlot = nextBlot;
        StoryeditorComponent.insertEmbed(quillEditor, node, nextBlot, true);
      }
    }
  }
  static onKeyEnter(range, context, quillEditor) {
    // // console.log("Printing popuo open",StoryeditorComponent.isPopupOpen)
    if (StoryeditorComponent.isPopupOpen) {
      // console.log("On key enter Function")
      //StoryeditorComponent.selectItem(quillEditor);
      return false;
    }
    else {
      // this.closePopupListOutside();
      // StoryeditorComponent.closePopupListOut();   
      // alert('Enter')
      // return 
      var format = context.format,
        isEmpty = context.empty,
        suffix = context.suffix,
        currentBlot = StoryeditorComponent.getCurrentFormat(format),
        nextBlot = null,
        removeExtraPar = !suffix || suffix && suffix.trim() === '',
        popupType;
      this.checkingSluglineStatus = false;
      var tempSlugNumber = 0;
      quillEditor.editor.scroll.children.map(data => {
        if (JSON.parse(localStorage.getItem('user')).subscription_type) {
          if (JSON.parse(localStorage.getItem('user')).subscription_type == "Shortflim") {
            if (data.domNode.className == "divblottype_0") {
              if (data.domNode.dataset.slugline >= 14 || tempSlugNumber == 14) {
                StoryeditorComponent.popupTypes.BlotTypes.values = StoryeditorComponent.PopupBlotTypesTemp;
                StoryeditorComponent.PopupBlotTypes = StoryeditorComponent.PopupBlotTypesTemp;
                tempSlugNumber++;
                StoryeditorComponent.checkingSluglineStatus = true;
              } else if (data.domNode.dataset.slugline < 14) {
                StoryeditorComponent.popupTypes.BlotTypes.values = StoryeditorComponent.PopupBlotTypesTempOne;
                StoryeditorComponent.PopupBlotTypes = StoryeditorComponent.PopupBlotTypesTempOne;
                StoryeditorComponent.checkingSluglineStatus = false;
              }
            }
          }
        }
      });
      // alert(StoryeditorComponent.checkingSluglineStatus)
      if (isEmpty) {
        // console.log("Prinring is Empty")
        if (currentBlot === StoryeditorComponent.BlotTypes.slugline.name) {
          StoryeditorComponent.showPopup(quillEditor, StoryeditorComponent.popupTypes.SluglineType);
        } else if (currentBlot !== StoryeditorComponent.BlotTypes.scenetitle.name) {
          // console.log("Detailing orking",StoryeditorComponent.popupTypes.BlotTypes)
          //nextBlot = StoryeditorComponent.BlotTypes.slugline.name;
          StoryeditorComponent.showPopup(quillEditor, StoryeditorComponent.popupTypes.BlotTypes);
          // StoryeditorComponent.popupTypes.BlotTypes.values = StoryeditorComponent.PopupBlotTypes;

        }
      } else {
        var node = StoryeditorComponent.getCurrentBlot(quillEditor, range.index);

        // console.log("node==>",currentBlot);
        //// console.log(node);
        if (currentBlot === StoryeditorComponent.BlotTypes.slugline.name) {
          // console.log("Prinring is Slugline name not Empty",node)
          var nextPopup = StoryeditorComponent.getNextPopup(quillEditor, node);
          // console.log("Printing nextPopup in enter",nextPopup)
          if (nextPopup) {
            // console.log("Printing Popup Types",nextPopup)

            // alert("enter")
            if (nextPopup != 'Location') {
              StoryeditorComponent.showPopup(quillEditor, StoryeditorComponent.popupTypes[nextPopup]);
            }
          } else {
            nextBlot = StoryeditorComponent.BlotTypes.action.name;
            // console.log("Prinring is Slugline name Empty",nextBlot)
            // // console.log("Prinring is Slugline name currentBlot",currentBlot)
            StoryeditorComponent.currentBlot = currentBlot;
            StoryeditorComponent.insertEmbed(quillEditor, node, nextBlot, true);
          }
        } else {
          // console.log("test",currentBlot)
          switch (currentBlot) {

            case StoryeditorComponent.BlotTypes.scenetitle.name:
              // alert(123)
              nextBlot = StoryeditorComponent.BlotTypes.slugline.name;
              popupType = StoryeditorComponent.popupTypes.SluglineType.name;
              // console.log("Printing nexblotr",nextBlot,"Slugline type value",popupType)
              break;

            case StoryeditorComponent.BlotTypes.note.name:
              nextBlot = StoryeditorComponent.BlotTypes.slugline.name;
              popupType = StoryeditorComponent.popupTypes.SluglineType.name;
              break;

            case StoryeditorComponent.BlotTypes["sc-synopsis"].name:
              // alert(2)
              if (!StoryeditorComponent.checkingSluglineStatus) {
                nextBlot = StoryeditorComponent.BlotTypes.slugline.name;
                popupType = StoryeditorComponent.popupTypes.SluglineType.name;
                break;
              } else {
                return
              }
            case StoryeditorComponent.BlotTypes["sl-synopsis"].name:
              if (!StoryeditorComponent.checkingSluglineStatus) {
                nextBlot = StoryeditorComponent.BlotTypes.slugline.name;
                popupType = StoryeditorComponent.popupTypes.SluglineType.name;
                break;
              } else {
                return;
              }
            case StoryeditorComponent.BlotTypes.character.name:
              // alert("charecter")
              StoryeditorComponent.hidePopup();
              nextBlot = StoryeditorComponent.BlotTypes.dialogue.name;
              break;

            case StoryeditorComponent.BlotTypes.dialogue.name:
              nextBlot = StoryeditorComponent.BlotTypes.action.name;
              break;

            case StoryeditorComponent.BlotTypes.Parenthetical.name:
              nextBlot = StoryeditorComponent.BlotTypes.dialogue.name;
              break;

            case StoryeditorComponent.BlotTypes.transition.name:
              if (!StoryeditorComponent.checkingSluglineStatus) {
                nextBlot = StoryeditorComponent.BlotTypes.slugline.name;
                popupType = StoryeditorComponent.popupTypes.SluglineType.name;
                break;
              } else {
                return;
              }

            case StoryeditorComponent.BlotTypes.action.name:
              var prefix = context.prefix;
              if (StoryeditorComponent.isTransition(prefix)) {
                StoryeditorComponent.changeScriptFormat(quillEditor, StoryeditorComponent.BlotTypes.transition.name);
                if (prefix.match(/fade out/gi)) {
                  nextBlot = StoryeditorComponent.BlotTypes.action.name;
                } else {
                  nextBlot = StoryeditorComponent.BlotTypes.slugline.name;
                  popupType = StoryeditorComponent.popupTypes.SluglineType.name;
                }
              } else {
                nextBlot = StoryeditorComponent.BlotTypes.action.name;
              }
              nextBlot = StoryeditorComponent.BlotTypes.action.name;
              break;

            default:
              nextBlot = StoryeditorComponent.BlotTypes.action.name;
              break;
          }

          //// console.log("Next==>" + nextBlot);
          //// console.log("popupType==>" + popupType);
          StoryeditorComponent.currentBlot = nextBlot;
          StoryeditorComponent.insertEmbed(quillEditor, node, nextBlot, true);
          // console.log("Printing insert",popupType)
          if (popupType) {
            // // console.log("Enter showPopup==>" + popupType);
            StoryeditorComponent.showPopup(quillEditor, StoryeditorComponent.popupTypes[popupType]);
          }
        }
      }
    }
  }

  static showPopup = function (quillEditor, popup, searchTerm = '', startPos = '') {
    //// console.log(popup);
    var popupType = popup ? popup.name : null;
    //// console.log(popupType);
    if (!popupType) {
      return;
    }
    //// console.log("isPopupOpen==>" + StoryeditorComponent.isPopupOpen);
    // alert("Enter Poup List 1")
    //// console.log("popupType==>" + StoryeditorComponent.popupInfo.popupType);
    // console.log("StoryeditorComponent.isPopupOpen",StoryeditorComponent.isPopupOpen)
    // console.log("StoryeditorComponent.popupInfo.popupType",StoryeditorComponent.popupInfo.popupType)
    // console.log("popupType",popupType)
    // console.log("StoryeditorComponent.popupInfo",StoryeditorComponent.popupInfo)
    if (!StoryeditorComponent.isPopupOpen || StoryeditorComponent.isPopupOpen && StoryeditorComponent.popupInfo.popupType !== popupType) {
      // alert("Enter Poup List 2")
      StoryeditorComponent.popupInfo.startPos = (startPos !== undefined && startPos != "") ? startPos : StoryeditorComponent.cursorPos;
      StoryeditorComponent.popupInfo.popupType = popupType;
      // // console.log("Details of the popup")
      StoryeditorComponent.popupSource(quillEditor, searchTerm ? searchTerm : '', popupType);
    }
    // StoryeditorComponent.hidePopup();
    //// console.log("showPopup function called===cursorPos=>" + StoryeditorComponent.cursorPos);
    //// console.log("showPopup function called===startPospassed=>" + startPos);
    //// console.log("showPopup function called==>" + StoryeditorComponent.popupInfo.startPos);
    return;
  };

  static getNextPopup = function (quillEditor, node) {
    if (!node) {
      return null;
    }
    //// console.log("getBlotType==>" + StoryeditorComponent.getBlotType(node));
    var val = StoryeditorComponent.processNodeValue(quillEditor, node),
      hasVal = val && val.trim().length > 1;
    //// console.log(val);
    //// console.log(hasVal);
    // // console.log("Printing node",node)
    // // console.log("normol value",val.trim())
    // // console.log("Printing hasvalue",hasVal)
    // // console.log("Printing blot types",StoryeditorComponent.getBlotType(node))
    // if(StoryeditorComponent.nextPopupValue != StoryeditorComponent.getBlotType(node)){
    //   alert(1)
    //   StoryeditorComponent.nextPopupValue = StoryeditorComponent.getBlotType(node)
    //   StoryeditorComponent.nextPopupTesting = true;
    // }
    switch (StoryeditorComponent.getBlotType(node)) {
      case StoryeditorComponent.BlotTypes.slugline.value:
        StoryeditorComponent.nextPopupValue = StoryeditorComponent.getBlotType(node)
        // console.log("Enter slugline")
        // console.log("Check value",StoryeditorComponent.hasDayTime(node))
        if (!StoryeditorComponent.hasSluglineType(node)) {
          return 'SluglineType';
        } else if (!StoryeditorComponent.hasLocation(node)) {
          return 'Location';
        } else if (!StoryeditorComponent.hasDayTime(node)) {
          return 'DayTime';
        }
        return null;

      case StoryeditorComponent.BlotTypes.character.value:
        // console.log("Enter charecter")
        StoryeditorComponent.nextPopupValue = StoryeditorComponent.getBlotType(node)
        if (!hasVal) {
          return 'Character';
        } else if (!StoryeditorComponent.hasCharacterAp(node)) {
          return 'CharAp';
        }
        return null;
      case StoryeditorComponent.BlotTypes.transition.value:
        StoryeditorComponent.nextPopupValue = StoryeditorComponent.getBlotType(node)
        // console.log("Enter transition")
        if (!hasVal) {
          return 'Transition';
        }
        return null;
      case StoryeditorComponent.BlotTypes.scenetitle.value:
        // console.log("Sceen titile Entry")
        if (StoryeditorComponent.nextPopupValue != StoryeditorComponent.getBlotType(node)) {
          // console.log("Priinting Empty1",StoryeditorComponent.nextPopupValue)
          // console.log("Priinting Empty2",StoryeditorComponent.getBlotType(node))
          // alert(2)
          // StoryeditorComponent.nextPopupTesting = false;
          // StoryeditorComponent.nextPopupValue = '';
          StoryeditorComponent.nextPopupValue = StoryeditorComponent.getBlotType(node)
          return "selectionScenetitile";
        }
      // case StoryeditorComponent.BlotTypes.slugline.value:
      //   return "Empty2";
      // case StoryeditorComponent.BlotTypes.action.value:
      //   if(val.length){

      //   }
      //   return "Empty3"


    }
    // console.log("Enter Outside")
    return null;
  };
  // StoryeditorComponent.BlotTypes = {
  //   scenetitle: { value: 6, name: 'scenetitle', shortkey: 'T', description: 'Scene Title' },
  //   slugline: { value: 0, name: 'slugline', shortkey: 'S', description: 'Slugline' },
  //   // extrsslugline: { value: 9, name: 'extraslugline', shortkey: 'w', description: 'ExtraSlugline' },
  //   action: { value: 1, name: 'action', shortkey: 'A', description: 'Action' },
  //   character: { value: 2, name: 'character', shortkey: 'C', description: 'Character' },
  //   Parenthetical: { value: 3, name: 'Parenthetical', shortkey: 'P', description: 'Parenthetical' },
  //   dialogue: { value: 4, name: 'dialogue', shortkey: 'D', description: 'Dialogue' },
  //   transition: { value: 5, name: 'transition', shortkey: 'R', description: 'Transition' },
  //   note: { value: 7, name: 'note', shortkey: 'N', description: 'Notes' },
  //   synopsis: { value: 8, name: 'synopsis', shortkey: 'Y', description: 'Synopsis' }
  // };
  static checkScriptFormat(quillEditor, type, withSelect = false) {
    // console.log('checkScriptFormat==>' + type);
    if (StoryeditorComponent.isProcessPopup) {
      // console.log('isProcessPopup==>' + type);
      return;
    }
    StoryeditorComponent.isProcessPopup = true;
    var textAfter, offset, nextPopup,
      node = StoryeditorComponent.setCursorPosition(quillEditor, withSelect);
    //// console.log(node);
    // console.log("Printing node via script format",node)
    if (node) {
      var blotType = StoryeditorComponent.getBlotType(node);
      //// console.log(blotType);
      //// console.log("isFirstTime==>", StoryeditorComponent.isFirstTime);
      if (blotType === StoryeditorComponent.BlotTypes.slugline.value && quillEditor.scroll.children.length === 1) {
        $(".ql-scenetitle").click();
      }
      else if (blotType !== StoryeditorComponent.BlotTypes.slugline.value && blotType !== StoryeditorComponent.BlotTypes.scenetitle.value && quillEditor.scroll.children.length === 1) {
        $(".ql-scenetitle").click();
      }
      else if (blotType !== StoryeditorComponent.BlotTypes.slugline.value && blotType !== StoryeditorComponent.BlotTypes.scenetitle.value && quillEditor.scroll.children.length === 2) {
        var prevNode = node.prev;
        //// console.log("prevNode", prevNode);
        if (prevNode != null) {
          var prevBlot = StoryeditorComponent.getBlotType(prevNode);
          if (prevBlot != StoryeditorComponent.BlotTypes.slugline.value) {
            //// console.log("Prev no slugline blot, delete current blot and insert scene title blot");
            $(".ql-slugline").click();
          }
        }
      }
      StoryeditorComponent.hidePopupList();
      //if is first slugline
      if (StoryeditorComponent.isFirstTime && quillEditor.scroll.children.length === 1 && StoryeditorComponent.getNodeValue(quillEditor, node).trim() === '' && blotType !== StoryeditorComponent.BlotTypes.slugline.value) {
        StoryeditorComponent.isFirstTime = false;
        if (StoryeditorComponent.isPopupOpen) {
          StoryeditorComponent.hidePopupList();
          //// console.log('close popup');
        }
        node = StoryeditorComponent.changeScriptFormat(quillEditor, StoryeditorComponent.BlotTypes.scenetitle.name);
        offset = node.offset();
        nextPopup = StoryeditorComponent.popupTypes.SluglineType.name;
        //// console.log("first slugline==>" + nextPopup);
      }
      var cursorParId = node ? node.domNode.id : 0;
      //// console.log(cursorParId);
      if (StoryeditorComponent.isPopupOpen) {
        //// console.log("inside loop");
        var startPos = StoryeditorComponent.popupInfo.startPos;
        node = StoryeditorComponent.getCurrentBlot(quillEditor, startPos);
        var startParId = node ? node.domNode.id : null,
          popupType = StoryeditorComponent.popupInfo.popupType;
        if ((!startParId || startParId && cursorParId !== startParId) || (StoryeditorComponent.popupTypes[popupType].BlotTypes !== blotType)) {
          StoryeditorComponent.hidePopupList();
        }
        else {
          textAfter = quillEditor.editor.getText(startPos, StoryeditorComponent.cursorPos - startPos);
          // // console.log("Printing lastv  testing details",popupType)
          StoryeditorComponent.popupSource(quillEditor, textAfter, popupType);
        }
      }
      else {
        // node = StoryeditorComponent.getCurrentBlot(quillEditor, startPos);
        // // console.log("outside loop",node);
        // // console.log("outside loop",quillEditor);
        nextPopup = StoryeditorComponent.getNextPopup(quillEditor, node);
        var offset1 = node.offset();
        var characterText = "";
        // // console.log("outside loop==>" + nextPopup );
        if (type === 'onTextChange' && quillEditor.scroll.children.length > 1) {
          if (blotType === StoryeditorComponent.BlotTypes.transition.value || blotType === StoryeditorComponent.BlotTypes.slugline.value && nextPopup === StoryeditorComponent.popupTypes.SluglineType.name || blotType === StoryeditorComponent.BlotTypes.character.value && nextPopup === StoryeditorComponent.popupTypes.Character.name) {
            offset = offset1;
          }
          else if (blotType === StoryeditorComponent.BlotTypes.scenetitle.value || blotType === StoryeditorComponent.BlotTypes.action.value || blotType === StoryeditorComponent.BlotTypes.dialogue.value || blotType === StoryeditorComponent.BlotTypes.Parenthetical.value || blotType === StoryeditorComponent.BlotTypes.note.value || blotType === StoryeditorComponent.BlotTypes.synopsis.value) {
            // console.log("test 1")
            StoryeditorComponent.closePopupList();
          }
          else {
            var hasSpaceBefore,
              val = StoryeditorComponent.getNodeValue(quillEditor, node),
              prevText = quillEditor.editor.getText(offset1, StoryeditorComponent.cursorPos - offset1);

            //// console.log(val);
            if (blotType === StoryeditorComponent.BlotTypes.slugline.value && nextPopup) {
              //onSpaceLineAdded
              var hasLineBefore = prevText.match(/ -(\s)*$/);
              if (hasLineBefore) {
                if (!prevText.match(/ - $/)) {
                  StoryeditorComponent.setSluglineHeader(quillEditor, node, prevText.replace(/ -(\s)*$/, ' - '));
                }
                offset = StoryeditorComponent.cursorPos;
              }
              if (!offset) {
                //onKeySpaceAdded
                hasSpaceBefore = prevText.match(/ $/);
                var isEmpty = val.trim() === '';
                if (hasSpaceBefore) {
                  if (isEmpty) {
                    var index = StoryeditorComponent.cursorPos, l = node.length();
                    if (l === 0) {// remove the space
                      //// console.log("deleteText called==>");
                      quillEditor.editor.deleteText(StoryeditorComponent.cursorPos - 1, 1, Quill.sources.API);
                    } else { //range is selected so remove all the selected  text
                      StoryeditorComponent.setNodeValue(quillEditor, node, '');
                      index = index - l;
                    }
                    StoryeditorComponent.setSelection(quillEditor, index);
                    offset = StoryeditorComponent.cursorPos;
                  } else {
                    if (nextPopup === StoryeditorComponent.popupTypes.Location.name) {
                      offset = StoryeditorComponent.cursorPos;
                    }
                  }
                }
              }
            } else if (blotType === StoryeditorComponent.BlotTypes.character.value && nextPopup === StoryeditorComponent.popupTypes.CharAp.name) {
              //onSpaceParAdded
              hasSpaceBefore = prevText.match(/(\s)*\($/);
              characterText = "";
              if (hasSpaceBefore) {
                offset = StoryeditorComponent.cursorPos - 1;
              } else {
                nextPopup = StoryeditorComponent.popupTypes.Character.name;
                offset = StoryeditorComponent.cursorPos;
                characterText = prevText;
              }
            } else if (blotType === StoryeditorComponent.BlotTypes.action.value) {
              //onDot
              if (prevText.match(/(int|ext)(\.)$/gi)) {
                node = StoryeditorComponent.changeScriptFormat(quillEditor, StoryeditorComponent.BlotTypes.slugline.name);
                StoryeditorComponent.setSluglineHeader(quillEditor, node, val);
                nextPopup = StoryeditorComponent.popupTypes.Location.name;
                offset = StoryeditorComponent.cursorPos;
              }
            }
          }
        }
        else if (quillEditor.scroll.children.length <= 1) {
          // console.log("test 2")
          StoryeditorComponent.closePopupList();
        }
        else if (type === 'onCustomKey') {
          if (StoryeditorComponent.getNodeValue(quillEditor, node) === '' && nextPopup) {
            offset = StoryeditorComponent.cursorPos;
          }
        } else if (type === 'onSelectionChange') {
          offset = StoryeditorComponent.cursorPos;
        }
      }
      // console.log('offset nextpopup type', nextPopup);
      if (offset !== undefined && nextPopup) {
        textAfter = quillEditor.editor.getText(offset, StoryeditorComponent.cursorPos - offset);
        // console.log('show popup ' + nextPopup + ' at ' + offset);

        let isCharAp: boolean = nextPopup === StoryeditorComponent.popupTypes.CharAp.name;
        // // console.log("Printing popup details 789",isCharAp)     
        if (isCharAp && textAfter.includes('(')) {
          // // console.log("Printing popup Details 1",nextPopup)
          StoryeditorComponent.showPopup(quillEditor, StoryeditorComponent.popupTypes[nextPopup], (textAfter ? textAfter : characterText), offset);
        }
        else if (!isCharAp) {
          // // console.log("Printing popup Details 2",nextPopup)
          StoryeditorComponent.showPopup(quillEditor, StoryeditorComponent.popupTypes[nextPopup], (textAfter ? textAfter : characterText), offset);
        }
      }
    }
    StoryeditorComponent.isProcessPopup = false;
    StoryeditorComponent.hidePopupList();
    StoryeditorComponent.autosetSluglineNumbers(quillEditor);
  }

  static showPopupList = function () {
    //// console.log("showPopupList called");
    //this.popupContainer.style.visibility = 'hidden';
    //this.popupContainer.style.display = '';
    //this.setpopupContainerPosition();
    //this.setIsOpen(true);
    /*const slides = document.getElementsByClassName('ql-mention-list-container');

    for (let i = 0; i < slides.length; i++) {
      const slide = slides[i] as HTMLElement;
      //slide.style.visibility = "visible";
    }*/
  };
  static checkoutside: boolean = false;
  static closePopupList = function () {
    /*const slides = document.getElementsByClassName('ql-mention-list-container');
    
    for (let i = 0; i < slides.length; i++) {
        const slide = slides[i] as HTMLElement;
        slide.style.visibility = "hidden";
    }*/
    // var data = document.getElementsByClassName('selected')
    // // console.log("Printing data variable",data)s
    $(".ql-mention-list-item").removeClass("selected");
    // return false;
    // console.log('Printing gtesting files')
    StoryeditorComponent.isProcessPopup = false;
    // StoryeditorComponent.checkoutside = true;
    $(".ql-mention-list-container").css("visibility", "hidden");
    $(".ql-mention-list-container").hide();
  };

  static closePopupListOut = function () {
    /*const slides = document.getElementsByClassName('ql-mention-list-container');
    
    for (let i = 0; i < slides.length; i++) {
        const slide = slides[i] as HTMLElement;
        slide.style.visibility = "hidden";
    }*/
    // alert("Click outside");
    var data = document.getElementsByClassName('selected');
    // console.log("Printing data variable data",data.length)
    // console.log("Printing data variable ",data)
    // return false;
    if (data.length > 0) {
      // alert("Functiontwo"+data.length)
      StoryeditorComponent.checkoutside = true;
      // alert(true)
    } else if (StoryeditorComponent.checkOutsideTesting && data.length == 0) {
      // alert(false)
      StoryeditorComponent.checkoutside = false;
    }
    // // console.log('Printing gtesting files')
    StoryeditorComponent.isProcessPopup = false;
    $(".ql-mention-list-item").removeClass("selected");
    $(".ql-mention-list-container").css("visibility", "hidden");
    $(".ql-mention-list-container").hide();
    // this.modules.onSelect();
  };

  static hidePopupList = function () {
    //// console.log("hidePopupList called");
    //StoryeditorComponent.popupInfo.popupType = null;
    //StoryeditorComponent.popupInfo.startPos = null;
    //StoryeditorComponent.popupInfo.itemIndex = null;
    /*const slides = document.getElementsByClassName('ql-mention-list-container');

    for (let i = 0; i < slides.length; i++) {
      const slide = slides[i] as HTMLElement;
      //slide.style.visibility = "hidden";
    }*/
    //document.getElementsByClassName("ql-mention-list-container")[0].style.visibility = "hidden";
    //this.popupContainer.style.display = 'none';
    //this.setIsOpen(false);
  };
  static insertEmbed = function (quillEditor, node, format, removeExtraPar) {
    var _this = StoryeditorComponent;
    // // console.log("Insert Embed function()==>" + format);
    var index = _this.getSelection(quillEditor, _this.cursorPos);

    if (_this.isPopupOpen) {
      _this.hidePopupList();
    }

    if (quillEditor.scroll.children.length === 1 && StoryeditorComponent.getNodeValue(quillEditor, node) === '') {
      //// console.log("hide popup condition");
      // console.log("test 4")
      StoryeditorComponent.closePopupList();
      return false;
    }

    var value = true;
    quillEditor.insertEmbed(index, format, value, Quill.sources.API);

    if (removeExtraPar) {
      quillEditor.deleteText(index + 2, 1, Quill.sources.API);
    }

    index = index + 1;

    if (format === StoryeditorComponent.BlotTypes.slugline.name) {
      _this.autosetSluglineNumbers(quillEditor);
    }

    if (format === StoryeditorComponent.BlotTypes.scenetitle.name) {
      _this.autosetSluglineNumbers(quillEditor);
    }

    if (!removeExtraPar) {
      _this.getCurrentBlot(quillEditor, index).changeId();
    }

    _this.setSelection(quillEditor, index);
    _this.setCursorPosition(quillEditor, true, index);
  }
  static autosetSluglineNumbers = function (quillEditor, renumber = '') {

    // // console.log('ScriptingModule.prototype.autosetSluglineNumbers');
    var _this = StoryeditorComponent;
    var isLocked, isLockedFirst;
    if (renumber) {//sort based on numbers
      isLocked = _this.isScriptLockedFirst;
      if (isLocked) {
        _this.isScriptLockedFirst = false;
      }
      StoryeditorComponent.setNumericalSluglineNumbers(quillEditor);
      if (isLocked) {
        _this.isScriptLockedFirst = true;
      }
    } else if (_this.isScriptLockedFirst) {
      StoryeditorComponent.setAlphaNumericalSluglineNumbers(quillEditor);
    } else {
      StoryeditorComponent.setNumericalSluglineNumbers(quillEditor);
    }
  };

  static setNumericalSluglineNumbers = function (quillEditor) {
    // // console.log('setNumericalSluglineNumbers');
    /*if (_this.isScriptLockedFirst) {
        return;
    }*/
    var changed = false;
    StoryeditorComponent.processEmptySluglineNumber(quillEditor, function (node, s, sn) {
      if (!s || s && (s.n !== sn || s.b || s.a)) {
        changed = true;
        //// console.log("setNumericalSluglineNumbers function called===>" + sn);
        StoryeditorComponent.setSlugline(node, sn);
      }
    });
    if (changed) {
      StoryeditorComponent.sluglineNumbersChanged = true;
    }
  }
  static setAlphaNumericalSluglineNumbers = function (quillEditor) {
    var _this = StoryeditorComponent;
    if (!_this.isScriptLockedFirst) {
      return;
    }
    //// console.log('setNumericalSluglineNumbers');
    var node, i = 0, j = -1,
      ch = quillEditor.scroll.children,
      l = ch && ch.length > 0 ? ch.length : 0, prev;
    if (l > 0) {
      var unnumbered = [], numbered = [], el;
      while ((node = (i === 0 ? ch.head : node.next)) && i < l) {
        //// console.log('i: '+i);
        if (!node) {
          break;
        }
        if (_this.getBlotType(node) === _this.BlotTypes.slugline.value || _this.getBlotType(node) === _this.BlotTypes.scenetitle.value) {
          j++;
          var s = _this.getSluglineNumber(node.domNode, node);
          if (!s || s && (s.n === undefined || s.n === null)) {//if there is no slugline upfront start them with 1
            el = { node: node, pos: j };
            el.prev = prev ? prev : null;
            unnumbered.push(el);
          } else {
            prev = s.n;
            var exists = false;
            for (var k = 0, kl = numbered.length; k < kl; k++) {
              el = numbered[k];
              if (el.n === prev) {
                exists = true;
                el.pos = j;
                numbered[k] = process(el, s);
                break;
              }
            }
            if (!exists) {
              el = { n: prev, pos: j };
              numbered.push(process(el, s));
            }

            function process(el, s) {
              if (s.a) {
                var val = getCharFromSlugline(s.a);
                //keep only max
                el.maxLetter = el.maxLetter === undefined ? val : (el.maxLetter > val ? el.maxLetter : val);
              }
              return el;
            }
          }
        }
        i++;
      }
      var ul = unnumbered && unnumbered.length > 0 ? unnumbered.length : 0, nullScMaxLetter;
      if (ul > 0) {
        var nl = numbered && numbered.length > 0 ? numbered.length : 0, lastIncremented;
        if (nl > 0) {
          var lastN = numbered[nl - 1], lastPos = lastN.pos,
            lasUn = unnumbered.filter(function (item) {
              return item.prev === lastN.n && item.pos > lastPos;
            }),
            hasLastItem = lasUn && lasUn.length > 0 && (lastPos === (j - lasUn.length));

          for (i = 0; i < ul; i++) {
            var el = unnumbered[i],
              prev = el.prev;
            if (prev) {
              if (lastIncremented) {
                StoryeditorComponent.setSlugline(el.node, (++lastIncremented).toString());
                //el.node.setSlugline((++lastIncremented).toString());
              } else {
                for (var j = 0; j < nl; j++) {
                  var sc = numbered[j];
                  if (sc.n === prev) {
                    if (hasLastItem && el.pos > lastPos) {//prev is last element -> increment slugline number
                      lastIncremented = prev + 1;
                      StoryeditorComponent.setSlugline(el.node, (lastIncremented).toString());
                      //el.node.setSlugline(lastIncremented.toString());
                    } else {
                      var maxLetter = sc.maxLetter === undefined ? 0 : (sc.maxLetter + 1);
                      StoryeditorComponent.setSlugline(el.node, getSluglineWithChar(prev, maxLetter));
                      //el.node.setSlugline(getSluglineWithChar(prev, maxLetter));//prefserve after
                      numbered[j].maxLetter = maxLetter;
                    }
                    break;
                  }
                }
              }
            } else {//there is no prev elements in front of first numbered
              nullScMaxLetter = nullScMaxLetter === undefined ? 0 : (nullScMaxLetter + 1);
              var sn = numbered.length > 0 ? (numbered[0].n - 1) : 1;
              StoryeditorComponent.setSlugline(el.node, getSluglineWithChar(0, nullScMaxLetter));
              //el.node.setSlugline(getSluglineWithChar(0, nullScMaxLetter));//prefserve after
            }
          }
        } else {//order alphabetically
          for (i = 0; i < ul; i++) {
            var el = unnumbered[i];
            StoryeditorComponent.setSlugline(el.node, (i + 1));
            //el.node.setSlugline(i + 1);
          }
        }
      }
    }

    function getSluglineWithChar(slugline, letter) {
      return slugline.toString() + String.fromCharCode('A'.charCodeAt(0) + letter);
    }

    function getCharFromSlugline(slugline) {
      return slugline.toUpperCase().charCodeAt(0) - 'A'.charCodeAt(0);
    }
  }
  static hasMissingSluglineNumbers = function (_this) {
    var hasEmpty = false;
    StoryeditorComponent.processEmptySluglineNumber(_this, function (node, s) {
      if (!s) {
        hasEmpty = true;
        return true;
      }
      return false;
    });
    return hasEmpty;
  }

  static processEmptySluglineNumber = function (_this, next) {
    // // console.log("processEmptySluglineNumber function called==>");
    var name_s = "false";


    if ((localStorage.getItem("documentType") && localStorage.getItem("documentType") == "0") || !localStorage.getItem("documentType")) {
      var node, i = 0, j = 0, k = 0,
        ch = _this.editor.scroll.children,
        l = ch && ch.length > 0 ? ch.length : 0;
      var parentSceneNumber;
      if (l > 0) {
        while ((node = (i === 0 ? ch.head : node.next)) && i < l) {
          if (!node) {
            break;
          }
          var extraSluglineNumber;
          //// console.log(node);
          if (StoryeditorComponent.getBlotType(node) === StoryeditorComponent.BlotTypes.slugline.value && parentSceneNumber != "" && parentSceneNumber != undefined) {
            var s = StoryeditorComponent.getSluglineNumber(node.domNode, node), sn;
            sn = j + 1;
            //// console.log("Parent Scene Numbering==>", parentSceneNumber, "Slugline Numbering==>", sn);
            node.domNode.setAttribute("data-sceneslugnumber", parentSceneNumber + "." + sn);//scene slugline number - 1.1,2.2 - concat scene number and slugline number
            node.domNode.removeAttribute("data-scenetitle");
            node.domNode.dataset.sceneslugnumber = parentSceneNumber + "." + sn;
            if (next(node, s, sn)) {
              break;
            }
            j++;
          } else if (StoryeditorComponent.getBlotType(node) === StoryeditorComponent.BlotTypes.scenetitle.value) {
            var s = StoryeditorComponent.getSluglineNumber(node.domNode, node), sn;
            sn = k + 1;
            parentSceneNumber = sn;
            node.domNode.removeAttribute("data-sceneslugnumber");
            node.domNode.removeAttribute("data-slugline");
            if (next(node, s, sn)) {
              break;
            }
            k++;
          } else {
            node.domNode.removeAttribute("data-scenetitle");
            node.domNode.removeAttribute("data-sceneslugnumber");
            node.domNode.removeAttribute("data-slugline");
          }
          i++;
        }
      }
    } else if (localStorage.getItem("documentType") == "1") {
      var node, i = 0, j = 0, k = 0,
        ch = _this.editor.scroll.children,
        l = ch && ch.length > 0 ? ch.length : 0;
      var parentSceneNumber;
      var numberingContent;
      var charecterNumbering = 1;
      var colapseNumbering = false;
      var subcharecterContent = 1;

      if (l > 0) {
        while ((node = (i === 0 ? ch.head : node.next)) && i < l) {
          if (!node) {
            break;
          }
          if (StoryeditorComponent.getBlotType(node) === StoryeditorComponent.BlotTypes.slugline.value && parentSceneNumber != "" && parentSceneNumber != undefined) {
            var s = StoryeditorComponent.getSluglineNumber(node.domNode, node), sn;
            sn = j + 1;
            console.log("Printing j testing", j)
            if (numberingContent == true) {
              node.domNode.setAttribute("data-sceneslugnumber", parentSceneNumber);//scene slugline number - 1.1,2.2 - concat scene number and slugline number
              node.domNode.removeAttribute("data-scenetitle");
              node.domNode.dataset.sceneslugnumber = parentSceneNumber;
              numberingContent = false;
            } else if (numberingContent == false) {
              if (charecterNumbering > 26) {
                charecterNumbering = 1;
                colapseNumbering = true;
              }
              var character = String.fromCharCode(96 + charecterNumbering);
              if (colapseNumbering) {
                if (subcharecterContent > 26) {
                  subcharecterContent = 1;
                  charecterNumbering++;
                }
                var subCharecter = String.fromCharCode(96 + subcharecterContent);
                node.domNode.setAttribute("data-sceneslugnumber", parentSceneNumber + character + subCharecter);//scene slugline number - 1.1,2.2 - concat scene number and slugline number
                node.domNode.dataset.sceneslugnumber = parentSceneNumber + character + subCharecter;
                subcharecterContent++;
              } else if (!colapseNumbering) {
                node.domNode.setAttribute("data-sceneslugnumber", parentSceneNumber + character);//scene slugline number - 1.1,2.2 - concat scene number and slugline number
                node.domNode.dataset.sceneslugnumber = parentSceneNumber + character;
                charecterNumbering++;
              }
              node.domNode.removeAttribute("data-scenetitle");
              // numberingContent = false;
            }
            if (next(node, s, sn)) {
              break;
            }
            j++;
          } else if (StoryeditorComponent.getBlotType(node) === StoryeditorComponent.BlotTypes.scenetitle.value) {
            var s = StoryeditorComponent.getSluglineNumber(node.domNode, node), sn;
            // a,b,c numbering
            numberingContent = true;
            charecterNumbering = 1;
            // numbering vaeriables end
            sn = k + 1;
            parentSceneNumber = sn;
            console.log("Scene Log", parentSceneNumber)
            //// console.log("Parent Scene Numbering==>", parentSceneNumber, "Slugline Numbering==>", sn);
            node.domNode.removeAttribute("data-sceneslugnumber");
            node.domNode.removeAttribute("data-slugline");
            if (next(node, s, sn)) {
              break;
            }
            k++;
          } else {
            node.domNode.removeAttribute("data-scenetitle");
            node.domNode.removeAttribute("data-sceneslugnumber");
            node.domNode.removeAttribute("data-slugline");
          }
          i++;
        }
      }
    }
  }
  static getSluglineNumber = function (domNode, node) {
    var dataNumber;
    if (StoryeditorComponent.getBlotType(node) === StoryeditorComponent.BlotTypes.slugline.value) {
      dataNumber = domNode.dataset.slugline;
    } else if (StoryeditorComponent.getBlotType(node) === StoryeditorComponent.BlotTypes.scenetitle.value) {
      dataNumber = domNode.dataset.scenetitle;
    }

    if (!dataNumber) {
      return null;
    }

    var m = dataNumber.match(/\d+/);
    if (m) {
      var ns = m[0], index = m.index, n, a, b;
      if (index > 0) {
        b = dataNumber.substring(0, index - 1);
      }
      if (index + 1 < dataNumber.length) {
        a = dataNumber.substring(index + ns.length);
      }
      n = parseInt(ns, 10);
      if (n !== null || n !== undefined) {
        var res = { n: n, a: "", b: "" };
        if (a) {
          res.a = a;
        }
        if (b) {
          res.b = b;
        }
        return res;
      }
    }

    return null;
  }

  static setSlugline = function (node, value) {
    var name;
    if (StoryeditorComponent.getBlotType(node) === StoryeditorComponent.BlotTypes.slugline.value) {
      name = 'data-slugline';
    } else if (StoryeditorComponent.getBlotType(node) === StoryeditorComponent.BlotTypes.scenetitle.value) {
      name = 'data-scenetitle';
    }
    var prop = value ? value : node.getAttribute(name),
      pl = prop ? prop.toString().toLowerCase() : null;

    if (StoryeditorComponent.getBlotType(node) === StoryeditorComponent.BlotTypes.slugline.value) {
      //if (pl && pl !== '' && pl !== 'null' && StoryeditorComponent.currentBlot === StoryeditorComponent.BlotTypes.slugline.value) {
      if (pl && pl !== '' && pl !== 'null') {
        node.domNode.setAttribute(name, prop);
        node.domNode.dataset.slugline = prop;
      } else {
        node.domNode.removeAttribute(name);
        delete node.domNode.dataset.slugline;
      }
    } else if (StoryeditorComponent.getBlotType(node) === StoryeditorComponent.BlotTypes.scenetitle.value) {
      //if (pl && pl !== '' && pl !== 'null' && StoryeditorComponent.currentBlot === StoryeditorComponent.BlotTypes.scenetitle.value) {
      if (pl && pl !== '' && pl !== 'null') {
        node.domNode.setAttribute(name, prop);
        node.domNode.dataset.scenetitle = prop;
      } else {
        node.domNode.removeAttribute(name);
        delete node.domNode.dataset.scenetitle;
      }
    }
  }
  static getItemData = function () {
    return StoryeditorComponent.popupListData[StoryeditorComponent.popupInfo.itemIndex];
  };
  static selectItem = function (quillEditor, value) {
    // console.log("this is scene finding",value)
    // return false;
    var _this = StoryeditorComponent;
    //// console.log('selectItem function ()==>' + value);
    //// console.log('current cursorPos==>' + _this.cursorPos);
    var item;
    // value = null;
    if (value === undefined) {
      try {
        // alert("testing");
        item = _this.getItemData();
        // console.log('item',item);
        value = item ? item.value : null;
      } catch (e) {

      }
    }

    if (value == null) {
      return;
    }

    var l = value && value.length > 0 ? value.length : 0;
    // console.log("Printin test value",l)
    //// console.log(l);
    // return false;
    if (l) {
      var node = _this.getCurrentBlot(quillEditor, _this.cursorPos);
      // console.log('node',node);
      if (!node) {
        _this.hidePopupList();
      } else {
        //// console.log(node);
        //// console.log(node.length());
        //// console.log("startBlot==>" + quillEditor.getIndex(node) + "<==popupInfo.startPos=>" + _this.popupInfo.startPos + "<==cursorPos=>" + _this.cursorPos);
        //// console.log(StoryeditorComponent.popupInfo.popupType);
        var nextBlot = node.next;
        var startBlot = quillEditor.getIndex(node),
          startPos = _this.popupInfo.startPos,
          //startPos = 0,
          textBeforePopup = quillEditor.getText(startBlot, startPos - startBlot).trim(),
          textAfterPopup = quillEditor.getText(_this.cursorPos, startBlot + node.length() - _this.cursorPos).trim();
        // // console.log("Printing after popup value",textAfterPopup)
        // // console.log("Printing after After popu",textAfterPopup)
        //// console.log("popupTypeName==>" + _this.popupInfo.popupType + "<==textBeforePopup=>" + textBeforePopup + "<==textAfterPopup=>" + textAfterPopup);
        // // console.log("Get Select Popuop type name",_this.popupInfo.popupType)
        // // console.log("Get Select Popuop type name",textBeforePopup + StoryeditorComponent.LineSep + value + StoryeditorComponent.LineSep + textAfterPopup)
        // alert(value + StoryeditorComponent.LineSep + textBeforePopup)
        // return 
        // // console.log("printing slug;ine info",node)
        // console.log("printing slug;ine info",_this.popupInfo.popupType)
        switch (_this.popupInfo.popupType) {
          case _this.popupTypes.SluglineType.name:
            if (!node.domNode.sluglineInfo || node.domNode.sluglineInfo.location.length > 0) {
              // alert('Enter1')
              _this.setSluglineHeader(quillEditor, node, value + StoryeditorComponent.LineSep + textBeforePopup, true);
            } else if (!node.domNode.sluglineInfo || node.domNode.sluglineInfo.location.length == 0) {
              // alert("Enter 2")
              _this.setSluglineHeader(quillEditor, node, (textBeforePopup ? (textBeforePopup + ' ') : '') + value + ' ' + textAfterPopup);
            }
            break;
          case _this.popupTypes.Location.name:
            // // console.log("Get Select Popuop type name",textBeforePopup + StoryeditorComponent.LineSep + value + StoryeditorComponent.LineSep + textAfterPopup)

            _this.setSluglineHeader(quillEditor, node, textBeforePopup + StoryeditorComponent.LineSep + value + StoryeditorComponent.LineSep + textAfterPopup);
            break;
          case _this.popupTypes.DayTime.name:
            // alert("create next blot");
            _this.setSluglineHeader(quillEditor, node, textBeforePopup + StoryeditorComponent.LineSep + value);
            _this.insertEmbed(quillEditor, node, StoryeditorComponent.BlotTypes.action.name, true);//create next blot
            break;
          case _this.popupTypes.Character.name:
            // alert("charecter")
            _this.setCharactersLine(quillEditor, node, value);
            _this.insertEmbed(quillEditor, node, StoryeditorComponent.BlotTypes.dialogue.name, true);//create next blot
            break;
          case _this.popupTypes.CharAp.name:
            // alert("charecter Ap")
            _this.setCharactersLine(quillEditor, node, textBeforePopup + ' ' + value + (textAfterPopup ? (' ' + textAfterPopup) : ''));
            break;
          case _this.popupTypes.Transition.name:
            _this.setNodeValue(quillEditor, node, value);
            _this.hidePopupList();
            if (nextBlot === null) {
              var isFadeOut = value.match(/fade out/gi);
              _this.insertEmbed(quillEditor, node, (isFadeOut ? _this.BlotTypes.action : _this.BlotTypes.slugline).name, true);
              if (!isFadeOut) {
                _this.showPopup(quillEditor, StoryeditorComponent.popupTypes.BlotTypes);
              }
            }
            break;
          case _this.popupTypes.BlotTypes.name:
            _this.hidePopupList();
            if (!item) {
              // alert("synop yes")
              /*//// console.log(_this.popupInfo.popupType);
             //// console.log(_this.popupTypes);
             //// console.log(value);*/
              // console.log("printing value of",_this.popupInfo.popupType)
              var blotTypeArray = _this.popupTypes[_this.popupInfo.popupType].values;
              Object.keys(blotTypeArray).forEach(key => {
                if (blotTypeArray[key].value === value) {
                  item = blotTypeArray[key];
                }
              });
            }
            if (item) {
              // alert("synop no")
              // console.log("====>",item)
              //// console.log(item);
              node = _this.changeScriptFormat(quillEditor, item.value.toLowerCase());
            }
            break;
        }
      }
    }
  };

  static setSluglineHeader = function (quillEditor, node, text, withoutSlugtype = false) {
    var sluglineInfo = StoryeditorComponent.getSluglineHeadingInfo(text);
    var val = '';
    if (sluglineInfo.sluglineType) {
      val = sluglineInfo.sluglineType + ' ';
    }
    if (sluglineInfo.location && !withoutSlugtype) {
      val += sluglineInfo.location + StoryeditorComponent.LineSep;
    }
    else if (withoutSlugtype) {
      val += sluglineInfo.location;
    }

    if (sluglineInfo.dayTime) {
      val += sluglineInfo.exactTime;
    }
    if (sluglineInfo.sluglineScript) {
      StoryeditorComponent.setSlugline(node, sluglineInfo.sluglineScript);
    }

    StoryeditorComponent.setNodeValue(quillEditor, node, val);
    return sluglineInfo
  };

  static setCharactersLine = function (quillEditor, node, text) {
    var sluglineInfo = StoryeditorComponent.getCharactersInfo(text);
    var val = '';
    if (sluglineInfo.charText) {
      val = sluglineInfo.charText;
    }

    if (sluglineInfo.characterAp) {
      val += ' ' + sluglineInfo.characterAp;
    }

    StoryeditorComponent.setNodeValue(quillEditor, node, val);
  };

  static hasSluglineType = function (node) {
    return StoryeditorComponent.hasSluglineInfoProp(node, 'sluglineType');
  };

  static getSluglineType = function (node) {
    StoryeditorComponent.getSluglineInfoProp(node, 'sluglineType');
  };

  static hasLocation = function (node) {
    return StoryeditorComponent.hasSluglineInfoProp(node, 'location');
  };

  static getLocation = function (node) {
    return StoryeditorComponent.getSluglineInfoProp(node, 'location');
  };

  static hasDayTime = function (node) {
    var val = StoryeditorComponent.getSluglineInfoProp(node, 'dayTime');
    return val ? true : false;
  };

  static getDayTime = function (node) {
    return StoryeditorComponent.getSluglineInfoProp(node, 'exactTime');
  };

  static hasCharacter = function (node) {
    return StoryeditorComponent.hasSluglineInfoProp(node, 'charText');
  };

  static getCharacter = function (node) {
    return StoryeditorComponent.getSluglineInfoProp(node, 'character');
  };

  static hasCharacterAp = function (node) {
    return StoryeditorComponent.hasSluglineInfoProp(node, 'characterAp');
  };

  static getCharacterAp = function (node) {
    return StoryeditorComponent.getSluglineInfoProp(node, 'characterAp');
  };

  static setSluglineInfoProp = function (node, prop, value) {
    if (!node.domNode.sluglineInfo) {
      node.domNode.sluglineInfo = {};
    }
    node.domNode.sluglineInfo[prop] = value;
  };


  static hasSluglineInfoProp = function (node, prop) {
    var val = StoryeditorComponent.getSluglineInfoProp(node, prop);
    // // console.log("Printing slugline type value",val)
    return val && val.length > 1 ? true : false;
  };

  static getSluglineInfoProp = function (node, prop) {
    var sluglineInfo = node.domNode.sluglineInfo;
    //// console.log(node);
    // // console.log("Priinting slugline info",sluglineInfo)
    //var sluglineInfo;
    if (!sluglineInfo) {
      return false;
    }
    return sluglineInfo[prop];
  };

  static popupSource(quillEditor, searchTerm, popupType) {
    // // console.log("Limited Details")
    var popupTypes = StoryeditorComponent.popupTypes[popupType];
    /*//// console.log("popupType==>" + popupType);
    //// console.log(StoryeditorComponent.popupTypes);
    //// console.log(popupTypes);*/
    // console.log("Printing search handler",searchTerm)
    var renderList = StoryeditorComponent.popupHandler;
    // // console.log('renderList',renderList);
    if (popupTypes) {
      if (popupType === StoryeditorComponent.popupTypes.Character.name) {
        popupTypes.values = StoryeditorComponent.getCharacters(quillEditor);
      } else if (popupType === StoryeditorComponent.popupTypes.Location.name) {
        popupTypes.values = StoryeditorComponent.getLocations(quillEditor);
      }
      // console.log("Printing  Detailing from hari",popupTypes.values)
      var values = popupTypes.values ? popupTypes.values.map(function (val) {
        return typeof (val) === 'string' ? { value: val } : val;
      }) : [];
      // console.log("Printing  Detailing from hari",values)
      // return false;
      //var values = popupTypes.values;
      StoryeditorComponent.popupListData = values;
      //// console.log(values);
      if (searchTerm && searchTerm.length > 0) {
        searchTerm = searchTerm.trim();
        // alert(true);
        // // console.log("Printing Details",searchTerm)
        var matches = [], val, v, match,
          exp = new RegExp('^' + StoryeditorComponent.escapeRegexp(searchTerm), 'gi');
        // // console.log("Regular Expression",exp)
        // console.log("Popup values",values)
        for (var i = 0; i < values.length; i++) {
          val = values[i];
          v = val.value;
          match = v.match(exp);
          if (match) {
            // // console.log("printing value",match)
            var m = match[0];
            val.text = "<strong>" + m + "</strong>" + (v.length > m.length ? v.substring(m.length) : '');
            matches.push(val);
            // // console.log("matches array",matches)
          }
        }
        // console.log("Array values inside",matches)
        // console.log("Array values inside search term",searchTerm)
        renderList(matches, searchTerm);
      } else {
        // alert(false)
        // // console.log("Array values inside 12",values)
        // values = [];
        // // console.log("Array values inside 12",values)
        // // console.log("Array values inside 12",searchTerm)

        renderList(values, searchTerm);
      }
      var node = StoryeditorComponent.getCurrentBlot(quillEditor, StoryeditorComponent.cursorPos);
      //// console.log(node);
      // // console.log("printing testing purpose",node)
      //// console.log($(".ql-mention-list-container"));
      var popupHeight = $(".ql-mention-list-container")[0].clientHeight;
      // alert("Popup height1"+popupHeight)
      var topPos = node.domNode.offsetTop - popupHeight - 10;
      // alert("Popup height2"+topPos)
      var mentionCharPos = quillEditor.getBounds(StoryeditorComponent.cursorPos);
      // alert("Popup height3"+mentionCharPos)
      // // console.log("Popup object",mentionCharPos)
      var leftPos = node.domNode.offsetLeft;
      $(".ql-mention-list-container").css("top", topPos + "px");
      $(".ql-mention-list-container").css("left", mentionCharPos.left + "px");
      // var tempData = searchTerm.toUpperCase();
      // var popupDocument = popupTypes.values.includes(tempData)
      // if(popupDocument){
      //   StoryeditorComponent.hidePopup();
      // }
      // // console.log("Printing esult at the timing",popupDocument)

    }
  }

  static escapeRegexp(queryToEscape) {
    // console.log("Printing escape testing",queryToEscape)
    return queryToEscape.replace(/([.?*+^$[\]\\(){}|-])/g, '\\$1');
  }

  static getLocations(quillEditor) {
    //// console.log('getLocations');
    var list = [], location, _this = this;
    quillEditor.editor.scroll.children.forEach(function (node) {
      if (StoryeditorComponent.getBlotType(node) === StoryeditorComponent.BlotTypes.slugline.value && StoryeditorComponent.selectedNode.domNode.id !== node.domNode.id) {
        StoryeditorComponent.processNodeValue(quillEditor, node);
        location = StoryeditorComponent.getLocation(node);
        if (location) {
          if (list.indexOf(location) === -1) {
            list.push(location);
          }
        }
      }
    });
    return list;
  };

  static getCharacters(quillEditor) {
    //// console.log('getCharacters');
    var list = [], _this = this, characters, l;
    quillEditor.editor.scroll.children.forEach(function (node) {
      if (StoryeditorComponent.getBlotType(node) === StoryeditorComponent.BlotTypes.character.value && StoryeditorComponent.selectedNode.domNode.id !== node.domNode.id) {
        StoryeditorComponent.processNodeValue(quillEditor, node);
        characters = StoryeditorComponent.getCharacter(node);
        l = characters && characters.length > 0 ? characters.length : 0;
        if (l > 0) {
          for (var i = 0; i < l; i++) {
            var c = characters[i];
            if (c && list.indexOf(c) === -1) {
              list.push(c);
            }
          }
        }
      }
    });
    return list;
  };
  static countOccurrences(str, regex) {
    if (!regex.global) {
      throw new Error('Please set flag /g of regex');
    }
    return (str.match(regex) || []).length;
  }

  static getMatch(str, regex) {
    if (str) {
      try {
        if (StoryeditorComponent.countOccurrences(str, regex) > 0) {
          return regex.exec(str);
        }
        return null;

      } catch (e) {
        //// console.log(e);
        return null;
      }
    }
    return null;
  }
  static escapeRegexChars(str) {
    return str.replace(/([.?*+^$[\]\\(){}|-])/g, '\\$1');
    //return str;
  }
  static getWordMatch(str, word) {
    var exp;
    try {
      var t = StoryeditorComponent.escapeRegexChars(word);
      if (t[t.length - 1] === '.') {
        t = t.substring(0, t.length - 1);
      }
      exp = new RegExp('\\b' + t + '\\b', 'gi');
    } catch (e) {
      //// console.log(e);
    }
    return exp && str && word ? StoryeditorComponent.getMatch(str, exp) : null;
  }

  static getSluglineHeadingInfo(name) {
    //// console.log("getSluglineHeadingInfo==>" + name);
    var result = { sluglineScript: "", sluglineType: "", dayTime: "", location: "", exactTime: "" };
    if (name === '') { return result; }
    var s = name.toLowerCase().trim().replace('\t', '').replace('\n', '').replace('  ', ' ').replace(/â€”/g, '-').replace(/â€“/, '-').replace(/--/, '-').replace(/\t/g, ' ').replace(/\u00A0/g, ' ').replace(/â€™/g, '\'').replace(/\((.*?)\)/, '').trim().replace(/-$/, '').trim();
    //check if day is sep by ', '
    for (var prop in StoryeditorComponent.ListsDayTime) {
      var l = StoryeditorComponent.ListsDayTime[prop];
      for (var j = 0, m = l.length; j < m; j++) {
        var t = l[j].t, el1 = ', ' + t;
        if (s.indexOf(el1) !== -1) {
          s = s.replace(el1, StoryeditorComponent.LineSep + ' ' + t);
        }
      }
    }

    s = s.split('-');
    for (var i = s.length - 1; i >= 0; i--) {
      if (s[i].trim() === '') {
        s.splice(i, 1);
      }
    }

    var firstpart = s.length > 0 ? s[0].trim() : '';
    if (firstpart.length > 0) {
      //check if contains slugline number in front
      var match = StoryeditorComponent.getMatch(firstpart, /^[0-9]+[A-z]*(\.|\s)/g);
      if (match) {
        result.sluglineScript = match[0].trim();
        firstpart = firstpart.replace(match[0], '').trim();
      }
    }

    var k, el, prevType = null;//todo get from prev slugline
    if (s.length > 0) {
      var st = StoryeditorComponent.getSluglineTypeService(firstpart.trim());
      result.sluglineType = StoryeditorComponent.getSluglineByType(st.v);
      var tlin = st.t.trim();
      if (tlin === '') {
        s.splice(0, 1);
      }
      else {
        s[0] = tlin;
      }

      var time = [], location = [], timeAdded = false, newt;
      for (k = s.length - 1; k >= 0; k--) {
        s[k] = s[k].trim();
        el = s[k];
        if (el !== '') {
          newt = StoryeditorComponent.getDayTimeService(el.toLowerCase(), prevType);
          if (k > 0 && !timeAdded && (newt.r !== 0 || newt.r === 0 && newt.isContinuous)) {
            //if (k > 0 && (newt.r !== 0 || newt.r === 0 && newt.isContinuous)) {
            time.push(newt);
            timeAdded = true;
          } else {
            location.push(el);
          }
        }
      }
      var templ = (timeAdded ? location.reverse() : s).join(StoryeditorComponent.LineSep).trim().replace(/,$/, '').trim().toUpperCase();

      var lt = time.length, tempt;
      if (lt > 0) {
        for (k = 0; k < lt; k++) {
          el = time[k];
          if (el.v !== 0) {
            result.dayTime = el;
            break;
          } else {
            tempt = el;
          }
        }
        if (!result.dayTime && tempt) {
          result.dayTime = tempt;
        }
      }

      if (!result.dayTime) {
        var sd = templ.split('. '), ld = sd.length;
        if (ld > 1) {
          newt = StoryeditorComponent.getDayTimeService(sd[ld - 1].toLowerCase(), prevType);
          if (newt.r !== 0 || newt.r === 0 && newt.isContinuous) {
            result.dayTime = newt;
            sd.splice(ld - 1, 1);
            templ = sd.join('. ').trim();
          }
        }
      }

      if (templ) {
        result.location = templ.trim().toUpperCase();
      }

      if (result.dayTime) {
        result.exactTime = s.join(StoryeditorComponent.LineSep).replace(new RegExp('^' + result.location + StoryeditorComponent.LineSep, 'gi'), '');
      }
      //// console.log(result);
      return result;
    }
  }

  static getDayTimeService(lt, prevType) {
    var val = StoryeditorComponent.getTimeTypeService(lt, StoryeditorComponent.ListsDayTime.listDay, 3, false); // day list
    if (val.r === 0) {
      val = StoryeditorComponent.getTimeTypeService(lt, StoryeditorComponent.ListsDayTime.listNight, 9, false);
    } // night list
    if (val.r === 0) {
      val = StoryeditorComponent.getTimeTypeService(lt, StoryeditorComponent.ListsDayTime.listCont, prevType, true);
    }//continuous list
    return val;
  }

  static getTimeTypeService(lt, list, val, isCont) {
    for (var j = 0, lj = list.length; j < lj; j++) {
      var t = list[j].t, v = list[j].v;
      if (t) {
        var match = StoryeditorComponent.getWordMatch(lt, t);
        if (match) {
          return { r: val, v: v ? v : val, isContinuous: isCont };
        }
      }
    }
    return { r: 0 };
  }

  static getSluglineByType(type) {
    switch (type) {
      case 1: return 'INT.';
      case 2: return 'INT/EXT.';
      case 3: return 'EXT.';
      case 4: return 'EXT/INT.';
    }
    return ''
  }

  static getCharactersInfo(c) {
    var result = { characterAp: "", charText: "", character: [] };
    if (!c || c === '') {
      return;
    }
    var charAp = c.match(/\((.*?)\)(\s)*$/gi);
    if (charAp) {
      result.characterAp = charAp[0];
    }
    c = c.replace(/\((.*?)\)/g, "").replace(/\[(.*?)\]/g, "").replace(/\:/g, "").trim().replace(/ and /gi, ' and ').trim();
    if (c !== '') {
      result.charText = c;
      if (c.indexOf('\/') !== -1) {
        processSplit('\/');
      }
      if (c.indexOf('|') !== -1) {
        processSplit('|');
      }
      if (c.indexOf(' and ') !== -1) {
        processSplit(' and ');
      }
      else {
        if (result.characterAp == "(V.O.)" || result.characterAp.toLocaleLowerCase() == "(vo)") {
          addChar(c, false);
        }
        else {
          addChar(c, true);
        }

      }

      function processSplit(s1) {
        var ls = c.split(s1);
        for (var x = 0; x < ls.length; x++) {
          addChar(ls[x], true);
        }
      }

      function addChar(c, pushIntoArray) {
        c = c ? c.trim().toUpperCase() : null;
        if (c) {
          if (!result.character) {
            result.character = [];
          }
          if (pushIntoArray) {
            result.character.push(c);
          }
        }
      }
    }
    return result;
  }
  static isTransition(name) {
    for (var j = 0, lj = StoryeditorComponent.Transitions.length; j < lj; j++) {
      if (StoryeditorComponent.getMatch(name, new RegExp('^' + StoryeditorComponent.Transitions[j].replace(':', '').replace('.', '') + '(:|\.)?$', 'gi'))) return true;
    }
    return false;
  }

  static getSluglineTypeService(lt) {
    for (var j = 0, lj = StoryeditorComponent.ListTypes.length; j < lj; j++) {
      var el = StoryeditorComponent.ListTypes[j];
      var t = el.t;
      var sub = 0;
      if (lt.indexOf(t + '/') === 0) {
        sub = t.length + 1;
      }
      else if (lt.indexOf(t) === 0) {
        sub = t.length;
      }
      if (sub > 0) {
        return { v: el.v, t: lt.substring(sub, lt.length) };
      }
    }
    return { v: 0, t: lt };
  }

  static getBlotType(node) {
    //// console.log("getBlotType==>", node);
    if (node != null && node.domNode) {
      var blotType = StoryeditorComponent.BlotTypes[StoryeditorComponent.getCurrentFormat(node.formats())];
      // // console.log("Printing blotType",blotType)
      return blotType ? blotType.value : null;
    }
    else {
      return null;
    }
  }

  static setNodeValue = function (quillEditor, node, value) {
    var index = node.offset();
    quillEditor.editor.deleteText(index, node.length() - 1, Quill.sources.API);
    quillEditor.editor.insertText(index, value, Quill.sources.API);
    if (!value || value === '') {
      delete node.domNode.sluglineInfo;
    }
    StoryeditorComponent.setSelection(quillEditor, index + value.length);
    //// console.log('setNodeValue: index: ' + index + '; value: ' + value);
  };

  static getNodeValue = function (quillEditor, node) {
    try {
      return quillEditor.getText(node.offset(), node.length() - 1);
    } catch (e) {
      return '';
    }
  };

  static processNodeValue = function (quillEditor, node) {
    var domNode = node.domNode,
      text = StoryeditorComponent.getNodeValue(quillEditor, node),
      blotType = StoryeditorComponent.getBlotType(node);
    //// console.log("processNodeValue===>");
    //// console.log(domNode);
    //// console.log("text===>");
    //// console.log(text);
    //// console.log("blotType===>");
    //// console.log(blotType);
    if (blotType === StoryeditorComponent.BlotTypes.slugline.value) {
      domNode.sluglineInfo = StoryeditorComponent.getSluglineHeadingInfo(text);
    } else if (blotType === StoryeditorComponent.BlotTypes.character.value) {
      domNode.sluglineInfo = StoryeditorComponent.getCharactersInfo(text);
    } else {
      delete domNode.sluglineInfo;
    }

    return StoryeditorComponent.getNodeValue(quillEditor, node);
  };


  static changeScriptFormat = function (quillEditor, format, source = '') {
    //// console.log("getting scene titile")
    //// console.log('changeScriptFormat: ' + format);
    quillEditor.format(format, true, source ? source : Quill.sources.USER);
    StoryeditorComponent.autosetSluglineNumbers(quillEditor);
    //// console.log("cuureent scene posotion",StoryeditorComponent.cursorPos)
    StoryeditorComponent.setSelection(quillEditor, StoryeditorComponent.cursorPos);
    return StoryeditorComponent.getCurrentBlot(quillEditor, StoryeditorComponent.cursorPos);
  };

  static getCurrentFormat(format) {
    // // console.log("getting p",format)
    for (var p in format) {
      // // console.log("Printing p",p)
      var type = p ? format[p] : null, el = type ? StoryeditorComponent.BlotTypes[p] : null;
      if (el) {
        return el.name;
      }
    }
    return null;
  }

  static getContentLength(quillEditor) {
    return quillEditor.getLength() - 1;
  };

  static setSelection(quillEditor, index) {
    //// console.log("getting scene nuber thirds fun()")
    quillEditor.setSelection(index, 0, Quill.sources.API);
    StoryeditorComponent.cursorPos = index;
    quillEditor.scrollIntoView();
    //// console.log('setSelection==>setting cursorPos==>: ' + index);
  };

  static getSelection = function (quillEditor, atBegining = 0) {
    //// console.log(quillEditor);
    var index = (quillEditor.getSelection() || {}).index;
    if (index === undefined) {
      index = atBegining ? 0 : StoryeditorComponent.getContentLength(quillEditor);
      quillEditor.setSelection(index, 0, Quill.sources.SILENT);
    }
    //// console.log('getSelection: ' + index);
    return index;
  };

  static getCurrentBlot = function (quillEditor, index) {
    var node = quillEditor.editor.scroll.children.find(index != null && index !== undefined ? index : StoryeditorComponent.getSelection(quillEditor, 0));
    //// console.log('getCurrentBlot: ');
    //// console.log(node);
    // // console.log("Enter the shoo locations",node)
    return node ? node[0] : null;
  };

  static setCursorPosition = function (quillEditor, withSelect = false, cursorPos = '') {
    // return false;
    //// console.log(quillEditor);
    //// console.log('setCursorPosition');
    //// console.log(StoryeditorComponent.selectedNode);
    var prevSelectedId = StoryeditorComponent.selectedNode ? StoryeditorComponent.selectedNode.domNode.id : null;
    //// console.log('prevSelectedId');
    //// console.log(prevSelectedId);
    // // console.log("Printing Cursor Position",StoryeditorComponent.cursorPos)
    // // console.log("Printing Cursor Position at the time",StoryeditorComponent.getSelection(quillEditor, StoryeditorComponent.cursorPos))
    // return false
    StoryeditorComponent.cursorPos = cursorPos ? cursorPos : (StoryeditorComponent.cursorPos ? StoryeditorComponent.getSelection(quillEditor, StoryeditorComponent.cursorPos) : StoryeditorComponent.cursorPos);
    StoryeditorComponent.selectedNode = StoryeditorComponent.getCurrentBlot(quillEditor, StoryeditorComponent.cursorPos);

    if (withSelect) {
      var cursorParId = StoryeditorComponent.selectedNode.domNode.id;
      //// console.log('cursorParId');
      //// console.log(cursorParId);
      if (prevSelectedId !== cursorParId) {
        StoryeditorComponent.selectBlock(quillEditor, StoryeditorComponent.selectedNode, 0);
      }
    }
    // // console.log("StoryeditorComponent.cursorPos",StoryeditorComponent.cursorPos)
    // // console.log("StoryeditorComponent.selectedNode",StoryeditorComponent.selectedNode)
    return StoryeditorComponent.selectedNode;
  }

  static selectBlock = function (quillEditor, id, dif) {
    //// console.log('selectBlock' )
    var node, index, selected, prev, i = 0,
      ch = quillEditor.editor.scroll.children,
      l = ch && ch.length > 0 ? ch.length : 0;
    if (l > 0) {
      while ((node = (i === 0 ? ch.head : node.next)) && i < l) {
        if (!node) {
          break;
        }
        if (index !== undefined && index === i) {
          i++;
          continue;
        }
        if (node.id === id) {
          if (dif !== 0) {
            index = i + dif;
            if (index < l && index >= 0) {
              selected = dif < 0 ? prev : node.next;
              //StoryeditorComponent.unselect(node);
            }
          }
          if (!selected) {
            selected = node;
          }
          //StoryeditorComponent.select(node);
        } else {
          if (dif < 0) {
            prev = node;
          }//keep track of prev
          //StoryeditorComponent.unselect(node);
        }
        i++;
      }
    }
  }

  openrevision(contentId: any) {

    const revmodal = this.modalService.open(RevisionModalComponent, { ariaLabelledBy: 'modal-basic-title', centered: true });
    revmodal.componentInstance.dialogueid = contentId;
    revmodal.result.then((result) => {
      // console.log("Printing result",result)
      //// console.log(result);
      //   if(result == "added") {
      //     //this.getAllProjects();
      //   }
    }, (reason) => {
      //// console.log('Err!', reason);
    });
  }

  public onFileOpenClick(): void {

    document.getElementById('open_FDX').click();
  }

  public onFileChange(e: any): void {
    //this.EditorComponent.fileImportSelected(ImportJson);
    // debugger
    this.fileImportSelected.emit(e);
    var ImportJson = "";
    if (e.target.files[0]) {
      this.file = e.target.files[0];
      console.log("Priting ytarget files", this.file)
      if (this.file.name.substr(this.file.name.lastIndexOf('.')) === '.fdx') {

        let fileReader: FileReader = new FileReader();
        fileReader.readAsText(this.file);
        fileReader.onload = (e: any) => {
          this.arrayBuffer = fileReader.result;
          //* THIS CODE DID NOT WORKING OTHER LANGUVAGE TEXTS SO COMMENDED BY HARI *//
          // ALSO CHANGE readAsArrayBuffer() TO readAsText() 

          // var data = new Uint8Array(this.arrayBuffer);
          // // console.log("Printing data result",data)
          // var arr = new Array();
          // for (var i = 0; i != data.length; ++i) arr[i] = String.fromCharCode(data[i]); // console.log("Printing charecter cod",String.fromCharCode(data[i]));
          // // console.log("Printing formcharecter",arr)
          // // console.log("Printing charecter code",String.fromCharCode(data[0]))
          // var bstr = arr.join("");
          // // console.log("Printing formcharecter bstr",bstr)


          // let xml = bstr;
          // // console.log("pritning parsee string",parseString)
          // // console.log("pritning xml",xml)

          //* OLD CODE ENDS BY HARI *//
          let parseString = require('xml2js').parseString;
          console.log("Printingh commmende dline s", this.arrayBuffer)
          console.log("Printingh commmende dline s", parseString)
          parseString(this.arrayBuffer, function (err, result) {
            console.log("Prinitng result data", result)
            var data = JSON.stringify(result);
            ImportJson = result;
          });
          console.log("Printing import json data", ImportJson)
          // return
          this.EditorComponent.BindImportData(ImportJson, "0");
        };
      }
      else if (this.file.name.substr(this.file.name.lastIndexOf('.')) === '.fountain' || this.file.name.substr(this.file.name.lastIndexOf('.')) === '.txt') {
        // alert("Enter")
        var fileData = [];
        let fileReader: FileReader = new FileReader();
        fileReader.readAsText(this.file);
        fileReader.onload = (e: any) => {
          this.arrayBuffer = fileReader.result;
          fileData.push(this.arrayBuffer.split("\n"))
          // this.EditorComponent.BindImportData(ImportJson, "0");
          // console.log("Printing file data after split",this.arrayBuffer)
          this.EditorComponent.BindImportData(fileData[0], "1");
        };
        // return;
      }
      // else if(this.file.name.substr(this.file.name.lastIndexOf('.')) === '.pdf'){
        //   var pdfUrl = 'https://example.com/example.pdf';
        //   // pdfjsLib.getDocument(pdfUrl).promise.then((pdf) => {
          
        
        //   // })
        //   var fileData = [];
        //   let fileReader: FileReader = new FileReader();
      //   // pdfjsLib.
      
      //   fileReader.readAsText(this.file);
      //   // this.projectService.loadPdf()
      //   // fileReader.onload = (e: any) => {
        //   //   this.arrayBuffer = fileReader.result;
        //   //   // fileData.push(this.arrayBuffer.split("\n"))
        //     console.log("Printing reading file",fileReader);
        //   //   return;
        //   //   // this.EditorComponent.BindImportData(ImportJson, "0");
        //   //   // console.log("Printing file data after split",this.arrayBuffer)
        //   //   this.EditorComponent.BindImportData(fileData[0], "1");
        //   // };
        
        // }
        else {
        this.EditorComponent.stopLoding();
        alert("please select .fdx (or).txt (or) .fountain format only");
      }
    }

    e.target.value = '';
  }

  // close the popup when click on the outside the popup
  closePopupListOutside() {
    // console.log("test 5")
    // alert("Pop")
    // return false;
    StoryeditorComponent.closePopupListOut();
  }
  closePopupListOutside1() {
    // alert('outside click');
    this.modules
    var renderList = StoryeditorComponent.popupHandler;
    var stringData = '';
    var datas = [];
    // renderList()
    renderList(datas, stringData);

  }

  exportscenes() {
    this.EditorComponent.exportDocument();
    // this._reportService.getReport().subscribe(data => this.downloadFile(data)),//// console.log(data),
    // error => //// console.log('Error downloading the file.'),
    // () => //// console.info('OK');

  }

  addextra_slugline() {
    this.goto_extrasluglinescreen(this.project_id, this.document_id);
  }

  goto_extrasluglinescreen(projectId, documentId) {
    this.router.navigate(['/projects/addsluglinescreen']);
    localStorage.setItem('documentId', documentId);
  }

  static pdf = async () => {

    var element = await document.getElementsByClassName('ql-editor')[0]?.cloneNode(true) as HTMLElement
    var data = '<div class="ql-pdf">' + element.outerHTML + '</div>'
    // console.log("Printing pdf data",data)
    // console.log("Printing pdf data 123",window.devicePixelRatio)
    // return false;
    var opt = {
      margin: 0.5,
      filename: 'output.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 1, letterRendering: true, dpi: 192, },
      jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    };
    // New Promise-based usage:
    // await html2pdf().from(data).set(opt).save();
    await html2pdf().from(data).toContainer().toCanvas().toImg().toPdf().save();
    return false;
    // alert();
    const pdf = new jsPDF('p', 'px', 'a4');
    //  const pdf = new jsPDF('l','mm',[297, 210]);
    var contents1 = document.getElementsByClassName('ql-editor')[0];
    // // console.log("testings",contents1.innerHTML)
    // console.log("testings",contents1.outerHTML)



    const pageCount = (pdf as any).internal.getNumberOfPages(); //was doc.internal.getNumberOfPages(); 
    // For each page, print the page number and the total pages
    for (let i = 1; i <= pageCount; i++) {
      pdf.setFontSize(10);
      // Go to page i
      pdf.setPage(i);
      var pageSize = pdf.internal.pageSize;
      var pageHeight = pageSize.height ? pageSize.height : pageSize.getHeight();
      pdf.text('Page ' + String(i) + ' of ' + String(pageCount), pdf.internal.pageSize.getWidth() / 2, pageHeight - 8); //data.settings.margin.left if you want it on the left
    }

    // var    margins = {
    //     top: 80,
    //     bottom: 60,
    //     left: 40,
    //     width: 522
    // };

    // pdf.setFontSize(12)
    // pdf.html(contents1,{
    //   margin : [10,30,10,30],
    //   autoPaging : true,
    //   // x : 20,
    //   // y : 30,
    //   width : 50,
    //   callback:(pdf) =>{
    //     // // console.log("Pritning pdf",pdf)
    //     pdf.save("Demo.pdf");
    //   }
    // } )
  }
  // static loadPdfWithHtml2PDF() {
  //   html2pdf().set(StoryeditorComponent.getPdfOptions()).from(htmlContainer, 'element').save();
  //   //html2pdf().set(getOptions()).from(htmlContainer, 'element').outputPdf('arraybuffer').then(onPDFGenerated);
  // }

  static getPdfOptions() {
    var mode1 = {
      mode: 'avoid-all',
      before: '#page2el'
    }
    var options = {
      filename: "demo",
      margin: [20, 0, 20, 0],
      pagebreak: mode1,
      enableLinks: true, //default
      html2canvas: StoryeditorComponent.getHtml2canvasOptions(),
      jsPDF: StoryeditorComponent.getJsPDFOptions()
    };

    return options;
  }


  static getHtml2canvasOptions() {

    return {
      scale: 4,

      useCORS: true,
      crossOrigin: 'Anonymouse',
      removeContainer: true,
      imageTimeout: 0,
      login: true,
    };
  }


  static getJsPDFOptions() {
    return {
      unit: "in",//"pt" (points), "mm" (Default), "cm", "in" or "px"
      format: "letter", /*a4 -> default,a0 - a10,b0 - b10,c0 - c10,c0 - c10,dl,letter,government-letter,legal,junior-legal,ledger,tabloid,credit-card*/
      orientation: "portrait"//portrait" or "landscape
    };
  }

  // exportscenes() {  

  //   var xmltext = '<?xml version="1.0" encoding="UTF-8"?><FinalDraft DocumentType="Script" Template="No" Version="1">\n';
  //   xmltext +='<Content>\n';
  //   xmltext +='<Paragraph Type="Scene Heading" Number="1">\n';
  //   xmltext +='<SceneProperties Length="2/8" Page="1" Title=""/>\n';
  //   xmltext +='<Text>INT / EXT. CAR - NIGHT</Text>\n';
  //   xmltext +='</Paragraph>\n';
  //   xmltext +='</Content>\n';
  //   xmltext +='</FinalDraft>\n';


  //   var filename = "file.fdx";
  //   var pom = document.createElement('a');
  //   var bb = new Blob([xmltext], {type: 'text/plain'});

  //   pom.setAttribute('href', window.URL.createObjectURL(bb));
  //   pom.setAttribute('download', filename);

  //   pom.dataset.downloadurl = ['text/plain', pom.download, pom.href].join(':');
  //   pom.draggable = true; 
  //   pom.classList.add('dragout');

  //   pom.click();
  //   // this.projectService.expotDocument(this.document_id,this.projectId)
  //   // .subscribe(
  //   //   data => {
  //   //     //// console.log('test');
  //   //       // this.documentData = data.response;
  //   //       // this.documentLockStatus = data.response.lockstatus;
  //   //       // console.log("Printing Document Data: ",data.response);
  //   //   },
  //   //   error => {
  //   //   }
  //   // );
  //  // this.BreakdownService.exportAsExcelFile_task(AllShotdivisionDetails, this.document_name);
  // }

}
