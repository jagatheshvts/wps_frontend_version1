import { Component, ViewChild, Input, Output, EventEmitter, ElementRef, OnInit } from '@angular/core';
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
import { NgbModal,ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { SluglineRevisionModalComponent } from './slugline-revision-modal/slugline-revision-modal.component';
import { SluglineEditorComponent } from './slugline-editor.component';
import { BreakdownService } from '@app/shared/services/breakdown.service';

// import { Observable } from 'rxjs/Observable';
import { interval } from 'rxjs';

import {
  NavigationService,
  IMenuItem,
  IChildItem
} from '@app/shared/services/navigation.service';
import { ShotDivisonService } from '@app/shared/services/shotdivision.service';
import { FormControl, FormGroup, Validators } from '@angular/forms';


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
  templateUrl: './slugline-storyeditor.component.html',
  styleUrls: ['./slugline-storyeditor.component.scss']
})
export class SluglineStoryeditorComponent {

  @ViewChild(QuillEditorComponent, { static: true }) editorInstance: QuillEditorComponent

  @ViewChild('CreateNewSlugline') CreateNewSlugline: ElementRef

  @Input() scenesObject: any;

  @Input() editorContentStatus: any;

  @Input() final_scene_no: any;

  generatedSceneJsonObject: any;

  @Input() editorContent: string;

  @Input() projectId: string;

  @Input() documentId: string;

  @Input() screenplayId: string;

  @Output() contentChanged: EventEmitter<any> = new EventEmitter();

  @Output() contentChangedScript: EventEmitter<any> = new EventEmitter();

  @Output() userChangedContent: EventEmitter<any> = new EventEmitter();

  @Output() fileImportSelected: EventEmitter<any> = new EventEmitter();


  variables =[
    {
      "09.00": {
        "resource allocation": {
            "88": "0",
            "87": "0",
            "93": "0",
            "90": "0",
            "85": "12379392-CR"
        },
        "maxcapacity_count": 5,
        "CNR": "0",
        "CR": 1,
        "total": 1
    },
    "09.15": {
        "resource allocation": {
            "88": "0",
            "87": "0",
            "93": "0",
            "90": "0",
            "85": "12379392-CR"
        },
        "maxcapacity_count": 5,
        "CNR": "0",
        "CR": 1,
        "total": 1
    },
    "09.30": {
        "resource allocation": {
            "88": "12379393-SQ",
            "87": "12379394-SQ",
            "93": "12379395-SQ",
            "90": "0",
            "85": "12379392-CR"
        },
        "maxcapacity_count": 5,
        "CNR": 3,
        "CR": 1,
        "total": 4
    },
    "09.45": {
        "resource allocation": {
            "88": "12379393-SQ",
            "87": "12379394-SQ",
            "93": "12379395-SQ",
            "90": "0",
            "85": "12379392-CR"
        },
        "maxcapacity_count": 5,
        "CNR": 3,
        "CR": 1,
        "total": 4
    },
    "10.00": {
        "resource allocation": {
            "88": "12379393-SQ",
            "87": "12379394-SQ",
            "93": "12379395-SQ",
            "90": "0",
            "85": "0"
        },
        "maxcapacity_count": 5,
        "CNR": 3,
        "CR": "0",
        "total": 3
    },
    "10.15": {
        "resource allocation": {
            "88": "12379393-SQ",
            "87": "12379394-SQ",
            "93": "12379395-SQ",
            "90": "0",
            "85": "0"
        },
        "maxcapacity_count": 5,
        "CNR": 3,
        "CR": "0",
        "total": 3
    },
    "10.30": {
        "resource allocation": {
            "88": "0",
            "87": "0",
            "93": "0",
            "90": "0",
            "85": "0"
        },
        "maxcapacity_count": 5,
        "CNR": "0",
        "CR": "0",
        "total": "0"
    },
    "10.45": {
        "resource allocation": {
            "88": "0",
            "87": "0",
            "93": "0",
            "90": "0",
            "85": "0"
        },
        "maxcapacity_count": 5,
        "CNR": "0",
        "CR": "0",
        "total": "0"
    },
    "11.00": {
        "resource allocation": {
            "88": "0",
            "87": "0",
            "93": "0",
            "90": "0",
            "85": "0"
        },
        "maxcapacity_count": 5,
        "CNR": "0",
        "CR": "0",
        "total": "0"
    },
    }
  ]










  arrayBuffer: any;
  filelist: any;
  file: File;

  documentData: any = [];
  documentLockStatus: any = "";
  scriptEditable: boolean = true;
  moduleInnerLoading: boolean = false;

  public keyPressBindings: any;
  public modules: any;
  static popupInfo: any;
  static BlotTypes: any;
  static BlotTypesMarginHeight: any;
  static PopupBlotTypes: any;
  static popupTypes: any;
  static KEYS: any;
  static popupListData: any;
  userChanged: boolean = false;
  project_id: string = "";
  document_id: string = "";
  project_name: string = "";
  document_name: string = "";
  CreateSluglineForm: FormGroup;
  
  modalReference1: any;
  closeResult = "";
  AllSceneCount: any = [];
  allScenesList: any = [];
  selectedSceneId:any;
  isSubmitBtnDisabled: boolean= false;

  selectedscene:any;
  selectedslugline:any;

selectedSceneDetails: any;
selectedSceneList: any;
sluglinesList: any;
AllSluglineCharacters: any;
selectedSlugline: any;

testindex: 0;
compscenes:any;
dbScenesObject:any;
scenesList:any;
static viewscenenum: any;
static viewsluglinenum: any;

static static_scene_value=0;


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
  //editorContent = '';
  static LineSep = ' - ';
  static SluglineTypes = ['INT.', 'EXT.', "INT/EXT.", "EXT/INT."];
  static Transitions = ["Cut to:", "Fade in:", "Fade out.", "Fade to:", "Fade out", "Fade to:", "Dissolve to:", "Back to:", "Match cut to:", "Jump cut to:", "Fade to black."];
  //static TimesOfDay = ['day', 'night', 'dawn', 'sunrise', 'morning','afternoon', 'noon', 'dusk', 'sunset', 'evening', 'twilight', 'midnight', 'this moment', 'that moment', 'moments later', 'later', 'continuous', 'same time', 'immediately after','the next day', 'later that day', 'same day','late night', 'same night', 'same morning','late afternoon', 'same afternoon', 'high noon', 'same evening', 'later that evening', 'late evening','later that night', 'late night'];
  static TimesOfDay = ['morning', 'afternoon', 'evening', 'night', 'midnight'];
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
  static popupShowVariable: boolean;
  static dynamicSceneNumber: any;
  static final_view_scene_slugline=[];

  ngOnInit() {

    setTimeout(() => {
      // this is story editor compoenet
      SluglineStoryeditorComponent.final_view_scene_slugline=this.final_scene_no;
      console.log("this is story editor compoenet", SluglineStoryeditorComponent.final_view_scene_slugline)
    }, 1000);
    //this.project_id = localStorage.getItem('projectId');
    //this.document_id = localStorage.getItem('documentId');
    console.log("varibles",this.variables)
    this.project_id = localStorage.getItem('projectId');
      this.document_id = localStorage.getItem('documentId');
      this.document_name = localStorage.getItem('documentName');
      setTimeout(x => { 
        this.project_name = localStorage.getItem('projectName'); 
      },100);

    this.fetchDocumentById();

    this.navigationService.publishNavigationChange(this.project_id, this.document_id);
    /*var encrypted = this.EncryptService.set(environment.wpsEncryptKey, 'password@123456');
    var decrypted = this.EncryptService.get(environment.wpsEncryptKey, encrypted);

   //console.log('Encrypted :' + encrypted);
   //console.log('Encrypted :' + decrypted);*/

    // interval(30000).subscribe(x => {
      // this.saveScenes();
    // }); 

      console.log("this is child parent relationship",this.editorContentStatus)
    this.GetBreakdownData();

    this.fetchScenes();

    this.CreateSluglineForm=new FormGroup({
      GetSceneId: new FormControl('',[Validators.required]),
      GetSluglineId:new FormControl('',[Validators.required])
    });
  
  }

  fetchDocumentById() {
    this.projectService.fetchDocumentsbyid(this.document_id)
    .subscribe(
      data => {
          this.documentData = data.response;
          this.documentLockStatus = data.response.lockstatus;
          console.log("this is quil editor",this.quillediter.editor.scroll.children)
          //console.log("Printing Document Data: ",data.response);
      },
      error => {
      }
    );
  }

  SluglineStoryeditorComponent = SluglineStoryeditorComponent;

  constructor(
    private authService: AuthService,
    private projectService: ProjectService,
    private router: Router,
    private Activatedroute: ActivatedRoute,
    private modalService: NgbModal,
    private navigationService: NavigationService,
    private EncryptService: EncrDecrService,
    private SluglineEditorComponent: SluglineEditorComponent,
    private shotdivisionsService: ShotDivisonService,
    private BreakdownService: BreakdownService
  ) {

    SluglineStoryeditorComponent.BlotTypes = {
      scenetitle: { value: 6, name: 'scenetitle', shortkey: 'T', description: 'Scene Title' },
      slugline: { value: 0, name: 'slugline', shortkey: 'S', description: 'Slugline' },
      action: { value: 1, name: 'action', shortkey: 'A', description: 'Action' },
      character: { value: 2, name: 'character', shortkey: 'C', description: 'Character' },
      paranthetical: { value: 3, name: 'paranthetical', shortkey: 'P', description: 'Parenthetical' },
      dialogue: { value: 4, name: 'dialogue', shortkey: 'D', description: 'Dialogue' },
      transition: { value: 5, name: 'transition', shortkey: 'R', description: 'Transition' },
      note: { value: 7, name: 'note', shortkey: 'N', description: 'Notes' },
      synopsis: { value: 8, name: 'synopsis', shortkey: 'Y', description: 'Synopsis' }
    };

    SluglineStoryeditorComponent.BlotTypesMarginHeight = {
      scenetitle: 32,
      slugline: 32,
      action: 16,
      character: 16,
      paranthetical: 0,
      dialogue: 0,
      transition: 0,
      note: 32,
      synopsis: 32
    };

    SluglineStoryeditorComponent.PopupBlotTypes = [
       { id: 6, value: 'SceneTitle' },
      { id: 0, value: 'Slugline' },
      { id: 1, value: 'Action' },
      { id: 2, value: 'Character' },
      { id: 3, value: 'Parenthetical' },
      { id: 4, value: 'Dialogue' },
      { id: 5, value: 'Transition' },
      { id: 7, value: 'Note' },
      { id: 8, value: 'Synopsis' }
    ];

    SluglineStoryeditorComponent.popupTypes = {
      Transition: {
        name: "Transition",
        values: SluglineStoryeditorComponent.Transitions,
        blotType: SluglineStoryeditorComponent.BlotTypes.transition.value
      },
      SluglineType: { name: "SluglineType", values: SluglineStoryeditorComponent.SluglineTypes, blotType: SluglineStoryeditorComponent.BlotTypes.slugline.value },
      Location: { name: "Location", blotType: SluglineStoryeditorComponent.BlotTypes.slugline.value },
      DayTime: { name: "DayTime", values: SluglineStoryeditorComponent.TimesOfDay, blotType: SluglineStoryeditorComponent.BlotTypes.slugline.value },
      CharAp: { name: "CharAp", values: SluglineStoryeditorComponent.CharAp, blotType: SluglineStoryeditorComponent.BlotTypes.character.value },
      Character: { name: "Character", blotType: SluglineStoryeditorComponent.BlotTypes.character.value },
      BlotTypes: { name: "BlotTypes", values: SluglineStoryeditorComponent.PopupBlotTypes },
      RevisionType: { name: "RevisionTypes", values: ["New Revision", "Edit"] },
    };

    SluglineStoryeditorComponent.popupInfo = {
      startPos: null,
      itemIndex: 0,
      values: [],
      popupType: null
    };

    SluglineStoryeditorComponent.KEYS = {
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
        key: SluglineStoryeditorComponent.KEYS.tab,
        handler: function (range, context) {
          // Handle tab
          SluglineStoryeditorComponent.onKeyTab(range, context, this.quill);
        }
      },
      // This will overwrite the default binding also named 'enter'
      enter: {
        key: SluglineStoryeditorComponent.KEYS.enter,
        handler: function (range, context) {
          // Handle enter button
          SluglineStoryeditorComponent.onKeyEnter(range, context, this.quill);
        }
      },
      // This will overwrite the default binding also named 'keyup'
      keyup: {
        key: SluglineStoryeditorComponent.KEYS.up,
        handler: function (range, context) {
          // Handle keyup button
          //console.log("up key pressed");
          return SluglineStoryeditorComponent.onKeyUp(range, context, this.quill);
        }
      },
      // This will overwrite the default binding also named 'keydown'
      keydown: {
        key: SluglineStoryeditorComponent.KEYS.down,
        handler: function (range, context) {
          // Handle keydown button
          //console.log("down key pressed");
          return SluglineStoryeditorComponent.onKeyDown(range, context, this.quill);
        }
      },
      backspace: {
        key: SluglineStoryeditorComponent.KEYS.backspace,
        handler: function(range, context) {
          //Handle backspace key - delete
         SluglineStoryeditorComponent.cursorPos = range.index;       
          if (range.index === 0) return;
          if (range.length === 0) {
            //if at the begining of the line dont alllow to backspace into previous block
            let node = SluglineStoryeditorComponent.getCurrentBlot(this.quill, range.index);
            if (node && !context.prefix) {
              let prev = node ? node.prev : null;
              if (prev && (SluglineStoryeditorComponent.getBlotType(node.domNode) !== SluglineStoryeditorComponent.getBlotType(prev.domNode) || SluglineStoryeditorComponent.getBlotType(prev) == SluglineStoryeditorComponent.BlotTypes.slugline.value)) {
                return;
              }       
            }
            this.quill.deleteText(range.index - 1, 1, Quill.sources.USER);
          } else {
            this.quill.deleteText(range, Quill.sources.USER);
          }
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
          //console.log(SluglineStoryeditorComponent.cursorPos);
          SluglineStoryeditorComponent.selectItem(editor, item.value);
          SluglineStoryeditorComponent.isProcessPopup = false;
          SluglineStoryeditorComponent.checkScriptFormat(editor, 'onSelectionChange', true);
          var node = SluglineStoryeditorComponent.getCurrentBlot(editor, SluglineStoryeditorComponent.cursorPos);
          //console.log(node);
          console.log("this is fire entry")
          if(node != null)
          {
            const selectionEl = node.domNode;
            selectionEl.scrollIntoView({ block: 'center', inline: 'center' });
          }
        },
        source: (searchTerm, renderList) => {
          SluglineStoryeditorComponent.popupHandler = renderList;
        }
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

  createCustomEditorBlots() {
    //console.log(SluglineStoryeditorComponent.BlotTypes);
    for (var prop in SluglineStoryeditorComponent.BlotTypes) {
      var type = SluglineStoryeditorComponent.BlotTypes[prop];
      registerCustomBlotBlock(type.name, type.value);
    }

    function registerCustomBlotBlock(blotName, blotValue) {
      var ScriptBlock = getCustomScriptBlotBlock(blotName, blotValue);
      Quill.register(ScriptBlock, true);
    }

    function getCustomScriptBlotBlock(blotName, blotValue) {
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
          return SluglineStoryeditorComponent.hasBlockFormat(formats, blotName);
        }
      }
      //console.log(CustomScriptBlot);
      return CustomScriptBlot;
    }
  }

