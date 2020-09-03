import { Component, ViewChild } from '@angular/core';

import { QuillEditorComponent } from 'ngx-quill';

import Quill from 'quill/dist/quill';

import * as uuid from 'uuid';

import 'quill-mention';

var Keyboard = Quill.import('modules/keyboard');

//let BlotBlock = Quill.import('parchment').query('block');
//var Block = Quill.import('blots/inline');
var Block = Quill.import('blots/block');
var BlotBlock = Quill.import('blots/block');
Block.tagName = 'DIV';
Quill.register(Block, true);

@Component({
  selector: 'app-storyeditor',
  templateUrl: './storyeditor.component.html',
  styleUrls: ['./storyeditor.component.scss']
})
export class StoryeditorComponent {

  @ViewChild(QuillEditorComponent, { static: true }) editor: QuillEditorComponent
  
  public keyPressBindings: any;
  public modules: any;
  static popupInfo: any;
  static BlotTypes: any;
  static PopupBlotTypes: any;
  static popupTypes: any;
  static KEYS: any;

  static cursorPos = null;
  static isProcessPopup = false;
  static currentBlot =null;
  static selectedNode = null;
  blured = false
  focused = false
  
  static isFirstTime = true;
  static isPopupOpen = false;
  static popupHandler = null;
  content = '';
  static LineSep = ' - ';
  //static SceneTypes = [{id: 1, name: 'INT.'}, {id: 2, name: 'EXT.'}, {id: 3, name: "INT/EXT."}, {id: 4, name: "EXT/INT."}];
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
    'width': '100%',
    'min-height':'500px',
    'overflow':'auto'
  }

  StoryeditorComponent = StoryeditorComponent;

  constructor() {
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
          // Handle enter button
          //console.log("up key pressed");
          return true;
        }
      },
      // This will overwrite the default binding also named 'keydown'
      keydown: {
        key: StoryeditorComponent.KEYS.down,
        handler: function(range, context) {
          // Handle enter button
          //console.log("down key pressed");
          return true;
        }
      },
      list: {
        key: 'backspace',
        format: ['list'],
        handler: function(range, context) {
          if (context.offset === 0) {
            // When backspace on the first character of a list,
            // remove the list instead
            this.quill.format('list', false, Quill.sources.USER);
          } else {
            // Otherwise propogate to Quill's default
            return true;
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
        onSelect: (item, insertItem) => {
          const editor = this.editor.quillEditor;
          //insertItem(item)
          //console.log(editor);
          //StoryeditorComponent.selectItem(editor, item.value);
          editor.insertText(editor.getLength() - 1, item.value, Quill.sources.USER);  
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
          
          constructor(domNode) {
            super(domNode);
          }
          static create(id){
              let node = super.create();
              node.setAttribute('data-block', blotName);
              node.setAttribute('id', uuid.v4());
              //node.setAttribute('sceneInfo', "");
              //node.setAttribute('id', "");
              return node;    
          } 

          static formats(domNode) {
            return true;
          }         
          
          formats(domNode) {
              const formats = super.formats();
              formats[blotName] = CustomScriptBlot.formats(domNode);
              return formats;
          }

          /*format(domNode, name, value) {
            if (name === blotName && value) {
              domNode.id = value;
            } else {
                super.format(name, value);
            }
          }*/
        }
        return CustomScriptBlot;
    }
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
  }

  changedEditor(quill) {
    // tslint:disable-next-line:no-console
    //console.log('editor-change', quill);
    var thisEditor = quill;
    
    if (thisEditor.source === Quill.sources.USER) {
      if(thisEditor.event == "text-change") {
        //var contents = quill.getContents();
        //console.log('contents', contents);
        console.log(thisEditor.content.ops);
        console.log(JSON.stringify(thisEditor.content.ops));
        console.log(thisEditor.editor.root.innerHTML);
        var type = 'onTextChange';
        if (thisEditor.delta && thisEditor.delta.ops) {
            if (thisEditor.delta.ops.length >= 2 && thisEditor.delta.ops[1].delete && thisEditor.delta.ops[1].delete > 0) {
                //update scene numbers after delete
                //console.log(type+'deleted')
                //console.log(delta.ops)
                //_StoryeditorComponent.autosetSceneNumbers();
            }
        }

        //console.log(thisEditor.delta);
        
        StoryeditorComponent.checkScriptFormat(quill.editor, type);
      }
    } else if (thisEditor.source === Quill.sources.API) {

    }
    
    /*let [leaf, offset] = quill.getLeaf(quill.range.index);
    var current = leaf.parent.domNode.getAttribute("data-block");*/

    //currentBlot = current;
  }

  static onKeyTab(range, context, quillEditor) {
    var format = context.format,
            isEmpty = context.empty,
            suffix = context.suffix,
            currentBlot = StoryeditorComponent.getCurrentFormat(format),
            nextBlot = null;
  
        //console.log(range);
        //console.log(context);
  
        //let [leaf, offset] = quillEditor.getLeaf(range.index);
        //var current = leaf.parent.domNode.getAttribute("data-block");
        var node = StoryeditorComponent.getCurrentBlot(quillEditor, range.index);
  
        //console.log("Current==>" + current);
  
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
        }
        //console.log("Next==>" + next);
        if (nextBlot !== null) {
            if (isEmpty) {
                StoryeditorComponent.changeScriptFormat(quillEditor, nextBlot);
            } else {
                StoryeditorComponent.currentBlot = nextBlot;
                quillEditor.insertEmbed(range.index + 1, nextBlot, true, Quill.sources.SILENT);
                StoryeditorComponent.setSelection(quillEditor, range.index + 1);
            }
            /*if (isEmpty) {//If Row content is empty, change classname i.e format
                StoryeditorComponent.currentBlot = nextBlot;
                quillEditor.format(nextBlot, true, Quill.sources.USER);          
            }*/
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
            //let [leaf, offset] = quillEditor.getLeaf(range.index);
            //var currentBlot = leaf.parent.domNode.getAttribute("data-block");
            var node = StoryeditorComponent.getCurrentBlot(quillEditor, range.index);
            //console.log("node==>");
            //console.log(node);
            //console.log("BlotTypes==>");
            //console.log(StoryeditorComponent.BlotTypes);
            if (currentBlot === StoryeditorComponent.BlotTypes.scene.name) {
                //nextBlot = StoryeditorComponent.BlotTypes.action.name;
                var nextPopup = StoryeditorComponent.getNextPopup(quillEditor, node);
                //console.log("nextPopup==>");
                //console.log(nextPopup);
                if (nextPopup) {
                    StoryeditorComponent.showPopup(quillEditor, StoryeditorComponent.popupTypes[nextPopup]);
                } else {
                    nextBlot = StoryeditorComponent.BlotTypes.action.name;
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
                    break;
            
                    case StoryeditorComponent.BlotTypes.action.name:
                    nextBlot = StoryeditorComponent.BlotTypes.action.name;
                    break;
            
                    default:
                    nextBlot = StoryeditorComponent.BlotTypes.action.name;
                    break;
                }      
            }
        }
        if(currentBlot == StoryeditorComponent.BlotTypes.action.name) {
            //console.log("Enter key pressed==>Current==>" + currentBlot);
            quillEditor.insertText(range.index, "\n");
            StoryeditorComponent.setSelection(quillEditor, range.index + 1);
        } else {      
            //console.log("Next==>" + nextBlot);
            if(nextBlot) {
                StoryeditorComponent.currentBlot = nextBlot;
                quillEditor.insertEmbed(range.index + 1, nextBlot, removeExtraPar, Quill.sources.SILENT);
                StoryeditorComponent.setSelection(quillEditor, range.index + 1);
                return nextBlot;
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
    //console.log("isPopupOpen==>" + StoryeditorComponent.isPopupOpen);
    //console.log("popupType==>" + StoryeditorComponent.popupInfo.popupType);
    if (!StoryeditorComponent.isPopupOpen || StoryeditorComponent.isPopupOpen && StoryeditorComponent.popupInfo.popupType !== popupType) {
        StoryeditorComponent.popupInfo.startPos = startPos !== undefined ? startPos : StoryeditorComponent.cursorPos;
        StoryeditorComponent.popupInfo.popupType = popupType;
        StoryeditorComponent.popupSource(quillEditor, searchTerm ? searchTerm : '', popupType);
    }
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
    //this.popupContainer.style.visibility = 'hidden';
    //this.popupContainer.style.display = '';
    //this.setpopupContainerPosition();
    //this.setIsOpen(true);
  };

  static hidePopupList = function () {
      //console.log("hidePopupList called");
      StoryeditorComponent.popupInfo.popupType = null;
      StoryeditorComponent.popupInfo.startPos = null;
      StoryeditorComponent.popupInfo.itemIndex = null;

      //this.popupContainer.style.display = 'none';
      //this.setIsOpen(false);
  };
  static insertEmbed = function (quillEditor, node, format, removeExtraPar) {
        var _this = StoryeditorComponent;
        var index = _this.getSelection(quillEditor, 0);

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
            //_this.autosetSceneNumbers(quillEditor);
        }

        if (!removeExtraPar) {
            //_this.getCurrentBlot(quillEditor, index).changeId();
        }

        _this.setSelection(quillEditor, index);
        _this.setCursorPosition(true, index);
  }
  static autosetSceneNumbers = function (quillEditor, renumber) {
    //console.log('ScriptingModule.prototype.autosetSceneNumbers');
    var _this = StoryeditorComponent, isLocked,isLockedFirst;
    /*if (renumber) {//sort based on numbers
        isLocked = _this.isScriptLockedFirst;
        if (isLocked) {
            _this.isScriptLockedFirst = false;
        }
        setNumericalSceneNumbers(_this);
        if (isLocked) {
            _this.isScriptLockedFirst = true;
        }
    } else if (_this.isScriptLockedFirst) {
        setAlphaNumericalSceneNumbers(_this);
    } else {*/
        StoryeditorComponent.setNumericalSceneNumbers(quillEditor);
    //}
  };

  static setNumericalSceneNumbers = function (_this) {
    //console.log('setNumericalSceneNumbers');
    /*if (_this.isScriptLockedFirst) {
        return;
    }*/
    var changed = false;
    StoryeditorComponent.processEmptySceneNumber(_this, function (node, s, sn) {
        if (!s || s && (s.n !== sn || s.b || s.a)) {
            changed = true;
            node.setScene(sn);
        }
    });
    if (changed) {
        //_this.sceneNumbersChanged = true;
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
    var node, i = 0, j = 0,
        ch = _this.quill.scroll.children,
        l = ch && ch.length > 0 ? ch.length : 0;
    if (l > 0) {
        while ((node = (i === 0 ? ch.head : node.next)) && i < l) {
            if (!node) {
                break;
            }
            if (_this.getParType(node) === StoryeditorComponent.BlotTypes.scene.value) {
                var s = node.getSceneNumber(), sn;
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
  static getItemData = function () {
    //return StoryeditorComponent.popupList.childNodes[StoryeditorComponent.popupInfo.itemIndex].dataset;
  };
  static selectItem = function (quillEditor, value) {
    var _this = StoryeditorComponent;
    //console.log('selectItem');
    var item;
    /*if (value === undefined) {
        try {
            item = _this.getItemData();
            value = item ? item.value : null;
        } catch (e) {
        }
    }*/
    var l = value && value.length > 0 ? value.length : 0;
    if (l) {
        _this.cursorPos = 0;
        var node = _this.getCurrentBlot(quillEditor, _this.cursorPos);
        if (!node) {
            _this.hidePopupList();
        } else {
            //console.log("selectItem==>" + quillEditor.getIndex(node) + "<==>" + StoryeditorComponent.popupInfo.startPos);
            //console.log(StoryeditorComponent.popupInfo.popupType);
            var startBlot = quillEditor.getIndex(node),
                //startPos = _this.popupInfo.startPos,
                startPos = 0,
                textBeforePopup = quillEditor.getText(startBlot, startPos - startBlot).trim(),
                textAfterPopup = quillEditor.getText(_this.cursorPos, startBlot+node.length() - _this.cursorPos).trim() ;

            switch (_this.popupInfo.popupType) {
                case _this.popupTypes.SceneType.name:
                    _this.setSceneHeader(quillEditor, node, (textBeforePopup ? (textBeforePopup + ' ') : '') + value + ' ' + textAfterPopup);
                    break;
                case _this.popupTypes.Location.name:
                    _this.setSceneHeader(quillEditor, node, textBeforePopup + StoryeditorComponent.LineSep + value + StoryeditorComponent.LineSep + textAfterPopup);
                    break;
                case _this.popupTypes.DayTime.name:
                    _this.setSceneHeader(quillEditor, node, textBeforePopup + StoryeditorComponent.LineSep + value);
                    _this.insertEmbed(quillEditor, node, StoryeditorComponent.BlotTypes.action.name, true);
                    break;
                case _this.popupTypes.Character.name:
                    //setCharactersLine(node, (textBeforePopup ? (textBeforePopup + ' ') : '') + value + (textAfterPopup ? (' ' + textAfterPopup) : ''));
                    break;
                case _this.popupTypes.CharAp.name:
                    //setCharactersLine(node, textBeforePopup + ' ' + value + (textAfterPopup ? (' ' + textAfterPopup) : ''));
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
                        /*item = _.find(_this.popupTypes[_this.popupInfo.popupType], function (item) {
                            return item.value === value;
                        });*/
                    }
                    if (item) {
                        //node = _this.changeScriptFormat(item.id);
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
        //StoryeditorComponent.setScene(node, sceneInfo.sceneScript);
        var name = 'data-scene';
        var prop =  sceneInfo.sceneScript ?  sceneInfo.sceneScript : node.getAttribute(name),
            pl = prop ? prop.toString().toLowerCase() : null;
        //if (pl && pl !== '' && pl !== 'null' && StoryeditorComponent.currentBlot === StoryeditorComponent.BlotTypes.scene.value) {
        if (pl && pl !== '' && pl !== 'null') {
            //console.log('setScene ' + prop);
            node.setAttribute(name, prop);
            node.dataset.scene = prop;
        } else {
            node.removeAttribute(name);
            delete node.dataset.scene;
        }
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
                //if(k>0 &&!timeAdded && (newt.r !== 0 || newt.r === 0 && newt.isContinuous)) {
                if (k > 0 && (newt.r !== 0 || newt.r === 0 && newt.isContinuous)) {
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
    //StoryeditorComponent.autosetSceneNumbers();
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
    //console.log('setSelection: ' + index);
  };

  static getSelection = function(quillEditor, atBegining) {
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

  static setCursorPosition = function (quillEditor, withSelect) {
    //console.log(quillEditor);
    //console.log('setCursorPosition');
    //console.log(StoryeditorComponent.selectedNode);
    var prevSelectedId = StoryeditorComponent.selectedNode ? StoryeditorComponent.selectedNode.domNode.id : null;
    //console.log('prevSelectedId');
    //console.log(prevSelectedId);
    StoryeditorComponent.cursorPos = StoryeditorComponent.cursorPos ? StoryeditorComponent.getSelection(quillEditor, true) : StoryeditorComponent.cursorPos;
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

  static unselect = function (node) {
    var node = this.domNode;
    if (node.className.indexOf('selected') !== -1) {
        node.classList.remove('selected');
    }
};

static select = function (node) {
    var node = this.domNode;
    if (node.className.indexOf('selected') === -1) {
        node.classList.add('selected');
    }
};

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
                        StoryeditorComponent.unselect(node);
                    }
                }
                if (!selected) {
                    selected = node;
                }
                StoryeditorComponent.select(node);
            } else {
                if (dif < 0) {
                    prev = node;
                }//keep track of prev
                StoryeditorComponent.unselect(node);
            }
            i++;
        }
    }
  }
}
