import { Component, OnInit, } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss']
})


export class ProjectsComponent implements OnInit {

  allSelected: boolean;

  products: any[] = [];
  submitted = false;
  form: FormGroup;
  loading = false;
  returnUrl: string;
  projectDIV = true;
  ProjectDashboard = false;

  constructor(private modalService: NgbModal  ) {

    // let pro_dashboard = document.querySelector('.pro_dashboard')
    // pro_dashboard.addEventListener("click", function(){
    //   alert('hi')
    // })

   }

  ngOnInit(): void {
  }

  open(content) {
    this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title' })
    .result.then((result) => {
      console.log(result);
    }, (reason) => {
      console.log('Err!', reason);
    });
  }

  isShowDivIf = true;
  isShowDivIf1 = false;

  toggleDiv() {
    this.isShowDivIf =  !this.isShowDivIf ;
    this.isShowDivIf1 = true;
}

  toggleDiv1() {
    this.isShowDivIf1 = !this.isShowDivIf1;
    this.isShowDivIf = true;
}

// showDiv = {
//   isShowDivIf: false,
//   isShowDivIf1: false,
// }

selectAll(e) {
  this.products = this.products.map(p => {
    p.isSelected = this.allSelected;
    return p;
  });

  if (this.allSelected) {

  }
  console.log(this.allSelected);
}

onSubmit() {
  this.submitted = true;


  if (this.form.invalid) {
      return;
  }

  this.loading = true;

  // this.accountService.register(this.form.value)
  //     .subscribe(
  //         data => {
  //             //console.log(data);
  //             if(data.success == true) {
  //                 this.toastr.success(data.msg, 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
  //                 this.router.navigateByUrl(this.returnUrl);
  //             }
  //             this.loading = false;
  //         },
  //         error => {
  //             //this.toastr.error('Something went wrong. Try again later', 'Error!', { timeOut: 3000, closeButton: true, progressBar: true });
  //             //this.toastr.error('Username/Mobile is already exists', 'Registration error!', { timeOut: 3000, closeButton: true, progressBar: true });
  //             this.loading = false;
  //         });
}

  Projectdocuments(){

  }

  pro_dashboard(){
    this.projectDIV = false;
    this.ProjectDashboard = true;
  }





}
