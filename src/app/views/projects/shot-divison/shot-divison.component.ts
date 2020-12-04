import { Component, OnInit, AfterViewInit, ViewChild, Input, Output, EventEmitter, ElementRef } from '@angular/core';
import * as $ from 'jquery';
import { DomSanitizer } from '@angular/platform-browser';
import { ProjectService } from '@app/shared/services/project.service';

import { AuthService } from '@app/shared//services/auth.service';
import jspdf from 'jspdf';
import html2canvas from 'html2canvas';

@Component({
  selector: 'app-shot-divison',
  templateUrl: './shot-divison.component.html',
  styleUrls: ['./shot-divison.component.scss']
})
export class ShotDivisonComponent implements OnInit, AfterViewInit {

  @ViewChild('myCanvas')
  myCanvas: ElementRef<HTMLCanvasElement>;

  @ViewChild('rightCanvas')
  rightCanvas: ElementRef<HTMLCanvasElement>;

  public context: CanvasRenderingContext2D;
  public context1: CanvasRenderingContext2D;
  
  @ViewChild('subpage')
  subpage: ElementRef;
  Heading: any;
  editorContent: any;
  loadEditor = false;
  sluglineno: string;
  sluglineintext: string;
  sluglineheading: string;
  sluglinesession: string;
  align: number;
  arr: any;
  lineID: any[];
  moduleInnerLoading: boolean = false;
  constructor(private elRef: ElementRef, private projectService: ProjectService,
    private authService: AuthService, private DomSanitizer: DomSanitizer) {

  }


  lineno: any[] = [
    // { id: 0 },
    // { id: 1 },
    // { id: 2 },
    // { id: 3 },
    // { id: 4 },
    // { id: 5 },
    // { id: 6 },
    // { id: 7 },
    // { id: 8 },
    // { id: 9 },
    // { id: 10 },
    // { id: 11 },
    // { id: 12 },
    // { id: 13 },
    // { id: 14 },
  ];


  shots: any[] = [
    { id: 1, shot: 'SD - A0.1.01', start: '0', end: '1', color: '#ff0066' },
    { id: 7, shot: 'SD - A0.1.7', start: '2', end: '48', color: '#996633' },
    { id: 2, shot: 'SD - A0.1.2', start: '3', end: '6', color: '#00ff00' },
    { id: 4, shot: 'SD - A0.1.4', start: '4', end: '20', color: '#cc33ff' },
    { id: 3, shot: 'SD - A0.1.3', start: '8', end: '16', color: '#0066cc' },

    { id: 5, shot: 'SD - A0.1.5SD - A0.1.5', start: '25', end: '35', color: '#ff3300' },
    { id: 10, shot: 'SD - A0.1.10', start: '26', end: '65', color: '#990099' },
    { id: 6, shot: 'SD - A0.1.6', start: '28', end: '40', color: '#ff9900' },

    { id: 8, shot: 'SD - A0.1.8', start: '32', end: '70', color: '#ff3399' },
    { id: 9, shot: 'SD - A0.1.9', start: '41', end: '50', color: '#990099' },

    // { id: 11, shot: 'SD - A0.1.11', start: '60', end: '80', color: '#ff9900' },
    // { id: 12, shot: 'SD - A0.1.12', start: '64', end: '85', color: '#996633' },
    // { id: 13, shot: 'SD - A0.1.13', start: '42', end: '94', color: '#ff3399' },
    // { id: 14, shot: 'SD - A0.1.14', start: '71', end: '92', color: '#990099' },
    // { id: 15, shot: 'SD - A0.1.15', start: '66', end: '88', color: '#990099' },
  ];
  32
  ngOnInit(): void {
    this.fetchScenes();
  }

  ngAfterViewInit(): void {



    //  var linelen = this.lineno.length;
    // for (var j = 0; j < linelen; j++) {
    //   console.log(this.lineno[j].id,this.lineno[j]);
    //   console.log(document.getElementById(this.lineno[j].id).offsetHeight);
    //   var c = document.getElementById(this.lineno[j].id).offsetHeight;
    //   this.lineno[j].lengths = c;
    // }
    // console.log(this.lineno);
    //this.onload();

    // this.d1.nativeElement.insertAdjacentHTML('beforeend', '<div class="two">two</div>');
  }

