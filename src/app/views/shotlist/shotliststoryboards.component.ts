import { ShotlistarrayComponent } from './shotlistarray.component';
import { Component, OnInit, Renderer2, ViewChild, ElementRef, RendererFactory2, Injectable } from '@angular/core';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { interval, timer } from 'rxjs';
import { map } from 'rxjs/operators'

@Component({
  selector: 'app-shotliststoryboards',
  templateUrl: './shotliststoryboards.component.html',
  styleUrls: ['./shotliststoryboards.component.scss']
})

@Injectable({
  providedIn: 'root'
})


export class ShotliststoryboardsComponent implements OnInit {

  colorpallet : any[];

  @ViewChild('div') hello: ElementRef;

  constructor(private modalService: NgbModal, private renderer: Renderer2, private ShotlistarrayComponent:ShotlistarrayComponent) {

   }
  selectedText: string = '';
  htmlToAdd: string = '';
  content0: string = "";
  ngOnInit(): void {
    this.colorpallet = this.ShotlistarrayComponent.Colorpallets;

  }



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
      Shot: 'Shot',
      Description: 'Coffee shop meeting',
      ShotSize: 'MCU',
      ShotType: 'Eye level',

    },
    {
      id: 2,
      Scene: '0A',
      Shot: 'Shot',
      Description: 'Arguments in coffee shop and run away',
      ShotSize: 'MCU',
      ShotType: 'Ground level',

    },
    {
      id: 1,
      Scene: '0A',
      Shot: 'Shot',
      Description: 'leaving from coffee shop',
      ShotSize: 'WCU',
      ShotType: 'High level',

    }
  ];

  drop(event: CdkDragDrop<string[]>) {
    // moveItemInArray(this.movies, event.previousIndex, event.currentIndex);
    //alert('');
    moveItemInArray(this.users, event.previousIndex, event.currentIndex);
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


  showSelectedText(oField) {
    var text = "";
    if (window.getSelection) {
      alert('');
      console.log(window.getSelection().anchorNode.parentNode);
      text = window.getSelection().toString();
    } else {
      text = "Hello";
    }
    // this.selectedText = text;
    this.htmlToAdd = `<div style="font-size: 20px;">` + text + `</div>`;
  }

  openSmall(content) {
    this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title', size: 'sm' })
      .result.then((result) => {
        console.log(result);
      }, (reason) => {
        console.log('Err!', reason);
      });
  }

  AddShotNote() {

    let AddTolist = {
      Shot: 'Note',
      Description: 'leaving from coffee shop',
    }
    this.users.push(AddTolist);

  }

  AddShotcamera() {

    let AddTolist = {
      Shot: 'Camera',
      Description: 'End of Setup 1 of 1 - long shot - Est. Time:  0.00h',
    }
    this.users.push(AddTolist);

  }

  pop(Assignpalet){
    this.modalService.open(Assignpalet, { ariaLabelledBy: 'modal-basic-title' , size: 'lg' })
      .result.then((result) => {
        alert(result);
        console.log(result);
      }, (reason) => {
        console.log('Err!', reason);
      });


  }

}
