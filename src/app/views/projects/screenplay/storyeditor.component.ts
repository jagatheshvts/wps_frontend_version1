import { Component, ViewChild, Input, Output, EventEmitter } from '@angular/core';

import { QuillEditorComponent, EditorChangeContent, EditorChangeSelection } from 'ngx-quill';

import { AuthService } from '@app/shared/services/auth.service';

import { ProjectService } from '@app/shared/services/project.service';

import { Router, ActivatedRoute } from '@angular/router';

import Quill from 'quill/dist/quill';

import * as uuid from 'uuid';

import 'quill-mention';

var Keyboard = Quill.import('modules/keyboard');
var Parchment = Quill.import('parchment');
var Block = Quill.import('blots/block');
Block.tagName = 'DIV';
Quill.register(Block, true);
var BlotBlock = Quill.import('blots/block');
var Delta = Quill.import('delta');

//attempt to preserve id upon import
var BlockId = new Parchment.Attributor.Attribute('id', 'id', {
    scope: Parchment.Scope.BLOCK
});
Quill.register({'attributors/attribute/id': BlockId}, true);
Quill.register({'formats/id': BlockId,}, true);

var ScriptDataScene = new Parchment.Attributor.Attribute('data-scene', 'data-scene', {
    scope: Parchment.Scope.BLOCK
});
Quill.register({'attributors/attribute/data-scene': ScriptDataScene}, true);
Quill.register({'formats/data-scene': ScriptDataScene}, true);

@Component({
  selector: 'app-storyeditor',
  templateUrl: './storyeditor.component.html',
  styleUrls: ['./storyeditor.component.scss']
})
export class StoryeditorComponent {

  @ViewChild(QuillEditorComponent, { static: true }) editorInstance: QuillEditorComponent

  @Input() scenesObject: any;

  @Input() editorContent: string;

  @Input() projectId: string;

  @Input() documentId: string;

  @Output() contentChanged: EventEmitter<any> = new EventEmitter();
  
  public keyPressBindings: any;
  public modules: any;
  static popupInfo: any;
  static BlotTypes: any;
  static PopupBlotTypes: any;
  static popupTypes: any;
  static KEYS: any;

  static cursorPos = 0;
  static isProcessPopup = false;
  static currentBlot =null;
  static selectedNode = null;
  static isFirstTextChange = -1;
  blured = false
  focused = false
  static pastedItems = false;
  static isFirstTime = true;
  static isPopupOpen = false;
  static popupHandler = null;
  static sceneNumbersChanged;
  static isScriptLockedFirst = false;
  //editorContent = '<div class="divblottype_0" data-block="scene" id="14e930fd-1378-4028-a63e-f697efca67fb" data-scene="1">INT. DRISKILL HOTEL SEMINAR ROOM - day</div><div class="divblottype_1" data-block="action" id="c6ae7261-5440-4ddb-820b-8c7b5900efac">JOE and APRIL burst through the doors into a clean, well-lit seminar room.</div><div class="divblottype_2" data-block="character" id="0c27cf75-e1c2-4a04-a485-c6fbb07702f7">joe</div><div class="divblottype_4" data-block="dialogue" id="3b4202b2-4ea3-48d5-8bd8-1ba0e722c379">Are we in time?</div><div class="divblottype_2" data-block="character" id="e109707c-290b-4e4e-ae70-084283174530">April</div><div class="divblottype_4" data-block="dialogue" id="908ea975-f12f-48a0-9c59-870ce055f46e">How could they start without us?</div><div class="divblottype_4" data-block="dialogue" id="224d020e-8769-41d7-8cad-f327590e6a55">We\'re the main attraction.</div><div class="divblottype_1" data-block="action" id="b6d9a22d-53da-43cd-be26-41e533e8c8d3">Joe catches his breath as he leans against the podium at the front of the room.</div><div class="divblottype_2" data-block="character" id="3e240a61-329c-4c7c-9b97-e621502452dd">Joe</div><div class="divblottype_3" data-block="paranthetical" id="295fc0e0-9406-488b-8ef2-bdad16ba631f">looking about</div><div class="divblottype_3" data-block="paranthetical" id="ed07375d-0cfb-41c9-aac9-0e48e99bf32f">the room</div><div class="divblottype_4" data-block="dialogue" id="1831e073-67cd-4e29-b719-177b73626628">We are?</div><div class="divblottype_1" data-block="action" id="ba80ba5c-d3c7-4f60-98b8-9332a8512768"><br></div><div class="divblottype_0" data-block="scene" id="32fc46ec-fbd5-4f7b-b629-1c5ee8cce4cd" data-scene="2">INT. DRISKILL HOTEL HALLWAY - afternoon</div><div class="divblottype_1" data-block="action" id="12578803-7492-4fb7-914c-a3e33497aaa8">Joe glances up and down the hallway, then reaches back to open the door.</div><div class="divblottype_2" data-block="character" id="97890d04-a010-41dd-a980-b434e76e23a1">JOE</div><div class="divblottype_3" data-block="paranthetical" id="c4555787-204a-46ab-8ad4-62a3fea2bc7e"><span style="color: rgb(0, 0, 0);">calling</span></div><div class="divblottype_4" data-block="dialogue" id="5c00edc8-076d-4b52-9e13-43387bd7ce9d">April - come on! There’s no one</div><div class="divblottype_4" data-block="dialogue" id="cb6d4e9f-45f8-4ad3-aab6-f67bd4da7e89">here.</div>';
  //editorContent = '';
  static LineSep = ' - ';
  static SceneTypes = ['INT.', 'EXT.', "INT/EXT.", "EXT/INT."];
  static Transitions = ["Cut to:", "Fade in:", "Fade out.", "Fade to:", "Fade out", "Fade to:", "Dissolve to:", "Back to:", "Match cut to:", "Jump cut to:", "Fade to black."];
  static TimesOfDay = ['day', 'night', 'dawn', 'sunrise', 'morning','afternoon', 'noon', 'dusk', 'sunset', 'evening', 'twilight', 'midnight', 'this moment', 'that moment', 'moments later', 'later', 'continuous', 'same time', 'immediately after','the next day', 'later that day', 'same day','late night', 'same night', 'same morning','late afternoon', 'same afternoon', 'high noon', 'same evening', 'later that evening', 'late evening','later that night', 'late night'];
  static CharAp = ['(V.O.)','(O.S.)','(O.C.)','(SUBTITLE)', "(CONT'D)"];
  static ListsDayTime = {
      listDay: [
          {t: 'the next day', v: 3}, {t: 'later that day', v: 3}, {
              t: 'same day', v: 3
          }, {t: 'day', v: 3}, {t: 'dia', v: 3}, {t: 'dÃ­a', v: 3}, {t: 'jour', v: 3}, {
              t: 'year',
              v: 3
          }, {t: 'years', v: 3},
          {t: 'dawn', v: 1}, {t: 'dawn', v: 1}, {t: 'sunrise', v: 1},
          {t: 'morning', v: 2}, {t: 'same morning', v: 2}, {
              t: 'manhÃ£ cedo',
              v: 2
          }, {t: 'morgen', v: 2}, {t: 'primera hora dÃ­a', v: 2},
          {t: 'late afternoon', v: 4}, {t: 'same afternoon', v: 4}, {
              t: 'afternoon',
              v: 4
          }, {t: 'high noon', v: 4}, {t: 'noon', v: 4}, {t: 'mediodÃ­a', v: 4}
      ],
      listNight: [
          {t: 'dusk', v: 8},
          {t: 'sunset', v: 6},
          {t: 'evening', v: 5}, {t: 'same evening', v: 5}, {t: 'soir', v: 5},
          {t: 'later that evening', v: 5}, {t: 'late evening', v: 5}, {t: 'kveld', v: 5},
          {t: 'twilight', v: 7},
          {t: 'midnight', v: 9}, {t: 'later that night', v: 9}, {
              t: 'late night', v: 9
          }, {t: 'same night', v: 9}, {t: 'night', v: 9}, {t: 'noite', v: 9}, {t: 'noche', v: 9}, {
              t: 'natt',
              v: 9
          }, {t: 'nuit', v: 9}
      ],
      listCont: [{t: 'this moment'}, {t: 'that moment'}, {t: 'moments later'}, {t: 'later'}, {t: 'continuous'}, {t: 'same time'}, {t: 'same'}, {t: 'immediately following'}, {t: 'immediately after'}, {t: 'before'}, {t: 'year'}, {t: 'month'}, {t: 'tarde'}, {t: 'plus tard'}]
  };
  static ListTypes = [//begining is the int, ext or i/e
      {t: 'int./ext.', v: 2}, {t: 'int/ext.', v: 2}, {t: 'int/ext', v: 2},
      {t: 'ext./int.', v: 4}, {t: 'ext/int.', v: 4}, {t: 'ext/int', v: 4},
      {t: 'i./e.', v: 2}, {t: 'i./e', v: 2}, {t: 'i/e.', v: 2}, {t: 'i/e', v: 2},
      {t: 'e./i.', v: 4}, {t: 'e/i.', v: 4}, {t: 'e./i', v: 4}, {t: 'e/i', v: 4},
      {t: 'ext.', v: 3}, {t: 'ext', v: 3},
      {t: 'int.', v: 1}, {t: 'int', v: 1}
  ];