  generatePDF() {

    var data = document.getElementById('print_script');
    html2canvas(data).then(canvas => {

      var margin = 2;
      var imgWidth = 210 - 2 * margin;

      var pageHeight = 295;
      var imgHeight = ((canvas.height * imgWidth / canvas.width));
      //console.log(canvas.height, canvas.width, imgHeight);
      var heightLeft = imgHeight;

      const contentDataURL = canvas.toDataURL('image/png')
      let pdf = new jspdf('p', 'mm', 'letter');
      var position = 0;


      pdf.addImage(contentDataURL, 'PNG', margin, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();

        pdf.addImage(contentDataURL, 'PNG', margin, position, imgWidth, imgHeight);

        heightLeft -= pageHeight;
      }

      pdf.save('newPDF.pdf');
    });

  }



  onload() {

    var canvas = document.querySelector('canvas');
    this.context = this.myCanvas.nativeElement.getContext('2d');
    this.context1 = this.rightCanvas.nativeElement.getContext('2d');
    var w = document.getElementById('div_can').clientWidth;
    var h = document.getElementById('div_content').offsetHeight;

    canvas.height = h;
    canvas.width = w;

    var shotlen = this.shots.length;
    for (var i = 0; i < shotlen; i++) {
      var start = parseFloat(this.shots[i].start);
      var end = parseFloat(this.shots[i].end);
      var aftercounts = 0;
      var beforecounts = 0;
      var k = 0;
      var h = 0;

      // console.log('aftercounts');
      for (k = start; k <= end; k++) {
        aftercounts += this.lineno[k].lengths;// console.log(k, this.lineno[k].lengths);
      }
      // console.log('beforecounts');
      for (h = 0; h < start; h++) {
        if (start != 0) {
          beforecounts += this.lineno[h].lengths;// console.log(h, this.lineno[h].lengths);
        }
        else if (start == 0) {
          beforecounts += this.lineno[h - 1].lengths;// console.log(h, this.lineno[h - 1].lengths);
        }
      }

      //console.log(aftercounts, beforecounts);

      if (this.context) {

        var ctx = this.context;

        var str = this.shots[i].shot;
        var shottext = [];

        for (var m = 0, charsLength = str.length; m < charsLength; m += 12) {
          shottext.push(str.substring(m, m + 12));
        }


        ctx.lineWidth = 1;
        ctx.strokeStyle = this.shots[i].color;
        //ctx.strokeRect(7 * (20 + i), beforecounts, 80, aftercounts); //top to bot [bracket]
        ctx.beginPath();
        // ***********  ctx.strokeRect(x, y, width, height);  **********



        if (i == 0) {
          this.align = 1;
        }
        if (i && (i % 1 === 0)) {
          this.align = 3;
        }
        if (i && (i % 2 === 0)) {
          this.align = 6;
        }
        if (i && (i % 3 === 0)) {
          this.align = 2;
        }
        if (i && (i % 4 === 0)) {
          this.align = 4;
        }

        ctx.rect(5 * (18 + this.align + 1), beforecounts, 0, (aftercounts)); //top to bot [bracket]
        ctx.lineTo(7 * (20 + this.align + 1), (beforecounts)); //top to bot [bracket]
        ctx.moveTo(5 * (18 + this.align + 1), (aftercounts + beforecounts)); //top to bot [bracket]
        ctx.lineTo(7 * (20 + this.align + 1), (aftercounts + beforecounts)); //top to bot [bracket]
        ctx.strokeRect(0, beforecounts, 80, 30); // box
        ctx.moveTo(5 * (18 + 1 + this.align), (beforecounts + 10)); // center line // reduce ryt space
        ctx.lineTo(80, (beforecounts + 10)); // center line // move left
        ctx.font = '13px serif';
        const x = canvas.width / 2;
        ctx.strokeText(shottext[0], 5, (beforecounts + 20)); //box content
        // ctx.strokeText(shottext[1], 5, (beforecounts + 40)); //box content
        ctx.closePath();
        ctx.stroke();

      }


      if (this.context1) {

        var Rctx = this.context1;

        Rctx.lineWidth = 1;
        Rctx.strokeStyle = this.shots[i].color;
        //ctx.strokeRect(7 * (20 + i), beforecounts, 80, aftercounts); //top to bot [bracket]
        Rctx.beginPath();
        // ***********  ctx.strokeRect(x, y, width, height);  **********
        Rctx.rect(7 * (20 + i), beforecounts, 0, (aftercounts)); //top to bot [bracket]
        Rctx.lineTo(10 * (20 + i + 1), (beforecounts)); //top to bot [bracket]
        Rctx.moveTo(7 * (20 + i), (aftercounts + beforecounts)); //top to bot [bracket]
        Rctx.lineTo(10 * (20 + i + 1), (aftercounts + beforecounts)); //top to bot [bracket]
        Rctx.strokeRect(0, beforecounts, 100, 30); // box
        Rctx.moveTo(7 * (20 + i), (beforecounts + 10));
        Rctx.lineTo(100, (beforecounts + 10)); // center line
        Rctx.font = '13px serif';
        const x = canvas.width / 2;
        Rctx.strokeText(this.shots[i].shot, 5, (beforecounts + 20)); //box content
        Rctx.closePath();
        Rctx.stroke();
      }
    }
  }

