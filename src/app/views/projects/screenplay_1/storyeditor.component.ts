import { Component, ViewChild, Input, Output, EventEmitter, ElementRef, OnInit, HostListener, ViewChildren } from '@angular/core';
import { QuillEditorComponent, EditorChangeContent, EditorChangeSelection } from 'ngx-quill';
import { AuthService } from '@app/shared/services/auth.service';
import { ProjectService } from '@app/shared/services/project.service';
import { EncrDecrService } from '@app/shared/services/encrypt.service';
import { Router, ActivatedRoute } from '@angular/router';
import { environment } from '../../../../environments/environment';
import { PopupSynopsisComponent } from './popup-synopsis/popup-synopsis.component'
import Quill from 'quill/dist/quill';
import * as uuid from 'uuid';
import * as $ from 'jquery';
import 'quill-mention';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { RevisionModalComponent } from './revision-modal/revision-modal.component';
import { EditorComponent } from './editor.component';

// import { Observable } from 'rxjs/Observable';
import { interval } from 'rxjs';

import {
  NavigationService,
  IMenuItem,
  IChildItem
} from '@app/shared/services/navigation.service';
import { ShotDivisonService } from '@app/shared/services/shotdivision.service';
import { Console } from 'console';
import { retry } from 'rxjs/operators';
import { content } from 'html2canvas/dist/types/css/property-descriptors/content';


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


var ScriptDataExtraSlugline = new Parchment.Attributor.Attribute('data-extraslugline', 'data-extraslugline', {
  scope: Parchment.Scope.BLOCK_BLOT
});
Quill.register({ 'attributors/attribute/data-extraslugline': ScriptDataExtraSlugline }, true);
Quill.register({ 'formats/data-extraslugline': ScriptDataExtraSlugline }, true);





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




var ScriptDataSceneExtraSluglineNumber = new Parchment.Attributor.Attribute('data-sceneextraslugnumber', 'data-sceneextraslugnumber', {
  scope: Parchment.Scope.BLOCK_BLOT
});
Quill.register({ 'attributors/attribute/data-sceneextraslugnumber': ScriptDataSceneExtraSluglineNumber }, true);
Quill.register({ 'formats/data-sceneextraslugnumber': ScriptDataSceneExtraSluglineNumber }, true);

@Component({
  selector: 'app-storyeditor',
  templateUrl: './storyeditor.component.html',
  styleUrls: ['./storyeditor.component.scss']
})
export class StoryeditorComponent {

  @ViewChild(QuillEditorComponent, { static: true }) editorInstance: QuillEditorComponent

  @ViewChild(QuillEditorComponent, { static: true }) static editorInstance1: QuillEditorComponent

  @Input() scenesObject: any;

  generatedSceneJsonObject: any;

  @Input() editorContent: string;

  @Input() editorContent1: [];

  @ViewChild('names1')  CreateNewSlugline1:ElementRef;
  
  @ViewChildren('mnj')  static mnj:ElementRef;

  @Input() projectId: string;

  @Input() documentId: string;

  @Input() screenplayId: string;

  @Output() contentChanged: EventEmitter<any> = new EventEmitter();

  @Output() userChangedContent: EventEmitter<any> = new EventEmitter();

  @Output() fileImportSelected: EventEmitter<any> = new EventEmitter();


  // @HostListener('window:scroll', ['$event']) 
  //   scrollHandler(event) {
  //     console.debug("Scroll Event");
  //   }

  arrayBuffer: any;
  filelist: any;
  file: File;
  name = 'hariprasath'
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
  modelRef:any;
  static cursorPos = 0;
  static isProcessPopup = false;
  static currentBlot = null;
  static selectedNode = null;
  static isFirstTextChange = -1;
  blured = false
  focused = false
  DummyObj:boolean=false;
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

  ngOnInit() {
    //this.project_id = localStorage.getItem('projectId');
    //this.document_id = localStorage.getItem('documentId');
  
    this.Activatedroute.paramMap.subscribe(params => {
      this.project_id = params.get('project_id');
      this.document_id = params.get('document_id');
      //////console.log("projectId =>", this.project_id , "documentId =>", this.document_id);
    });


    setTimeout(() => {
        console.log("this is chiled component values",this.editorContent1)
    }, 200);
    this.fetchDocumentById();

    this.navigationService.publishNavigationChange(this.project_id, this.document_id);

    /*var encrypted = this.EncryptService.set(environment.wpsEncryptKey, 'password@123456');
    var decrypted = this.EncryptService.get(environment.wpsEncryptKey, encrypted);

   //////console.log('Encrypted :' + encrypted);
   //////console.log('Encrypted :' + decrypted);*/

    // interval(30000).subscribe(x => {
      // this.saveScenes();
    // }); 
    // ////console.log("this is hari finding qill editpor",this.quillediter)
   
  }
  ngAfterViewInit(){
    
    var editors=this.editorInstance.quillEditor
    this.changedEditor(editors);
    ////console.log("this is editor content",editors)
}

  fetchDocumentById() {
    this.projectService.fetchDocumentsbyid(this.document_id)
    .subscribe(
      data => {
          this.documentData = data.response;
          this.documentLockStatus = data.response.lockstatus;
          //////console.log("Printing Document Data: ",data.response);
          // var editors=this.editorInstance.quillEditor
          // this.changedEditor(editors);
      },
      error => {
      }
    );
  }
  static modelservice;
  static CreateNewSlugline_pp;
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
    StoryeditorComponent.modelservice=this.modalService;
    // StoryeditorComponent.CreateNewSlugline_pp=this.CreateNewSlugline;
    console.log("Elemeta reference",BlotBlock)
   
    StoryeditorComponent.BlotTypes = {
      scenetitle: { value: 6, name: 'scenetitle', shortkey: 'T', description: 'Scene Title' },
      slugline: { value: 0, name: 'slugline', shortkey: 'S', description: 'Slugline' },
      extraslugline: { value: 9, name: 'extraslugline', shortkey: 'W', description: 'ExtraSlugline' },
      action: { value: 1, name: 'action', shortkey: 'A', description: 'Action' },
      character: { value: 2, name: 'character', shortkey: 'C', description: 'Character' },
      paranthetical: { value: 3, name: 'paranthetical', shortkey: 'P', description: 'Parenthetical' },
      dialogue: { value: 4, name: 'dialogue', shortkey: 'D', description: 'Dialogue' },
      transition: { value: 5, name: 'transition', shortkey: 'R', description: 'Transition' },
      note: { value: 7, name: 'note', shortkey: 'N', description: 'Notes' },
      synopsis: {  name: 'synopsis', shortkey: 'Y', description: 'Synopsis' }
    };

    StoryeditorComponent.BlotTypesMarginHeight = {
      scenetitle: 32,
      slugline: 32,
      extraslugline: 32,
      action: 16,
      character: 16,
      paranthetical: 0,
      dialogue: 0,
      transition: 0,
      note: 32,
      synopsis: 32
    };

    StoryeditorComponent.PopupBlotTypes = [
      { id: 6, value: 'SceneTitle' },
      { id: 0, value: 'Slugline' },
      { id: 9, value: 'ExtraSlugline' },
      { id: 1, value: 'Action' },
      { id: 2, value: 'Character' },
      { id: 3, value: 'Parenthetical' },
      { id: 4, value: 'Dialogue' },
      { id: 5, value: 'Transition' },
      { id: 7, value: 'Note' },
      { id: 15, value: 'Synopsis' }
    ];

