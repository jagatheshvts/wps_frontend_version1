import { Directive, HostListener, Input } from '@angular/core'

@Directive({
  selector: '[scene-tagging-selector]'
})
export class SceneTaggingDirective {

  @Input('scene-tagging-selector') options: {foo: true, bar: true} ;

  @HostListener('mouseup', ['$event'])
  onMouseUp(event: MouseEvent) {
    console.log('mouseup called!', event);

    console.log(event.target);

    var target = event.target;
    var taggingClass = '.scene-tagging-selector';

    //if is click inside an tagging-selector popover or on a span that is already element return
    //if (target.parents(taggingClass).length === 0 && !target.hasClass('with-highlight')) {
      var text = "", selection, range;
      selection = window.getSelection();
      console.log(typeof selection);
      if (selection) {
          if (selection.rangeCount > 0) {
              range = selection.getRangeAt(0);
              var regex = /\b/g, changedLeft, changedRight;
              if (range && !range.collapsed) {
                  while (range.startOffset > 0 && range.toString && range.toString().length > 0 && range.toString()[0].match(regex)) {
                      range.setStart(range.startContainer, range.startOffset - 1);
                      changedLeft = true;
                  }
                  if (changedLeft) {
                      range.setStart(range.startContainer, range.startOffset + 1);
                  }
                  while (range.endOffset < range.endContainer.length && range.toString && range.toString().length > 0 && range.toString()[range.toString().length - 1].match(regex)) {
                      range.setEnd(range.endContainer, range.endOffset + 1);
                      changedRight = true;
                  }
                  if (changedRight) {
                      range.setEnd(range.endContainer, range.endOffset - 1);
                  }
              }
              text = range.toString();
          }
      } else {
          selection = document.getSelection();
          if (selection && selection.type === "Text") {
              range = selection.createRange();
              // expand range to enclose any word partially enclosed in it
              range.expand("word");
              text = range.text;
          }
      }
      console.log('text:' + text);
      if (text && text !== '') {
          //addTaggingSelector($filter('capitalizeFirst')(text).trim(), range, null);
          console.log("add tagging");
      }
      //clearSelection(selection);
      console.log("clear tagging");
  /*} else {
      console.log('already with-highlight');
  }*/

  }
}