  newfun() {
    var linelen = this.lineno.length;
    for (var j = 0; j < linelen; j++) {

      console.log(document.getElementById(this.lineno[j].id).offsetHeight);
      var c = document.getElementById(this.lineno[j].id).offsetHeight;
      this.lineno[j].lengths = c;
    }
    console.log(this.lineno);
    //this.onload();
  }


  fetchScenes() {

    let shotdatas = [];
    // this.project_id ="";this.project_id;
    this.moduleInnerLoading = true;
    const user = this.authService.userValue;
    let businessId = user.id;
    //this.projectService.fetchScenes("5f72d12c758caa01ed17a35e", "5f87eaf8ae92932dd807e7e7", businessId)
    this.projectService.fetchScenes("5f72d12c758caa01ed17a35e", "5f87eaf8ae92932dd807e7e7", "5f685db7ef722d1e4cea86a0")
      .subscribe(
        data => {
          console.log(data);
          if (data.success == true) {
            let count = data.scenesList.length;
            if (count > 0) {
              let dbScenesObject = data.scenesList[count - 1];
              let scenesList;
              // this.screenplay_id = dbScenesObject._id;//screenplay - autoincrement id
              try {
                scenesList = JSON.parse(dbScenesObject.scenesList);

              } catch (e) {
                scenesList = dbScenesObject.scenesList;

              }
              //this.dbScenesObject = dbScenesObject;
              //console.log(scenesList);
              this.editorContent = "";
              var slugline_id = "";
              for (let [key, sceneObject] of Object.entries(scenesList)) {
                console.log(sceneObject);
                // var scene_id = sceneObject['scene_id'];

                // this.lineno.push({id :scene_id});
                var scene_body_arry = sceneObject['scene_body'];
                //  slugline_id = "";
                // var slugline_htmlcontent = "";
                //var slugline_divs ="";

                for (var j = 0; j < scene_body_arry.length; j++) {
                  slugline_id = scene_body_arry[j].slugline_id;
                  var slugline_htmlcontent = scene_body_arry[j].slugline_htmlcontent;
                  // this.lineno.push({id: slugline_id});

                  let slugline_divs = scene_body_arry[j].slugline_body;
                  for (var k = 0; k < slugline_divs.length; k++) {
                    let Divid = slugline_divs[k].div_id;
                    this.lineno.push({ id: Divid, content:  slugline_divs[k].content.en});
                  }

                  this.Heading = scene_body_arry[j].slugline_heading;

                  shotdatas.push({
                    sluglineno: this.Heading.numbering,
                    sluglineintext: this.Heading.context.en,
                    sluglineheading: this.Heading.setting.en,
                    sluglinesession: this.Heading.sequence.en
                  });
                }
                if (slugline_htmlcontent != undefined) {
                  this.editorContent += slugline_htmlcontent;
                  //console.log('slugline_htmlcontent', slugline_htmlcontent);
                }
              }
              // console.log(this.lineno);
            }
          }
          //sample content to load and test
          //this.editorContent = '<div class="divblottype_6" data-block="scenetitle" id="1b35f666-aecc-41a0-aad6-e72ea4986547e" data-scenetitle="1">Bigg Boss Season 4 - Week 1</div><div class="divblottype_0" data-block="slugline" id="1b35f666-aecc-41a0-aad6-e72ea487614e" data-slugline="1">INT. VIJAY TV SET - DAY</div><div class="divblottype_1" data-block="action" id="4ba7d2fe-311b-415c-8b08-815f43209b52">Introduction of all celebrities participating in the show</div><div class="divblottype_2" data-block="character" id="6f430772-25a8-4b05-a947-f01022b88439">KAMAL HAASAN</div><div class="divblottype_4" data-block="dialogue" id="a7d88723-44c3-4ae5-94f2-616a2b6eef0a">Welcome back to Bigg Boss - Season 4</div><div class="divblottype_1" data-block="action" id="9189b4ea-9257-4d82-b5c7-c9f6b9df5a81"><br></div><div class="divblottype_0" data-block="slugline" id="4ef6e268-a919-4272-9326-d1c3b435bb63" data-slugline="2">INT. VIJAY TV SET - AFTERNOON</div><div class="divblottype_1" data-block="action" id="4ba7d2fe-311b-415c-8b08-8fdghjjh52">2nd SL Introduction of all celebrities participating in the show</div><div class="divblottype_6" data-block="scenetitle" id="1bdfgr66-aecc-41a0-aad6-e72ea4986547e" data-scenetitle="2">Bigg Boss Season 4 - Week 2</div><div class="divblottype_0" data-block="slugline" id="1b387996-aecc-41a0-aad6-e72ea487614e" data-slugline="3">INT. VIJAY TV SET - NIGHT</div><div class="divblottype_1" data-block="action" id="4ba7d2fe-311b-415c-8b08-815f423efr552">Dance program of all celebrities participating in the show</div>';
          this.loadEditor = true;
          this.moduleInnerLoading = false;
          this.editorContent = this.DomSanitizer.bypassSecurityTrustHtml(this.editorContent);


          setTimeout(() => {
            var num = 0;

            let LineIDS = [{page:0,key:[]}];
            let arrays =[];
            var linelen = this.lineno.length;
            var pnum = 0;
            var j =0;
            for ( j = 0; j < linelen; j++) {

              var c = document.getElementById(this.lineno[j].id).offsetHeight;

              this.lineno[j].lengths = c;
              // if (j && (j % 0 === 0)) {

              //   var ar = 0;
              //   for (var m = num; m < j; m++) {
              //    // console.log(j,m);
              //     arrays.push(this.lineno[m].id);
              //   }
              //   console.log(arrays);
              //   num += j;
              // }

              if (j && (j % 30 === 0)) {
                // Print first 20

                var EachArray = [];

                for (var m = num; m < j; m++) {

                  EachArray.push(this.lineno[m]);
                }
                num += 30;
                pnum += 1;

                LineIDS.push({page:pnum,key:EachArray});

              }

            //  LineIDS.push(arrays);


              //this.lineID.push({hwllo:this.lineno[l].id});
            }

            var EachArray = [];

                for (var m = num; m < j; m++) {

                  EachArray.push(this.lineno[m]);
                }
                num += 30;
                pnum += 1;

                LineIDS.push({page:pnum,key:EachArray});

            console.log(LineIDS);
            this.onload();
            // console.log(shotdatas);
            this.sluglineno = shotdatas[0].sluglineno;
            this.sluglineintext = shotdatas[0].sluglineintext;
            this.sluglineheading = shotdatas[0].sluglineheading;
            this.sluglinesession = shotdatas[0].sluglinesession;
            $('#' + slugline_id).css('display', 'none');
          }, 1000);


          //this.newfun();
        }
      );
  }





}