  static hasBlockFormat = function (formats, blotName) {
    if (formats.block !== undefined) {
      delete formats.block;
    }

    var hasFormat = false;
    for (var p in SluglineStoryeditorComponent.BlotTypes) {
      if (formats[p] && p === blotName) {
        hasFormat = true;
      } else {
        delete formats[p];
      }
    }
    if (!hasFormat) {
      formats.action = true;
    }
    //console.log("hasBlockFormat() function called==>blotName==>" + blotName);
    //console.log(formats);
    return formats;
  }

  focus($event) {
    // tslint:disable-next-line:no-console
    //console.log('focus', $event)
    this.focused = true
    this.blured = false
  }

  blur($event) {
    // tslint:disable-next-line:no-console
    //console.log('blur', $event)
    this.focused = false
    this.blured = true
  }
  quillediter:any;
  editorCreated(quill) {
    this.quillediter=quill;
    // tslint:disable-next-line:no-console
    // console.log('editor-created', quill);
    // console.log("Printing Sceenes Objects: ",this.scenesObject);
    // console.log("Printing documentLockStatus: ",this.documentLockStatus);
    //quill.setSelection(999999);
    this.moduleInnerLoading = true;
    setTimeout(() => {
      // if(this.documentLockStatus == "locked"){
      //   quill.disable(); /* DISABLE ENTIRE EDITOR - RESTRICT TO MAKE CHANGES IF THE SCRIPT IS LOCKED */
      //   this.scriptEditable = false;
      // } else if(this.documentLockStatus == "default"){
        quill.focus();
        this.scriptEditable = true;
      //}
      this.moduleInnerLoading = false;

      let create_slugline =document.getElementById('create_slugline');
      if(this.editorContentStatus){

        create_slugline.click();
      }else{
        SluglineStoryeditorComponent.static_scene_value++;

      }
      console.log("this is inside a set time out" ,this.editorContentStatus)
    //  this.HideShowEditer();


    },1300);

    
    
    quill.clipboard.addMatcher(Node.ELEMENT_NODE, function (node, delta) {//paste content event
      //console.log(node);
      // console.log('Printing node: ', node);
      // console.log('Printing delta: ', delta);
    
      delta.ops.forEach(function (match) {
        //console.log(match);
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
                //console.log('blot alreadyExists');
                delete match.attributes.id;
              }
            } else {
              //console.log("delete - 502 line number", match);
              //delete match.attributes.id;
            }
          }

          /**hide for extra slugline */
          // var isSceneTitle = attrs.scenetitle === true;
          // if (isSceneTitle) {
          //   var sceneTitleNumber = attrs['data-scenetitle'];
          //   if (l > 0) {
          //     ch.forEach(function (node) {
          //       var s = node && node.dataset ? node.dataset.scenetitle : null;
          //       if (s && s.toLowerCase() === sceneTitleNumber) {
          //         delete match.attributes['data-scenetitle'];
          //       }
          //     });
          //   }
          // } else {
          //   delete match.attributes['data-scenetitle'];
          // }
          /**hide for extra slugline */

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
      SluglineStoryeditorComponent.pastedItems = true;
      return delta;
    });
  }
  changedEditor(quill: EditorChangeContent | EditorChangeSelection) {

   // return false;
    // tslint:disable-next-line:no-console
    //console.log('editor-change', quill);
    var thisEditor = quill;
    console.log("this is editor source",thisEditor.source)
    if (thisEditor.source === Quill.sources.USER) {

      //console.log(thisEditor.event);
      if (thisEditor.event == "text-change") {
        console.log('text-change');
        //console.log(thisEditor.content.ops);
        //console.log(JSON.stringify(thisEditor.content.ops));
        //console.log(thisEditor.editor.root.innerHTML);
        //var contents = quill.getContents();
        //console.log('contents', contents);
        if (SluglineStoryeditorComponent.sluglineNumbersChanged) {
          SluglineStoryeditorComponent.sluglineNumbersChanged = false;
          //console.log('none ');
          return;
        }
        if (SluglineStoryeditorComponent.sceneTitleNumbersChanged) {
          SluglineStoryeditorComponent.sceneTitleNumbersChanged = false;
          //console.log('none ');
          return;
        }
        var type = 'onTextChange';
        if (thisEditor.delta && thisEditor.delta.ops) {
          if (thisEditor.delta.ops.length >= 2 && thisEditor.delta.ops[1].delete && thisEditor.delta.ops[1].delete > 0) {
            
            //update slugline numbers after delete
            SluglineStoryeditorComponent.autosetSluglineNumbers(quill.editor);
            console.log('auto proceed 7');
          } else if (SluglineStoryeditorComponent.pastedItems === true) {
            SluglineStoryeditorComponent.pastedItems = false;
            //SluglineStoryeditorComponent.autosetSceneTitleNumbers(quill.editor);
            
            SluglineStoryeditorComponent.autosetSluglineNumbers(quill.editor);
            console.log('auto proceed 6');
          }
        }
        //console.log(thisEditor.delta);
        SluglineStoryeditorComponent.checkScriptFormat(quill.editor, type);
        this.userChanged = true;
        this.userChangedContent.emit(this.userChanged);
        SluglineStoryeditorComponent.setCursorPosition(quill.editor, true);
      } else if (thisEditor.event == "selection-change") {

        console.log('selection-change');
        //console.log(thisEditor);
        //console.log(thisEditor.editor.root.innerHTML);
        if (thisEditor.source === Quill.sources.USER && thisEditor.range) {
          //console.log("checkScriptFormat called in selection change event");
          SluglineStoryeditorComponent.checkScriptFormat(quill.editor, 'onSelectionChange', true);
          console.log("this is auto set slugline numbers")
          SluglineStoryeditorComponent.autosetSluglineNumbers(quill.editor);
          console.log('auto proceed 5');
          SluglineStoryeditorComponent.setCursorPosition(quill.editor, true);
        }
      }
      
    } else if (thisEditor.source === Quill.sources.API) {
      
      console.log('API-change');
      SluglineStoryeditorComponent.autosetSluglineNumbers(quill.editor);
      //console.log(thisEditor.event);
      if (SluglineStoryeditorComponent.isFirstTextChange === 0) {
        SluglineStoryeditorComponent.cursorPos = 1;
        var node = SluglineStoryeditorComponent.setCursorPosition(quill.editor, true);
        if (!SluglineStoryeditorComponent.getContentLength(quill.editor)) { //is empty
          //update scene title numbers
          var ch = quill.editor.scroll.children;
          if (ch.length === 1) {
            type = SluglineStoryeditorComponent.getBlotType(node);
            if (type !== SluglineStoryeditorComponent.BlotTypes.scenetitle.value) {
              SluglineStoryeditorComponent.changeScriptFormat(quill.editor, SluglineStoryeditorComponent.BlotTypes.scenetitle.name, Quill.sources.API);
              console.log('test 6');
            }
          }
          //console.log('cursorPos = ' + _this.cursorPos);
        } else {
          //SluglineStoryeditorComponent.autosetSceneTitleNumbers(quill.editor);
          console.log("this is auto set slugline numbers 234")
          SluglineStoryeditorComponent.autosetSluglineNumbers(quill.editor);
          console.log('auto proceed 4');
        }

      }
      SluglineStoryeditorComponent.isFirstTextChange++;
    }
    //this.generateJsonObject(quill);
    // this.saveExtraSlugline();
  }
  calculatePageLines(totalOffsetHeight) {
    var totalOffsetHeight;

    var totalLines = totalOffsetHeight / 16;

    ////console.log(this.lines);
    var value = 0;
    value = totalLines / 7;
    ////console.log("rounding"+ Math.ceil(value));
    var rounding_value = Math.ceil(value);
    var linedena = 8;

    var roundval = rounding_value / linedena;
    ////console.log("roundval:- "+ Math.round(roundval));
    var linescountroundvalue = Math.round(roundval);
    var linessum = 0;

    const sum = linescountroundvalue * linedena;
    linessum = rounding_value - sum;

    var returnString = linescountroundvalue + "-" + linessum + "/" + linedena;

    return returnString;
  }
  generateJsonObject(quill, encryptServiceObject) {
    var thisEditor = quill;
    var parentObject = this;
    //console.log("generateJsonObject() function called===>");
    if (thisEditor.event == "text-change") {
      //console.log(thisEditor.content.ops);
      //console.log(thisEditor.delta);
    }
    var ch = quill.editor.scroll.children;
    var finalJsonObject = {};
    var tempArray = [];
    var tempSluglineArray = [];

    var currentSceneTitleNumber, prevSceneTitleNumber;
    var sceneTitleTempObject = { "scene_id": "", "locations": [], "characters": [], "elements": [], "scene_heading": {}, "scene_body": [], "htmlcontent": "", "encrypted": "Y" };
    var sceneTitleHTMLTempString = "";
    var sceneTempLocationArray = [], sceneTempCharacterArray = [];
    var TempCharList = [];

    var currentSluglineNumber, prevSluglineNumber;
    var sluglineOffsetHeight = 0;
    var sluglineTempObject = { "slugline_id": "", "slugline_pages": "", "sl_offset_height": 0, "slugline_locations": [], "slugline_count": [], "slugline_characters": [],"slugline_elements_disp": [],"slugline_elements": [],"slugline_elements_data": [], "slugline_heading": {}, "slugline_body": [], "slugline_htmlcontent": "", "slugline_breakdown_htmlcontent": "", "slugline_shotdivisions_htmlcontent": "", "breakdown_reset": "N", "shotdivisions_reset": "N", "slugline_synopsis": {}, "slugline_notes": {} };
    var sluglineBodyTempArray = [], sluglineLocationTempArray = [], sluglineCountTempArray = [], sluglineCharacterTempArray = [];
    var sluglineSynopsisTempArray = {}, sluglineNotesTempArray = {};
    var sluglineHTMLTempString = "";
    var initialSluglineObject = "";
    var sceneId, sluglineId;
    var loopVal=1;
    console.log("Length of ch mode ",ch.length)
    ch.forEach(element => {
        console.log("this is one time element",element)
    });
    ch.forEach((node)=> {
      console.log("this is hari finding",node )
      console.log("this is inside looping",loopVal)
        console.log("Definition",node.domNode.dataset.scenetitle)
      if((loopVal != ch.length &&  ('scenetitle' in node.domNode.dataset == false || 'scenetitle' in node.domNode.dataset == true)) || (loopVal == ch.length && 'scenetitle' in node.domNode.dataset == false)) {
        console.log("second If condition")
        
      }
      if((loopVal != ch.length &&  ('scenetitle' in node.domNode.dataset == false || 'scenetitle' in node.domNode.dataset == true)) || (loopVal == ch.length && 'scenetitle' in node.domNode.dataset == false)){
        //console.log(node);
        // console.log("this is hari finding",node )
        var domNodeObject = node.domNode;
        //console.log(domNodeObject);
        if (domNodeObject) {
          var divId = domNodeObject.id;
          var isSceneTitle = domNodeObject.dataset.scenetitle;
          if (isSceneTitle) {
            currentSceneTitleNumber = domNodeObject.dataset.scenetitle;
          }
          var blockType = domNodeObject.dataset.block;
          var marginHeight = SluglineStoryeditorComponent.BlotTypesMarginHeight[blockType];

          
          if (prevSceneTitleNumber != currentSceneTitleNumber) {
            // if (currentSceneTitleNumber > 1) {
              sluglineTempObject["slugline_body"] = sluglineBodyTempArray;
              if (initialSluglineObject) {
                //console.log(initialSluglineObject['slugline_htmlcontent'].replace(/<[^>]*>/g, ''));
                // console.log("is Empty",sluglineHTMLTempString.replace(/<[^>]*>/g, ''));
                //Strip html tags and check string
                initialSluglineObject['slugline_htmlcontent'] = encryptServiceObject.get(environment.wpsEncryptKey, initialSluglineObject['slugline_htmlcontent']);
                //console.log(initialSluglineObject['slugline_htmlcontent'].replace(/<[^>]*>/g, ''));
                if (initialSluglineObject['slugline_htmlcontent'].replace(/<[^>]*>/g, '') !== sluglineHTMLTempString.replace(/<[^>]*>/g, '')) {
                  //console.log("Not equal");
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
              tempSluglineArray.push(sluglineTempObject);//insert previous slugline temp json top main json object

              sluglineBodyTempArray = [], sluglineLocationTempArray = [], sluglineCountTempArray = [], sluglineCharacterTempArray = [];
              sluglineSynopsisTempArray = {}, sluglineNotesTempArray = {};
              sluglineHTMLTempString = "";
              sluglineTempObject = { "slugline_id": "", "slugline_pages": "", "sl_offset_height": 0, "slugline_locations": [], "slugline_count": [], "slugline_characters": [],"slugline_elements_disp": [],"slugline_elements": [], "slugline_elements_data": [], "slugline_heading": {}, "slugline_body": [], "slugline_htmlcontent": "", "slugline_breakdown_htmlcontent": "", "slugline_shotdivisions_htmlcontent": "", "breakdown_reset": "N", "shotdivisions_reset": "N", "slugline_synopsis": {}, "slugline_notes": {} };

              sceneTitleTempObject["scene_body"] = tempSluglineArray;
              sceneTitleTempObject["htmlcontent"] = encryptServiceObject.set(environment.wpsEncryptKey, sceneTitleHTMLTempString);
              sceneTitleTempObject["locations"] = sceneTempLocationArray;
              sceneTitleTempObject["characters"] = sceneTempCharacterArray;
              tempArray.push(sceneTitleTempObject);//insert previous scene title temp json top main json object
              tempSluglineArray = [];
              prevSluglineNumber = "";
              sluglineOffsetHeight = 0;
              sceneTitleHTMLTempString = "";
              sceneTempLocationArray = [], sceneTempCharacterArray = []
              sceneTitleTempObject = { "scene_id": "", "locations": [], "characters": [], "elements": [], "scene_heading": {}, "scene_body": [], "htmlcontent": "", "encrypted": "Y" };
            // }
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
            //console.log(tempHeadingTempJson);
            sceneTitleTempObject["scene_id"] = divId;
            sceneId = divId;
            sceneTitleTempObject["scene_heading"] = tempSceneHeadingTempJson;
            var elementsData = parentObject.checkSceneElementsList(sceneId);//to get previous elements for the scene
            sceneTitleTempObject["elements"] = elementsData;
            prevSceneTitleNumber = currentSceneTitleNumber;
          } else {
            var isSlugline = domNodeObject.dataset.slugline;
            if (isSlugline) {
              currentSluglineNumber = domNodeObject.dataset.slugline;
              var SluglineNumber = domNodeObject.dataset.slugline;
            }

            let split_slugline= currentSluglineNumber.split(".");
            if(split_slugline.length == '2')
            {
            currentSluglineNumber=split_slugline[0];
            }
          
            if (prevSluglineNumber != currentSluglineNumber) {
              if (currentSluglineNumber > 1 && prevSluglineNumber) {
                sluglineTempObject["slugline_body"] = sluglineBodyTempArray;
                //console.log(initialSluglineObject);
                if (initialSluglineObject) {
                  //console.log(initialSluglineObject['slugline_htmlcontent'].replace(/<[^>]*>/g, ''));
                  //console.log(sluglineHTMLTempString.replace(/<[^>]*>/g, ''));
                  //Strip html tags and check string
                  initialSluglineObject['slugline_htmlcontent'] = encryptServiceObject.get(environment.wpsEncryptKey, initialSluglineObject['slugline_htmlcontent']);
                  //console.log(initialSluglineObject['slugline_htmlcontent'].replace(/<[^>]*>/g, ''));
                  if (initialSluglineObject['slugline_htmlcontent'].replace(/<[^>]*>/g, '') !== sluglineHTMLTempString.replace(/<[^>]*>/g, '')) {
                    //console.log("Not equal");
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
                tempSluglineArray.push(sluglineTempObject);//insert previous slugline temp json top main json object

                sluglineBodyTempArray = [], sluglineLocationTempArray = [], sluglineCountTempArray = [], sluglineCharacterTempArray = [];
                sluglineSynopsisTempArray = {}, sluglineNotesTempArray = {};
                sluglineHTMLTempString = "";
                sluglineTempObject = { "slugline_id": "", "slugline_pages": "", "sl_offset_height": 0, "slugline_locations": [], "slugline_count": [], "slugline_characters": [], "slugline_elements_disp": [],"slugline_elements": [], "slugline_elements_data": [], "slugline_heading": {}, "slugline_body": [], "slugline_htmlcontent": "", "slugline_breakdown_htmlcontent": "", "slugline_shotdivisions_htmlcontent": "", "shotdivisions_reset": "N", "breakdown_reset": "N", "slugline_synopsis": {}, "slugline_notes": {} };
              }
              var sluglineScript = SluglineStoryeditorComponent.getSluglineHeadingInfo(domNodeObject.innerHTML.replace(/(<([^>]+)>)/gi, ""));
              //console.log(sluglineScript);
              // debugger
              var tempHeadingTempJson = {
                "div_id": divId,
                "class_name": domNodeObject.className,
                "offset_height": parseInt(domNodeObject.offsetHeight) + parseInt(marginHeight),
                "numbering": SluglineNumber,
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
              sluglineOffsetHeight += parseInt(domNodeObject.offsetHeight) + parseInt(marginHeight);
              //domNodeObject.setAttribute("data-scenetitle", currentSceneTitleNumber);
              //console.log(tempHeadingTempJson);
              sluglineTempObject["slugline_id"] = divId;
              sluglineId = divId;
              sluglineTempObject["slugline_heading"] = tempHeadingTempJson;
              initialSluglineObject = parentObject.getInitialSluglineObject(sceneId, sluglineId);//to get previous slugline data
              if (initialSluglineObject) {
                sluglineTempObject["slugline_elements_disp"] = initialSluglineObject['slugline_elements_disp'];
                sluglineTempObject["slugline_elements"] = initialSluglineObject['slugline_elements'];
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
                      //console.log("div id matched");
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
                let characterName = domNodeObject.innerHTML.replace(/(<([^>]+)>)/gi, "").toLowerCase();
                console.log("Printing CharacterName: ", characterName);
                if (!characterName.toLocaleLowerCase().includes('(v.o.)') && !characterName.toLocaleLowerCase().includes('(vo)')) { 
                  if (sluglineCharacterTempArray.indexOf(characterName) === -1) {
                    sluglineCharacterTempArray.push(characterName);
                  }
                  if (TempCharList.indexOf(characterName) === -1) {
                    // sceneTempCharacterArray.push({"character":characterName});
                    TempCharList.push(characterName);
                    
                    // TO CREATE CAST ID
                    let CharacterIndx = TempCharList.findIndex(t => t === characterName);
                    let CharacterId = CharacterIndx + 1;

                    sceneTempCharacterArray.push({"castId": CharacterId, "character":characterName});
                  }
                }


              }


              if(blockType == "synopsis")
              {
                sluglineSynopsisTempArray = tempBodyTypeJson;
              }
              else if(blockType == "note")
              {
                sluglineNotesTempArray = tempBodyTypeJson;
              }
            }
            sluglineHTMLTempString += domNodeObject.outerHTML;
          }
          sceneTitleHTMLTempString += domNodeObject.outerHTML;
        }
      }
      loopVal = loopVal+1;
    });
    sluglineTempObject["slugline_body"] = sluglineBodyTempArray;
    if (initialSluglineObject) {
      //console.log(initialSluglineObject['slugline_htmlcontent'].replace(/<[^>]*>/g, ''));
      //console.log(sluglineHTMLTempString.replace(/<[^>]*>/g, ''));
      //Strip html tags and check string
      initialSluglineObject['slugline_htmlcontent'] = encryptServiceObject.get(environment.wpsEncryptKey, initialSluglineObject['slugline_htmlcontent']);
      //console.log(initialSluglineObject['slugline_htmlcontent'].replace(/<[^>]*>/g, ''));
      if (initialSluglineObject['slugline_htmlcontent'].replace(/<[^>]*>/g, '') !== sluglineHTMLTempString.replace(/<[^>]*>/g, '')) {
        //console.log("Not equal");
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
    //console.log(sluglineSynopsisTempArray);
    //console.log(sluglineNotesTempArray);

    sluglineTempObject["slugline_synopsis"] = sluglineSynopsisTempArray;
    sluglineTempObject["slugline_notes"] = sluglineNotesTempArray;
    tempSluglineArray.push(sluglineTempObject);//insert previous slugline temp json top main json object

    sceneTitleTempObject["scene_body"] = tempSluglineArray;
    sceneTitleTempObject["htmlcontent"] = encryptServiceObject.set(environment.wpsEncryptKey, sceneTitleHTMLTempString);
    sceneTitleTempObject["locations"] = sceneTempLocationArray;
    sceneTitleTempObject["characters"] = sceneTempCharacterArray;
    tempArray.push(sceneTitleTempObject);//insert previous sceneTitle / first sceneTitle temp json top main json object
    //console.log(tempArray);
    finalJsonObject = tempArray;
    //this.scenesObject = finalJsonObject;

    this.generatedSceneJsonObject = finalJsonObject;

    console.log('finalJsonObject',finalJsonObject);
    console.log("this is final quil editor values",this.generatedSceneJsonObject)
    //var currentHTMLString = quill.editor.root.innerHTML;
    //console.log(currentHTMLString);
  }

  /** Updating the shotdivisions script to non-script while editing the script */
  updateScriptToNonscript(project_id, document_id, scene_id, slugline_id) {  
    this.shotdivisionsService.updateScriptToNonscript(project_id, document_id, scene_id, slugline_id)
      .subscribe(data => {
        console.log("updateScriptToNonscript: ", data);
      });
  }
  saveExtraSlugline() {
    const quill = this.editorInstance.quillEditor;
    this.generateJsonObject(quill, this.EncryptService);
    //console.log("DB Scene Object", this.scenesObject);
    //console.log("Generated Scene Object", this.generatedSceneJsonObject);
    //console.log(JSON.stringify(this.generatedSceneJsonObject));
    // return false;
    this.contentChanged.emit(this.generatedSceneJsonObject);
  }
  saveExtraSluglineInScript() {
    const quill = this.editorInstance.quillEditor;
    this.generateJsonObject(quill, this.EncryptService);
    //console.log("DB Scene Object", this.scenesObject);
    //console.log("Generated Scene Object", this.generatedSceneJsonObject);
    //console.log(JSON.stringify(this.generatedSceneJsonObject));
    // return false;
    this.contentChangedScript.emit(this.generatedSceneJsonObject);
  }

  checkSceneElementsList(sceneId) {
    let elementsData = [];
    if (this.scenesObject != undefined) {
      for (let [key, sceneObject] of Object.entries(this.scenesObject)) {
        if (sceneObject['scene_id'] == sceneId) {
          //console.log("scene id matched");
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
          //console.log("scene id matched");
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
          //console.log("scene id matched");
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
          //console.log("scene id matched");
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
          //console.log("scene id matched");
          for (let [keySlugline, sluglineObject] of Object.entries(sceneObject['scene_body'])) {
            if (sluglineObject['slugline_id'] == sluglineId) {
              //console.log("slugline id matched");
              for (let [keyDiv, sluglineBodyObject] of Object.entries(sluglineObject['slugline_body'])) {
                if (sluglineBodyObject['div_id'] == divId) {
                  //console.log("div id matched");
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
    if (SluglineStoryeditorComponent.isPopupOpen) {
      //SluglineStoryeditorComponent.nextItem(quillEditor);
      return false;
    } else {
      return true;
    }
    */
  }

  static onKeyUp(range, context, quillEditor) {
  
    return !this.isPopupOpen;
    /*
    if (SluglineStoryeditorComponent.isPopupOpen) {
      //SluglineStoryeditorComponent.prevItem(quillEditor);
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
      currentBlot = SluglineStoryeditorComponent.getCurrentFormat(format),
      nextBlot = null;

    var node = SluglineStoryeditorComponent.getCurrentBlot(quillEditor, range.index);

    SluglineStoryeditorComponent.checkScriptFormat(quillEditor, 'onKeyTab');

    switch (currentBlot) {
      case SluglineStoryeditorComponent.BlotTypes.action.name:
        nextBlot = SluglineStoryeditorComponent.BlotTypes.character.name;
        break;

      case SluglineStoryeditorComponent.BlotTypes.character.name:
        nextBlot = SluglineStoryeditorComponent.BlotTypes[isEmpty ? 'transition' : 'paranthetical'].name;
        break;

      case SluglineStoryeditorComponent.BlotTypes.dialogue.name:
        nextBlot = SluglineStoryeditorComponent.BlotTypes.paranthetical.name;
        break;

      case SluglineStoryeditorComponent.BlotTypes.paranthetical.name:
        nextBlot = SluglineStoryeditorComponent.BlotTypes.dialogue.name;
        break;

      case SluglineStoryeditorComponent.BlotTypes.transition.name:
        nextBlot = SluglineStoryeditorComponent.BlotTypes.slugline.name;
        break;

      case SluglineStoryeditorComponent.BlotTypes.slugline.name:
        nextBlot = SluglineStoryeditorComponent.BlotTypes.action.name;
        break;
    }
    console.log("Next==>" + nextBlot);
    if (nextBlot !== null) {
      if (isEmpty) {
        SluglineStoryeditorComponent.changeScriptFormat(quillEditor, nextBlot);
        console.log('test 5');
      } else {
        SluglineStoryeditorComponent.currentBlot = nextBlot;
        SluglineStoryeditorComponent.insertEmbed(quillEditor, node, nextBlot, true);
      }
    }
  }
  static onKeyEnter(range, context, quillEditor) {
    if (SluglineStoryeditorComponent.isPopupOpen) {
      //SluglineStoryeditorComponent.selectItem(quillEditor);
      // console.log("first Condition")
      return false;
    }
    else {
      var format = context.format,
        isEmpty = context.empty,
        suffix = context.suffix,
        currentBlot = SluglineStoryeditorComponent.getCurrentFormat(format),
        nextBlot = null,
        removeExtraPar = !suffix || suffix && suffix.trim() === '',
        popupType;
      console.log("this is current blot",currentBlot)
      //console.log(range);
      //console.log(context);
      if (isEmpty) {
        console.log("Emty condition")
        //nextBlot = SluglineStoryeditorComponent.BlotTypes.slugline.name;
        SluglineStoryeditorComponent.showPopup(quillEditor, SluglineStoryeditorComponent.popupTypes.BlotTypes);
        console.log("this is emty value text",SluglineStoryeditorComponent.popupTypes.BlotTypes)
      } else {
        console.log("value condition")
        var node = SluglineStoryeditorComponent.getCurrentBlot(quillEditor, range.index);
        //console.log("node==>");
        //console.log(node);
        if (currentBlot === SluglineStoryeditorComponent.BlotTypes.slugline.name) {
          console.log("this is nested if condition")
          var nextPopup = SluglineStoryeditorComponent.getNextPopup(quillEditor, node);
          if (nextPopup) {
            SluglineStoryeditorComponent.showPopup(quillEditor, SluglineStoryeditorComponent.popupTypes[nextPopup]);
          } else {
            nextBlot = SluglineStoryeditorComponent.BlotTypes.action.name;
            SluglineStoryeditorComponent.currentBlot = currentBlot;
            console.log("auto set slugline numbers")
            SluglineStoryeditorComponent.insertEmbed(quillEditor, node, currentBlot, true);
          }
        } else {
          switch (currentBlot) {

            case SluglineStoryeditorComponent.BlotTypes.scenetitle.name:
              nextBlot = SluglineStoryeditorComponent.BlotTypes.slugline.name;
              popupType = SluglineStoryeditorComponent.popupTypes.SluglineType.name;
              break;

            case SluglineStoryeditorComponent.BlotTypes.note.name:
              nextBlot = SluglineStoryeditorComponent.BlotTypes.slugline.name;
              popupType = SluglineStoryeditorComponent.popupTypes.SluglineType.name;
              break;
            
            case SluglineStoryeditorComponent.BlotTypes.synopsis.name:
              nextBlot = SluglineStoryeditorComponent.BlotTypes.slugline.name;
              popupType = SluglineStoryeditorComponent.popupTypes.SluglineType.name;
              break;

            case SluglineStoryeditorComponent.BlotTypes.character.name:
              nextBlot = SluglineStoryeditorComponent.BlotTypes.dialogue.name;
              break;

            case SluglineStoryeditorComponent.BlotTypes.dialogue.name:
              nextBlot = SluglineStoryeditorComponent.BlotTypes.action.name;
              break;

            case SluglineStoryeditorComponent.BlotTypes.paranthetical.name:
              nextBlot = SluglineStoryeditorComponent.BlotTypes.dialogue.name;
              break;

            case SluglineStoryeditorComponent.BlotTypes.transition.name:
              nextBlot = SluglineStoryeditorComponent.BlotTypes.slugline.name;
              popupType = SluglineStoryeditorComponent.popupTypes.SluglineType.name;
              break;

            case SluglineStoryeditorComponent.BlotTypes.action.name:
              var prefix = context.prefix;
              if (SluglineStoryeditorComponent.isTransition(prefix)) {
                console.log("check Script")
                SluglineStoryeditorComponent.changeScriptFormat(quillEditor, SluglineStoryeditorComponent.BlotTypes.transition.name);
                console.log('test 4');
                if (prefix.match(/fade out/gi)) {
                  nextBlot = SluglineStoryeditorComponent.BlotTypes.action.name;
                } else {
                  nextBlot = SluglineStoryeditorComponent.BlotTypes.slugline.name;
                  popupType = SluglineStoryeditorComponent.popupTypes.SluglineType.name;
                }
              } else {
                nextBlot = SluglineStoryeditorComponent.BlotTypes.action.name;
              }
              nextBlot = SluglineStoryeditorComponent.BlotTypes.action.name;
              break;

            default:
              nextBlot = SluglineStoryeditorComponent.BlotTypes.action.name;
              break;
          }

          //console.log("Next==>" + nextBlot);
          //console.log("popupType==>" + popupType);
          SluglineStoryeditorComponent.currentBlot = nextBlot;
          console.log("this is second condition53 ")
          SluglineStoryeditorComponent.insertEmbed(quillEditor, node, nextBlot, true);
          if (popupType) {
            //console.log("Enter showPopup==>" + SluglineStoryeditorComponent.popupTypes[popupType]);
            SluglineStoryeditorComponent.showPopup(quillEditor, SluglineStoryeditorComponent.popupTypes[popupType]);
          }
        }
      }
    }
  }

  static showPopup = function (quillEditor, popup, searchTerm = '', startPos = '') {
    //console.log(popup);
    var popupType = popup ? popup.name : null;
    //console.log(popupType);
    if (!popupType) {
      return;
    }
    //console.log("isPopupOpen==>" + SluglineStoryeditorComponent.isPopupOpen);
    //console.log("popupType==>" + SluglineStoryeditorComponent.popupInfo.popupType);
    if (!SluglineStoryeditorComponent.isPopupOpen || SluglineStoryeditorComponent.isPopupOpen && SluglineStoryeditorComponent.popupInfo.popupType !== popupType) {
      console.log("this is popup show place")
      SluglineStoryeditorComponent.popupInfo.startPos = (startPos !== undefined && startPos != "") ? startPos : SluglineStoryeditorComponent.cursorPos;
      SluglineStoryeditorComponent.popupInfo.popupType = popupType;
      SluglineStoryeditorComponent.popupSource(quillEditor, searchTerm ? searchTerm : '', popupType);
    }
    //console.log("showPopup function called===cursorPos=>" + SluglineStoryeditorComponent.cursorPos);
    //console.log("showPopup function called===startPospassed=>" + startPos);
    //console.log("showPopup function called==>" + SluglineStoryeditorComponent.popupInfo.startPos);
    return;
  };

  static getNextPopup = function (quillEditor, node) {
    if (!node) {
      return null;
    }
    //console.log("getBlotType==>" + SluglineStoryeditorComponent.getBlotType(node));
    var val = SluglineStoryeditorComponent.processNodeValue(quillEditor, node),
      hasVal = val && val.trim().length > 1;
    //console.log(val);
    //console.log(hasVal);
    switch (SluglineStoryeditorComponent.getBlotType(node)) {
      case SluglineStoryeditorComponent.BlotTypes.slugline.value:
        if (!SluglineStoryeditorComponent.hasSluglineType(node)) {
          return 'SluglineType';
        } else if (!SluglineStoryeditorComponent.hasLocation(node)) {
          return 'Location';
        } else if (!SluglineStoryeditorComponent.hasDayTime(node)) {
          return 'DayTime';
        }
        return null;

      case SluglineStoryeditorComponent.BlotTypes.character.value:
        if (!hasVal) {
          return 'Character';
        } else if (!SluglineStoryeditorComponent.hasCharacterAp(node)) {
          return 'CharAp';
        }
        return null;
      case SluglineStoryeditorComponent.BlotTypes.transition.value:
        if (!hasVal) {
          return 'Transition';
        }
        return null;
    }
    return null;
  };

  static checkScriptFormat(quillEditor, type, withSelect = false) {
    //console.log('checkScriptFormat==>' + type);
    if (SluglineStoryeditorComponent.isProcessPopup) {
      //console.log('isProcessPopup==>' + type);
      return;
    }
    SluglineStoryeditorComponent.isProcessPopup = true;
    var textAfter, offset, nextPopup,
      node = SluglineStoryeditorComponent.setCursorPosition(quillEditor, withSelect);
    //console.log(node);
    if (node) {
      var blotType = SluglineStoryeditorComponent.getBlotType(node);
      //console.log(blotType);
      //console.log("isFirstTime==>", SluglineStoryeditorComponent.isFirstTime);
      if (blotType === SluglineStoryeditorComponent.BlotTypes.slugline.value && quillEditor.scroll.children.length === 1) {
        $(".ql-scenetitle").click();
      }
      else if (blotType !== SluglineStoryeditorComponent.BlotTypes.slugline.value && blotType !== SluglineStoryeditorComponent.BlotTypes.scenetitle.value && quillEditor.scroll.children.length === 1) {
        $(".ql-scenetitle").click();
      }
      else if (blotType !== SluglineStoryeditorComponent.BlotTypes.slugline.value && blotType !== SluglineStoryeditorComponent.BlotTypes.scenetitle.value && quillEditor.scroll.children.length === 2) {
        var prevNode = node.prev;
        //console.log("prevNode", prevNode);
        if (prevNode != null) {
          var prevBlot = SluglineStoryeditorComponent.getBlotType(prevNode);
          if (prevBlot != SluglineStoryeditorComponent.BlotTypes.slugline.value) {
            //console.log("Prev no slugline blot, delete current blot and insert scene title blot");
            $(".ql-slugline").click();
          }
        }
      }
      SluglineStoryeditorComponent.hidePopupList();
      //if is first slugline
      if (SluglineStoryeditorComponent.isFirstTime && quillEditor.scroll.children.length === 1 && SluglineStoryeditorComponent.getNodeValue(quillEditor, node).trim() === '' && blotType !== SluglineStoryeditorComponent.BlotTypes.slugline.value) {
        SluglineStoryeditorComponent.isFirstTime = false;
        if (SluglineStoryeditorComponent.isPopupOpen) {
          SluglineStoryeditorComponent.hidePopupList();
          //console.log('close popup');
        }
        node = SluglineStoryeditorComponent.changeScriptFormat(quillEditor, SluglineStoryeditorComponent.BlotTypes.scenetitle.name);
        console.log('test 3');
        offset = node.offset();
        nextPopup = SluglineStoryeditorComponent.popupTypes.SluglineType.name;
        //console.log("first slugline==>" + nextPopup);
      }
      var cursorParId = node ? node.domNode.id : 0;
      //console.log(cursorParId);
      if (SluglineStoryeditorComponent.isPopupOpen) {
        //console.log("inside loop");
        var startPos = SluglineStoryeditorComponent.popupInfo.startPos;
        node = SluglineStoryeditorComponent.getCurrentBlot(quillEditor, startPos);
        var startParId = node ? node.domNode.id : null,
          popupType = SluglineStoryeditorComponent.popupInfo.popupType;
        if ((!startParId || startParId && cursorParId !== startParId) || (SluglineStoryeditorComponent.popupTypes[popupType].BlotTypes !== blotType)) {
          SluglineStoryeditorComponent.hidePopupList();
        }
        else {
          textAfter = quillEditor.editor.getText(startPos, SluglineStoryeditorComponent.cursorPos - startPos);
          SluglineStoryeditorComponent.popupSource(quillEditor, textAfter, popupType);
        }
      }
      else {
        //console.log("outside loop");
        nextPopup = SluglineStoryeditorComponent.getNextPopup(quillEditor, node);
        var offset1 = node.offset();
        var characterText = "";
        //console.log("outside loop==>" + blotType + "<===>" + offset1 + "<==>" + type);
        if (type === 'onTextChange' && quillEditor.scroll.children.length > 1) {
          if (blotType === SluglineStoryeditorComponent.BlotTypes.transition.value || blotType === SluglineStoryeditorComponent.BlotTypes.slugline.value && nextPopup === SluglineStoryeditorComponent.popupTypes.SluglineType.name || blotType === SluglineStoryeditorComponent.BlotTypes.character.value && nextPopup === SluglineStoryeditorComponent.popupTypes.Character.name) {
            offset = offset1;
          }
          else if (blotType === SluglineStoryeditorComponent.BlotTypes.scenetitle.value || blotType === SluglineStoryeditorComponent.BlotTypes.action.value || blotType === SluglineStoryeditorComponent.BlotTypes.dialogue.value || blotType === SluglineStoryeditorComponent.BlotTypes.paranthetical.value || blotType === SluglineStoryeditorComponent.BlotTypes.note.value || blotType === SluglineStoryeditorComponent.BlotTypes.synopsis.value) {
            SluglineStoryeditorComponent.closePopupList();
          }
          else {
            var hasSpaceBefore,
              val = SluglineStoryeditorComponent.getNodeValue(quillEditor, node),
              prevText = quillEditor.editor.getText(offset1, SluglineStoryeditorComponent.cursorPos - offset1);

            //console.log(val);
            if (blotType === SluglineStoryeditorComponent.BlotTypes.slugline.value && nextPopup) {
              //onSpaceLineAdded
              var hasLineBefore = prevText.match(/ -(\s)*$/);
              if (hasLineBefore) {
                if (!prevText.match(/ - $/)) {
                  SluglineStoryeditorComponent.setSluglineHeader(quillEditor, node, prevText.replace(/ -(\s)*$/, ' - '));
                }
                offset = SluglineStoryeditorComponent.cursorPos;
              }
              if (!offset) {
                //onKeySpaceAdded
                hasSpaceBefore = prevText.match(/ $/);
                var isEmpty = val.trim() === '';
                if (hasSpaceBefore) {
                  if (isEmpty) {
                    var index = SluglineStoryeditorComponent.cursorPos, l = node.length();
                    if (l === 0) {// remove the space
                      //console.log("deleteText called==>");
                      quillEditor.editor.deleteText(SluglineStoryeditorComponent.cursorPos - 1, 1, Quill.sources.API);
                    } else { //range is selected so remove all the selected  text
                      SluglineStoryeditorComponent.setNodeValue(quillEditor, node, '');
                      index = index - l;
                    }
                    SluglineStoryeditorComponent.setSelection(quillEditor, index);
                    offset = SluglineStoryeditorComponent.cursorPos;
                  } else {
                    if (nextPopup === SluglineStoryeditorComponent.popupTypes.Location.name) {
                      offset = SluglineStoryeditorComponent.cursorPos;
                    }
                  }
                }
              }
            } else if (blotType === SluglineStoryeditorComponent.BlotTypes.character.value && nextPopup === SluglineStoryeditorComponent.popupTypes.CharAp.name) {
              //onSpaceParAdded
              hasSpaceBefore = prevText.match(/(\s)*\($/);
              characterText = "";
              if (hasSpaceBefore) {
                offset = SluglineStoryeditorComponent.cursorPos - 1;
              } else {
                nextPopup = SluglineStoryeditorComponent.popupTypes.Character.name;
                offset = SluglineStoryeditorComponent.cursorPos;
                characterText = prevText;
              }
            } else if (blotType === SluglineStoryeditorComponent.BlotTypes.action.value) {
              //onDot
              if (prevText.match(/(int|ext)(\.)$/gi)) {
                node = SluglineStoryeditorComponent.changeScriptFormat(quillEditor, SluglineStoryeditorComponent.BlotTypes.slugline.name);
                console.log('test 2');
                SluglineStoryeditorComponent.setSluglineHeader(quillEditor, node, val);
                nextPopup = SluglineStoryeditorComponent.popupTypes.Location.name;
                offset = SluglineStoryeditorComponent.cursorPos;
              }
            }
          }
        }
        else if (quillEditor.scroll.children.length <= 1) {
          SluglineStoryeditorComponent.closePopupList();
        }
        else if (type === 'onCustomKey') {
          if (SluglineStoryeditorComponent.getNodeValue(quillEditor, node) === '' && nextPopup) {
            offset = SluglineStoryeditorComponent.cursorPos;
          }
        } else if (type === 'onSelectionChange') {
          offset = SluglineStoryeditorComponent.cursorPos;
        }
      }
      //console.log(offset, nextPopup);
      if (offset !== undefined && nextPopup) {
        textAfter = quillEditor.editor.getText(offset, SluglineStoryeditorComponent.cursorPos - offset);
        //console.log('show popup ' + nextPopup + ' at ' + offset);
        
        let isCharAp: boolean = nextPopup === SluglineStoryeditorComponent.popupTypes.CharAp.name;       
        if(isCharAp && textAfter.includes('(')) {
          SluglineStoryeditorComponent.showPopup(quillEditor, SluglineStoryeditorComponent.popupTypes[nextPopup], (textAfter ? textAfter : characterText), offset);        
        }
        else if(!isCharAp) {
          SluglineStoryeditorComponent.showPopup(quillEditor, SluglineStoryeditorComponent.popupTypes[nextPopup], (textAfter ? textAfter : characterText), offset);
        }
      }
    }
    SluglineStoryeditorComponent.isProcessPopup = false;
    SluglineStoryeditorComponent.hidePopupList();
    SluglineStoryeditorComponent.autosetSluglineNumbers(quillEditor);
    console.log('auto proceed 3');
  }

  static showPopupList = function () {
    //console.log("showPopupList called");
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
  static closePopupList = function () {
    /*const slides = document.getElementsByClassName('ql-mention-list-container');

    for (let i = 0; i < slides.length; i++) {
        const slide = slides[i] as HTMLElement;
        slide.style.visibility = "hidden";
    }*/
    SluglineStoryeditorComponent.isProcessPopup = false;
    $(".ql-mention-list-container").css("visibility", "hidden");
    $(".ql-mention-list-container").hide();
    $(".ql-mention-list-item").removeClass("selected");
  };
  static hidePopupList = function () {
    //console.log("hidePopupList called");
    //SluglineStoryeditorComponent.popupInfo.popupType = null;
    //SluglineStoryeditorComponent.popupInfo.startPos = null;
    //SluglineStoryeditorComponent.popupInfo.itemIndex = null;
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
    var _this = SluglineStoryeditorComponent;
    //console.log("Insert Embed function()==>" + format);
    var index = _this.getSelection(quillEditor, _this.cursorPos);

    if (_this.isPopupOpen) {
      _this.hidePopupList();
    }

    if (quillEditor.scroll.children.length === 1 && SluglineStoryeditorComponent.getNodeValue(quillEditor, node) === '') {
      //console.log("hide popup condition");
      SluglineStoryeditorComponent.closePopupList();
      return false;
    }

    var value = true;
    quillEditor.insertEmbed(index, format, value, Quill.sources.API);

    if (removeExtraPar) {
      quillEditor.deleteText(index + 2, 1, Quill.sources.API);
    }

    index = index + 1;

    if (format === SluglineStoryeditorComponent.BlotTypes.slugline.name) {
      console.log('auto proceed 1');
      _this.autosetSluglineNumbers(quillEditor);
    }

    if (format === SluglineStoryeditorComponent.BlotTypes.scenetitle.name) {
      console.log('auto proceed 2');
      _this.autosetSluglineNumbers(quillEditor);
    }

    if (!removeExtraPar) {
      _this.getCurrentBlot(quillEditor, index).changeId();
    }

    _this.setSelection(quillEditor, index);
    _this.setCursorPosition(quillEditor, true, index);
  }


  static autosetSluglineNumbers = function (quillEditor, renumber = '') {
   // console.log('ScriptingModule.prototype.autosetSluglineNumbers');
    var _this = SluglineStoryeditorComponent;
    var isLocked, isLockedFirst;
    if (renumber) {//sort based on numbers
      isLocked = _this.isScriptLockedFirst;
      if (isLocked) {
        _this.isScriptLockedFirst = false;
      }
      SluglineStoryeditorComponent.setNumericalSluglineNumbers(quillEditor);
      console.log('proceed 1');
      if (isLocked) {
        _this.isScriptLockedFirst = true;
      }
    } else if (_this.isScriptLockedFirst) {
      SluglineStoryeditorComponent.setAlphaNumericalSluglineNumbers(quillEditor);
    } else {
      console.log('proceed 2');
      SluglineStoryeditorComponent.setNumericalSluglineNumbers(quillEditor);
    }
  };

  static setNumericalSluglineNumbers = function (quillEditor) {
   
    console.log('process 18');
    /*if (_this.isScriptLockedFirst) {
        return;
    }*/
    var changed = false;
  
    SluglineStoryeditorComponent.processEmptySluglineNumber(quillEditor, function (node, s, sn) {
      console.log("process 123",node)
      console.log("process 12345",s)
      console.log("process 123456",sn)
      if (!s   || s && (s.n !== sn || s.b || s.a)) {
        changed = true;
        console.log("call back fynction entry");
        //console.log("setNumericalSluglineNumbers function called===>" + sn);
        SluglineStoryeditorComponent.setSlugline(node, sn);
      }
    });
    if (changed) {
      SluglineStoryeditorComponent.sluglineNumbersChanged = true;
    }
  }
  static setAlphaNumericalSluglineNumbers = function (quillEditor) {
    var _this = SluglineStoryeditorComponent;
    if (!_this.isScriptLockedFirst) {
      return;
    }
    //console.log('setNumericalSluglineNumbers');
    var node, i = 0, j = -1,
      ch = quillEditor.scroll.children,
      l = ch && ch.length > 0 ? ch.length : 0, prev;
    if (l > 0) {
      var unnumbered = [], numbered = [], el;
      while ((node = (i === 0 ? ch.head : node.next)) && i < l) {
        ////console.log('i: '+i);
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
                SluglineStoryeditorComponent.setSlugline(el.node, (++lastIncremented).toString());
                //el.node.setSlugline((++lastIncremented).toString());
              } else {
                for (var j = 0; j < nl; j++) {
                  var sc = numbered[j];
                  if (sc.n === prev) {
                    if (hasLastItem && el.pos > lastPos) {//prev is last element -> increment slugline number
                      lastIncremented = prev + 1;
                      SluglineStoryeditorComponent.setSlugline(el.node, (lastIncremented).toString());
                      //el.node.setSlugline(lastIncremented.toString());
                    } else {
                      var maxLetter = sc.maxLetter === undefined ? 0 : (sc.maxLetter + 1);
                      SluglineStoryeditorComponent.setSlugline(el.node, getSluglineWithChar(prev, maxLetter));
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
              SluglineStoryeditorComponent.setSlugline(el.node, getSluglineWithChar(0, nullScMaxLetter));
              //el.node.setSlugline(getSluglineWithChar(0, nullScMaxLetter));//prefserve after
            }
          }
        } else {//order alphabetically
          for (i = 0; i < ul; i++) {
            var el = unnumbered[i];
            SluglineStoryeditorComponent.setSlugline(el.node, (i + 1));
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

    console.log('process 2');
    var hasEmpty = false;
    SluglineStoryeditorComponent.processEmptySluglineNumber(_this, function (node, s) {
      if (!s) {
        hasEmpty = true;
        return true;
      }
      return false;
    });
    return hasEmpty;
  }

  static processEmptySluglineNumber = function (_this, next) {


    // var ch = this.editorInstance.editor.scroll.children;
    // var edit=this.editorInstance.quillEditor;
    // var k,q;
    // console.log("this is quil editor123", _this.editor.scroll.children)
    // console.log("Editttt",this.quillEditor.editor.scroll.children)
    var ch2= _this.editor.scroll.children

    // ch2.forEach((element) => {
    //   console.log("Element",element)
      
    //   var domNodeObject = element.domNode;
    //   console.log("Object",domNodeObject.dataset.scenetitle)

    //   k=domNodeObject.dataset.scenetitle;
    //   q=domNodeObject.dataset.slugline;
    //   console.log("scene number",k)
    //   console.log("slugline number",q)

    //     if(domNodeObject){
    //     }
    // });
    // SluglineStoryeditorComponent.final_view_scene_slugline.forEach((element) => {
      
    
          var k;
          // =element.sceneNumber-1;
          var q;

          var z=0; 
          // =element.sluglineNumber;
          var node, i = 0, j = 0,
            ch = _this.editor.scroll.children,
            l = ch && ch.length > 0 ? ch.length : 0;
            // console.log("this is ch operator",ch)
            // console.log("ternary operator",l)
           
          var parentSceneNumber;
          if (l > 0) {
            while ((node = (i === 0 ? ch.head : node.next)) && i < l   && z <SluglineStoryeditorComponent.final_view_scene_slugline.length) {


              // for(var z=0; z<SluglineStoryeditorComponent.final_view_scene_slugline.length;z++){

                    // console.log("this is my finding array length",SluglineStoryeditorComponent.final_view_scene_slugline.length)
                    k=SluglineStoryeditorComponent.final_view_scene_slugline[z].sceneNumber;
                    // console.log('scene number',k)
                    
                    // console.log('slugline number',q)
                    console.log("this is node output",node)
                    if (!node) {

                      break;
                    }
                
                    if (SluglineStoryeditorComponent.getBlotType(node) === SluglineStoryeditorComponent.BlotTypes.slugline.value &&   parentSceneNumber != "" && parentSceneNumber != undefined) {
                      var s = SluglineStoryeditorComponent.getSluglineNumber(node.domNode, node), sn;
                    // console.log("this is second condition")
                      sn = j + 1;
                      // console.log("thi dis finding ",sn)
                      var character = String.fromCharCode(64 + sn);
                      // node.domNode.setAttribute("data-sceneslugnumber", parentSceneNumber + "." + q + "." + character);//scene slugline number - 1.1,2.2 - concat scene number and slugline number
                      node.domNode.removeAttribute("data-scenetitle");
                      node.domNode.dataset.sceneslugnumber = parentSceneNumber + "." + q + "." + character;
                      if (next(node, s, sn)) {
                        break;
                      }
                      j++;
                    } else
                    if (SluglineStoryeditorComponent.getBlotType(node) === SluglineStoryeditorComponent.BlotTypes.scenetitle.value) {
                     var j = 0;
                      // console.log("this is second first condition")
                        var s = SluglineStoryeditorComponent.getSluglineNumber(node.domNode, node), sn;
                        sn = k ;
                        parentSceneNumber = sn;
                        // node.domNode.removeAttribute("data-sceneslugnumber");
                        node.domNode.removeAttribute("data-slugline");
                        if (next(node, s, sn)) {
                          break;
                        }

                        q=SluglineStoryeditorComponent.final_view_scene_slugline[z].sluglineNumber;
                        // console.log("inside a loop slugline number",q)

                        
                        
                        if(SluglineStoryeditorComponent.final_view_scene_slugline.length > 1 ){
                          // console.log("include loop length",SluglineStoryeditorComponent.final_view_scene_slugline.length)
                          z=z+1;
                          // console.log("include z value",z)
                          if(SluglineStoryeditorComponent.final_view_scene_slugline.length == z){
                            z=z-1;
                          }
                         
                        }
                        console.log("this is inside a quill editor contenr=")
                        // console.log("include outer loop z value",z)
                        // k++;
                    } else {
                      // console.log("this is second  second condition")
                      node.domNode.removeAttribute("data-scenetitle");
                      // node.domNode.removeAttribute("data-sceneslugnumber");
                      node.domNode.removeAttribute("data-slugline");
                    }
                // }
              i++;
            }
            console.log("this is inside a numeric allocation",this.editorContent)
          }
    // });
  }
  static getSluglineNumber = function (domNode, node) {
    var dataNumber;
    if (SluglineStoryeditorComponent.getBlotType(node) === SluglineStoryeditorComponent.BlotTypes.slugline.value) {
      dataNumber = domNode.dataset.slugline;
    } else if (SluglineStoryeditorComponent.getBlotType(node) === SluglineStoryeditorComponent.BlotTypes.scenetitle.value) {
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
    console.log("proceed 532")
    var name;
    if (SluglineStoryeditorComponent.getBlotType(node) === SluglineStoryeditorComponent.BlotTypes.slugline.value) {
      console.log("first condition entry hari")
      name = 'data-slugline';
    } else if (SluglineStoryeditorComponent.getBlotType(node) === SluglineStoryeditorComponent.BlotTypes.scenetitle.value) {
      console.log("second condition entry hari")
      name = 'data-scenetitle';
    }
    var prop = value ? value : node.getAttribute(name),
    pl = prop ? prop.toString().toLowerCase() : null;
    
    
    
    if (SluglineStoryeditorComponent.getBlotType(node) === SluglineStoryeditorComponent.BlotTypes.slugline.value) {
      console.log("third condition entry hari")
      //if (pl && pl !== '' && pl !== 'null' && SluglineStoryeditorComponent.currentBlot === SluglineStoryeditorComponent.BlotTypes.slugline.value) {
        if (pl && pl !== '' && pl !== 'null') {
          var character = String.fromCharCode(64 + prop);
          var prop1=prop +'.'+character;
          node.domNode.setAttribute(name, prop1);
          node.domNode.dataset.slugline = prop1;
        } else {
          node.domNode.removeAttribute(name);
          delete node.domNode.dataset.slugline;
        }
      } else if (SluglineStoryeditorComponent.getBlotType(node) === SluglineStoryeditorComponent.BlotTypes.scenetitle.value) {
        console.log("fiveth condition entry hari")
        //if (pl && pl !== '' && pl !== 'null' && SluglineStoryeditorComponent.currentBlot === SluglineStoryeditorComponent.BlotTypes.scenetitle.value) {
          if (pl && pl !== '' && pl !== 'null') {
            node.domNode.setAttribute(name, prop);
            node.domNode.dataset.scenetitle = prop;
          } else {
            node.domNode.removeAttribute(name);
            delete node.domNode.dataset.scenetitle;
          }
        }
        console.log("fiveth condition entry hari")
  }
  static getItemData = function () {
    return SluglineStoryeditorComponent.popupListData[SluglineStoryeditorComponent.popupInfo.itemIndex];
  };
  static selectItem = function (quillEditor, value) {
    console.log("this is editor first")
    var _this = SluglineStoryeditorComponent;
    //console.log('selectItem function ()==>' + value);
    //console.log('current cursorPos==>' + _this.cursorPos);
    var item;
    if (value === undefined) {
        try {
            item = _this.getItemData();
           // console.log(item);
            value = item ? item.value : null;
        } catch (e) {

        }
    }
    var l = value && value.length > 0 ? value.length : 0;
    //console.log(l);
    if (l) {
      var node = _this.getCurrentBlot(quillEditor, _this.cursorPos);
      //console.log(node);
      console.log("firest1")
      if (!node) {
        console.log("firest2")
        _this.hidePopupList();
      } else {
        console.log("firest3")
        //console.log(node);
        //console.log(node.length());
        //console.log("startBlot==>" + quillEditor.getIndex(node) + "<==popupInfo.startPos=>" + _this.popupInfo.startPos + "<==cursorPos=>" + _this.cursorPos);
        //console.log(SluglineStoryeditorComponent.popupInfo.popupType);
        var nextBlot = node.next;
        var startBlot = quillEditor.getIndex(node),
          startPos = _this.popupInfo.startPos,
          //startPos = 0,
          textBeforePopup = quillEditor.getText(startBlot, startPos - startBlot).trim(),
          textAfterPopup = quillEditor.getText(_this.cursorPos, startBlot + node.length() - _this.cursorPos).trim();

        //console.log("popupTypeName==>" + _this.popupInfo.popupType + "<==textBeforePopup=>" + textBeforePopup + "<==textAfterPopup=>" + textAfterPopup);

        switch (_this.popupInfo.popupType) {
          case _this.popupTypes.SluglineType.name:
            console.log("ceeee1")
            _this.setSluglineHeader(quillEditor, node, (textBeforePopup ? (textBeforePopup + ' ') : '') + value + ' ' + textAfterPopup);
            break;
            case _this.popupTypes.Location.name:
            console.log("ceeee2")
            _this.setSluglineHeader(quillEditor, node, textBeforePopup + SluglineStoryeditorComponent.LineSep + value + SluglineStoryeditorComponent.LineSep + textAfterPopup);
            break;
            case _this.popupTypes.DayTime.name:
            console.log("ceeee3")
            _this.setSluglineHeader(quillEditor, node, textBeforePopup + SluglineStoryeditorComponent.LineSep + value);
            _this.insertEmbed(quillEditor, node, SluglineStoryeditorComponent.BlotTypes.action.name, true);//create next blot
            break;
            case _this.popupTypes.Character.name:
            console.log("ceeee4")
            _this.setCharactersLine(quillEditor, node, value);
            break;
            case _this.popupTypes.CharAp.name:
            console.log("ceeee5")
            _this.setCharactersLine(quillEditor, node, textBeforePopup + ' ' + value + (textAfterPopup ? (' ' + textAfterPopup) : ''));
            break;
            case _this.popupTypes.Transition.name:
            console.log("ceeee6")
            _this.setNodeValue(quillEditor, node, value);
            _this.hidePopupList();
            if (nextBlot === null) {
              var isFadeOut = value.match(/fade out/gi);
              _this.insertEmbed(quillEditor, node, (isFadeOut ? _this.BlotTypes.action : _this.BlotTypes.slugline).name, true);
              if (!isFadeOut) {
                _this.showPopup(quillEditor, SluglineStoryeditorComponent.popupTypes.BlotTypes);
              }
            }
            break;
            case _this.popupTypes.BlotTypes.name:
            console.log("ceeee7")
            _this.hidePopupList();
            if (!item) {
              console.log("ceeee7.1")
              /*console.log(_this.popupInfo.popupType);
              //console.log(_this.popupTypes);
              //console.log(value);*/
              var blotTypeArray = _this.popupTypes[_this.popupInfo.popupType].values;
              Object.keys(blotTypeArray).forEach(key => {
                if (blotTypeArray[key].value === value) {
                  item = blotTypeArray[key];
                }
              });
            }
            if (item) {
              console.log("ceeee7.2")
              node = _this.changeScriptFormat(quillEditor, item.value.toLowerCase());
              console.log('test 1');
            }
            break;
        }
      }
    }
  };

  static setSluglineHeader = function (quillEditor, node, text) {
    var sluglineInfo = SluglineStoryeditorComponent.getSluglineHeadingInfo(text);
    var val = '';
    if (sluglineInfo.sluglineType) {
      val = sluglineInfo.sluglineType + ' ';
    }

    if (sluglineInfo.location) {
      val += sluglineInfo.location + SluglineStoryeditorComponent.LineSep;
    }

    if (sluglineInfo.dayTime) {
      val += sluglineInfo.exactTime;
    }
    if (sluglineInfo.sluglineScript) {
      SluglineStoryeditorComponent.setSlugline(node, sluglineInfo.sluglineScript);
    }

    SluglineStoryeditorComponent.setNodeValue(quillEditor, node, val);
    return sluglineInfo
  };

  static setCharactersLine = function (quillEditor, node, text) {
    var sluglineInfo = SluglineStoryeditorComponent.getCharactersInfo(text);
    var val = '';
    if (sluglineInfo.charText) {
      val = sluglineInfo.charText;
    }

    if (sluglineInfo.characterAp) {
      val += ' ' + sluglineInfo.characterAp;
    }

    SluglineStoryeditorComponent.setNodeValue(quillEditor, node, val);
  };

  static hasSluglineType = function (node) {
    return SluglineStoryeditorComponent.hasSluglineInfoProp(node, 'sluglineType');
  };

  static getSluglineType = function (node) {
    SluglineStoryeditorComponent.getSluglineInfoProp(node, 'sluglineType');
  };

  static hasLocation = function (node) {
    return SluglineStoryeditorComponent.hasSluglineInfoProp(node, 'location');
  };

  static getLocation = function (node) {
    return SluglineStoryeditorComponent.getSluglineInfoProp(node, 'location');
  };

  static hasDayTime = function (node) {
    var val = SluglineStoryeditorComponent.getSluglineInfoProp(node, 'dayTime');
    return val ? true : false;
  };

  static getDayTime = function (node) {
    return SluglineStoryeditorComponent.getSluglineInfoProp(node, 'exactTime');
  };

  static hasCharacter = function (node) {
    return SluglineStoryeditorComponent.hasSluglineInfoProp(node, 'charText');
  };

  static getCharacter = function (node) {
    return SluglineStoryeditorComponent.getSluglineInfoProp(node, 'character');
  };

  static hasCharacterAp = function (node) {
    return SluglineStoryeditorComponent.hasSluglineInfoProp(node, 'characterAp');
  };

  static getCharacterAp = function (node) {
    return SluglineStoryeditorComponent.getSluglineInfoProp(node, 'characterAp');
  };

  static setSluglineInfoProp = function (node, prop, value) {
    if (!node.domNode.sluglineInfo) {
      node.domNode.sluglineInfo = {};
    }
    node.domNode.sluglineInfo[prop] = value;
  };


  static hasSluglineInfoProp = function (node, prop) {
    var val = SluglineStoryeditorComponent.getSluglineInfoProp(node, prop);
    return val && val.length > 1 ? true : false;
  };

  static getSluglineInfoProp = function (node, prop) {
    var sluglineInfo = node.domNode.sluglineInfo;
    //console.log(node);
    //var sluglineInfo;
    if (!sluglineInfo) {
      return false;
    }
    return sluglineInfo[prop];
  };

  static popupSource(quillEditor, searchTerm, popupType) {
    console.log("enyter second call back function")
    var popupTypes = SluglineStoryeditorComponent.popupTypes[popupType];
    /*//console.log("popupType==>" + popupType);
    //console.log(SluglineStoryeditorComponent.popupTypes);
    //console.log(popupTypes);*/
    var renderList = SluglineStoryeditorComponent.popupHandler;
    //console.log(renderList);
    if (popupTypes) {
      if (popupType === SluglineStoryeditorComponent.popupTypes.Character.name) {
        console.log("this is condition 11")
        popupTypes.values = SluglineStoryeditorComponent.getCharacters(quillEditor);
      } else if (popupType === SluglineStoryeditorComponent.popupTypes.Location.name) {
        console.log("this is condition 12")
        popupTypes.values = SluglineStoryeditorComponent.getLocations(quillEditor);
      }
      var values = popupTypes.values ? popupTypes.values.map(function (val) {
        return typeof (val) === 'string' ? { value: val } : val;
      }) : [];

      //var values = popupTypes.values;
      SluglineStoryeditorComponent.popupListData = values;
      //console.log(values);
      if (searchTerm && searchTerm.length > 0) {
        searchTerm = searchTerm.trim();
        var matches = [], val, v, match,
          exp = new RegExp('^' + SluglineStoryeditorComponent.escapeRegexp(searchTerm), 'gi');
        for (var i = 0; i < values.length; i++) {
          val = values[i];
          v = val.value;
          match = v.match(exp);
          if (match) {
            var m = match[0];
            val.text = "<strong>" + m + "</strong>" + (v.length > m.length ? v.substring(m.length) : '');
            matches.push(val);
          }
        }
        renderList(matches, searchTerm);
      } else {
        renderList(values, searchTerm);
      }
      var node = SluglineStoryeditorComponent.getCurrentBlot(quillEditor, SluglineStoryeditorComponent.cursorPos);
      //console.log(node);
      //console.log($(".ql-mention-list-container"));
      var popupHeight = $(".ql-mention-list-container")[0].clientHeight;
      var topPos = node.domNode.offsetTop - popupHeight - 10;
      var mentionCharPos = quillEditor.getBounds(SluglineStoryeditorComponent.cursorPos);
      var leftPos = node.domNode.offsetLeft;
      $(".ql-mention-list-container").css("top", topPos + "px");
      $(".ql-mention-list-container").css("left", mentionCharPos.left + "px");
    }
  }

  static escapeRegexp(queryToEscape) {
    return queryToEscape.replace(/([.?*+^$[\]\\(){}|-])/g, '\\$1');
  }

  static getLocations(quillEditor) {
    //console.log('getLocations');
    var list = [], location, _this = this;
    quillEditor.editor.scroll.children.forEach(function (node) {
      if (SluglineStoryeditorComponent.getBlotType(node) === SluglineStoryeditorComponent.BlotTypes.slugline.value && SluglineStoryeditorComponent.selectedNode.domNode.id !== node.domNode.id) {
        SluglineStoryeditorComponent.processNodeValue(quillEditor, node);
        location = SluglineStoryeditorComponent.getLocation(node);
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
    //console.log('getCharacters');
    var list = [], _this = this, characters, l;
    quillEditor.editor.scroll.children.forEach(function (node) {
      if (SluglineStoryeditorComponent.getBlotType(node) === SluglineStoryeditorComponent.BlotTypes.character.value && SluglineStoryeditorComponent.selectedNode.domNode.id !== node.domNode.id) {
        SluglineStoryeditorComponent.processNodeValue(quillEditor, node);
        characters = SluglineStoryeditorComponent.getCharacter(node);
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
        if (SluglineStoryeditorComponent.countOccurrences(str, regex) > 0) {
          return regex.exec(str);
        }
        return null;

      } catch (e) {
        //console.log(e);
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
      var t = SluglineStoryeditorComponent.escapeRegexChars(word);
      if (t[t.length - 1] === '.') {
        t = t.substring(0, t.length - 1);
      }
      exp = new RegExp('\\b' + t + '\\b', 'gi');
    } catch (e) {
      //console.log(e);
    }
    return exp && str && word ? SluglineStoryeditorComponent.getMatch(str, exp) : null;
  }

  static getSluglineHeadingInfo(name) {
    //console.log("getSluglineHeadingInfo==>" + name);
    var result = { sluglineScript: "", sluglineType: "", dayTime: "", location: "", exactTime: "" };
    if (name === '') { return result; }
    var s = name.toLowerCase().trim().replace('\t', '').replace('\n', '').replace('  ', ' ').replace(/â€”/g, '-').replace(/â€“/, '-').replace(/--/, '-').replace(/\t/g, ' ').replace(/\u00A0/g, ' ').replace(/â€™/g, '\'').replace(/\((.*?)\)/, '').trim().replace(/-$/, '').trim();
    //check if day is sep by ', '
    for (var prop in SluglineStoryeditorComponent.ListsDayTime) {
      var l = SluglineStoryeditorComponent.ListsDayTime[prop];
      for (var j = 0, m = l.length; j < m; j++) {
        var t = l[j].t, el1 = ', ' + t;
        if (s.indexOf(el1) !== -1) {
          s = s.replace(el1, SluglineStoryeditorComponent.LineSep + ' ' + t);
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
      var match = SluglineStoryeditorComponent.getMatch(firstpart, /^[0-9]+[A-z]*(\.|\s)/g);
      if (match) {
        result.sluglineScript = match[0].trim();
        firstpart = firstpart.replace(match[0], '').trim();
      }
    }

    var k, el, prevType = null;//todo get from prev slugline
    if (s.length > 0) {
      var st = SluglineStoryeditorComponent.getSluglineTypeService(firstpart.trim());
      result.sluglineType = SluglineStoryeditorComponent.getSluglineByType(st.v);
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
          newt = SluglineStoryeditorComponent.getDayTimeService(el.toLowerCase(), prevType);
          if (k > 0 && !timeAdded && (newt.r !== 0 || newt.r === 0 && newt.isContinuous)) {
            //if (k > 0 && (newt.r !== 0 || newt.r === 0 && newt.isContinuous)) {
            time.push(newt);
            timeAdded = true;
          } else {
            location.push(el);
          }
        }
      }
      var templ = (timeAdded ? location.reverse() : s).join(SluglineStoryeditorComponent.LineSep).trim().replace(/,$/, '').trim().toUpperCase();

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
          newt = SluglineStoryeditorComponent.getDayTimeService(sd[ld - 1].toLowerCase(), prevType);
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
        result.exactTime = s.join(SluglineStoryeditorComponent.LineSep).replace(new RegExp('^' + result.location + SluglineStoryeditorComponent.LineSep, 'gi'), '');
      }
      //console.log(result);
      return result;
    }
  }

  static getDayTimeService(lt, prevType) {
    var val = SluglineStoryeditorComponent.getTimeTypeService(lt, SluglineStoryeditorComponent.ListsDayTime.listDay, 3, false); // day list
    if (val.r === 0) {
      val = SluglineStoryeditorComponent.getTimeTypeService(lt, SluglineStoryeditorComponent.ListsDayTime.listNight, 9, false);
    } // night list
    if (val.r === 0) {
      val = SluglineStoryeditorComponent.getTimeTypeService(lt, SluglineStoryeditorComponent.ListsDayTime.listCont, prevType, true);
    }//continuous list
    return val;
  }

  static getTimeTypeService(lt, list, val, isCont) {
    for (var j = 0, lj = list.length; j < lj; j++) {
      var t = list[j].t, v = list[j].v;
      if (t) {
        var match = SluglineStoryeditorComponent.getWordMatch(lt, t);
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
        if(result.characterAp == "(V.O.)" || result.characterAp.toLocaleLowerCase() == "(vo)")
        {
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
          if(pushIntoArray){
            result.character.push(c);
          }
        }
      }
    }
    return result;
  }
  static isTransition(name) {
    for (var j = 0, lj = SluglineStoryeditorComponent.Transitions.length; j < lj; j++) {
      if (SluglineStoryeditorComponent.getMatch(name, new RegExp('^' + SluglineStoryeditorComponent.Transitions[j].replace(':', '').replace('.', '') + '(:|\.)?$', 'gi'))) return true;
    }
    return false;
  }

  static getSluglineTypeService(lt) {
    for (var j = 0, lj = SluglineStoryeditorComponent.ListTypes.length; j < lj; j++) {
      var el = SluglineStoryeditorComponent.ListTypes[j];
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
    //console.log("getBlotType==>", node);
    if (node != null && node.domNode) {
      var blotType = SluglineStoryeditorComponent.BlotTypes[SluglineStoryeditorComponent.getCurrentFormat(node.formats())];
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
    SluglineStoryeditorComponent.setSelection(quillEditor, index + value.length);
    //console.log('setNodeValue: index: ' + index + '; value: ' + value);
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
      text = SluglineStoryeditorComponent.getNodeValue(quillEditor, node),
      blotType = SluglineStoryeditorComponent.getBlotType(node);
    //console.log("processNodeValue===>");
    //console.log(domNode);
    //console.log("text===>");
    //console.log(text);
    //console.log("blotType===>");
    //console.log(blotType);
    if (blotType === SluglineStoryeditorComponent.BlotTypes.slugline.value) {
      domNode.sluglineInfo = SluglineStoryeditorComponent.getSluglineHeadingInfo(text);
    } else if (blotType === SluglineStoryeditorComponent.BlotTypes.character.value) {
      domNode.sluglineInfo = SluglineStoryeditorComponent.getCharactersInfo(text);
    } else {
      delete domNode.sluglineInfo;
    }

    return SluglineStoryeditorComponent.getNodeValue(quillEditor, node);
  };


  static changeScriptFormat = function (quillEditor, format, source = '') {
    console.log("this is popup open script formet",format)
    if(format == 'scenetitle')
    {
      console.log("inside a static titile value",SluglineStoryeditorComponent.static_scene_value)
     
      if(SluglineStoryeditorComponent.static_scene_value != 0)
      {
        SluglineStoryeditorComponent.popupShowVariable=true;
        console.log("condition changed")
        let create_slugline =document.getElementById('create_slugline');
        create_slugline.click();
       
      }
      SluglineStoryeditorComponent.static_scene_value++;
    }
   
      quillEditor.format(format, true, source ? source : Quill.sources.USER);
      SluglineStoryeditorComponent.autosetSluglineNumbers(quillEditor);
  
      SluglineStoryeditorComponent.setSelection(quillEditor, SluglineStoryeditorComponent.cursorPos);
      return SluglineStoryeditorComponent.getCurrentBlot(quillEditor, SluglineStoryeditorComponent.cursorPos);
    
  };

  static getCurrentFormat(format) {
    for (var p in format) {
      var type = p ? format[p] : null, el = type ? SluglineStoryeditorComponent.BlotTypes[p] : null;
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
    quillEditor.setSelection(index, 0, Quill.sources.API);
    SluglineStoryeditorComponent.cursorPos = index;
    quillEditor.scrollIntoView();
    //console.log('setSelection==>setting cursorPos==>: ' + index);
  };

  static getSelection = function (quillEditor, atBegining = 0) {
    //console.log(quillEditor);
    var index = (quillEditor.getSelection() || {}).index;
    if (index === undefined) {
      index = atBegining ? 0 : SluglineStoryeditorComponent.getContentLength(quillEditor);
      quillEditor.setSelection(index, 0, Quill.sources.SILENT);
    }
    //console.log('getSelection: ' + index);
    return index;
  };

  static getCurrentBlot = function (quillEditor, index) {
    var node = quillEditor.editor.scroll.children.find(index != null && index !== undefined ? index : SluglineStoryeditorComponent.getSelection(quillEditor, 0));
    //console.log('getCurrentBlot: ');
    //console.log(node);
    return node ? node[0] : null;
  };

  static setCursorPosition = function (quillEditor, withSelect = false, cursorPos = '') {
    //console.log(quillEditor);
    //console.log('setCursorPosition');
    //console.log(SluglineStoryeditorComponent.selectedNode);
    var prevSelectedId = SluglineStoryeditorComponent.selectedNode ? SluglineStoryeditorComponent.selectedNode.domNode.id : null;
    //console.log('prevSelectedId');
    //console.log(prevSelectedId);
    SluglineStoryeditorComponent.cursorPos = cursorPos ? cursorPos : (SluglineStoryeditorComponent.cursorPos ? SluglineStoryeditorComponent.getSelection(quillEditor, SluglineStoryeditorComponent.cursorPos) : SluglineStoryeditorComponent.cursorPos);
    SluglineStoryeditorComponent.selectedNode = SluglineStoryeditorComponent.getCurrentBlot(quillEditor, SluglineStoryeditorComponent.cursorPos);

    if (withSelect) {
      var cursorParId = SluglineStoryeditorComponent.selectedNode.domNode.id;
      //console.log('cursorParId');
      //console.log(cursorParId);
      if (prevSelectedId !== cursorParId) {
        SluglineStoryeditorComponent.selectBlock(quillEditor, SluglineStoryeditorComponent.selectedNode, 0);
      }
    }

    return SluglineStoryeditorComponent.selectedNode;
  }

  static selectBlock = function (quillEditor, id, dif) {
    //console.log('selectBlock' )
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
              //SluglineStoryeditorComponent.unselect(node);
            }
          }
          if (!selected) {
            selected = node;
          }
          //SluglineStoryeditorComponent.select(node);
        } else {
          if (dif < 0) {
            prev = node;
          }//keep track of prev
          //SluglineStoryeditorComponent.unselect(node);
        }
        i++;
      }
    }
  }

  openrevision(contentId: any) {

    const revmodal = this.modalService.open(SluglineRevisionModalComponent, { ariaLabelledBy: 'modal-basic-title', centered: true });
    revmodal.componentInstance.dialogueid = contentId;
    //    result.then((result) => {
    //      //console.log(result);
    //     //   if(result == "added") {
    //     //     //this.getAllProjects();
    //     //   }
    //     }, (reason) => {
    //      //console.log('Err!', reason);
    //      });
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
      if (this.file.name.substr(this.file.name.lastIndexOf('.')) === '.fdx') {

        let fileReader: FileReader = new FileReader();
        fileReader.readAsArrayBuffer(this.file);
        fileReader.onload = (e: any) => {
          this.arrayBuffer = fileReader.result;
          var data = new Uint8Array(this.arrayBuffer);
          var arr = new Array();
          for (var i = 0; i != data.length; ++i) arr[i] = String.fromCharCode(data[i]);
          var bstr = arr.join("");


          let parseString = require('xml2js').parseString;
          let xml = bstr;

          parseString(xml, function (err, result) {
            var data = JSON.stringify(result);
            //console.log(JSON.stringify(result));
            ImportJson = result;
          });
          this.SluglineEditorComponent.BindImportData(ImportJson);
        };
      }
      else {
        alert("please select .fdx format only");
      }
    }

    e.target.value = '';
  }

   // close the popup when click on the outside the popup
   closePopup($event){
    SluglineStoryeditorComponent.closePopupList();   
  }

  exportscenes() {  
   // this.SluglineEditorComponent.exportDocument();
    // this._reportService.getReport().subscribe(data => this.downloadFile(data)),//console.log(data),
    // error => console.log('Error downloading the file.'),
    // () => console.info('OK');

  }
  
  create_slugline()
  {
    this.selectedscene="";
    this.selectedslugline="";

    this.modalReference1 = this.modalService.open(this.CreateNewSlugline, {
      ariaLabelledBy: "modal-basic-title",
      size: "lg",
      backdrop: 'static',
       keyboard: false
    });
    this.modalReference1.result.then(
      (result) => {
        this.closeResult = `Closed with: ${result}`;
      },
      (reason) => {
        this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
      }
    );
  }



  private getDismissReason(reason: any): string {
    if (reason === ModalDismissReasons.ESC) {
      return "by pressing ESC";
    } else if (reason === ModalDismissReasons.BACKDROP_CLICK) {
      return "by clicking on a backdrop";
    } else {
      return `with: ${reason}`;
    }
  }

  HideShowEditer(obj)
  {
    SluglineStoryeditorComponent.viewscenenum=obj;
   // console.log(SluglineStoryeditorComponent.viewscenenum);

    // if((this.selectedscene == "" && this.selectedslugline == "") || (this.selectedscene == undefined && this.selectedslugline == undefined))
    // {
    //   console.log('disable');
    //    this.quillediter.disable(); /* DISABLE ENTIRE EDITOR - RESTRICT TO MAKE CHANGES IF THE SCRIPT IS LOCKED */
    //    this.scriptEditable = false;
    //   //  this.isSubmitBtnDisabled = true;
    // }else{
      //console.log('focus');
     // this.quillediter.classList.remove('ql-disabled'); 
      this.quillediter.focus();
      this.scriptEditable = true;
    //}
  }

  
GetBreakdownData() {
  const user = this.authService.userValue;
  let businessId = user.id;
  // let businessId ='5f65f1dbd07bec2f09f10ac3';  
  //console.log(businessId);
  //let businessId ='Test17Oct2020';
  //"5f70c1a22712e3252e8190be", "5f7acfd016b3442212751351"
  //this.BreakdownService.FetchSceneNameList("5f70c1a22712e3252e8190be", "5f90df22e208ec2826f14df0", businessId)
  this.BreakdownService.FetchSceneNameList(this.project_id, this.document_id)
    // this.BreakdownService.FetchSceneNameList("5f72d12c758caa01ed17a35e", "5f87eaf8ae92932dd807e7e7", businessId)
    .subscribe(
      data => {
      //  console.log('GetBreakdownData', data);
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

            // console.log('all scene list',allScenesList);
            this.AllSceneCount = allScenesList;


            // for (let [key, sceneObject] of Object.entries(allScenesList)) {
            //   this.allScenesList.push({ value: sceneObject['sceneId'], viewValue: sceneObject['sceneName'] });
            //   if (!this.selectedSceneId) {
            //     this.selectedSceneId = sceneObject['sceneId'];
            //     //To-do: call API to get scene details
            //     console.log('selctetd scene id',this.selectedSceneId);
            //   }
            // }
          }

        }
      }
    );
}


Closesluglinepopup() {
  //console.log('tseting',SluglineStoryeditorComponent.viewscenenum);
  this.modalReference1.close();
}

public sceneChange(selectedSceneId: any) {
  //console.log("Scene changed==>", selectedSceneId);
  this.selectedSceneId = selectedSceneId;
  // console.log(this.selectedSceneId);
 // this.moduleInnerLoading = true;
  //To-do: call API to get scene details
  this.GetSceneInfo(0);
}




GetSceneInfo(index) {
            if (this.scenesList != undefined) {
              if (this.scenesList.length > 0) {
                for (let [key, sceneObject] of Object.entries(this.scenesList)) {
                  if(sceneObject['scene_id']==this.selectedSceneId)
                  {
                    //console.log(sceneObject['scene_body']);
                    this.selectedSceneList = sceneObject;
                    this.sluglinesList = sceneObject['scene_body'];
                  }
                }
              }
            } 
}

slugline_Div_id:any;





fetchScenes() {
  this.moduleInnerLoading = true;
  const user = this.authService.userValue;
  let businessId = user.id;
  this.projectService.fetchScenes(this.project_id, this.document_id)
    .subscribe(
      data => {
        //console.log("test:", data);
        if (data.success == true) {
          let count = data.scenesList.length;
          this.compscenes = data.scenesList;
          if (count > 0) {
            let dbScenesObject = data.scenesList[count - 1];
            let scenesList;
         
            try {
              scenesList = JSON.parse(dbScenesObject.scenesList);
            } catch (e) {
              scenesList = dbScenesObject.scenesList;
            }
            this.dbScenesObject = dbScenesObject;
            this.scenesList = scenesList;
            this.compscenes = scenesList;
          }
        }
        this.moduleInnerLoading = false;
      });
}



CreateNewSluglineID = () =>{
 // console.log("scene id and slugline id for create new slugline",this.CreateSluglineForm.value);
 this.selectedscene='';
 SluglineStoryeditorComponent.viewscenenum='';
  this.selectedscene=this.selectedSceneList.scene_heading.numbering;
  SluglineStoryeditorComponent.viewscenenum=this.selectedSceneList.scene_heading.numbering;

  var scene_head='';
  scene_head=this.selectedSceneList.scene_heading.content.en;
  this.selectedslugline=this.CreateSluglineForm.value.GetSluglineId;

  var scene_div_id=this.selectedSceneList.scene_heading.div_id;
  var sceneNo;
  var scene_Number=[];

  SluglineStoryeditorComponent.viewsluglinenum=this.CreateSluglineForm.value.GetSluglineId;
  this.Closesluglinepopup();

  if( !SluglineStoryeditorComponent.popupShowVariable){

    sceneNo={
      sceneNumber:this.selectedSceneList.scene_heading.numbering,
      sluglineNumber:this.CreateSluglineForm.value.GetSluglineId
    }
     scene_Number=this.SluglineEditorComponent.CreateScene(this.selectedscene,this.selectedslugline,scene_head,scene_div_id,sceneNo);
  }

  this.HideShowEditer(this.selectedSceneList.scene_heading.numbering);

  if( SluglineStoryeditorComponent.popupShowVariable){
    this.saveExtraSlugline();

    sceneNo={
      sceneNumber:this.selectedSceneList.scene_heading.numbering,
      sluglineNumber:this.CreateSluglineForm.value.GetSluglineId
    }

    scene_Number = this.SluglineEditorComponent.CreateSceneAfter(this.selectedscene,this.selectedslugline,scene_head,scene_div_id,sceneNo);

    SluglineStoryeditorComponent.popupShowVariable=false;
  }
  SluglineStoryeditorComponent.final_view_scene_slugline=scene_Number;
  console.log("this is final output",SluglineStoryeditorComponent.final_view_scene_slugline)
  console.log("this is second final editor content",this.editorContent)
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
  //   //     console.log('test');
  //   //       // this.documentData = data.response;
  //   //       // this.documentLockStatus = data.response.lockstatus;
  //   //       //console.log("Printing Document Data: ",data.response);
  //   //   },
  //   //   error => {
  //   //   }
  //   // );
  //  // this.BreakdownService.exportAsExcelFile_task(AllShotdivisionDetails, this.document_name);
  // }

}