    StoryeditorComponent.popupTypes = {
      Transition: {
        name: "Transition",
        values: StoryeditorComponent.Transitions,
        blotType: StoryeditorComponent.BlotTypes.transition.value
      },
      SluglineType: { name: "SluglineType", values: StoryeditorComponent.SluglineTypes, blotType: StoryeditorComponent.BlotTypes.slugline.value },
      ExtraSluglineType: { name: "ExtraSluglineType", values: StoryeditorComponent.SluglineTypes, blotType: StoryeditorComponent.BlotTypes.extraslugline.value },
      Location: { name: "Location", blotType: StoryeditorComponent.BlotTypes.extraslugline.value},
      DayTime: { name: "DayTime", values: StoryeditorComponent.TimesOfDay, blotType: StoryeditorComponent.BlotTypes.slugline.value },
      CharAp: { name: "CharAp", values: StoryeditorComponent.CharAp, blotType: StoryeditorComponent.BlotTypes.character.value },
      Character: { name: "Character", blotType: StoryeditorComponent.BlotTypes.character.value },
      BlotTypes: { name: "BlotTypes", values: StoryeditorComponent.PopupBlotTypes },
      RevisionType: { name: "RevisionTypes", values: ["New Revision", "Edit"] },
    };
// StoryeditorComponent.popupTypes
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
      // This will overwrite the default binding also named 'enter'
      enter: {
        key: StoryeditorComponent.KEYS.enter,
        handler: function (range, context) {
          // Handle enter button
          ////console.log("this is quill editor",this.quill)
          console.log("this is context range",context)
          console.log("this is range",range)
          StoryeditorComponent.onKeyEnter(range, context, this.quill);
        }
      },
      // This will overwrite the default binding also named 'keyup'
      keyup: {
        key: StoryeditorComponent.KEYS.up,
        handler: function (range, context) {
          // Handle keyup button
          //////console.log("up key pressed");
          return StoryeditorComponent.onKeyUp(range, context, this.quill);
        }
      },
      // This will overwrite the default binding also named 'keydown'
      keydown: {
        key: StoryeditorComponent.KEYS.down,
        handler: function (range, context) {
          // Handle keydown button
          //////console.log("down key pressed");
          return StoryeditorComponent.onKeyDown(range, context, this.quill);
        }
      },
      backspace: {
        key: StoryeditorComponent.KEYS.backspace,
        handler: function(range, context) {
          //Handle backspace key - delete
         StoryeditorComponent.cursorPos = range.index;       
          if (range.index === 0) return;
          if (range.length === 0) {
            //if at the begining of the line dont alllow to backspace into previous block
            let node = StoryeditorComponent.getCurrentBlot(this.quill, range.index);
            if (node && !context.prefix) {
              let prev = node ? node.prev : null;
              if (prev && (StoryeditorComponent.getBlotType(node.domNode) !== StoryeditorComponent.getBlotType(prev.domNode) || StoryeditorComponent.getBlotType(prev) == StoryeditorComponent.BlotTypes.slugline.value)) {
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
          // console.log("this is selected item")
          const editor = this.editorInstance.quillEditor;
          //////console.log(StoryeditorComponent.cursorPos);
          ////console.log('this is item value',item.value)
          StoryeditorComponent.selectItem(editor, item.value);
          StoryeditorComponent.isProcessPopup = false;
          StoryeditorComponent.checkScriptFormat(editor, 'onSelectionChange', true);
          var node = StoryeditorComponent.getCurrentBlot(editor, StoryeditorComponent.cursorPos);
          //////console.log(node);
          if(node != null)
          {
            const selectionEl = node.domNode;
            selectionEl.scrollIntoView({ block: 'center', inline: 'center' });
          }
        },
        source: (searchTerm, renderList) => {
          StoryeditorComponent.popupHandler = renderList;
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
    console.log("this is definition of the End")
  }
  static popupVariable;
  createCustomEditorBlots() {
    // console.log("this is datablockActions")
    StoryeditorComponent.popupVariable=this.CreateNewSlugline1;
    //////console.log(StoryeditorComponent.BlotTypes);
    for (var prop in StoryeditorComponent.BlotTypes) {
      // ////console.log("this is blot types ",prop)
      var type = StoryeditorComponent.BlotTypes[prop];
      ////console.log("this is class value",type.name)
      ////console.log("this is Object  value",type.value)
      registerCustomBlotBlock(type.name, type.value);
      if(type.name != 'synopsis'){
      }
    }

    function registerCustomBlotBlock(blotName, blotValue) {
      var ScriptBlock = getCustomScriptBlotBlock(blotName, blotValue);
      console.log("this is register",ScriptBlock )
      Quill.register(ScriptBlock, true);
    }

    function getCustomScriptBlotBlock(blotName, blotValue) {
      console.log("Its me")
      // var quille=this.editor   Instance1.quillEditor
      // import {  EditorComponent} from "./editor.component";
      class CustomScriptBlot extends BlotBlock {
        
        static divType = 'divblottype_';
        static allowedChildren = [TextBlock, Block, Inline, BlockEmbed, Break];
        static blotName = blotName;
        static className = CustomScriptBlot.divType + blotValue;
        static tagName = 'div';
        domNode = '';
        // popup :StoryeditorComponent;
        editorComponent:any;
        static popup_sy
        CreateNewSlugline1: any;
        static ppp
        constructor(domNode) {
          // console.log("this is getCustemor Location",BlotBlock)
          // console.log("this is msauda1",domNode)
          super(domNode);
          // console.log("this is msauda2",domNode)
          // console.log("this is suoer class",super(domNode))
          this.domNode = domNode;
          // this.popup = new StoryeditorComponent();
          StoryeditorComponent.popupVariable=this.CreateNewSlugline1;
          CustomScriptBlot.popup_sy = this.domNode;
          // console.log("this =====>",CustomScriptBlot.popup_sy)
        }

        static create(htmlElement) {
          console.log("this is popuo",htmlElement)
          if(blotName != StoryeditorComponent.BlotTypes.synopsis.name){
            // console.log("Empty")
          
            // if(blotName == StoryeditorComponent.BlotTypes.synopsis.name){
              // let node = super.create();
              console.log("this is editor content",blotName);
            // }else{
              let node = super.create();
              console.log("this is second element portal",node)
              if (htmlElement == true) {
                console.log("this is 1")
              
                node.setAttribute('id', uuid.v4());
              } else {
                console.log("this is 2")
                node.id = htmlElement.id;
              }
          // if(blotName != StoryeditorComponent.BlotTypes.synopsis.name){
          // }
          node.setAttribute('data-block', blotName);
          // return false
              ////console.log("this is data blockssssssssss",node)
              console.log("aaaaa",node)
              return node;
            // }
          
          }
          
          
          
          
            // }else{
            // StoryeditorComponent.savescenes();
            // console.log("this is elemenyts refernce",quille)
            // this.po
            // const popupVariable=StoryeditorComponent.modelservice.open(PopupSynopsisComponent,{
            //   ariaLabelledBy: "modal-basic-title",
            //   size: "lg",
            //   backdrop: 'static',
            //    keyboard: false
            // });
            // popupVariable.componentInstance.node=htmlElement

          // let node = super.create();
          // console.log("this is node ",node)
          // return node;

        }

        static value(node) {
          console.log("this is node second part")
          return node;
        }

        static formats(domNode) {
          console.log("this is inside call back")
          return domNode;
        }

        formats(domNode) {
          console.log("this is node formates",domNode)
          //console.log()
          const formats = super.formats();
          formats[blotName] = CustomScriptBlot.formats(this.domNode);
          console.log("blotname this is",blotName)
          return StoryeditorComponent.hasBlockFormat(formats, blotName);
        }

      }
      // console.log("extra slugline definition",CustomScriptBlot)
      return CustomScriptBlot;
    }
  }
  // insidesssssssssss(){

  // }
  static hasBlockFormat = function (formats, blotName) {
    console.log('hash Format 1',formats)
    // console.log('hash Format 1.1',blotName)
    if (formats.block !== undefined) {
      //console.log('hash Format 2')
      delete formats.block;
    }
    
    var hasFormat = false;
    //console.log("this_is ",formats)
    for (var p in StoryeditorComponent.BlotTypes) {
      // console.log("thisis vlot types")
      if (formats[p] && p === blotName) {
        // console.log("this_is inside a looping sataement",formats[p])
        hasFormat = true;
      } else {
        // alert();
        // console.log("1111111111111111111111111111111111")
        delete formats[p];
      }
    }
    if (!hasFormat) {
      formats.action = true;
    }
    ////console.log("hasBlockFormat() function called==>blotName==>" + blotName);
    // console.log('formats of the associations',formats);
    //console.log('hash Format 3',formats)
    return formats;
  }

  focus($event) {
    // tslint:disable-next-line:no-console
    ////console.log('focus', $event)
    this.focused = true
    this.blured = false
  }

  blur($event) {
    // tslint:disable-next-line:no-console
    ////console.log('blur', $event)
    this.focused = false
    this.blured = true
  }

  editorCreated(quill) {


    console.log("this is editor created")
    // tslint:disable-next-line:no-console
    // //console.log('editor-created', quill);
    // //console.log("Printing Sceenes Objects: ",this.scenesObject);
    // //console.log("Printing documentLockStatus: ",this.documentLockStatus);
    //quill.setSelection(999999);
    this.moduleInnerLoading = true;
    setTimeout(() => {
      if(this.documentLockStatus == "locked"){
        quill.disable(); /* DISABLE ENTIRE EDITOR - RESTRICT TO MAKE CHANGES IF THE SCRIPT IS LOCKED */
        this.scriptEditable = false;
      } else if(this.documentLockStatus == "default"){
        quill.focus();
        this.scriptEditable = true;
      }
      this.moduleInnerLoading = false;
    },1000);

    
    //console.log("this is editor created",quill.clipboard)
    quill.clipboard.addMatcher(Node.ELEMENT_NODE, function (node, delta) {//paste content event
      ////console.log(node);
      //console.log("this is editor created 123")
      // //console.log('Printing node: ', node);
      // //console.log('Printing delta: ', delta);
      ////console.log('pasted content');
      delta.ops.forEach(function (match) {
        ////console.log(match);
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
                ////console.log('blot alreadyExists');
                delete match.attributes.id;
              }
            } else {
              ////console.log("delete - 502 line number", match);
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
            //console.log("bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb")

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
  // createSynopsis(template){
  //   this.createSynopsis1(template);
  // }
static news;
  createSynopsis(template){
    StoryeditorComponent.news=this.CreateNewSlugline1
    console.log("this is definition",StoryeditorComponent.news)
    console.log("this is template reference variable",this.CreateNewSlugline1)
    console.log("this is model popup",template)
    this.modelRef=StoryeditorComponent.modelservice.open(PopupSynopsisComponent,{
      ariaLabelledBy: "modal-basic-title",
      size: "lg",
      backdrop: 'static',
       keyboard: false
    });
  }
  changedEditor(quill: EditorChangeContent | EditorChangeSelection) {
    // tslint:disable-next-line:no-console
    ////console.log('editor-change', quill);
    //console.log("First time enter")
    console.log("this is wuil editor",quill)
    var thisEditor = quill;
    // //console.log("this is quill editor",Quill.sources)
    if (thisEditor.source === Quill.sources.USER) {
      console.log("this is first user ")
      //console.log("this is first user name",thisEditor.event)
      ////console.log(thisEditor.event);
      if (thisEditor.event == "text-change") {
        console.log("this is text Change")
        ////console.log(thisEditor.content.ops);
        ////console.log(JSON.stringify(thisEditor.content.ops));
        ////console.log(thisEditor.editor.root.innerHTML);
        //var contents = quill.getContents();
        ////console.log('contents', contents);
        if (StoryeditorComponent.sluglineNumbersChanged) {
          StoryeditorComponent.sluglineNumbersChanged = false;
          console.log('none 1');
          return;
        }
        if (StoryeditorComponent.sceneTitleNumbersChanged) {
          StoryeditorComponent.sceneTitleNumbersChanged = false;
          console.log('none2 ');
          return;
        }
        var type = 'onTextChange';
        if (thisEditor.delta && thisEditor.delta.ops) {
          console.log("none 3")
          if (thisEditor.delta.ops.length >= 2 && thisEditor.delta.ops[1].delete && thisEditor.delta.ops[1].delete > 0) {
            console.log("none 4")
            //update slugline numbers after delete
            StoryeditorComponent.autosetSluglineNumbers(quill.editor);
          } else if (StoryeditorComponent.pastedItems === true) {
            console.log("none 5")
            StoryeditorComponent.pastedItems = false;
            //StoryeditorComponent.autosetSceneTitleNumbers(quill.editor);
            StoryeditorComponent.autosetSluglineNumbers(quill.editor);
          }
        }
        console.log('thisEditor.delta');
        StoryeditorComponent.checkScriptFormat(quill.editor, type);
        this.userChanged = true;
        this.userChangedContent.emit(this.userChanged);
        StoryeditorComponent.setCursorPosition(quill.editor, true);
      } else if (thisEditor.event == "selection-change") {
        console.log("this is first time second if")
        ////console.log(thisEditor);
        ////console.log(thisEditor.editor.root.innerHTML);
        if (thisEditor.source === Quill.sources.USER && thisEditor.range) {
          ////console.log("checkScriptFormat called in selection change event");
          StoryeditorComponent.checkScriptFormat(quill.editor, 'onSelectionChange', true);
          StoryeditorComponent.autosetSluglineNumbers(quill.editor);
          StoryeditorComponent.setCursorPosition(quill.editor, true);
        }
      }
      
    } else if (thisEditor.source === Quill.sources.API) {
      console.log("second time enter")
      ////console.log(thisEditor.event);
      if (StoryeditorComponent.isFirstTextChange === 0) {
        
        StoryeditorComponent.cursorPos = 1;
        var node = StoryeditorComponent.setCursorPosition(quill.editor, true);
        if (!StoryeditorComponent.getContentLength(quill.editor)) { //is empty
          //update scene title numbers
          var ch = quill.editor.scroll.children;
          if (ch.length === 1) {
            type = StoryeditorComponent.getBlotType(node);
            if (type !== StoryeditorComponent.BlotTypes.scenetitle.value) {
              StoryeditorComponent.changeScriptFormat(quill.editor, StoryeditorComponent.BlotTypes.scenetitle.name, Quill.sources.API);
            }
          }
          ////console.log('cursorPos = ' + _this.cursorPos);
        } else {
          //StoryeditorComponent.autosetSceneTitleNumbers(quill.editor);
          StoryeditorComponent.autosetSluglineNumbers(quill.editor);
        }
      }else{
        //console.log("API CHANGE")
        StoryeditorComponent.autosetSluglineNumbers(quill.editor);
        // this.saveScenes();
        //console.log("this is quil editor",)
        //console.log("finished the insert query",quill.editor)
      }
      StoryeditorComponent.isFirstTextChange++;
    }
    //this.generateJsonObject(quill);
  }
  calculatePageLines(totalOffsetHeight) {
    // var totalOffsetHeight;
    // console.log("this is calculate pageing numbers",totalOffsetHeight)
    var totalLines = totalOffsetHeight / 16;

    //////console.log(this.lines);
    var value = 0;
    value = totalLines / 7;
    //////console.log("rounding"+ Math.ceil(value));
    var rounding_value = Math.ceil(value);
    var linedena = 8;

    var roundval = rounding_value / linedena;
    //////console.log("roundval:- "+ Math.round(roundval));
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
    ////console.log("generateJsonObject() function called===>");
    if (thisEditor.event == "text-change") {
      ////console.log(thisEditor.content.ops);
      ////console.log(thisEditor.delta);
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

    ch.forEach((node)=> {
      // //console.log('this is reference quil editoer',node);
      var domNodeObject = node.domNode;
      // console.log("DomNode Object ====>",node)
      ////console.log(domNodeObject);
      if (domNodeObject) {
        // console.log("This is node enter")
        var divId = domNodeObject.id;
        var isSceneTitle = domNodeObject.dataset.scenetitle;
        if (isSceneTitle) {
          currentSceneTitleNumber = domNodeObject.dataset.scenetitle;
        }
        var blockType = domNodeObject.dataset.block;
        var marginHeight = StoryeditorComponent.BlotTypesMarginHeight[blockType];
        // console.log("{{{{{{{{{{{{{{{{{",currentSceneTitleNumber)
        
        if (prevSceneTitleNumber != currentSceneTitleNumber) {
          // console.log("this is entered If part")
          // return false;
          if (currentSceneTitleNumber > 1) {
            sluglineTempObject["slugline_body"] = sluglineBodyTempArray;
            // console.log("this is Slugline body",sluglineTempObject["slugline_body"])
            if (initialSluglineObject) {
              // console.log("this is node definition",initialSluglineObject)
              ////console.log(initialSluglineObject['slugline_htmlcontent'].replace(/<[^>]*>/g, ''));
              ////console.log(sluglineHTMLTempString.replace(/<[^>]*>/g, ''));
              //Strip html tags and check string
              initialSluglineObject['slugline_htmlcontent'] = encryptServiceObject.get(environment.wpsEncryptKey, initialSluglineObject['slugline_htmlcontent']);
              ////console.log(initialSluglineObject['slugline_htmlcontent'].replace(/<[^>]*>/g, ''));
              if (initialSluglineObject['slugline_htmlcontent'].replace(/<[^>]*>/g, '') !== sluglineHTMLTempString.replace(/<[^>]*>/g, '')) {
                ////console.log("Not equal");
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
              // console.log("this is os definition ")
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
            // console.log("this is the final output of the json files",tempSluglineArray)

            sluglineBodyTempArray = [], sluglineLocationTempArray = [], sluglineCountTempArray = [], sluglineCharacterTempArray = [];
            sluglineSynopsisTempArray = {}, sluglineNotesTempArray = {};
            sluglineHTMLTempString = "";
            sluglineTempObject = { "slugline_id": "", "slugline_pages": "", "sl_offset_height": 0, "slugline_locations": [], "slugline_count": [], "slugline_characters": [],"slugline_elements_disp": [],"slugline_elements": [], "slugline_elements_data": [], "slugline_heading": {}, "slugline_body": [], "slugline_htmlcontent": "", "slugline_breakdown_htmlcontent": "", "slugline_shotdivisions_htmlcontent": "", "breakdown_reset": "N", "shotdivisions_reset": "N", "slugline_synopsis": {}, "slugline_notes": {} };

            sceneTitleTempObject["scene_body"] = tempSluglineArray;
            sceneTitleTempObject["htmlcontent"] = encryptServiceObject.set(environment.wpsEncryptKey, sceneTitleHTMLTempString);
            sceneTitleTempObject["locations"] = sceneTempLocationArray;
            sceneTitleTempObject["characters"] = sceneTempCharacterArray;
            tempArray.push(sceneTitleTempObject);//insert previous scene title temp json top main json object
            // console.log("this is final sceene element insode a looping statement",tempArray)
            tempSluglineArray = [];
            prevSluglineNumber = "";
            sluglineOffsetHeight = 0;
            sceneTitleHTMLTempString = "";
            sceneTempLocationArray = [], sceneTempCharacterArray = []
            sceneTitleTempObject = { "scene_id": "", "locations": [], "characters": [], "elements": [], "scene_heading": {}, "scene_body": [], "htmlcontent": "", "encrypted": "Y" };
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
          ////console.log(tempHeadingTempJson);
          sceneTitleTempObject["scene_id"] = divId;
          sceneId = divId;
          sceneTitleTempObject["scene_heading"] = tempSceneHeadingTempJson;
          var elementsData = parentObject.checkSceneElementsList(sceneId);//to get previous elements for the scene
          sceneTitleTempObject["elements"] = elementsData;
          prevSceneTitleNumber = currentSceneTitleNumber;
        } else {
          // return false;
          var isSlugline = domNodeObject.dataset.slugline;
          // console.log("IS Slugline =====>",node)
          if (isSlugline) {
            currentSluglineNumber = domNodeObject.dataset.slugline;
          }
          // console.log("currentSluglineNumber==>" + currentSluglineNumber);
          // var isExtraSlugline =domNodeObject.dataset.extraslugline;
          // var currentExtraSluglineNumber;
          // if(isExtraSlugline){
            //   currentExtraSluglineNumber = domNodeObject.dataset.extraslugline;
            // }
            // console.log("this is entered else part")
            // //console.log("currentExtraSluglineNumber==>" + currentExtraSluglineNumber);
            if ((prevSluglineNumber != currentSluglineNumber)) {
              if (currentSluglineNumber > 1 && prevSluglineNumber) {
              sluglineTempObject["slugline_body"] = sluglineBodyTempArray;
              ////console.log(initialSluglineObject);
              if (initialSluglineObject) {
                ////console.log(initialSluglineObject['slugline_htmlcontent'].replace(/<[^>]*>/g, ''));
                ////console.log(sluglineHTMLTempString.replace(/<[^>]*>/g, ''));
                //Strip html tags and check string
                initialSluglineObject['slugline_htmlcontent'] = encryptServiceObject.get(environment.wpsEncryptKey, initialSluglineObject['slugline_htmlcontent']);
                ////console.log(initialSluglineObject['slugline_htmlcontent'].replace(/<[^>]*>/g, ''));
                if (initialSluglineObject['slugline_htmlcontent'].replace(/<[^>]*>/g, '') !== sluglineHTMLTempString.replace(/<[^>]*>/g, '')) {
                  ////console.log("Not equal");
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
                // console.log("this is second inside looping")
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
              // console.log("this is entered in a first looping statement")
              sluglineTempObject = { "slugline_id": "", "slugline_pages": "", "sl_offset_height": 0, "slugline_locations": [], "slugline_count": [], "slugline_characters": [], "slugline_elements_disp": [],"slugline_elements": [], "slugline_elements_data": [], "slugline_heading": {}, "slugline_body": [], "slugline_htmlcontent": "", "slugline_breakdown_htmlcontent": "", "slugline_shotdivisions_htmlcontent": "", "shotdivisions_reset": "N", "breakdown_reset": "N", "slugline_synopsis": {}, "slugline_notes": {} };
            }
              var sluglineScript = StoryeditorComponent.getSluglineHeadingInfo(domNodeObject.innerHTML.replace(/(<([^>]+)>)/gi, ""));
              ////console.log(sluglineScript);
              // debugger
              var tempHeadingTempJson = {
                "div_id": divId,
                "class_name": domNodeObject.className,
                "offset_height": parseInt(domNodeObject.offsetHeight) + parseInt(marginHeight),
                "numbering": currentSluglineNumber,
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
              // console.log("this is inside a looping statements of set hight",domNodeObject)
              sluglineOffsetHeight += parseInt(domNodeObject.offsetHeight) + parseInt(marginHeight);
              // console.log("this is page calculation inside a offset hight",sluglineOffsetHeight)
              //domNodeObject.setAttribute("data-scenetitle", currentSceneTitleNumber);
              ////console.log(tempHeadingTempJson);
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
            // console.log("this is parseInt",parseInt(domNodeObject.offsetHeight))
            sluglineOffsetHeight += parseInt(domNodeObject.offsetHeight) + parseInt(marginHeight);
            if (blockType == "action" || blockType == "dialogue") {
              var selectedRevisionId = "";
              if (initialSluglineObject) {
                for (let [keyDiv, sluglineBodyObject] of Object.entries(initialSluglineObject['slugline_body'])) {
                  if (sluglineBodyObject['div_id'] == divId) {
                    ////console.log("div id matched");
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
              // //console.log("Printing CharacterName: ", characterName);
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
        //console.log('this is scene html cotent',sceneTitleHTMLTempString)
      }
    });
    // console.log("this is inside a looping statements")
    sluglineTempObject["slugline_body"] = sluglineBodyTempArray;
    if (initialSluglineObject) {
      ////console.log(initialSluglineObject['slugline_htmlcontent'].replace(/<[^>]*>/g, ''));
      ////console.log(sluglineHTMLTempString.replace(/<[^>]*>/g, ''));
      //Strip html tags and check string
      initialSluglineObject['slugline_htmlcontent'] = encryptServiceObject.get(environment.wpsEncryptKey, initialSluglineObject['slugline_htmlcontent']);
      ////console.log(initialSluglineObject['slugline_htmlcontent'].replace(/<[^>]*>/g, ''));
      if (initialSluglineObject['slugline_htmlcontent'].replace(/<[^>]*>/g, '') !== sluglineHTMLTempString.replace(/<[^>]*>/g, '')) {
        ////console.log("Not equal");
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
    ////console.log(sluglineSynopsisTempArray);
    ////console.log(sluglineNotesTempArray);

    sluglineTempObject["slugline_synopsis"] = sluglineSynopsisTempArray;
    sluglineTempObject["slugline_notes"] = sluglineNotesTempArray;
    tempSluglineArray.push(sluglineTempObject);//insert previous slugline temp json top main json object

    sceneTitleTempObject["scene_body"] = tempSluglineArray;
    sceneTitleTempObject["htmlcontent"] = encryptServiceObject.set(environment.wpsEncryptKey, sceneTitleHTMLTempString);
    sceneTitleTempObject["locations"] = sceneTempLocationArray;
    sceneTitleTempObject["characters"] = sceneTempCharacterArray;
    tempArray.push(sceneTitleTempObject);//insert previous sceneTitle / first sceneTitle temp json top main json object
    ////console.log(tempArray);
    finalJsonObject = tempArray;
    //this.scenesObject = finalJsonObject;
    this.generatedSceneJsonObject = finalJsonObject;
    // console.log("this is save functions looping statement")
    //var currentHTMLString = quill.editor.root.innerHTML;
    ////console.log(currentHTMLString);
  }

  /** Updating the shotdivisions script to non-script while editing the script */
  updateScriptToNonscript(project_id, document_id, scene_id, slugline_id) {  
    this.shotdivisionsService.updateScriptToNonscript(project_id, document_id, scene_id, slugline_id)
      .subscribe(data => {
        //console.log("updateScriptToNonscript: ", data);
      });
  }
  saveScenes() {
    const quill = this.editorInstance.quillEditor;
    this.generateJsonObject(quill, this.EncryptService);
    ////console.log("DB Scene Object", this.scenesObject);
    ////console.log("Generated Scene Object", this.generatedSceneJsonObject);
    ////console.log(JSON.stringify(this.generatedSceneJsonObject));
    // console.log("this is final save lements inside a editor",this.generatedSceneJsonObject)
    // this.generatedSceneJsonObject.forEach(element => {
    //   element.htmlcontent
    //   var finalString = this.EncryptService.get(environment.wpsEncryptKey,element.htmlcontent);
    //   console.log("this is  inside a loopiindsssss",finalString)
    // });
    // return false;

    this.contentChanged.emit(this.generatedSceneJsonObject);
  }

  checkSceneElementsList(sceneId) {
    let elementsData = [];
    if (this.scenesObject != undefined) {
      for (let [key, sceneObject] of Object.entries(this.scenesObject)) {
        if (sceneObject['scene_id'] == sceneId) {
          ////console.log("scene id matched");
          elementsData = sceneObject['elements'];
          break;
        }
      }
    }
    return elementsData;
  }

  OpenPopup(event) {
    console.log("this is eents",event)

    this.editorInstance.quillEditor
    console.log("this is quill editor",this.editorInstance.quillEditor.editor.scroll.children)
    var ql=this.editorInstance.quillEditor.editor.scroll.children
    ql.forEach(element => {
      console.log("this is kiiiiii",element.domNode)
    });
    return false;
    const popupVariable=StoryeditorComponent.modelservice.open(PopupSynopsisComponent,{
            ariaLabelledBy: "modal-basic-title",
            size: "lg",
            backdrop: 'static',
              keyboard: false
          });



    // alert();
    // name 
    // const CustomScriptBlot = new CustomScriptBlot();
    // console.log('cus',CustomScriptBlot)
    // class popup extends BlotBlock {
    
    //   super(Node);
    //   this.function();
    //  } 

    //  function(){

    //    let node = super.create();
    //    console.log("this is node ",node)
    //  }
    // }
    // return popup;
  }


  getInitialSluglineObject(sceneId, sluglineId) {
    let returnSluglineObject: any = "";
    if (this.scenesObject != undefined) {
      for (let [key, sceneObject] of Object.entries(this.scenesObject)) {
        if (sceneObject['scene_id'] == sceneId) {
          ////console.log("scene id matched");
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
          ////console.log("scene id matched");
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
          ////console.log("scene id matched");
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
          ////console.log("scene id matched");
          for (let [keySlugline, sluglineObject] of Object.entries(sceneObject['scene_body'])) {
            if (sluglineObject['slugline_id'] == sluglineId) {
              ////console.log("slugline id matched");
              for (let [keyDiv, sluglineBodyObject] of Object.entries(sluglineObject['slugline_body'])) {
                if (sluglineBodyObject['div_id'] == divId) {
                  ////console.log("div id matched");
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
    //console.log("Key tab enter")
    var format = context.format,
      isEmpty = context.empty,
      suffix = context.suffix,
      currentBlot = StoryeditorComponent.getCurrentFormat(format),
      nextBlot = null;

    var node = StoryeditorComponent.getCurrentBlot(quillEditor, range.index);

    StoryeditorComponent.checkScriptFormat(quillEditor, 'onKeyTab');

    switch (currentBlot) {
      case StoryeditorComponent.BlotTypes.action.name:
        nextBlot = StoryeditorComponent.BlotTypes.character.name;
        break;

      case StoryeditorComponent.BlotTypes.character.name:
        nextBlot = StoryeditorComponent.BlotTypes[isEmpty ? 'transition' : 'paranthetical'].name;
        break;

      case StoryeditorComponent.BlotTypes.dialogue.name:
        nextBlot = StoryeditorComponent.BlotTypes.paranthetical.name;
        break;

      case StoryeditorComponent.BlotTypes.paranthetical.name:
        nextBlot = StoryeditorComponent.BlotTypes.dialogue.name;
        break;

      case StoryeditorComponent.BlotTypes.transition.name:
        nextBlot = StoryeditorComponent.BlotTypes.slugline.name;
        break;

      case StoryeditorComponent.BlotTypes.slugline.name:
        nextBlot = StoryeditorComponent.BlotTypes.action.name;
        break;
    }
    ////console.log("Next==>" + next);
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
    // console.log("On key enter")
    if (StoryeditorComponent.isPopupOpen) {
      //StoryeditorComponent.selectItem(quillEditor);
      return false;
    }
    else {
      var format = context.format,
        isEmpty = context.empty,
        suffix = context.suffix,
        currentBlot = StoryeditorComponent.getCurrentFormat(format),
        nextBlot = null,
        removeExtraPar = !suffix || suffix && suffix.trim() === '',
        popupType;
        console.log("cureenet blot",currentBlot)
        console.log("Empty",isEmpty)
      if (isEmpty) {
        //nextBlot = StoryeditorComponent.BlotTypes.slugline.name;
        if((currentBlot === StoryeditorComponent.BlotTypes.extraslugline.name) || (currentBlot === StoryeditorComponent.BlotTypes.slugline.name) ){
          // console.log("Extrs Slugline")
          StoryeditorComponent.showPopup(quillEditor, StoryeditorComponent.popupTypes.SluglineType);
        }else{
          StoryeditorComponent.showPopup(quillEditor, StoryeditorComponent.popupTypes.BlotTypes);
        }
      } else {
        var node = StoryeditorComponent.getCurrentBlot(quillEditor, range.index);
        if ((currentBlot === StoryeditorComponent.BlotTypes.slugline.name ) || (currentBlot ===  StoryeditorComponent.BlotTypes.extraslugline.name)) {
          console.log("............................",node)
          var nextPopup = StoryeditorComponent.getNextPopup(quillEditor, node);
          console.log("this is slugline process 4525",nextPopup)
          if (nextPopup) {
            console.log("this is slugline process 45",StoryeditorComponent.popupTypes[nextPopup])
            StoryeditorComponent.showPopup(quillEditor, StoryeditorComponent.popupTypes[nextPopup]);
          } else {
            // console.log("this is empty null")
            nextBlot = StoryeditorComponent.BlotTypes.action.name;
            StoryeditorComponent.currentBlot = currentBlot;
            StoryeditorComponent.insertEmbed(quillEditor, node, currentBlot, true);
          } 
        }
         else {
          switch (currentBlot) {

            case StoryeditorComponent.BlotTypes.scenetitle.name :
              nextBlot = StoryeditorComponent.BlotTypes.slugline.name;
              popupType = StoryeditorComponent.popupTypes.SluglineType.name;
              break;

            case StoryeditorComponent.BlotTypes.note.name:
              nextBlot = StoryeditorComponent.BlotTypes.slugline.name;
              popupType = StoryeditorComponent.popupTypes.SluglineType.name;
              break;
              
            case StoryeditorComponent.BlotTypes.synopsis.name:
              // console.log("this is second conosole")
              nextBlot = StoryeditorComponent.BlotTypes.slugline.name;
              popupType = StoryeditorComponent.popupTypes.SluglineType.name;
              break;
            
            case StoryeditorComponent.BlotTypes.character.name:
              nextBlot = StoryeditorComponent.BlotTypes.dialogue.name;
              break;

            case StoryeditorComponent.BlotTypes.dialogue.name:
              nextBlot = StoryeditorComponent.BlotTypes.action.name;
              break;

            case StoryeditorComponent.BlotTypes.paranthetical.name:
              nextBlot = StoryeditorComponent.BlotTypes.dialogue.name;
              break;

            case StoryeditorComponent.BlotTypes.transition.name:
              nextBlot = StoryeditorComponent.BlotTypes.slugline.name;
              popupType = StoryeditorComponent.popupTypes.SluglineType.name;
              break;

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

          StoryeditorComponent.currentBlot = nextBlot;
          console.log("this is finaly disition")
          StoryeditorComponent.insertEmbed(quillEditor, node, nextBlot, true);
          if (popupType) {
            StoryeditorComponent.showPopup(quillEditor, StoryeditorComponent.popupTypes[popupType]);
          }
        }
      }
    }
  }

  static showPopup = function (quillEditor, popup, searchTerm = '', startPos = '') {
    ////console.log(popup);
    var popupType = popup ? popup.name : null;
    ////console.log(popupType);
    if (!popupType) {
      return;
    }
    ////console.log("isPopupOpen==>" + StoryeditorComponent.isPopupOpen);
    ////console.log("popupType==>" + StoryeditorComponent.popupInfo.popupType);
    if (!StoryeditorComponent.isPopupOpen || StoryeditorComponent.isPopupOpen && StoryeditorComponent.popupInfo.popupType !== popupType) {
      StoryeditorComponent.popupInfo.startPos = (startPos !== undefined && startPos != "") ? startPos : StoryeditorComponent.cursorPos;
      StoryeditorComponent.popupInfo.popupType = popupType;
      StoryeditorComponent.popupSource(quillEditor, searchTerm ? searchTerm : '', popupType);
    }
    ////console.log("showPopup function called===cursorPos=>" + StoryeditorComponent.cursorPos);
    ////console.log("showPopup function called===startPospassed=>" + startPos);
    ////console.log("showPopup function called==>" + StoryeditorComponent.popupInfo.startPos);
    return;
  };

  static getNextPopup = function (quillEditor, node) {
    console.log("entr next popup")
    if (!node) {
      return null;
    }
    ////console.log("getBlotType==>" + StoryeditorComponent.getBlotType(node));
    var val = StoryeditorComponent.processNodeValue(quillEditor, node),
      hasVal = val && val.trim().length > 1;
    ////console.log(val);
    ////console.log(hasVal);
    switch (StoryeditorComponent.getBlotType(node)) {
      case StoryeditorComponent.BlotTypes.slugline.value:
        if (!StoryeditorComponent.hasSluglineType(node)) {
          // console.log("mani1")
          return 'SluglineType';
        } else if (!StoryeditorComponent.hasLocation(node)) {
          // console.log("mani2")
          return 'Location';
        } else if (!StoryeditorComponent.hasDayTime(node)) {
          // console.log("mani3")
          return 'DayTime';
        }
        return null;


        case StoryeditorComponent.BlotTypes.extraslugline.value:
        if (!StoryeditorComponent.hasSluglineType(node)) {
          console.log("hari1")
          return 'ExtraSluglineType';
        } else if (!StoryeditorComponent.hasLocation(node)) {
          console.log("hari2")
          return 'Location';
        } else if (!StoryeditorComponent.hasDayTime(node)) {
          console.log("hari3")
          return 'DayTime';
        }
        console.log("extra slugline")
        return null;

      case StoryeditorComponent.BlotTypes.character.value:
        if (!hasVal) {
          return 'Character';
        } else if (!StoryeditorComponent.hasCharacterAp(node)) {
          return 'CharAp';
        }
        return null;
      case StoryeditorComponent.BlotTypes.transition.value:
        if (!hasVal) {
          return 'Transition';
        }
        return null;
    }
    return null;
  };

  static checkScriptFormat(quillEditor, type, withSelect = false) {
    console.log('checkScriptFormat==>' + type);
    //console.log("this is secons constructor function")
    if (StoryeditorComponent.isProcessPopup) {
      ////console.log('isProcessPopup==>' + type);
      return;
    }
    StoryeditorComponent.isProcessPopup = true;
    var textAfter, offset, nextPopup,
      node = StoryeditorComponent.setCursorPosition(quillEditor, withSelect);
    ////console.log(node);
    if (node) {
      var blotType = StoryeditorComponent.getBlotType(node);
      ////console.log(blotType);
      ////console.log("isFirstTime==>", StoryeditorComponent.isFirstTime);
      if (blotType === StoryeditorComponent.BlotTypes.slugline.value && quillEditor.scroll.children.length === 1) {
        $(".ql-scenetitle").click();
      }
      else if (blotType !== StoryeditorComponent.BlotTypes.slugline.value && blotType !== StoryeditorComponent.BlotTypes.scenetitle.value && quillEditor.scroll.children.length === 1) {
        $(".ql-scenetitle").click();
      }
      else if (blotType !== StoryeditorComponent.BlotTypes.slugline.value && blotType !== StoryeditorComponent.BlotTypes.scenetitle.value && quillEditor.scroll.children.length === 2) {
        var prevNode = node.prev;
        ////console.log("prevNode", prevNode);
        if (prevNode != null) {
          var prevBlot = StoryeditorComponent.getBlotType(prevNode);
          if (prevBlot != StoryeditorComponent.BlotTypes.slugline.value) {
            ////console.log("Prev no slugline blot, delete current blot and insert scene title blot");
            $(".ql-slugline").click();
          }
        }
      }
      StoryeditorComponent.hidePopupList();
      //if is first slugline
      if (StoryeditorComponent.isFirstTime && quillEditor.scroll.children.length === 1 && StoryeditorComponent.getNodeValue(quillEditor, node).trim() === '' && blotType !== StoryeditorComponent.BlotTypes.slugline.value) {
        // console.log("extra slugline process 1")
        StoryeditorComponent.isFirstTime = false;
        if (StoryeditorComponent.isPopupOpen) {
          StoryeditorComponent.hidePopupList();
          ////console.log('close popup');
        }
        node = StoryeditorComponent.changeScriptFormat(quillEditor, StoryeditorComponent.BlotTypes.scenetitle.name);
        offset = node.offset();
        nextPopup = StoryeditorComponent.popupTypes.SluglineType.name;
        ////console.log("first slugline==>" + nextPopup);
      }
      var cursorParId = node ? node.domNode.id : 0;
      ////console.log(cursorParId);
      if (StoryeditorComponent.isPopupOpen) {
        // console.log("extra slugline process 2")
        ////console.log("inside loop");
        var startPos = StoryeditorComponent.popupInfo.startPos;
        node = StoryeditorComponent.getCurrentBlot(quillEditor, startPos);
        var startParId = node ? node.domNode.id : null,
        popupType = StoryeditorComponent.popupInfo.popupType;
        if ((!startParId || startParId && cursorParId !== startParId) || (StoryeditorComponent.popupTypes[popupType].BlotTypes !== blotType)) {
          StoryeditorComponent.hidePopupList();
        }
        else {
          textAfter = quillEditor.editor.getText(startPos, StoryeditorComponent.cursorPos - startPos);
          StoryeditorComponent.popupSource(quillEditor, textAfter, popupType);
        }
      }
      else {
        console.log("extra slugline process 3")
        ////console.log("outside loop");
        nextPopup = StoryeditorComponent.getNextPopup(quillEditor, node);
        var offset1 = node.offset();
        var characterText = "";
        ////console.log("outside loop==>" + blotType + "<===>" + offset1 + "<==>" + type);
        if (type === 'onTextChange' && quillEditor.scroll.children.length > 1) {
          // console.log("PPPPPPPPPPPPPPP4",)
          if (blotType === StoryeditorComponent.BlotTypes.transition.value || blotType === StoryeditorComponent.BlotTypes.slugline.value && nextPopup === StoryeditorComponent.popupTypes.SluglineType.name || blotType === StoryeditorComponent.BlotTypes.character.value && nextPopup === StoryeditorComponent.popupTypes.Character.name || blotType === StoryeditorComponent.BlotTypes.extraslugline.value && nextPopup === StoryeditorComponent.popupTypes.ExtraSluglineType.name) {
            console.log("inside 1",blotType)
            offset = offset1;
          }
          else if (blotType === StoryeditorComponent.BlotTypes.scenetitle.value || blotType === StoryeditorComponent.BlotTypes.action.value || blotType === StoryeditorComponent.BlotTypes.dialogue.value || blotType === StoryeditorComponent.BlotTypes.paranthetical.value || blotType === StoryeditorComponent.BlotTypes.note.value || blotType === StoryeditorComponent.BlotTypes.synopsis.value) {
            console.log("inside 2")
            StoryeditorComponent.closePopupList();
          }
          else {
            // console.log("inside 3")
            var hasSpaceBefore,
              val = StoryeditorComponent.getNodeValue(quillEditor, node),
              prevText = quillEditor.editor.getText(offset1, StoryeditorComponent.cursorPos - offset1);

            ////console.log(val);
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
                      ////console.log("deleteText called==>");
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
          // console.log("PPPPPPPPPPPPPPP1")
          StoryeditorComponent.closePopupList();
        }
        else if (type === 'onCustomKey') {
          // console.log("PPPPPPPPPPPPPPP2")
          if (StoryeditorComponent.getNodeValue(quillEditor, node) === '' && nextPopup) {
            offset = StoryeditorComponent.cursorPos;
          }
        } else if (type === 'onSelectionChange') {
          // console.log("PPPPPPPPPPPPPPP3")
          offset = StoryeditorComponent.cursorPos;
        }
      }
      // console.log("?????????????????",nextPopup)
      // console.log("?????????????????",offset)
      console.log("LLLLLLL",offset, nextPopup);
      if (offset !== undefined && nextPopup) {
        textAfter = quillEditor.editor.getText(offset, StoryeditorComponent.cursorPos - offset);
        ////console.log('show popup ' + nextPopup + ' at ' + offset);
        console.log("?????????????????")
        
        let isCharAp: boolean = nextPopup === StoryeditorComponent.popupTypes.CharAp.name;       
        if(isCharAp && textAfter.includes('(')) {
          console.log("this is change script format inside a is Charpe",nextPopup)
          StoryeditorComponent.showPopup(quillEditor, StoryeditorComponent.popupTypes[nextPopup], (textAfter ? textAfter : characterText), offset);        
        }
        else if(!isCharAp) {
          console.log("this is change script format inside a is Charpe11",nextPopup)
          if(nextPopup == 'ExtraSluglineType'){
            nextPopup = 'SluglineType';
          }
          console.log("this is change script format inside a is Charpe12",nextPopup)
          StoryeditorComponent.showPopup(quillEditor, StoryeditorComponent.popupTypes[nextPopup], (textAfter ? textAfter : characterText), offset);
        }
      }
    }
    StoryeditorComponent.isProcessPopup = false;
    StoryeditorComponent.hidePopupList();
    StoryeditorComponent.autosetSluglineNumbers(quillEditor);
  }

  static showPopupList = function () {
    ////console.log("showPopupList called");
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
    StoryeditorComponent.isProcessPopup = false;
    $(".ql-mention-list-container").css("visibility", "hidden");
    $(".ql-mention-list-container").hide();
    $(".ql-mention-list-item").removeClass("selected");
  };
  static hidePopupList = function () {
    ////console.log("hidePopupList called");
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
    ////console.log("Insert Embed function()==>" + format);
    var index = _this.getSelection(quillEditor, _this.cursorPos);

    if (_this.isPopupOpen) {
      _this.hidePopupList();
    }

    if (quillEditor.scroll.children.length === 1 && StoryeditorComponent.getNodeValue(quillEditor, node) === '') {
      ////console.log("hide popup condition");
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
    
    ////console.log('ScriptingModule.prototype.autosetSluglineNumbers');
    var _this = StoryeditorComponent;
    var isLocked, isLockedFirst;
    //console.log("first if condition")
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
      //console.log("Second if condition")
      StoryeditorComponent.setAlphaNumericalSluglineNumbers(quillEditor);
    } else {
      //console.log("third if condition")
      StoryeditorComponent.setNumericalSluglineNumbers(quillEditor);
    }
  };

  static setNumericalSluglineNumbers = function (quillEditor) {
    ////console.log('setNumericalSluglineNumbers');
    /*if (_this.isScriptLockedFirst) {
        return;
    }*/
    var changed = false;
    StoryeditorComponent.processEmptySluglineNumber(quillEditor, function (node, s, sn) {
      //console.log("Numeric functions 123",sn)
      if (!s || s && (s.n !== sn || s.b || s.a)) {
        changed = true;
        ////console.log("setNumericalSluglineNumbers function called===>" + sn);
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
    ////console.log('setNumericalSluglineNumbers');
    var node, i = 0, j = -1,
      ch = quillEditor.scroll.children,
      l = ch && ch.length > 0 ? ch.length : 0, prev;
    if (l > 0) {
      var unnumbered = [], numbered = [], el;
      while ((node = (i === 0 ? ch.head : node.next)) && i < l) {
        //////console.log('i: '+i);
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
    ////console.log("processEmptySluglineNumber function called==>");
    var node, i = 0, j = 0, k = 0,slm=1,
    ch = _this.editor.scroll.children,
      l = ch && ch.length > 0 ? ch.length : 0;
    var parentSceneNumber;
    if (l > 0) {
      while ((node = (i === 0 ? ch.head : node.next)) && i < l) {
        if (!node) {
          break;
        }
        var extraSluglineNumber;
        //console.log("Set slugline numbers iniseide ",node);
        
        if (StoryeditorComponent.getBlotType(node) === StoryeditorComponent.BlotTypes.slugline.value && parentSceneNumber != "" && parentSceneNumber != undefined) {

          
          // if(StoryeditorComponent.getBlotType1(node).name == 'slugline'){
            //console.log("This is slugline if condition")
            var s = StoryeditorComponent.getSluglineNumber(node.domNode, node), sn,kl=0;
            sn = j + 1;
            //console.log("this is final edition of output insode a numbering of first slugline numbering",sn)
            ////console.log("Parent Scene Numbering==>", parentSceneNumber, "Slugline Numbering==>", sn);
            node.domNode.setAttribute("data-sceneslugnumber", parentSceneNumber + "." + sn);//scene slugline number - 1.1,2.2 - concat scene number and slugline number
            // //console.log("this is present scene number",parentSceneNumber)
            console.log("this is present scene number1",node.domNode.getAttribute('data-sceneslugnumber'))
            //console.log("this is present Slugline number",sn)
            // console.log("this is processEmplty Slugline number2",slm)
            node.domNode.setAttribute("data-slugline", slm);
            node.domNode.dataset.slugline = slm;
            node.domNode.removeAttribute("data-scenetitle");
            node.domNode.dataset.sceneslugnumber = parentSceneNumber + "." + sn;
            extraSluglineNumber = sn;
            slm++;
            // if (next(node, s, sn)) {
            //   break;
            // }
            j++;
            // }

        } else if (StoryeditorComponent.getBlotType(node) === StoryeditorComponent.BlotTypes.scenetitle.value) {
          var s = StoryeditorComponent.getSluglineNumber(node.domNode, node), sn;
          sn = k + 1;
          parentSceneNumber = sn;
          ////console.log("Parent Scene Numbering==>", parentSceneNumber, "Slugline Numbering==>", sn);
          node.domNode.removeAttribute("data-sceneslugnumber");
          node.domNode.removeAttribute("data-slugline");
          console.log("this is processEmlty Sluglines nubers inside a looping state ment",next(node, s, sn))
          if (next(node, s, sn)) {
            break;
          }
          k++;
        }
        else if(StoryeditorComponent.getBlotType(node) === StoryeditorComponent.BlotTypes.extraslugline.value){
          //  console.log("this is Set Slugline numbers",StoryeditorComponent.getBlotType(node),StoryeditorComponent.BlotTypes.extraslugline.value)
          //console.log("this is enter a extra slugline ")

          //console.log("This is Extraslugline if condition")
          var s = StoryeditorComponent.getSluglineNumber(node.domNode, node), sn;
          sn = kl + 1;
          var character = String.fromCharCode(64 + sn);
          ////console.log("Parent Scene Numbering==>", parentSceneNumber, "Slugline Numbering==>", sn);
          node.domNode.setAttribute("data-sceneslugnumber", parentSceneNumber + "." + sn);//scene slugline number - 1.1,2.2 - concat scene number and slugline number
          //console.log("this is present scene number",slm)
          // console.log("this is processEmplty Slugline number1",slm)

          node.domNode.setAttribute("data-slugline", slm);
          node.domNode.dataset.slugline = slm;
          // node.domNode.dataset.slugline = slm;
          // //console.log("this is present Slugline number",sn)
          node.domNode.removeAttribute("data-scenetitle");
          node.domNode.dataset.sceneslugnumber = parentSceneNumber + "." + extraSluglineNumber + "." +character;
          slm++;
          if (next(node, s, sn)) {
            break;
          }
          kl++;
          // console.log("this is second if")
        }
      
        else {
          node.domNode.removeAttribute("data-scenetitle");
          node.domNode.removeAttribute("data-sceneslugnumber");
          node.domNode.removeAttribute("data-slugline");
        }
        i++;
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
    console.log("this is set sluglinessss node value before",value)
    var name;
    if (StoryeditorComponent.getBlotType(node) === StoryeditorComponent.BlotTypes.slugline.value || StoryeditorComponent.getBlotType(node) === StoryeditorComponent.BlotTypes.extraslugline.value) {
      console.log("slugline titile")
      name = 'data-slugline';
    } else if (StoryeditorComponent.getBlotType(node) === StoryeditorComponent.BlotTypes.scenetitle.value) {
      console.log("sceeeentitile")
      name = 'data-scenetitle';
    }
    // else if (StoryeditorComponent.getBlotType(node) === StoryeditorComponent.BlotTypes.extraslugline.value) {
    //   //console.log("this is inside a loopoing condition")
    //   name = 'data-slugline';
    // }
    // //console.log('this is note set attrobute inside a setSlugline',node.getAttribute(name))
    //console.log("this is node get atribute inside a editor",node)
    var prop = value ? value : node.getAttribute(name),
    pl = prop ? prop.toString().toLowerCase() : null;
    //console.log("this is node get atribute inside a editor 12",name)
    //console.log("this is ppl vapllue set slugline numbering",prop)
    if (StoryeditorComponent.getBlotType(node) === StoryeditorComponent.BlotTypes.slugline.value ) {
      //if (pl && pl !== '' && pl !== 'null' && StoryeditorComponent.currentBlot === StoryeditorComponent.BlotTypes.slugline.value) {
        console.log("set slugline attribute")
        if (pl && pl !== '' && pl !== 'null') {
        node.domNode.setAttribute(name, prop);
        node.domNode.dataset.slugline = prop;
      } else {
        node.domNode.removeAttribute(name);
        delete node.domNode.dataset.slugline;
      }
    } else if (StoryeditorComponent.getBlotType(node) === StoryeditorComponent.BlotTypes.scenetitle.value) {
      console.log("this is second scene titile")
      //if (pl && pl !== '' && pl !== 'null' && StoryeditorComponent.currentBlot === StoryeditorComponent.BlotTypes.scenetitle.value) {
        if (pl && pl !== '' && pl !== 'null') {
          node.domNode.setAttribute(name, prop);
          node.domNode.dataset.scenetitle = prop;
        } else {
          node.domNode.removeAttribute(name);
        delete node.domNode.dataset.scenetitle;
      }
    }else if(StoryeditorComponent.getBlotType(node) === StoryeditorComponent.BlotTypes.extraslugline.value){
      console.log("Extra slugline Works",prop,"second",pl)
    }
    //console.log("this is set sluglinessss node value after",node)
  }
  static getItemData = function () {
    return StoryeditorComponent.popupListData[StoryeditorComponent.popupInfo.itemIndex];
  };
  static selectItem = function (quillEditor, value) { 
    console.log("this is scene finding")
    var _this = StoryeditorComponent;
    ////console.log('selectItem function ()==>' + value);
    ////console.log('current cursorPos==>' + _this.cursorPos);
    var item;
    if (value === undefined) {
        try {
            item = _this.getItemData();
            //console.log(item);
            value = item ? item.value : null;
        } catch (e) {

        }
    }
    var l = value && value.length > 0 ? value.length : 0;
    //console.log('this is value of second call back',l);
    if (l) {
      var node = _this.getCurrentBlot(quillEditor, _this.cursorPos);
      ////console.log(node);
      if (!node) {
        //console.log("Eneter If")
        _this.hidePopupList();
      } else {
        //console.log("Eneter Else")
        ////console.log(node);
        ////console.log(node.length());
        ////console.log("startBlot==>" + quillEditor.getIndex(node) + "<==popupInfo.startPos=>" + _this.popupInfo.startPos + "<==cursorPos=>" + _this.cursorPos);
        ////console.log(StoryeditorComponent.popupInfo.popupType);
        var nextBlot = node.next;
        var startBlot = quillEditor.getIndex(node),
          startPos = _this.popupInfo.startPos,
          //startPos = 0,
          textBeforePopup = quillEditor.getText(startBlot, startPos - startBlot).trim(),
          textAfterPopup = quillEditor.getText(_this.cursorPos, startBlot + node.length() - _this.cursorPos).trim();

        ////console.log("popupTypeName==>" + _this.popupInfo.popupType + "<==textBeforePopup=>" + textBeforePopup + "<==textAfterPopup=>" + textAfterPopup);
        //console.log("this is else condition",_this.popupTypes.SluglineType.name)
        switch (_this.popupInfo.popupType) {
          case _this.popupTypes.SluglineType.name:
            //console.log("case 1",_this.popupTypes.SluglineType.name)
            _this.setSluglineHeader(quillEditor, node, (textBeforePopup ? (textBeforePopup + ' ') : '') + value + ' ' + textAfterPopup);
            break;
            case _this.popupTypes.Location.name:
            //console.log("case 2",_this.popupTypes.Location.name)
            _this.setSluglineHeader(quillEditor, node, textBeforePopup + StoryeditorComponent.LineSep + value + StoryeditorComponent.LineSep + textAfterPopup);
            break;
            case _this.popupTypes.DayTime.name:
            //console.log("case 3",_this.popupTypes.DayTime.name)
            _this.setSluglineHeader(quillEditor, node, textBeforePopup + StoryeditorComponent.LineSep + value);
            _this.insertEmbed(quillEditor, node, StoryeditorComponent.BlotTypes.action.name, true);//create next blot
            break;
            case _this.popupTypes.Character.name:
              //console.log("case 4",_this.popupTypes.Character.name)
              _this.setCharactersLine(quillEditor, node, value);
              break;
              case _this.popupTypes.CharAp.name:
            //console.log("case 5",_this.popupTypes.CharAp.name)
            _this.setCharactersLine(quillEditor, node, textBeforePopup + ' ' + value + (textAfterPopup ? (' ' + textAfterPopup) : ''));
            break;
            case _this.popupTypes.Transition.name:
            //console.log("case 6",_this.popupTypes.Transition.name)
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
            //console.log("case 7",_this.popupTypes.BlotTypes.name)
            // //console.log("case 7")
            _this.hidePopupList();
            if (!item) {
              //console.log("not item enter")
              /*//console.log(_this.popupInfo.popupType);
              ////console.log(_this.popupTypes);
              ////console.log(value);*/
              var blotTypeArray = _this.popupTypes[_this.popupInfo.popupType].values;
              Object.keys(blotTypeArray).forEach(key => {
                if (blotTypeArray[key].value === value) {
                  item = blotTypeArray[key];
                }
              });
            }
            if (item) {
              //console.log("not item enter1")
              ////console.log(item);
              node = _this.changeScriptFormat(quillEditor, item.value.toLowerCase());
            }
            break;
        }
      }
    }
  };

  static setSluglineHeader = function (quillEditor, node, text) {
    var sluglineInfo = StoryeditorComponent.getSluglineHeadingInfo(text);
    var val = '';
    if (sluglineInfo.sluglineType) {
      val = sluglineInfo.sluglineType + ' ';
    }

    if (sluglineInfo.location) {
      val += sluglineInfo.location + StoryeditorComponent.LineSep;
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
    return val && val.length > 1 ? true : false;
  };

  static getSluglineInfoProp = function (node, prop) {

    var sluglineInfo = node.domNode.sluglineInfo;
    console.log('node definition inside a looping statement',sluglineInfo);
    console.log('node definition inside a looping statement',node);
    //var sluglineInfo;
    if (!sluglineInfo) {
      return false;
    }
    return sluglineInfo[prop];
  };

  static popupSource(quillEditor, searchTerm, popupType) {
    var popupTypes = StoryeditorComponent.popupTypes[popupType];
    /*////console.log("popupType==>" + popupType);
    ////console.log(StoryeditorComponent.popupTypes);
    ////console.log(popupTypes);*/
    var renderList = StoryeditorComponent.popupHandler;
    ////console.log(renderList);
    if (popupTypes) {
      if (popupType === StoryeditorComponent.popupTypes.Character.name) {
        popupTypes.values = StoryeditorComponent.getCharacters(quillEditor);
      } else if (popupType === StoryeditorComponent.popupTypes.Location.name) {
        popupTypes.values = StoryeditorComponent.getLocations(quillEditor);
      }
      var values = popupTypes.values ? popupTypes.values.map(function (val) {
        return typeof (val) === 'string' ? { value: val } : val;
      }) : [];

      //var values = popupTypes.values;
      StoryeditorComponent.popupListData = values;
      ////console.log(values);
      if (searchTerm && searchTerm.length > 0) {
        searchTerm = searchTerm.trim();
        var matches = [], val, v, match,
          exp = new RegExp('^' + StoryeditorComponent.escapeRegexp(searchTerm), 'gi');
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
      var node = StoryeditorComponent.getCurrentBlot(quillEditor, StoryeditorComponent.cursorPos);
      ////console.log(node);
      ////console.log($(".ql-mention-list-container"));
      var popupHeight = $(".ql-mention-list-container")[0].clientHeight;
      var topPos = node.domNode.offsetTop - popupHeight - 10;
      var mentionCharPos = quillEditor.getBounds(StoryeditorComponent.cursorPos);
      var leftPos = node.domNode.offsetLeft;
      $(".ql-mention-list-container").css("top", topPos + "px");
      $(".ql-mention-list-container").css("left", mentionCharPos.left + "px");
    }
  }

  static escapeRegexp(queryToEscape) {
    return queryToEscape.replace(/([.?*+^$[\]\\(){}|-])/g, '\\$1');
  }

  static getLocations(quillEditor) {
    ////console.log('getLocations');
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
    ////console.log('getCharacters');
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
        ////console.log(e);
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
      ////console.log(e);
    }
    return exp && str && word ? StoryeditorComponent.getMatch(str, exp) : null;
  }

  static getSluglineHeadingInfo(name) {
    ////console.log("getSluglineHeadingInfo==>" + name);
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
      ////console.log(result);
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
    console.log("this is getBlotype 23")
    ////console.log("getBlotType==>", node);
    if (node != null && node.domNode) {
      // //console.log("this is getting a domnode value")
      var blotType = StoryeditorComponent.BlotTypes[StoryeditorComponent.getCurrentFormat(node.formats())];
      // //console.log("this is blot tyoe value",blotType)
      return blotType ? blotType.value : null;
    }
    else {
      return null;
    }
  }
  static getBlotType1(node) {
    ////console.log("getBlotType==>", node);
    if (node != null && node.domNode) {
      // //console.log("this is getting a domnode value")
      var blotType = StoryeditorComponent.BlotTypes[StoryeditorComponent.getCurrentFormat(node.formats())];
      //console.log("this is blot tyoe value2",blotType)
      return blotType ? blotType: null;
    }
    else {
      return null;
    }
  }
  static setNodeValue = function (quillEditor, node, value) {
    //console.log("this is set node value",)
    var index = node.offset();
    quillEditor.editor.deleteText(index, node.length() - 1, Quill.sources.API);
    quillEditor.editor.insertText(index, value, Quill.sources.API);
    if (!value || value === '') {
      delete node.domNode.sluglineInfo;
    }
    StoryeditorComponent.setSelection(quillEditor, index + value.length);
    ////console.log('setNodeValue: index: ' + index + '; value: ' + value);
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
      console.log("this is processValue",blotType)
      console.log("this is processValue1",text)
    ////console.log("processNodeValue===>");
    ////console.log(domNode);
    ////console.log("text===>");
    ////console.log(text);
    ////console.log("blotType===>");
    ////console.log(blotType);
    if ((blotType === StoryeditorComponent.BlotTypes.slugline.value)|| (blotType === StoryeditorComponent.BlotTypes.extraslugline.value)) {
      domNode.sluglineInfo = StoryeditorComponent.getSluglineHeadingInfo(text);
    } else if (blotType === StoryeditorComponent.BlotTypes.character.value) {
      domNode.sluglineInfo = StoryeditorComponent.getCharactersInfo(text);
    } else {
      delete domNode.sluglineInfo;
    }
    console.log("this is last indexing page")
    return StoryeditorComponent.getNodeValue(quillEditor, node);
  };


  static changeScriptFormat = function (quillEditor, format, source = '') {
    //console.log("getting scene titile")
    //console.log("this is Quil editor Format",format)
    ////console.log('changeScriptFormat: ' + format);
    //console.log("this is editor change formet",quillEditor.format(format, true, source ? source : Quill.sources.USER))
    quillEditor.format(format, true, source ? source : Quill.sources.USER);
    StoryeditorComponent.autosetSluglineNumbers(quillEditor);
    //console.log("cuureent scene posotion",StoryeditorComponent.cursorPos)
    StoryeditorComponent.setSelection(quillEditor, StoryeditorComponent.cursorPos);
    return StoryeditorComponent.getCurrentBlot(quillEditor, StoryeditorComponent.cursorPos);
  };

  static getCurrentFormat(format) {

    // //console.log("inside a blot types in multiple",format)
    for (var p in format) {
      // if(p=='action'){
      //   return 'extraslugline'
      // }else{

        // //console.log("this is inside a p action",p)
        var type = p ? format[p] : null, el = type ? StoryeditorComponent.BlotTypes[p] : null;
        if (el) {
          // //console.log("Current format inside call back function",el.name)
          return el.name;
        }
      // }
    }
    return null;
  }

  static getContentLength(quillEditor) {
    return quillEditor.getLength() - 1;
  };

  static setSelection(quillEditor, index) {
    //console.log("getting scene nuber thirds fun()")
    quillEditor.setSelection(index, 0, Quill.sources.API);
    StoryeditorComponent.cursorPos = index;
    quillEditor.scrollIntoView();
    ////console.log('setSelection==>setting cursorPos==>: ' + index);
  };

  static getSelection = function (quillEditor, atBegining = 0) {
    ////console.log(quillEditor);
    var index = (quillEditor.getSelection() || {}).index;
    if (index === undefined) {
      index = atBegining ? 0 : StoryeditorComponent.getContentLength(quillEditor);
      quillEditor.setSelection(index, 0, Quill.sources.SILENT);
    }
    ////console.log('getSelection: ' + index);
    return index;
  };

  static getCurrentBlot = function (quillEditor, index) {
    var node = quillEditor.editor.scroll.children.find(index != null && index !== undefined ? index : StoryeditorComponent.getSelection(quillEditor, 0));
    ////console.log('getCurrentBlot: ');
    ////console.log(node);
    return node ? node[0] : null;
  };

  static setCursorPosition = function (quillEditor, withSelect = false, cursorPos = '') {
    ////console.log(quillEditor);
    ////console.log('setCursorPosition');
    ////console.log(StoryeditorComponent.selectedNode);
    var prevSelectedId = StoryeditorComponent.selectedNode ? StoryeditorComponent.selectedNode.domNode.id : null;
    ////console.log('prevSelectedId');
    ////console.log(prevSelectedId);
    StoryeditorComponent.cursorPos = cursorPos ? cursorPos : (StoryeditorComponent.cursorPos ? StoryeditorComponent.getSelection(quillEditor, StoryeditorComponent.cursorPos) : StoryeditorComponent.cursorPos);
    StoryeditorComponent.selectedNode = StoryeditorComponent.getCurrentBlot(quillEditor, StoryeditorComponent.cursorPos);

    if (withSelect) {
      var cursorParId = StoryeditorComponent.selectedNode.domNode.id;
      ////console.log('cursorParId');
      ////console.log(cursorParId);
      if (prevSelectedId !== cursorParId) {
        StoryeditorComponent.selectBlock(quillEditor, StoryeditorComponent.selectedNode, 0);
      }
    }

    return StoryeditorComponent.selectedNode;
  }

  static selectBlock = function (quillEditor, id, dif) {
    ////console.log('selectBlock' )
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
    //    result.then((result) => {
    //      ////console.log(result);
    //     //   if(result == "added") {
    //     //     //this.getAllProjects();
    //     //   }
    //     }, (reason) => {
    //      ////console.log('Err!', reason);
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
            ////console.log(JSON.stringify(result));
            ImportJson = result;
          });
          this.EditorComponent.BindImportData(ImportJson);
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
    console.log("Events list",$event)
    StoryeditorComponent.closePopupList();   
  }

  exportscenes() {  
    this.EditorComponent.exportDocument();
    // this._reportService.getReport().subscribe(data => this.downloadFile(data)),////console.log(data),
    // error => //console.log('Error downloading the file.'),
    // () => console.info('OK');

  }

  addextra_slugline()
  {
    this.goto_extrasluglinescreen(this.project_id, this.document_id);
  }

  goto_extrasluglinescreen(projectId, documentId) {
    this.router.navigate(['/projects/addsluglinescreen']);
    localStorage.setItem('documentId', documentId);
  }


  lazyLoading(event){
    return false;
    console.log("this is scroll event",event)
    console.log("this is scroll event",event.target.scrollingElement.scrollTop)
    console.log("this is scroll event",event.target.scrollingElement.scrollHeight)
    console.log("this is scroll event",this.editorContent1)
    
    // return false;
    console.log("this is scroll event",event.target.scrollingElement.scrollTop)
    if( event.target.scrollingElement.scrollTop ==1000){
      this.editorContent=''
      for(var i=0;i<=this.editorContent1.length-1;i++){
        if(i>10){
          
          this.editorevent1= this.editorContent1[i];
          this.editorevent += this.editorevent1.content;
          // console.log(dummyVariable)
        }
      }
      this.editorContent=this.editorevent
    }
    console.log("this is",this.editorContent1)

  }
  editorevent : any='';
  editorevent1 : any='';
  insidesssssssssss(){
    console.log("this is scroll event",this.editorContent1)
    // var dummyVariable='';
    this.editorevent1='';
    // this.editorContent1.forEach(element => {
    //   dummyVariable= element;
    //   this.editorevent += dummyVariable.content;
    //     // console.log(this.editorevent.content)
    // });
    var scene = '<div class="divblottype_6"  data-block="scenetitle" data-scenetitle="1"> sceeen<br></div>';
    this.editorevent=scene
    for(var i=0;i<=this.editorContent1.length-1;i++){
      // console.log("this is",this.editorContent1[i].content)
      if(i<10){
        
        this.editorevent1= this.editorContent1[i];
        this.editorevent += this.editorevent1.content;
        // console.log(dummyVariable)
      }
    }
    this.editorContent=this.editorevent
    console.log('Final Output',this.editorevent)
  }



  insidesssssssssss1(){

    this.editorevent1='';
    // this.editorContent1.forEach(element => {
    //   dummyVariable= element;
    //   this.editorevent += dummyVariable.content;
    //     // console.log(this.editorevent.content)
    // });
    var scene = '<div class="divblottype_6"  data-block="scenetitle" data-scenetitle="1"> sceeen<br></div>';
    this.editorevent=scene
    for(var i=0;i<=this.editorContent1.length-1;i++){
      // console.log("this is",this.editorContent1[i].content)
      if(i<20){
        
        this.editorevent1= this.editorContent1[i];
        this.editorevent += this.editorevent1.content;
        // console.log(dummyVariable)
      }
    }
    this.editorContent=this.editorevent
    console.log('Final Output',this.editorevent)


  }
  // ScrollBehavior
  // ScrollLogicalPosition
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
  //   //     //console.log('test');
  //   //       // this.documentData = data.response;
  //   //       // this.documentLockStatus = data.response.lockstatus;
  //   //       ////console.log("Printing Document Data: ",data.response);
  //   //   },
  //   //   error => {
  //   //   }
  //   // );
  //  // this.BreakdownService.exportAsExcelFile_task(AllShotdivisionDetails, this.document_name);
  // }

}