  editorStyle = {
    
  }

  StoryeditorComponent = StoryeditorComponent;

  constructor(
    private authService: AuthService,
    private projectService: ProjectService, 
    private router: Router,
    private Activatedroute:ActivatedRoute
    ) {

    StoryeditorComponent.BlotTypes = {
      scene: {value: 0, name: 'scene', shortkey: 'S', description: 'Scene'},
      action: {value: 1, name: 'action', shortkey: 'A', description: 'Action'},
      character: {value: 2, name: 'character', shortkey: 'C', description: 'Character'},
      paranthetical: {value: 3, name: 'paranthetical', shortkey: 'P', description: 'Parenthetical'},
      dialogue: {value: 4, name: 'dialogue', shortkey: 'D', description: 'Dialogue'},
      transition: {value: 5, name: 'transition', shortkey: 'T', description: 'Transition'}
    };

    StoryeditorComponent.PopupBlotTypes = [
        {id: 0, value: 'Scene'},
        {id: 1, value: 'Action'},
        {id: 2, value: 'Character'},
        {id: 3, value: 'Parenthetical'},
        {id: 4, value: 'Dialogue'},
        {id: 5, value: 'Transition'}
    ];

    StoryeditorComponent.popupTypes = {
      Transition: {
          name: "Transition",
          values: StoryeditorComponent.Transitions,
          blotType: StoryeditorComponent.BlotTypes.transition.value
      },
      SceneType: {name: "SceneType", values: StoryeditorComponent.SceneTypes, blotType: StoryeditorComponent.BlotTypes.scene.value},
      Location: {name: "Location", blotType: StoryeditorComponent.BlotTypes.scene.value},
      DayTime: {name: "DayTime", values: StoryeditorComponent.TimesOfDay, blotType: StoryeditorComponent.BlotTypes.scene.value},
      CharAp: {name: "CharAp", values: StoryeditorComponent.CharAp, blotType: StoryeditorComponent.BlotTypes.character.value},
      Character: {name: "Character", blotType: StoryeditorComponent.BlotTypes.character.value},
      BlotTypes: {name: "BlotTypes", values: StoryeditorComponent.PopupBlotTypes},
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
        handler: function(range, context) {
          // Handle tab
          StoryeditorComponent.onKeyTab(range, context, this.quill);          
        }
      },
      // This will overwrite the default binding also named 'enter'
      enter: {
        key: StoryeditorComponent.KEYS.enter,
        handler: function(range, context) {
          // Handle enter button
          StoryeditorComponent.onKeyEnter(range, context, this.quill);
        }
      },
      // This will overwrite the default binding also named 'keyup'
      keyup: {
        key: StoryeditorComponent.KEYS.up,
        handler: function(range, context) {
          // Handle keyup button
          //console.log("up key pressed");
          return StoryeditorComponent.onKeyUp(range, context, this.quill);
        }
      },
      // This will overwrite the default binding also named 'keydown'
      keydown: {
        key: StoryeditorComponent.KEYS.down,
        handler: function(range, context) {
          // Handle keydown button
          //console.log("down key pressed");
          return StoryeditorComponent.onKeyDown(range, context, this.quill);          
        }
      },
      backspace: {
        key: StoryeditorComponent.KEYS.backspace,
        handler: function(range, context) {
            //Handle backspace key - delete
            return StoryeditorComponent.onBackspaceKey(range, context, this.quill);
        }
      }
    };
    this.modules = {
      mention: {
        allowedChars: /^[A-Za-z\sÅÄÖåäö]*$/,
        //mentionDenotationChars: ["@", "#"],
        mentionDenotationChars: [""],
        showDenotationChar: false,
        onSelect: (item, insertItem) => {
          const editor = this.editorInstance.quillEditor;
          StoryeditorComponent.selectItem(editor, item.value);
          StoryeditorComponent.isProcessPopup = false;        
          StoryeditorComponent.checkScriptFormat(editor, 'onSelectionChange', true);
        },
        source: (searchTerm, renderList) => {
          StoryeditorComponent.popupHandler = renderList;
        }
      },
      toolbar: "#toolbar",
      keyboard: {
        bindings: this.keyPressBindings
      }
    }
    this.createCustomEditorBlots();    
  }

  createCustomEditorBlots() {
    //console.log(StoryeditorComponent.BlotTypes);
    for (var prop in StoryeditorComponent.BlotTypes) {
      var type = StoryeditorComponent.BlotTypes[prop];
      registerCustomBlotBlock(type.name, type.value);
    }

    function registerCustomBlotBlock(blotName, blotValue) {
      var ScriptBlock = getCustomScriptBlotBlock(blotName, blotValue);
      Quill.register(ScriptBlock, true);
    }

    function getCustomScriptBlotBlock(blotName, blotValue) {
        class CustomScriptBlot extends BlotBlock {     

          static divType = 'divblottype_';
          static blotName = blotName;
          static className = CustomScriptBlot.divType + blotValue;
          static tagName = 'div';
          domNode = '';
          
          constructor(domNode) {
            super(domNode);
            this.domNode = domNode;
          }
          static create(id) {
              let node = super.create();
              node.setAttribute('data-block', blotName);
              node.setAttribute('id', uuid.v4());
              return node;    
          } 

          static formats(domNode) {
            return domNode;
          }         
          
          formats(domNode) {
              const formats = super.formats();
              formats[blotName] = CustomScriptBlot.formats(this.domNode);

              //console.log("formats(domNode) function called==>blotName==>" + blotName);
              //console.log(this.domNode);

              /*var prop = this.domNode.getAttribute('data-scene');
              if (prop) {
                formats['data-scene'] = prop;
              }*/
              //console.log(formats);
              return StoryeditorComponent.hasBlockFormat(formats, blotName);
          }
        }
        return CustomScriptBlot;
    }
  }

  static hasBlockFormat = function(formats, blotName) {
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

  editorCreated(quill) {
    // tslint:disable-next-line:no-console
    //console.log('editor-created', quill); 
    //console.log(this.scenesObject);
    quill.clipboard.addMatcher(Node.ELEMENT_NODE, function (node, delta) {//paste content event
        console.log(node);
        console.log('pasted content');
        delta.ops.forEach(function (match) {
            console.log(match);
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
                        delete match.attributes.id;
                    }
                }

                var isScene = attrs.scene === true;
                if (isScene) {
                    var sceneNumber = attrs['data-scene'];
                    if (l > 0) {
                        ch.forEach(function (node) {
                            var s = node && node.dataset ? node.dataset.scene : null;
                            if (s && s.toLowerCase() === sceneNumber) {
                                delete match.attributes['data-scene'];
                            }
                        });
                    }
                } else {
                    delete match.attributes['data-scene'];
                }

                delete match.attributes['style'];

            }
        });
        StoryeditorComponent.pastedItems = true;
        return delta;
    });
  }
  changedEditor(quill: EditorChangeContent | EditorChangeSelection) {
    // tslint:disable-next-line:no-console
    //console.log('editor-change', quill);
    var thisEditor = quill;
    if (thisEditor.source === Quill.sources.USER) {        
        //console.log(thisEditor.event);
        if(thisEditor.event == "text-change") {
            //console.log(thisEditor.content.ops);
            //console.log(JSON.stringify(thisEditor.content.ops));
            //console.log(thisEditor.editor.root.innerHTML);
            //var contents = quill.getContents();
            //console.log('contents', contents);        
            if (StoryeditorComponent.sceneNumbersChanged) {
                StoryeditorComponent.sceneNumbersChanged = false;
                //console.log('none ');
                return;
            }
            var type = 'onTextChange';
            if (thisEditor.delta && thisEditor.delta.ops) {
                if (thisEditor.delta.ops.length >= 2 && thisEditor.delta.ops[1].delete && thisEditor.delta.ops[1].delete > 0) {
                    //update scene numbers after delete
                    StoryeditorComponent.autosetSceneNumbers(quill.editor);
                } else if (StoryeditorComponent.pastedItems === true) {
                    StoryeditorComponent.pastedItems = false;
                    StoryeditorComponent.autosetSceneNumbers(quill.editor);
                }
            }
            //console.log(thisEditor.delta);            
            StoryeditorComponent.checkScriptFormat(quill.editor, type);
        } else if(thisEditor.event == "selection-change") {
            //console.log(thisEditor);
            //console.log(thisEditor.editor.root.innerHTML);
            if (thisEditor.source === Quill.sources.USER && thisEditor.range) {
                StoryeditorComponent.checkScriptFormat(quill.editor, 'onSelectionChange', true);
            }
        }        
    } else if (thisEditor.source === Quill.sources.API) {
        if (StoryeditorComponent.isFirstTextChange === 0) {
            StoryeditorComponent.cursorPos = 1;
            var node = StoryeditorComponent.setCursorPosition(quill.editor, true);
            if (!StoryeditorComponent.getContentLength(quill.editor)) { //is empty
                //update scene numbers
                var ch = quill.editor.scroll.children;
                if (ch.length === 1) {
                    type = StoryeditorComponent.getBlotType(node);
                    if (type !== StoryeditorComponent.BlotTypes.scene.value) {
                        StoryeditorComponent.changeScriptFormat(quill.editor, StoryeditorComponent.BlotTypes.scene.name, Quill.sources.API);
                    }
                }
                //console.log('cursorPos = ' + _this.cursorPos);
            } else {
                StoryeditorComponent.autosetSceneNumbers(quill.editor);
            }
        }
        StoryeditorComponent.isFirstTextChange++;
    }
    //this.generateJsonObject(quill);
  }

  generateJsonObject(quill) {
    var thisEditor = quill;
    //console.log("generateJsonObject() function called===>");
    if(thisEditor.event == "text-change") {
        //console.log(thisEditor.content.ops);
        //console.log(thisEditor.delta);
    }
    var ch = quill.editor.scroll.children;
    var finalJsonObject = {};
    var tempArray = [];
    var currentSceneNumber, prevSceneNumber;
    var sceneTempObject = {"heading": {}, "body": [], "htmlcontent": ""};
    var sceneBodyTempArray = [];
    var sceneHTMLTempString = "";
    ch.forEach(function (node) {
        //console.log(node);
        var domNodeObject = node.domNode;
        //console.log(domNodeObject);
        if (domNodeObject) {
            var divId = domNodeObject.id;
            //console.log("divId====>" + divId);
            var isScene = domNodeObject.dataset.scene;
            var blockType = domNodeObject.dataset.block;
            //console.log("isScene====>" + isScene);
            if (isScene) {
                currentSceneNumber = domNodeObject.dataset.scene;
            }
            //console.log("currentSceneNumber==>" + currentSceneNumber);
            if(prevSceneNumber!=currentSceneNumber) {
                if(currentSceneNumber > 1) {
                    sceneTempObject["body"] = sceneBodyTempArray;
                    sceneTempObject["htmlcontent"] = sceneHTMLTempString;
                    tempArray.push(sceneTempObject);//insert previous scene temp json top main json object
                    sceneBodyTempArray = [];
                    sceneHTMLTempString = "";
                    sceneTempObject = {"heading": {}, "body": [], "htmlcontent": ""};
                }
                //console.log("different scene");
                //console.log(node);
                var sceneScript = StoryeditorComponent.getSceneHeadingInfo(domNodeObject.innerHTML);
                //console.log(sceneScript);
                var tempHeadingTempJson = {
                    "div_id": divId,
                    "numbering": isScene,
                    "content": {
                        "en":  domNodeObject.innerHTML
                    },
                    "context": {
                        "en": sceneScript ? sceneScript.sceneType : ""
                    },
                    "setting": {
                        "en": sceneScript ? sceneScript.location : ""
                    },
                    "sequence": {
                        "en": sceneScript ? sceneScript.exactTime : ""
                    }
                };
                //console.log(tempHeadingTempJson);
                sceneTempObject["heading"] = tempHeadingTempJson;
                prevSceneNumber = currentSceneNumber;
            } else {
                var tempBodyTypeJson = {
                    "div_id": divId,
                    "type": blockType,
                    "lang": "en",
                    "charset": "utf8",
                    "dir": "ltr",
                    "omitted": false,
                    "locked": false,
                    "content": {
                        "en":  domNodeObject.innerHTML
                    }
                };
                sceneBodyTempArray.push(tempBodyTypeJson);                
            }

            sceneHTMLTempString += domNodeObject.outerHTML;
        }
    });
    //if(tempArray.length > 0) {
        sceneTempObject["body"] = sceneBodyTempArray;
        sceneTempObject["htmlcontent"] = sceneHTMLTempString;
        tempArray.push(sceneTempObject);//insert previous scene / first scene temp json top main json object
    //}
    //console.log(tempArray);
    const user = this.authService.userValue;
    finalJsonObject = tempArray;
    console.log(finalJsonObject);
    //console.log(JSON.stringify(finalJsonObject));
    this.scenesObject = finalJsonObject;
    //console.log(this.scenesObject);
    //var currentHTMLString = quill.editor.root.innerHTML;
    //console.log(currentHTMLString);
  }

  saveScenes() {
    const quill = this.editorInstance.quillEditor;
    this.generateJsonObject(quill);
    //console.log(this.scenesObject);
    this.contentChanged.emit(this.scenesObject);
  }


  static onBackspaceKey(range, context, quillEditor) {
    //if at the begining of the line dont alllow to backspace into previous block
    var node = StoryeditorComponent.getCurrentBlot(quillEditor, range.index);
    /*console.log(node);
    console.log(context);
    console.log(range);*/
    if (node && !context.empty && !context.prefix && range && range.length === 0) {
        var prev = node ? node.prev : null;
        /*console.log(prev);
        console.log(StoryeditorComponent.getBlotType(node));
        console.log(StoryeditorComponent.getBlotType(prev));*/
        if (prev && StoryeditorComponent.getBlotType(node) !== StoryeditorComponent.getBlotType(prev)) {
            return false;
        }
    }
    return true;
  }

  static onKeyDown(range, context, quillEditor) {
    if (StoryeditorComponent.isPopupOpen) {
        //StoryeditorComponent.nextItem(quillEditor);
        return false;
      } else {
        return true;
      }
  }

  static onKeyUp(range, context, quillEditor) {
    if (StoryeditorComponent.isPopupOpen) {
        //StoryeditorComponent.prevItem(quillEditor);
        return false;
      } else {
        return true;
      }
  }
  
  static onKeyTab(range, context, quillEditor) {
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
            nextBlot = StoryeditorComponent.BlotTypes.scene.name;
          break;

          case StoryeditorComponent.BlotTypes.scene.name:
            nextBlot = StoryeditorComponent.BlotTypes.action.name;
          break;
        }
        //console.log("Next==>" + next);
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

        //console.log(range);
        //console.log(context);
        if(isEmpty) {
            //nextBlot = StoryeditorComponent.BlotTypes.scene.name;
            StoryeditorComponent.showPopup(quillEditor, StoryeditorComponent.popupTypes.BlotTypes);
        } else {
            var node = StoryeditorComponent.getCurrentBlot(quillEditor, range.index);
            //console.log("node==>");
            //console.log(node);
            if (currentBlot === StoryeditorComponent.BlotTypes.scene.name) {
                var nextPopup = StoryeditorComponent.getNextPopup(quillEditor, node);                
                if (nextPopup) {
                    StoryeditorComponent.showPopup(quillEditor, StoryeditorComponent.popupTypes[nextPopup]);
                } else {
                    nextBlot = StoryeditorComponent.BlotTypes.action.name;    
                    StoryeditorComponent.currentBlot = currentBlot;
                    StoryeditorComponent.insertEmbed(quillEditor, node, currentBlot, true);
                }
            } else {
                switch (currentBlot) {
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
                        nextBlot = StoryeditorComponent.BlotTypes.scene.name;
                        popupType = StoryeditorComponent.popupTypes.SceneType.name;
                    break;
            
                    case StoryeditorComponent.BlotTypes.action.name:
                        var prefix = context.prefix;
                        if (StoryeditorComponent.isTransition(prefix)) {
                            StoryeditorComponent.changeScriptFormat(quillEditor, StoryeditorComponent.BlotTypes.transition.name);
                            if (prefix.match(/fade out/gi)) {
                                nextBlot = StoryeditorComponent.BlotTypes.action.name;
                            } else {
                                nextBlot = StoryeditorComponent.BlotTypes.scene.name;
                                popupType = StoryeditorComponent.popupTypes.SceneType.name;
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

                //console.log("Next==>" + nextBlot);
                //console.log("popupType==>" + popupType);
                StoryeditorComponent.currentBlot = nextBlot;
                StoryeditorComponent.insertEmbed(quillEditor, node, nextBlot, true);
                if(popupType) {
                    //console.log("Enter showPopup==>" + StoryeditorComponent.popupTypes[popupType]);
                    StoryeditorComponent.showPopup(quillEditor, StoryeditorComponent.popupTypes[popupType]);
                }
            }

            /*if(currentBlot == StoryeditorComponent.BlotTypes.action.name) {
                //console.log("Enter key pressed==>Current==>" + currentBlot);            
                StoryeditorComponent.currentBlot = currentBlot;
                StoryeditorComponent.insertEmbed(quillEditor, node, currentBlot, true);
            } else {      
                //console.log("Next==>" + nextBlot);
                if(nextBlot) {
                    StoryeditorComponent.currentBlot = nextBlot;
                    StoryeditorComponent.insertEmbed(quillEditor, node, nextBlot, true);
                    return nextBlot;
                }         
            }*/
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
    //console.log("isPopupOpen==>" + StoryeditorComponent.isPopupOpen);
    //console.log("popupType==>" + StoryeditorComponent.popupInfo.popupType);
    if (!StoryeditorComponent.isPopupOpen || StoryeditorComponent.isPopupOpen && StoryeditorComponent.popupInfo.popupType !== popupType) {
        StoryeditorComponent.popupInfo.startPos = (startPos !== undefined && startPos!="") ? startPos : StoryeditorComponent.cursorPos;
        StoryeditorComponent.popupInfo.popupType = popupType;
        StoryeditorComponent.popupSource(quillEditor, searchTerm ? searchTerm : '', popupType);
    }
    //console.log("showPopup function called===cursorPos=>" + StoryeditorComponent.cursorPos);
    //console.log("showPopup function called===startPospassed=>" + startPos);
    //console.log("showPopup function called==>" + StoryeditorComponent.popupInfo.startPos);
    return;
  };

  static getNextPopup = function (quillEditor, node) {
    if (!node) {
        return null;
    }
    //console.log("getBlotType==>" + StoryeditorComponent.getBlotType(node));
    var val = StoryeditorComponent.processNodeValue(quillEditor, node),
        hasVal = val && val.trim().length > 1;
    switch (StoryeditorComponent.getBlotType(node)) {
        case StoryeditorComponent.BlotTypes.scene.value:
            if (!StoryeditorComponent.hasSceneType(node)) {
                return 'SceneType';
            } else if (!StoryeditorComponent.hasLocation(node)) {
                return 'Location';
            } else if (!StoryeditorComponent.hasDayTime(node)) {
                return 'DayTime';
            }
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
    //console.log('checkScriptFormat==>' + type);
    if (StoryeditorComponent.isProcessPopup) {
        //console.log('isProcessPopup==>' + type);
        return;
    }
    StoryeditorComponent.isProcessPopup = true;
    var textAfter, offset, nextPopup,
        node = StoryeditorComponent.setCursorPosition(quillEditor, withSelect);
    //console.log(node);
    if (node) {
      var blotType = StoryeditorComponent.getBlotType(node);
      //console.log(blotType);
      //console.log(StoryeditorComponent.isFirstTime);
      //if is first scene
      if (StoryeditorComponent.isFirstTime && quillEditor.scroll.children.length === 1 && StoryeditorComponent.getNodeValue(quillEditor, node).trim() === '' && blotType !== StoryeditorComponent.BlotTypes.scene.value) {
          StoryeditorComponent.isFirstTime = false;
          if (StoryeditorComponent.isPopupOpen) {
            StoryeditorComponent.hidePopupList();
            //console.log('close popup');
          }
          node = StoryeditorComponent.changeScriptFormat(quillEditor, StoryeditorComponent.BlotTypes.scene.name);
          offset = node.offset();
          nextPopup = StoryeditorComponent.popupTypes.SceneType.name;
          //console.log("first scene==>" + nextPopup);
      }
      var cursorParId = node?node.domNode.id:0;
      //console.log(cursorParId);
      if (StoryeditorComponent.isPopupOpen) {
        //console.log("inside loop");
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
        //console.log("outside loop");
          nextPopup = StoryeditorComponent.getNextPopup(quillEditor, node);
          var offset1 = node.offset();
          //console.log("outside loop==>" + blotType + "<===>" + offset1);
          if (type === 'onTextChange') {
              if (blotType === StoryeditorComponent.BlotTypes.transition.value || blotType === StoryeditorComponent.BlotTypes.scene.value && nextPopup === StoryeditorComponent.popupTypes.SceneType.name || blotType === StoryeditorComponent.BlotTypes.character.value && nextPopup === StoryeditorComponent.popupTypes.Character.name) {
                  offset = offset1;
              } else {
                  var hasSpaceBefore,
                      val = StoryeditorComponent.getNodeValue(quillEditor, node),
                      prevText = quillEditor.editor.getText(offset1, StoryeditorComponent.cursorPos - offset1);
                  if (blotType === StoryeditorComponent.BlotTypes.scene.value && nextPopup) {
                      //onSpaceLineAdded
                      var hasLineBefore = prevText.match(/ -(\s)*$/);
                      if (hasLineBefore) {
                          if (!prevText.match(/ - $/)) {
                             StoryeditorComponent.setSceneHeader(quillEditor, node, prevText.replace(/ -(\s)*$/, ' - '));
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
                      if (hasSpaceBefore) {
                          offset = StoryeditorComponent.cursorPos - 1;
                      }
                  } else if (blotType === StoryeditorComponent.BlotTypes.action.value) {
                      //onDot
                      if (prevText.match(/(int|ext)(\.)$/gi)) {
                          node = StoryeditorComponent.changeScriptFormat(quillEditor, StoryeditorComponent.BlotTypes.scene.name);
                          StoryeditorComponent.setSceneHeader(quillEditor, node, val);
                          nextPopup = StoryeditorComponent.popupTypes.Location.name;
                          offset = StoryeditorComponent.cursorPos;
                      }
                  }
              }
          }
          else if (type === 'onCustomKey') {
              if (StoryeditorComponent.getNodeValue(quillEditor, node) === '' && nextPopup) {
                  offset = StoryeditorComponent.cursorPos;
              }
          } else if (type === 'onSelectionChange') {
            offset = StoryeditorComponent.cursorPos;
          }
      }
      //console.log(offset, nextPopup);
      if (offset !== undefined && nextPopup) {
          textAfter = quillEditor.editor.getText(offset, StoryeditorComponent.cursorPos - offset);
          //console.log('show popup ' + nextPopup + ' at ' + offset);
          StoryeditorComponent.showPopup(quillEditor, StoryeditorComponent.popupTypes[nextPopup], textAfter, offset);
      }
    }
    StoryeditorComponent.isProcessPopup = false;
    StoryeditorComponent.hidePopupList();
  }

  static showPopupList = function () {
    //console.log("showPopupList called");
    //this.popupContainer.style.visibility = 'hidden';
    //this.popupContainer.style.display = '';
    //this.setpopupContainerPosition();
    //this.setIsOpen(true);
  };

  static hidePopupList = function () {
      //console.log("hidePopupList called");
      //StoryeditorComponent.popupInfo.popupType = null;
      //StoryeditorComponent.popupInfo.startPos = null;
      //StoryeditorComponent.popupInfo.itemIndex = null;

      //this.popupContainer.style.display = 'none';
      //this.setIsOpen(false);
  };
  static insertEmbed = function (quillEditor, node, format, removeExtraPar) {
        var _this = StoryeditorComponent;
        //console.log("Insert Embed function()==>" + _this.cursorPos);
        var index = _this.getSelection(quillEditor, _this.cursorPos);

        if (_this.isPopupOpen) {
            _this.hidePopupList();
        }

        var value = true;
        quillEditor.insertEmbed(index, format, value, Quill.sources.API);

        if (removeExtraPar) {
            quillEditor.deleteText(index + 2, 1, Quill.sources.API);
        }

        index = index + 1;

        if (format === StoryeditorComponent.BlotTypes.scene.name) {
            _this.autosetSceneNumbers(quillEditor);
        }

        if (!removeExtraPar) {
            _this.getCurrentBlot(quillEditor, index).changeId();
        }

        _this.setSelection(quillEditor, index);
        _this.setCursorPosition(quillEditor, true);
  }
  static autosetSceneNumbers = function (quillEditor, renumber = '') {
    //console.log('ScriptingModule.prototype.autosetSceneNumbers');
    var _this = StoryeditorComponent;
    var isLocked, isLockedFirst;
    if (renumber) {//sort based on numbers
        isLocked = _this.isScriptLockedFirst;
        if (isLocked) {
            _this.isScriptLockedFirst = false;
        }
        StoryeditorComponent.setNumericalSceneNumbers(quillEditor);
        if (isLocked) {
            _this.isScriptLockedFirst = true;
        }
    } else if (_this.isScriptLockedFirst) {
        StoryeditorComponent.setAlphaNumericalSceneNumbers(quillEditor);
    } else {
        StoryeditorComponent.setNumericalSceneNumbers(quillEditor);
    }    
  };

  static setNumericalSceneNumbers = function (quillEditor) {
    //console.log('setNumericalSceneNumbers');
    /*if (_this.isScriptLockedFirst) {
        return;
    }*/
    var changed = false;
    StoryeditorComponent.processEmptySceneNumber(quillEditor, function (node, s, sn) {
        if (!s || s && (s.n !== sn || s.b || s.a)) {
            changed = true;
            //console.log("setNumericalSceneNumbers function called===>" + sn);
            StoryeditorComponent.setScene(node, sn);
        }
    });
    if (changed) {
        StoryeditorComponent.sceneNumbersChanged = true;
    }
 }
 static setAlphaNumericalSceneNumbers = function (quillEditor) {
     var _this = StoryeditorComponent;
    if (!_this.isScriptLockedFirst) {
        return;
    }
    //console.log('setNumericalSceneNumbers');
    var node, i = 0, j = -1,
        ch = quillEditor.scroll.children,
        l = ch && ch.length > 0 ? ch.length : 0, prev;
    if (l > 0) {
        var unnumbered = [], numbered = [], el;
        while ((node = (i === 0 ? ch.head : node.next)) && i < l) {
            // console.log('i: '+i);
            if (!node) {
                break;
            }
            if (_this.getBlotType(node) === _this.BlotTypes.scene.value) {
                j++;
                var s = _this.getSceneNumber(node.domNode);
                if (!s || s && (s.n === undefined || s.n === null)) {//if there is no scene upfront start them with 1
                    el = {node: node, pos: j};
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
                        el = {n: prev, pos: j};
                        numbered.push(process(el, s));
                    }

                    function process(el, s) {
                        if (s.a) {
                            var val = getCharFromScene(s.a);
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
                            StoryeditorComponent.setScene(el.node, (++lastIncremented).toString());
                            //el.node.setScene((++lastIncremented).toString());
                        } else {
                            for (var j = 0; j < nl; j++) {
                                var sc = numbered[j];
                                if (sc.n === prev) {
                                    if (hasLastItem && el.pos > lastPos) {//prev is last element -> increment scene number
                                        lastIncremented = prev + 1;
                                        StoryeditorComponent.setScene(el.node, (lastIncremented).toString());
                                        //el.node.setScene(lastIncremented.toString());
                                    } else {
                                        var maxLetter = sc.maxLetter === undefined ? 0 : (sc.maxLetter + 1);
                                        StoryeditorComponent.setScene(el.node, getSceneWithChar(prev, maxLetter));
                                        //el.node.setScene(getSceneWithChar(prev, maxLetter));//prefserve after
                                        numbered[j].maxLetter = maxLetter;
                                    }
                                    break;
                                }
                            }
                        }
                    } else {//there is no prev elements in front of first numbered
                        nullScMaxLetter = nullScMaxLetter === undefined ? 0 : (nullScMaxLetter + 1);
                        var sn = numbered.length > 0 ? (numbered[0].n - 1) : 1;
                        StoryeditorComponent.setScene(el.node, getSceneWithChar(0, nullScMaxLetter));
                        //el.node.setScene(getSceneWithChar(0, nullScMaxLetter));//prefserve after
                    }
                }
            } else {//order alphabetically
                for (i = 0; i < ul; i++) {
                    var el = unnumbered[i];
                    StoryeditorComponent.setScene(el.node, (i + 1));
                    //el.node.setScene(i + 1);
                }
            }
        }
    }

    function getSceneWithChar(scene, letter) {
        return scene.toString() + String.fromCharCode('A'.charCodeAt(0) + letter);
    }

    function getCharFromScene(scene) {
        return scene.toUpperCase().charCodeAt(0) - 'A'.charCodeAt(0);
    }
}
static hasMissingSceneNumbers = function(_this) {
    var hasEmpty = false;
    StoryeditorComponent.processEmptySceneNumber(_this, function (node, s) {
        if (!s) {
            hasEmpty = true;
            return true;
        }
        return false;
    });
    return hasEmpty;
}

static processEmptySceneNumber = function(_this, next) {    
    //console.log("processEmptySceneNumber function called==>");
    var node, i = 0, j = 0,
        ch = _this.editor.scroll.children,
        l = ch && ch.length > 0 ? ch.length : 0;
    if (l > 0) {
        while ((node = (i === 0 ? ch.head : node.next)) && i < l) {
            if (!node) {
                break;
            }
            //console.log(node);
            if (StoryeditorComponent.getBlotType(node) === StoryeditorComponent.BlotTypes.scene.value) {
                var s = StoryeditorComponent.getSceneNumber(node.domNode), sn;
                sn = j + 1;
                if (next(node, s, sn)) {
                    break;
                }
                j++;
            }
            i++;
        }
    }
}
static getSceneNumber = function(domNode) {
    var scene = domNode.dataset.scene;
    if (!scene) {
        return null;
    }

    var m = scene.match(/\d+/);
    if (m) {
        var ns = m[0], index = m.index, n, a, b;
        if (index > 0) {
            b = scene.substring(0, index - 1);
        }
        if (index + 1 < scene.length) {
            a = scene.substring(index + ns.length);
        }
        n = parseInt(ns, 10);
        if (n !== null || n !== undefined) {
            var res = {n: n, a: "", b: ""};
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

static setScene = function(node, value) {
    var name = 'data-scene';
    var prop =  value ?  value : node.getAttribute(name),
        pl = prop ? prop.toString().toLowerCase() : null;

    //console.log(value);
    //console.log(StoryeditorComponent.getCurrentFormat(format));
    //console.log(StoryeditorComponent.BlotTypes.scene.value);
    //if (pl && pl !== '' && pl !== 'null' && StoryeditorComponent.currentBlot === StoryeditorComponent.BlotTypes.scene.value) {
    if (pl && pl !== '' && pl !== 'null') {
        /*console.log('setScene==>' + prop);
        console.log('node==> ');
        console.log(node);*/
        node.domNode.setAttribute(name, prop);
        node.domNode.dataset.scene = prop;
    } else {
        node.domNode.removeAttribute(name);
        delete node.domNode.dataset.scene;
    }
}
  static getItemData = function () {
    //return StoryeditorComponent.popupList.childNodes[StoryeditorComponent.popupInfo.itemIndex].dataset;
  };
  static selectItem = function (quillEditor, value) {
    var _this = StoryeditorComponent;
    //console.log('selectItem function ()==>' + value);
    var item;
    /*if (value === undefined) {
        try {
            item = _this.getItemData();
            value = item ? item.value : null;
        } catch (e) {
        }
    }*/
    var l = value && value.length > 0 ? value.length : 0;
    //console.log(l);
    if (l) {
        var node = _this.getCurrentBlot(quillEditor, _this.cursorPos);
        if (!node) {
            _this.hidePopupList();
        } else {
            //console.log(node);
            //console.log(node.length());
            //console.log("startBlot==>" + quillEditor.getIndex(node) + "<==popupInfo.startPos=>" + _this.popupInfo.startPos + "<==cursorPos=>" + _this.cursorPos);
            //console.log(StoryeditorComponent.popupInfo.popupType);
            var startBlot = quillEditor.getIndex(node),
                startPos = _this.popupInfo.startPos,
                //startPos = 0,
                textBeforePopup = quillEditor.getText(startBlot, startPos - startBlot).trim(),
                textAfterPopup = quillEditor.getText(_this.cursorPos, startBlot+node.length() - _this.cursorPos).trim() ;
            
            //console.log("popupTypeName==>" + _this.popupInfo.popupType + "<==textBeforePopup=>" + textBeforePopup + "<==textAfterPopup=>" + textAfterPopup);

            switch (_this.popupInfo.popupType) {
                case _this.popupTypes.SceneType.name:
                    _this.setSceneHeader(quillEditor, node, (textBeforePopup ? (textBeforePopup + ' ') : '') + value + ' ' + textAfterPopup);
                    break;
                case _this.popupTypes.Location.name:
                    _this.setSceneHeader(quillEditor, node, textBeforePopup + StoryeditorComponent.LineSep + value + StoryeditorComponent.LineSep + textAfterPopup);
                    break;
                case _this.popupTypes.DayTime.name:
                    _this.setSceneHeader(quillEditor, node, textBeforePopup + StoryeditorComponent.LineSep + value);
                    _this.insertEmbed(quillEditor, node, StoryeditorComponent.BlotTypes.action.name, true);//create next blot
                    break;
                case _this.popupTypes.Character.name:
                    _this.setCharactersLine(quillEditor, node, (textBeforePopup ? (textBeforePopup + ' ') : '') + value + (textAfterPopup ? (' ' + textAfterPopup) : ''));
                    break;
                case _this.popupTypes.CharAp.name:
                    _this.setCharactersLine(quillEditor, node, textBeforePopup + ' ' + value + (textAfterPopup ? (' ' + textAfterPopup) : ''));
                    break;
                case _this.popupTypes.Transition.name:
                    _this.setNodeValue(quillEditor, node, value);
                    _this.hidePopupList();
                    var isFadeOut = value.match(/fade out/gi);
                    _this.insertEmbed(quillEditor, node, (isFadeOut ? _this.BlotTypes.action : _this.BlotTypes.scene).name, true);
                    if (!isFadeOut) {
                        _this.showPopup(quillEditor, StoryeditorComponent.popupTypes.BlotTypes);
                    }
                    break;
                case _this.popupTypes.BlotTypes.name:
                    _this.hidePopupList();
                    if (!item) {
                        //console.log(_this.popupInfo.popupType);
                        //console.log(_this.popupTypes);
                        var blotTypeArray = _this.popupTypes[_this.popupInfo.popupType].values;
                        Object.keys(blotTypeArray).forEach(key => {
                            if (blotTypeArray[key].value === value) {
                                item = blotTypeArray[key];
                            }
                        });                        
                    }
                    if (item) {
                        //console.log(item);
                        node = _this.changeScriptFormat(quillEditor, item.value.toLowerCase());
                    }
                    break;
            }
        }
    }
};

  static setSceneHeader = function (quillEditor, node, text) {
    var sceneInfo = StoryeditorComponent.getSceneHeadingInfo(text);
    var val = '';
    if (sceneInfo.sceneType) {
        val = sceneInfo.sceneType + ' ';
    }

    if (sceneInfo.location) {
        val += sceneInfo.location + StoryeditorComponent.LineSep;
    }

    if (sceneInfo.dayTime) {
        val += sceneInfo.exactTime;
    }
    if (sceneInfo.sceneScript) {
        StoryeditorComponent.setScene(node, sceneInfo.sceneScript);        
    }

    StoryeditorComponent.setNodeValue(quillEditor, node, val);
    return sceneInfo
  };

  static setCharactersLine = function (quillEditor, node, text) {
      var sceneInfo = StoryeditorComponent.getCharactersInfo(text);
      var val = '';
      if (sceneInfo.charText) {
          val = sceneInfo.charText;
      }

      if (sceneInfo.characterAp) {
          val += ' ' + sceneInfo.characterAp;
      }

      StoryeditorComponent.setNodeValue(quillEditor, node, val);
  };

  static hasSceneType = function (node) {
      return StoryeditorComponent.hasSceneInfoProp(node, 'sceneType');
  };

  static getSceneType = function (node) {
      StoryeditorComponent.getSceneInfoProp(node, 'sceneType');
  };

  static hasLocation = function (node) {
      return StoryeditorComponent.hasSceneInfoProp(node, 'location');
  };

  static getLocation = function (node) {
      return StoryeditorComponent.getSceneInfoProp(node, 'location');
  };

  static hasDayTime = function (node) {
      var val = StoryeditorComponent.getSceneInfoProp(node, 'dayTime');
      return val ? true : false;
  };

  static getDayTime = function (node) {
      return StoryeditorComponent.getSceneInfoProp(node, 'exactTime');
  };

  static hasCharacter = function (node) {
      return StoryeditorComponent.hasSceneInfoProp(node, 'charText');
  };

  static getCharacter = function (node) {
      return StoryeditorComponent.getSceneInfoProp(node, 'character');
  };

  static hasCharacterAp = function (node) {
      return StoryeditorComponent.hasSceneInfoProp(node, 'characterAp');
  };

  static getCharacterAp = function (node) {
      return StoryeditorComponent.getSceneInfoProp(node, 'characterAp');
  };

  static setSceneInfoProp = function (node, prop, value) {
      if (!node.domNode.sceneInfo) {
          node.domNode.sceneInfo = {};
      }
      node.domNode.sceneInfo[prop] = value;
  };


  static hasSceneInfoProp = function (node, prop) {
      var val = StoryeditorComponent.getSceneInfoProp(node, prop);
      return val && val.length > 1 ? true : false;
  };

  static getSceneInfoProp = function (node, prop) {
      var sceneInfo = node.domNode.sceneInfo;
      //console.log(node);
      //var sceneInfo;
      if (!sceneInfo) {
          return false;
      }
      return sceneInfo[prop];
  };

  static popupSource(quillEditor, searchTerm, popupType) {
    var popupTypes = StoryeditorComponent.popupTypes[popupType];
    /*//console.log("popupType==>" + popupType);
    //console.log(StoryeditorComponent.popupTypes);
    //console.log(popupTypes);*/
    var renderList = StoryeditorComponent.popupHandler;
    //console.log(renderList);
    if (popupTypes) {
        if (popupType === StoryeditorComponent.popupTypes.Character.name) {
            popupTypes.values = StoryeditorComponent.getCharacters(quillEditor);
        } else if (popupType === StoryeditorComponent.popupTypes.Location.name) {
            popupTypes.values = StoryeditorComponent.getLocations(quillEditor);
        }
        var values = popupTypes.values ? popupTypes.values.map(function (val) {
            return typeof(val) === 'string' ? {value: val} : val;
        }) : [];

        //var values = popupTypes.values;

        //console.log(values);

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
    }
  }

  static escapeRegexp(queryToEscape) {
    return queryToEscape.replace(/([.?*+^$[\]\\(){}|-])/g, '\\$1');
  }

  static getLocations(quillEditor) {
    //console.log('getLocations');
    var list = [], location, _this = this;
    quillEditor.editor.scroll.children.forEach(function (node) {
        if (StoryeditorComponent.getBlotType(node) === StoryeditorComponent.BlotTypes.scene.value && StoryeditorComponent.selectedNode.domNode.id !== node.domNode.id) {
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
      //console.log('getCharacters');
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
        var t = StoryeditorComponent.escapeRegexChars(word);
        if (t[t.length - 1] === '.') {
            t = t.substring(0, t.length - 1);
        }
        exp = new RegExp('\\b' + t + '\\b', 'gi');
    } catch (e) {
        //console.log(e);
    }
    return exp && str && word ? StoryeditorComponent.getMatch(str, exp) : null;
  }

  static getSceneHeadingInfo(name) {
      //console.log("getSceneHeadingInfo==>" + name);
    var result = {sceneScript: "", sceneType: "", dayTime: "", location: "", exactTime: ""};
    if(name===''){return result;}
    var s = name.toLowerCase().trim().replace('\t', '').replace('\n', '').replace('  ', ' ').replace(/â€”/g, '-').replace(/â€“/, '-').replace(/--/, '-').replace(/\t/g, ' ').replace(/\u00A0/g, ' ').replace(/'/g, 'â€™').replace(/\((.*?)\)/, '').trim().replace(/-$/, '').trim();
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
    for(var i = s.length-1;i>=0;i--) {
        if (s[i].trim() === '') {
            s.splice(i, 1);
        }
    }

    var firstpart = s.length>0?s[0].trim():'';
    if(firstpart.length>0) {
        //check if contains scene number in front
        var match = StoryeditorComponent.getMatch(firstpart, /^[0-9]+[A-z]*(\.|\s)/g);
        if (match) {
            result.sceneScript = match[0].trim();
            firstpart = firstpart.replace(match[0], '').trim();
        }
    }

    var k, el,prevType = null;//todo get from prev scene
    if (s.length > 0) {
        var st = StoryeditorComponent.getSceneTypeService(firstpart.trim());
        result.sceneType = StoryeditorComponent.getSceneByType(st.v);
        var tlin = st.t.trim();
        if (tlin === '') {
            s.splice(0, 1);
        }
        else {
            s[0] = tlin;
        }

        var time = [], location = [], timeAdded = false,newt;
        for (k = s.length - 1; k >= 0; k--) {
            s[k] = s[k].trim();
            el = s[k];
            if (el !== '') {
                newt = StoryeditorComponent.getDayTimeService(el.toLowerCase(), prevType);
                if(k>0 &&!timeAdded && (newt.r !== 0 || newt.r === 0 && newt.isContinuous)) {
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
      //console.log(result);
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
                  return {r: val, v: v ? v : val, isContinuous: isCont};
              }
          }
      }
      return {r: 0};
  }

  static getSceneByType(type){
      switch (type) {
          case 1: return 'INT.';
          case 2: return 'INT/EXT.';
          case 3: return 'EXT.';
          case 4: return 'EXT/INT.';
      }
      return ''
  }

  static getCharactersInfo(c) {
    var result = {characterAp: "", charText: "", character: []};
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
            addChar(c);
        }

        function processSplit(s1) {
            var ls = c.split(s1);
            for (var x = 0; x < ls.length; x++) {
                addChar(ls[x]);
            }
        }

        function addChar(c) {
            c = c ? c.trim().toUpperCase():null;
            if (c) {
                if (!result.character) {
                    result.character = [];
                }
                result.character.push(c);
            }
        }
    }
    return result;
  }
  static isTransition(name) {
    for (var j = 0, lj = StoryeditorComponent.Transitions.length; j < lj; j++) {
        if (StoryeditorComponent.getMatch(name, new RegExp('^'+StoryeditorComponent.Transitions[j].replace(':','').replace('.','')+'(:|\.)?$','gi'))) return true;
    }
    return false;
  }

  static getSceneTypeService(lt) {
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
            return {v: el.v, t: lt.substring(sub, lt.length)};
        }
    }
    return {v: 0, t: lt};
  }

  static getBlotType(node) {
    //console.log("getBlotType==>" + StoryeditorComponent.getCurrentFormat(node.formats()));
    var blotType = StoryeditorComponent.BlotTypes[StoryeditorComponent.getCurrentFormat(node.formats())];
    //var blotType = StoryeditorComponent.BlotTypes['scene'];
    return blotType ? blotType.value : null;
  } 
  static setNodeValue = function (quillEditor, node, value) {
    var index = node.offset();
    quillEditor.editor.deleteText(index, node.length() - 1, Quill.sources.API);
    quillEditor.editor.insertText(index, value, Quill.sources.API);
    if (!value || value === '') {
        delete node.domNode.sceneInfo;
    }
    StoryeditorComponent.setSelection(quillEditor, index + value.length);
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
        text = StoryeditorComponent.getNodeValue(quillEditor, node),
        blotType = StoryeditorComponent.getBlotType(node);
    //console.log("processNodeValue===>");
    //console.log(domNode);
    //console.log("text===>");
    //console.log(text);
    //console.log("blotType===>");
    //console.log(blotType);
    if (blotType === StoryeditorComponent.BlotTypes.scene.value) {
        domNode.sceneInfo = StoryeditorComponent.getSceneHeadingInfo(text);
    } else if (blotType === StoryeditorComponent.BlotTypes.character.value) {
        domNode.sceneInfo = StoryeditorComponent.getCharactersInfo(text);
    } else {
        delete domNode.sceneInfo;
    }

    return StoryeditorComponent.getNodeValue(quillEditor, node);
  };


  static changeScriptFormat = function (quillEditor, format, source = '') {
    //console.log('changeScriptFormat: ' + format);
    quillEditor.format(format, true, source ? source : Quill.sources.USER);
    StoryeditorComponent.autosetSceneNumbers(quillEditor);
    StoryeditorComponent.setSelection(quillEditor, StoryeditorComponent.cursorPos);
    return StoryeditorComponent.getCurrentBlot(quillEditor, StoryeditorComponent.cursorPos);
  };

  static getCurrentFormat(format) {
    for (var p in format) {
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
    quillEditor.setSelection(index, 0, Quill.sources.API);
    StoryeditorComponent.cursorPos = index;
    quillEditor.scrollIntoView();
    //console.log('setSelection==>setting cursorPos==>: ' + index);
  };

  static getSelection = function(quillEditor, atBegining = 0) {
    //console.log(quillEditor);
    var index = (quillEditor.getSelection() || {}).index;
    if (index === undefined) {
        index = atBegining ? 0 : StoryeditorComponent.getContentLength(quillEditor);
        quillEditor.setSelection(index, 0, Quill.sources.SILENT);
    }
    //console.log('getSelection: ' + index);
    return index;
  };

  static getCurrentBlot = function (quillEditor, index) {
    var node = quillEditor.editor.scroll.children.find(index != null && index !== undefined ? index : StoryeditorComponent.getSelection(quillEditor, 0));
    //console.log('getCurrentBlot: ');
    //console.log(node);
    return node ? node[0] : null;
  };

  static setCursorPosition = function (quillEditor, withSelect = false) {
    //console.log(quillEditor);
    //console.log('setCursorPosition');
    //console.log(StoryeditorComponent.selectedNode);
    var prevSelectedId = StoryeditorComponent.selectedNode ? StoryeditorComponent.selectedNode.domNode.id : null;
    //console.log('prevSelectedId');
    //console.log(prevSelectedId);
    StoryeditorComponent.cursorPos = StoryeditorComponent.cursorPos ? StoryeditorComponent.getSelection(quillEditor, StoryeditorComponent.cursorPos) : StoryeditorComponent.cursorPos;
    StoryeditorComponent.selectedNode = StoryeditorComponent.getCurrentBlot(quillEditor, StoryeditorComponent.cursorPos);

    if (withSelect) {
        var cursorParId = StoryeditorComponent.selectedNode.domNode.id;
        //console.log('cursorParId');
        //console.log(cursorParId);
        if (prevSelectedId !== cursorParId) {
            StoryeditorComponent.selectBlock(quillEditor, StoryeditorComponent.selectedNode, 0);
        }
    }

    return StoryeditorComponent.selectedNode;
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
}
